#!/usr/bin/env python3
"""Download small-island outlines from OpenStreetMap into trips/<slug>/islands.json.

The base map (Natural Earth) has the big islands but drops small ones such as Phi Phi,
the Similans and the Hong islands. This fills them in from two sources:
  1. place=island|islet ways/relations
  2. natural=coastline ways joined into closed rings (many islands are only mapped this way);
     rings bigger than a few thousand km2 are the mainland and are skipped.
Each island box is cut into 1x1 degree tiles so no query times out; a failed tile is
skipped and reported. At the end it lists which CHECKLIST islands are in geo.json, in the
new file, or still missing.

Usage: python3 tools/fetch_islands.py trips/thailand-2027
Reads "island_boxes" from trips/<slug>/places.config.json: [[south, west, north, east], ...]
Only the Python standard library is used.
"""
import json, math, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from fetch_places import post  # same servers, retries and IPv4 fix

TOL = 0.0004  # ~45 m; keeps the file small, still looks right at street zoom


def simplify(pts, tol=TOL):
    """Douglas-Peucker on [lon, lat] points."""
    if len(pts) < 4:
        return pts
    a, b = pts[0], pts[-1]
    dx, dy = b[0] - a[0], b[1] - a[1]
    n = (dx * dx + dy * dy) ** 0.5 or 1e-12
    i, dmax = 0, -1.0
    for k in range(1, len(pts) - 1):
        p = pts[k]
        d = abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / n if (dx or dy) else ((p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2) ** 0.5
        if d > dmax:
            i, dmax = k, d
    if dmax <= tol:
        return [a, b]
    return simplify(pts[: i + 1], tol)[:-1] + simplify(pts[i:], tol)


def rings_from_ways(ways):
    """Join way segments end to end into closed rings."""
    segs = [w[:] for w in ways if len(w) >= 2]
    rings = []
    while segs:
        ring = segs.pop()
        changed = True
        while ring[0] != ring[-1] and changed:
            changed = False
            for k, s in enumerate(segs):
                if s[0] == ring[-1]:
                    ring += s[1:]
                elif s[-1] == ring[-1]:
                    ring += s[::-1][1:]
                elif s[-1] == ring[0]:
                    ring = s[:-1] + ring
                elif s[0] == ring[0]:
                    ring = s[::-1][:-1] + ring
                else:
                    continue
                segs.pop(k)
                changed = True
                break
        if ring[0] == ring[-1] and len(ring) >= 4:
            rings.append(ring)
    return rings


TILE = 1.0        # degrees per Overpass query
MAX_SPAN = 1.5    # a ring wider/taller than this (deg) is mainland
MAX_KM2 = 3000
MIN_KM2 = 0.002   # drop specks
MAX_BYTES = 1_500_000
NEAR = 0.03       # deg (~3 km): checklist coordinates are approximate

# name, lat, lon - approximate, the report is advisory
CHECKLIST = [
    ("Phi Phi Don", 7.741, 98.778), ("Phi Phi Le", 7.677, 98.766), ("Bamboo", 7.79, 98.79),
    ("Mosquito", 7.72, 98.84), ("Bida Nok", 7.605, 98.77), ("Similan 4 (Miang)", 8.57, 97.64),
    ("Similan 8", 8.66, 97.64), ("Similan 9 (Bayu)", 8.70, 97.65), ("Ko Bon", 8.95, 97.78),
    ("Ko Tachai", 9.04, 97.87), ("Surin Nuea", 9.43, 97.86), ("Surin Tai", 9.39, 97.87),
    ("Racha Yai", 7.605, 98.37), ("Racha Noi", 7.51, 98.34), ("Coral (Ko Hae)", 7.737, 98.368),
    ("Ko Bon (Phuket)", 7.82, 98.43), ("Maiton", 7.767, 98.42), ("Ko Hong (Krabi)", 8.0, 98.68),
    ("Poda", 7.99, 98.79), ("Chicken (Ko Kai)", 7.99, 98.76), ("Tup", 7.998, 98.808),
    ("Ko Hong (Phang Nga)", 8.2, 98.5), ("Ko Panyi", 8.33, 98.5), ("James Bond (Ko Tapu)", 8.274, 98.501),
    ("Ko Yao Noi", 8.1, 98.63), ("Ko Yao Yai", 7.95, 98.6), ("Ko Lanta Yai", 7.6, 99.05),
    ("Ko Rok", 7.2, 99.08), ("Ko Ngai", 7.43, 99.12), ("Ko Muk", 7.38, 99.3),
    ("Ko Kradan", 7.3, 99.4), ("Ko Lipe", 6.485, 99.31), ("Ko Adang", 6.52, 99.28),
    ("Ko Tarutao", 6.6, 99.65), ("Ko Tao", 10.08, 99.84), ("Ko Nang Yuan", 10.115, 99.81),
    ("Ko Phangan", 9.73, 100.03), ("Ko Samui", 9.5, 100.0), ("Ko Wua Talap", 9.62, 99.68),
    ("Ko Mae Ko", 9.65, 99.67), ("Ko Madsum", 9.4, 99.97), ("Ko Taen", 9.4, 99.95),
    ("Ko Samet", 12.57, 101.46), ("Ko Chang", 12.05, 102.35), ("Ko Kood", 11.65, 102.55),
    ("Ko Mak", 11.82, 102.45),
]


def km2(r):
    """Planar area of a [lon, lat] ring in km2 (fine at this scale)."""
    c = math.cos(math.radians(r[0][1]))
    a = sum(r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1] for i in range(len(r) - 1))
    return abs(a) / 2 * 111.2 * 111.2 * c


def bbox(r):
    xs, ys = [p[0] for p in r], [p[1] for p in r]
    return min(xs), min(ys), max(xs), max(ys)


def tiles(box):
    s, w, n, e = box
    out, lat = [], s
    while lat < n:
        lon = w
        while lon < e:
            out.append((lat, lon, min(lat + TILE, n), min(lon + TILE, e)))
            lon += TILE
        lat += TILE
    return out


def elem_rings(el):
    """Closed rings (lists of [lon, lat]) from one Overpass element."""
    if el["type"] == "way":
        g = [[p["lon"], p["lat"]] for p in el.get("geometry", [])]
        return [g] if len(g) >= 4 and g[0] == g[-1] else []
    outer = [[[p["lon"], p["lat"]] for p in m.get("geometry", [])]
             for m in el.get("members", []) if m.get("type") == "way" and m.get("role") in ("outer", "")]
    return rings_from_ways(outer)


def assemble(elements):
    """Overpass elements (place=island and natural=coastline, any order) -> list of simplified-ready rings.
    Coastline ways are directed (land on the left); direction is irrelevant for drawing."""
    rings, coast = [], []
    for el in elements:
        if el["type"] == "way" and (el.get("tags") or {}).get("natural") == "coastline":
            g = [[p["lon"], p["lat"]] for p in el.get("geometry", [])]
            if len(g) >= 2:
                coast.append(g)
        else:
            rings += elem_rings(el)
    closed = [g for g in coast if g[0] == g[-1] and len(g) >= 4]
    rings += closed + rings_from_ways([g for g in coast if g[0] != g[-1]])  # unclosed leftovers vanish here
    keep = []
    for r in rings:
        x0, y0, x1, y1 = bbox(r)
        a = km2(r)
        if max(x1 - x0, y1 - y0) > MAX_SPAN or a > MAX_KM2 or a < MIN_KM2:
            continue
        keep.append((a, bbox(r), r))
    keep.sort(key=lambda k: -k[0])  # first of a duplicate pair wins; order is stable
    out = []
    for a, b, r in keep:
        if not any(all(abs(b[i] - o[1][i]) < 0.003 for i in range(4)) and 0.7 < a / o[0] < 1.4 for o in out):
            out.append((a, b, r))
    return [r for _, _, r in out]


def simplify_all(rings, k):
    """Tiny islets get a coarser tolerance; k scales everything when the file is too big."""
    polys = []
    for r in rings:
        tol = TOL * k * (2 if km2(r) < 0.1 else 1)
        s = simplify(r, tol)
        if s[0] != s[-1]:
            s.append(s[0])
        if len(s) >= 4:
            polys.append([[[round(x, 4), round(y, 4)] for x, y in s]])
    return polys


def dist_to_ring(pt, ring):
    """Degrees from pt to the ring's outline, 0 if inside. pt = (lon, lat)."""
    x, y = pt
    inside, best = False, 9.0
    for i in range(len(ring) - 1):
        (x1, y1), (x2, y2) = ring[i], ring[i + 1]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            inside = not inside
        dx, dy = x2 - x1, y2 - y1
        t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy or 1e-12)))
        best = min(best, math.hypot(x - x1 - t * dx, y - y1 - t * dy))
    return 0 if inside else best


def covered(polys, lat, lon):
    """polys: list of [ring, ...]. True if (lat, lon) is on/near any ring."""
    for poly in polys:
        for ring in poly:
            x0, y0, x1, y1 = bbox(ring)
            if x0 - NEAR <= lon <= x1 + NEAR and y0 - NEAR <= lat <= y1 + NEAR and dist_to_ring((lon, lat), ring) <= NEAR:
                return True
    return False


def report(base, polys, checklist=CHECKLIST):
    """Print and return the names covered by neither layer."""
    miss = []
    for name, lat, lon in checklist:
        a, b = covered(base, lat, lon), covered(polys, lat, lon)
        if not (a or b):
            miss.append(name)
        print(f"  {name:24} base:{'yes' if a else ' no'}  islands.json:{'yes' if b else ' no'}")
    print(f"Still missing ({len(miss)}/{len(checklist)}): {', '.join(miss) or 'none'}")
    return miss


def base_polys(trip):
    g = json.loads((trip / "geo.json").read_text())
    out = []
    for f in g["features"]:
        m = f["geometry"]
        out += m["coordinates"] if m["type"] == "MultiPolygon" else [m["coordinates"]]
    return out


def run(trip):
    cfg = json.loads((trip / "places.config.json").read_text())
    els, failed = {}, []
    for box in cfg["island_boxes"]:
        for s, w, n, e in tiles(box):
            bb = f"{s},{w},{n},{e}"
            q = (f'[out:json][timeout:120];(way["place"~"^(island|islet)$"]({bb});'
                 f'relation["place"~"^(island|islet)$"]({bb});way["natural"="coastline"]({bb}););out geom;')
            try:
                for el in post(q):
                    els[el["type"][0] + str(el["id"])] = el
            except RuntimeError as ex:
                failed.append(bb)
                print(f"tile {bb} FAILED, skipped: {ex}", file=sys.stderr)
        print(f"box {box}: {len(els)} elements so far")
    rings = assemble(list(els.values()))
    for k in (1, 1.5, 2, 3, 5):
        polys = simplify_all(rings, k)
        out = json.dumps({"type": "Feature", "properties": {"attr": "© OpenStreetMap contributors (ODbL)"},
                          "geometry": {"type": "MultiPolygon", "coordinates": polys}}, separators=(",", ":"))
        if len(out) <= MAX_BYTES:
            break
    print(f"{len(rings)} islands, tolerance x{k}, {len(out) // 1024} KB; failed tiles: {failed or 'none'}")
    report(base_polys(trip), polys)
    if len(polys) < 20:
        raise SystemExit(f"Only {len(polys)} islands came back; not writing.")
    (trip / "islands.json").write_text(out)


if __name__ == "__main__":
    run(Path(sys.argv[1] if len(sys.argv) > 1 else "trips/thailand-2027"))

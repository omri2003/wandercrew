#!/usr/bin/env python3
"""Download small-island outlines from OpenStreetMap into trips/<slug>/islands.json.

The base map (Natural Earth) has the big islands but drops small ones such as Phi Phi,
the Similans and the Hong islands. This fills them in.

Usage: python3 tools/fetch_islands.py trips/thailand-2027
Reads "island_boxes" from trips/<slug>/places.config.json: [[south, west, north, east], ...]
Only the Python standard library is used.
"""
import json, sys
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


def ring_of(r):
    r = simplify(r)
    if r[0] != r[-1]:
        r.append(r[0])
    return [[round(x, 5), round(y, 5)] for x, y in r] if len(r) >= 4 else None


def run(trip):
    cfg = json.loads((trip / "places.config.json").read_text())
    polys, seen = [], set()
    for s, w, n, e in cfg["island_boxes"]:
        q = (f'[out:json][timeout:240];(way["place"~"^(island|islet)$"]({s},{w},{n},{e});'
             f'relation["place"~"^(island|islet)$"]({s},{w},{n},{e}););out geom;')
        for el in post(q):
            oid = el["type"][0] + str(el["id"])
            if oid in seen:
                continue
            seen.add(oid)
            if el["type"] == "way":
                g = [[p["lon"], p["lat"]] for p in el.get("geometry", [])]
                rings = [g] if g and g[0] == g[-1] else []
            else:
                outer = [[[p["lon"], p["lat"]] for p in m.get("geometry", [])]
                         for m in el.get("members", []) if m.get("type") == "way" and m.get("role") in ("outer", "")]
                rings = rings_from_ways(outer)
            for r in rings:
                r = ring_of(r)
                if r:
                    polys.append([r])
        print(f"box {s},{w},{n},{e}: {len(polys)} island outlines so far")
    if len(polys) < 20:
        raise SystemExit(f"Only {len(polys)} islands came back; not writing.")
    out = {"type": "Feature", "properties": {"attr": "© OpenStreetMap contributors (ODbL)"},
           "geometry": {"type": "MultiPolygon", "coordinates": polys}}
    (trip / "islands.json").write_text(json.dumps(out, separators=(",", ":")))
    print(f"Wrote {len(polys)} island outlines")


if __name__ == "__main__":
    run(Path(sys.argv[1] if len(sys.argv) > 1 else "trips/thailand-2027"))

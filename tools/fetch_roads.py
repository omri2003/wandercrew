#!/usr/bin/env python3
"""Download the main roads from OpenStreetMap into trips/<slug>/roads.json.

Usage: python3 tools/fetch_roads.py trips/thailand-2027
Reads "road_boxes" from trips/<slug>/places.config.json: [[south, west, north, east, classes], ...]
classes: p primary (and trunk), s secondary, t tertiary, u unclassified.
A box that fails keeps the roads the old file had there. Only the Python standard library is used.

File: {"v":1,"r":{"p":[line,...],...}}, line = [x,y,dx,dy,...] in 1/10000 degree (x = lon).
"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from fetch_places import post
from fetch_islands import simplify

CLS = {"trunk": "p", "primary": "p", "secondary": "s", "tertiary": "t", "unclassified": "u"}
TOL = 0.0002          # ~22 m
MAX_BYTES = 250_000
MIN_LINES = 20        # fewer than this is a broken answer, not Thailand


def pack(pts):
    out, x, y = [], 0, 0
    for lon, lat in pts:
        a, b = round(lon * 1e4), round(lat * 1e4)
        out += [a - x, b - y]
        x, y = a, b
    return out


def unpack(line):
    out, x, y = [], 0, 0
    for i in range(0, len(line), 2):
        x, y = x + line[i], y + line[i + 1]
        out.append([x / 1e4, y / 1e4])
    return out


def inside(pt, box):
    s, w, n, e = box[:4]
    return s <= pt[1] <= n and w <= pt[0] <= e


def encode(lines):
    """lines: [(class, [[lon, lat], ...])] -> file text; coarser until it fits, then without the small roads."""
    for k, classes in ((1, "pstu"), (2, "pstu"), (3, "pstu"), (3, "pst"), (5, "pst"), (8, "ps")):
        r = {c: [] for c in classes}
        for c, pts in lines:
            if c in r:
                p = pack(simplify(pts, TOL * k))
                if len(p) > 3 and any(p[2:]):
                    r[c].append(p)
        out = json.dumps({"v": 1, "attr": "© OpenStreetMap contributors (ODbL)", "r": r}, separators=(",", ":"), ensure_ascii=False)
        if len(out.encode()) <= MAX_BYTES:
            break
    return out


def old_lines(path):
    try:
        return [(c, unpack(l)) for c, ls in json.loads(path.read_text())["r"].items() for l in ls]
    except (OSError, ValueError, KeyError, TypeError, AttributeError, IndexError):
        return []


def run(trip):
    boxes = json.loads((trip / "places.config.json").read_text())["road_boxes"]
    ways, failed = {}, []
    for box in boxes:
        s, w, n, e, classes = box
        kinds = "|".join(k for k, c in CLS.items() if c in classes)
        q = f'[out:json][timeout:120];way["highway"~"^({kinds})$"]({s},{w},{n},{e});out geom;'
        try:
            els = post(q)
        except RuntimeError as ex:
            failed.append(box)
            print(f"box {box} FAILED, keeping its old roads: {ex}", file=sys.stderr)
            continue
        for el in els:
            c = CLS.get((el.get("tags") or {}).get("highway"))
            pts = [[p["lon"], p["lat"]] for p in el.get("geometry", []) if p]
            if c and len(pts) > 1:
                ways[el["id"]] = (c, pts)
    if len(failed) == len(boxes):
        raise SystemExit("Every box failed; not writing.")
    path = trip / "roads.json"
    lines = list(ways.values()) + [(c, l) for c, l in old_lines(path) if any(inside(l[0], b) for b in failed)]
    if len(lines) < MIN_LINES:
        raise SystemExit(f"Only {len(lines)} roads came back; not writing.")
    out = encode(lines)
    if len(out.encode()) > MAX_BYTES:
        raise SystemExit(f"{len(out.encode()) // 1024} KB even at the coarsest setting; not writing.")
    path.write_text(out)
    print(f"{len(lines)} roads, {len(out.encode()) // 1024} KB; failed boxes: {len(failed)}")


if __name__ == "__main__":
    run(Path(sys.argv[1] if len(sys.argv) > 1 else "trips/thailand-2027"))

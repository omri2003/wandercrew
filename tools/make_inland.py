#!/usr/bin/env python3
"""Darker island interiors for the map (decoration, not height): islands.json -> inland.json.

Run by hand, only if islands.json changes a lot: python3 tools/make_inland.py trips/thailand-2027
Needs shapely (not used by the site or the weekly jobs).
"""
import json, sys
from pathlib import Path
from shapely.geometry import Polygon
from fetch_roads import pack

trip = Path(sys.argv[1] if len(sys.argv) > 1 else "trips/thailand-2027")
isl = [Polygon(p[0]).buffer(0) for p in json.loads((trip / "islands.json").read_text())["geometry"]["coordinates"]]
out = {"v": 1}
for key, deg in (("a", 0.0028), ("b", 0.0075)):  # ~300 m and ~800 m in from the shore
    rings = []
    for p in isl:
        if p.area < 0.00025:  # ~3 km2
            continue
        g = p.buffer(-deg, 4).buffer(deg / 3, 4).buffer(-deg / 3, 4).simplify(deg / 9)
        rings += [pack(q.exterior.coords) for q in getattr(g, "geoms", [g]) if not q.is_empty and q.area > deg * deg]
    out[key] = rings
(trip / "inland.json").write_text(json.dumps(out, separators=(",", ":")))
print(len(out["a"]), len(out["b"]), "rings,", (trip / "inland.json").stat().st_size // 1024, "KB")

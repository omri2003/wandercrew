#!/usr/bin/env python3
"""No-network checks for fetch_roads.py: python3 tools/test_roads.py"""
import json, sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import fetch_roads as F


def way(i, hw, lat, lon):
    return {"type": "way", "id": i, "tags": {"highway": hw}, "geometry": [{"lon": lon + k * 0.001, "lat": lat + (k % 2) * 0.001} for k in range(6)]}


pts = [[99.9, 9.7], [99.91, 9.71], [99.93, 9.7]]
assert F.unpack(F.pack(pts)) == pts

trip = Path(tempfile.mkdtemp())
(trip / "places.config.json").write_text(json.dumps({"road_boxes": [[9, 99, 10, 100, "ps"], [7, 98, 8, 99, "ps"]]}))
north = [way(i, "secondary", 9.5, 99.1 + i * 0.01) for i in range(25)]
south = [way(100 + i, "trunk", 7.5, 98.1 + i * 0.01) for i in range(25)] + [way(999, "footway", 7.5, 98.5)]
answers = {"9,99": north, "7,98": south}


def stub(q):
    a = next(v for k, v in answers.items() if f"({k}," in q)
    if a is None:
        raise RuntimeError("down")
    return a


F.post = stub
F.run(trip)
r = json.loads((trip / "roads.json").read_text())["r"]
assert len(r["s"]) == 25 and len(r["p"]) == 25, {k: len(v) for k, v in r.items()}   # trunk counts as primary, footway dropped

# one box down: its old roads stay, the other is updated
answers.update({"9,99": north[:22], "7,98": None})
F.run(trip)
r = json.loads((trip / "roads.json").read_text())["r"]
assert len(r["s"]) == 22 and len(r["p"]) == 25

# everything down, or an empty answer: the old file is not touched
before = (trip / "roads.json").read_text()
for bad in (None, []):
    answers.update({"9,99": bad, "7,98": bad})
    try:
        F.run(trip)
        raise AssertionError("should not write")
    except SystemExit:
        pass
    assert (trip / "roads.json").read_text() == before

# too big: coarser, then without the small roads
big = [("u", F.unpack(F.pack([[99 + i * 0.001 + k * 0.01, 9 + (k % 2) * 0.01] for k in range(8)]))) for i in range(4000)] + [("p", pts)] * 30
out = F.encode(big)
assert len(out.encode()) <= F.MAX_BYTES and json.loads(out)["r"]["p"]
print("ok")

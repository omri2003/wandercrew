#!/usr/bin/env python3
"""No-network checks for fetch_islands.py: python3 tools/test_islands.py"""
import sys, tempfile, json
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import fetch_islands as F


def way(i, pts, coast=True):
    return {"type": "way", "id": i, "tags": {"natural": "coastline"} if coast else {"place": "island"},
            "geometry": [{"lon": x, "lat": y} for x, y in pts]}


def sq(x, y, d):  # closed square ring
    return [(x, y), (x + d, y), (x + d, y + d), (x, y + d), (x, y)]


# island A: 3 coastline segments that must be joined (one reversed); island B: one closed way
A = sq(98.00, 8.00, 0.05)
a1, a2, a3 = A[:2], A[1:4], A[3:]
B = sq(98.50, 8.30, 0.02)
# mainland: unclosed chunk + a closed ring that is too big
mainland = [(97.0, 7.0), (97.5, 7.4), (98.5, 7.9), (99.5, 8.5)]
huge = sq(99.0, 9.0, 2.0)
# duplicate of A as place=island, slightly off; and a different island C only in place=island
dupA = sq(98.0005, 8.0005, 0.0495)
C = sq(98.80, 8.10, 0.03)
els = [way(1, a1), way(2, a3), way(3, a2[::-1]), way(4, B), way(5, mainland), way(6, huge),
       way(7, dupA, False), way(8, C, False), way(9, sq(98.9, 8.9, 0.0003))]  # speck
rings = F.assemble(els)
assert len(rings) == 3, len(rings)                      # A, B, C; no mainland, huge, speck, dup
assert not any(F.bbox(r)[2] - F.bbox(r)[0] > 1 for r in rings)

# simplification: a dense straight-ish edge collapses, ring stays closed
dense = [(98.0 + i * 0.001, 8.0 + (0.00001 if i % 2 else 0)) for i in range(50)] + [(98.05, 8.05), (98.0, 8.05), (98.0, 8.0)]
polys = F.simplify_all([dense], 1)
assert polys and len(polys[0][0]) < 10 and polys[0][0][0] == polys[0][0][-1]

# checklist: A covered by islands layer, mainland-less base, Z missing
base = [[[[98.8, 8.1], [98.83, 8.1], [98.83, 8.13], [98.8, 8.13], [98.8, 8.1]]]]  # C in base
isl = F.simplify_all(rings, 1)
cl = [("A", 8.025, 98.025), ("C", 8.115, 98.815), ("Z", 12.0, 101.0)]
assert F.report(base, isl, cl) == ["Z"]
assert F.covered(base, 8.115, 98.815) and not F.covered(base, 8.025, 98.025)

# tiles: 2.5 x 3.3 deg box -> 3 x 4 tiles covering it
t = F.tiles([5.6, 97.2, 8.1, 100.5])
assert len(t) == 12 and t[0][0] == 5.6 and max(x[3] for x in t) == 100.5
print("ok")

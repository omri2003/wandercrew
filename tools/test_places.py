"""Offline tests for fetch_places.py: python3 tools/test_places.py"""
import json, sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import fetch_places as fp

fp.time.sleep = lambda s: None
d = Path(tempfile.mkdtemp())
(d / "places.config.json").write_text(json.dumps({"country": "TH", "areas": []}))
temple = 'wikid'  # the request that fails in the second run

def fake(fail):
    def post(q):
        if '"religion"="buddhist"]["wikidata"]' in q:
            if fail:
                raise RuntimeError("busy")
            return [{"type": "node", "id": 9000 + k, "lat": 10 + k, "lon": 100, "tags": {"name": f"Wat {k}"}} for k in range(5)]
        if '"tourism"~"^(attraction' in q:
            return [{"type": "node", "id": k, "lat": 5 + k * .01, "lon": 99, "tags": {"name": f"S{k}", "fee": "yes", "charge": "100 THB", "opening_hours": "Mo-Su 08:00-18:00"}} for k in range(300)]
        return []
    return post

ids = lambda: {r[0] for r in json.loads((d / "places.json").read_text())["p"]}
fp.post = fake(False); fp.run(d); full = ids()
assert "n9000" in full and len(full) == 305
row = next(r for r in json.loads((d / "places.json").read_text())["p"] if r[0] == "n1")
assert row[11] == {"h": "Mo-Su 08:00-18:00", "fee": "yes", "charge": "100 THB"}, row
fp.post = fake(True); fp.run(d)
assert ids() == full, "a failed request must not delete places"
fp.post = lambda q: [] if '"religion"="buddhist"]["wikidata"]' in q else fake(False)(q); fp.run(d)
assert "n9000" not in ids(), "a full run may remove places"
print("PASS")

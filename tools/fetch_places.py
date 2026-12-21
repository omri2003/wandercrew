#!/usr/bin/env python3
"""Download places for a trip from OpenStreetMap (Overpass) into trips/<slug>/places.json.

Usage: python3 tools/fetch_places.py trips/thailand-2027

Reads trips/<slug>/places.config.json:
  {"country": "TH", "areas": [{"name": "phuket", "lat": 7.9, "lon": 98.35, "km": 35}, ...]}

Attractions (sights, nature, adventure) come from the whole country.
Food, stays, spas and nightlife come only from the trip areas, so the file stays small.
Only the Python standard library is used.
"""
import json, math, re, socket, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone
from pathlib import Path

HOSTS = ["https://overpass-api.de/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
         "https://overpass.private.coffee/api/interpreter", "https://overpass.kumi.systems/api/interpreter"]

# GitHub's runners have no IPv6; without this, hosts that publish an IPv6 address can fail with "Network is unreachable".
_gai = socket.getaddrinfo
socket.getaddrinfo = lambda host, *a, **k: [r for r in _gai(host, *a, **k) if r[0] == socket.AF_INET] or _gai(host, *a, **k)
UA = "WanderCrew places updater (github.com/omri2003/wandercrew)"

# Country-wide: things worth travelling for. Filters keep out noise (every shrine, every hill).
COUNTRY = {
    "sight": [
        '["tourism"~"^(attraction|museum|viewpoint|gallery|zoo|aquarium|theme_park)$"]',
        '["historic"]["wikidata"]',
        '["amenity"="place_of_worship"]["religion"="buddhist"]["tourism"]',
        '["amenity"="place_of_worship"]["religion"="buddhist"]["wikidata"]',
        '["amenity"="marketplace"]["wikidata"]',
    ],
    "nature": [
        '["natural"~"^(waterfall|beach|cave_entrance|hot_spring)$"]',
        '["natural"~"^(peak|bay|cape)$"]["wikidata"]',
        '["boundary"="national_park"]',
        '["boundary"="protected_area"]["protect_class"~"^(1a|1b|2)$"]',
        '["leisure"="nature_reserve"]',
        '["leisure"="park"]["wikidata"]',
    ],
    "sea": [
        '["sport"~"scuba_diving|snorkeling|free_diving|surfing|kitesurfing|windsurfing|canoe|kayak"]',
        '["shop"="scuba_diving"]',
        '["natural"="reef"]',
        '["leisure"="marina"]["tourism"]',
        '["tourism"="attraction"]["name"~"[Ss]norkel|[Dd]iv(e|ing)|[Rr]eef|[Kk]ayak|[Ii]sland [Hh]opping|[Bb]oat [Tt]our"]',
    ],
    "adv": [
        '["sport"~"climbing|muay_thai|boxing|karting|paintball|shooting|wakeboarding"]',
        '["leisure"~"^(water_park|high_ropes_course)$"]',
        '["attraction"~"zip|summer_toboggan|roller_coaster"]',
        '["tourism"="attraction"]["name"~"[Zz]ip|[Rr]afting|ATV|[Bb]ungee|[Kk]art|[Cc]oaster|[Cc]limb"]',
    ],
}
# Only around the trip areas.
LOCAL = {
    "kosher": ['["diet:kosher"~"^(yes|only)$"]', '["cuisine"~"jewish|kosher|israeli"]', '["amenity"="place_of_worship"]["religion"="jewish"]'],
    "veg": ['["diet:vegan"~"^(yes|only)$"]', '["diet:vegetarian"="only"]', '["cuisine"~"vegan|vegetarian"]'],
    "hotel": ['["tourism"~"^(hotel|resort|guest_house|hostel)$"]["stars"]', '["tourism"~"^(hotel|resort|guest_house|hostel)$"]["website"]',
              '["tourism"~"^(hotel|resort)$"]["wikidata"]'],
    "spa": ['["leisure"="spa"]', '["amenity"="spa"]', '["shop"="massage"]["website"]', '["shop"="massage"]["opening_hours"]["phone"]'],
    "party": ['["amenity"="nightclub"]', '["amenity"="bar"]["website"]', '["amenity"="bar"]["opening_hours"]["phone"]'],
}
NICE = {"attraction": "attraction", "museum": "museum", "viewpoint": "viewpoint", "gallery": "gallery", "zoo": "zoo",
        "aquarium": "aquarium", "theme_park": "theme park", "waterfall": "waterfall", "beach": "beach",
        "cave_entrance": "cave", "hot_spring": "hot spring", "peak": "peak", "national_park": "national park",
        "nature_reserve": "nature reserve", "water_park": "water park", "hotel": "hotel", "resort": "resort",
        "guest_house": "guest house", "hostel": "hostel", "nightclub": "nightclub", "bar": "bar", "massage": "massage",
        "spa": "spa", "marketplace": "market", "place_of_worship": "temple", "scuba_diving": "dive shop", "reef": "reef", "marina": "marina"}


def post(query, tries=4):
    err = None
    for attempt in range(tries):
        for host in HOSTS:
            try:
                req = urllib.request.Request(host, data=urllib.parse.urlencode({"data": query}).encode(),
                                             headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=400) as r:
                    data = json.loads(r.read().decode())
                remark = data.get("remark", "")
                if remark and re.search(r"runtime error|timed out|out of memory", remark) and not data.get("elements"):
                    raise RuntimeError(remark)
                return data["elements"]
            except Exception as e:  # busy server, mirror error page, timeout: try next host, then back off
                err = e
                print(f"  {host.split('/')[2]}: {str(e)[:120]}", file=sys.stderr)
        time.sleep(30 * (attempt + 1))
    raise RuntimeError(f"Overpass failed: {err}")


def km_box(a):
    dlat = a["km"] / 111
    dlon = a["km"] / (111 * math.cos(math.radians(a["lat"])))
    return f'{a["lat"] - dlat:.4f},{a["lon"] - dlon:.4f},{a["lat"] + dlat:.4f},{a["lon"] + dlon:.4f}'


def name_of(t):
    n = t.get("name:en") or t.get("int_name") or t.get("name") or ""
    return n.strip()[:80]


def desc_of(t):
    kind = next((NICE[t[k]] for k in ("tourism", "natural", "leisure", "amenity", "shop", "boundary") if t.get(k) in NICE), "")
    if not kind and t.get("historic"):
        kind = "historic site"
    bits = [kind]
    if t.get("cuisine"):
        bits.append(t["cuisine"].replace("_", " ").replace(";", ", ")[:40])
    if t.get("stars"):
        bits.append(f'{t["stars"]}★')
    if t.get("opening_hours") and len(t["opening_hours"]) <= 24:
        bits.append(t["opening_hours"])
    return " · ".join(b for b in bits if b)


def domain(u):
    if not u:
        return None
    u = re.sub(r"^https?://", "", u.strip()).split("/")[0]
    return u.removeprefix("www.")[:60] or None


def keep_old(rows, path):
    """Some requests failed, so an old place missing from this run may still exist: keep it until a full run says otherwise."""
    if not path.exists():
        return rows
    have = {r[0] for r in rows}
    old = [r + [None] * (12 - len(r)) for r in json.loads(path.read_text())["p"] if r[0] not in have]
    print(f"Kept {len(old)} places from the previous file because some requests failed")
    return rows + old


def facts_of(t):
    """Practical facts: opening hours, whether there is a fee, the listed charge, a phone number."""
    f = {"h": t.get("opening_hours"), "fee": t.get("fee") if t.get("fee") in ("yes", "no") else None,
         "charge": t.get("charge"), "ph": t.get("phone") or t.get("contact:phone")}
    return {k: v[:120] for k, v in f.items() if v} or None


def photo_of(t):
    """A photo volunteers attached to the place: a Commons file name, or a direct image URL."""
    c = t.get("wikimedia_commons", "")
    if c.startswith("File:"):
        return c[:200]
    i = t.get("image", "")
    if i.startswith("File:"):
        return i[:200]
    if re.match(r"^https://(upload\.wikimedia\.org|commons\.wikimedia\.org/wiki/File:)", i):
        return i[:300]
    return None


def local_cat(t):
    """Kosher and veg win over the venue type: a kosher bar is listed under kosher."""
    if re.match(r"^(yes|only)$", t.get("diet:kosher", "")) or re.search(r"jewish|kosher|israeli", t.get("cuisine", "")) \
            or (t.get("amenity") == "place_of_worship" and t.get("religion") == "jewish"):
        return "kosher"
    if re.match(r"^(yes|only)$", t.get("diet:vegan", "")) or t.get("diet:vegetarian") == "only" \
            or re.search(r"vegan|vegetarian", t.get("cuisine", "")):
        return "veg"
    if t.get("amenity") in ("nightclub", "bar"):
        return "party"
    if t.get("leisure") == "spa" or t.get("amenity") == "spa" or t.get("shop") == "massage":
        return "spa"
    if t.get("tourism") in ("hotel", "resort", "guest_house", "hostel"):
        return "hotel"
    return None


def merge_parts(rows):
    """OSM often maps one hotel or attraction as several building parts with the same name.
    Keep one row per (name, category) within 300 m: the one with the most information."""
    key = lambda r: (re.sub(r"[^\w]+", " ", r[1].lower()).strip(), r[3])
    rich = lambda r: sum(1 for x in r[6:] if x) + (r[0][0] == "n")
    kept = {}
    for r in sorted(rows, key=rich, reverse=True):
        near = kept.setdefault(key(r), [])
        if any(abs(r[4] - q[4]) < 0.0027 and abs(r[5] - q[5]) < 0.0027 for q in near):
            continue
        near.append(r)
    out = [r for v in kept.values() for r in v]
    print(f"Merged {len(rows) - len(out)} duplicate building parts")
    return out


def run(trip):
    cfg = json.loads((trip / "places.config.json").read_text())
    rows, seen, skipped = [], set(), []

    def safe(q, label):
        """One failed request shouldn't throw away the rest: skip it and report it."""
        try:
            return post(q)
        except RuntimeError as e:
            skipped.append(label)
            print(f"SKIPPED {label}: {e}", file=sys.stderr)
            return []

    def add(els, cat):
        n0 = len(rows)
        for e in els:
            t = e.get("tags", {})
            oid = e["type"][0] + str(e["id"])
            name = name_of(t)
            if re.match(r"7.?eleven$", name, re.I):  # a shop mistagged as a hotel in OSM
                continue
            if not name or oid in seen:
                continue
            lat = e.get("lat", e.get("center", {}).get("lat"))
            lon = e.get("lon", e.get("center", {}).get("lon"))
            if lat is None or lon is None:
                continue
            seen.add(oid)
            wiki = t.get("wikipedia") if str(t.get("wikipedia", "")).startswith("en:") else None
            rows.append([oid, name, t.get("name:he"), cat, round(lat, 5), round(lon, 5), desc_of(t), wiki,
                         domain(t.get("website") or t.get("contact:website")),
                         t.get("wikidata") if re.match(r"^Q\d+$", t.get("wikidata", "")) else None,
                         photo_of(t), facts_of(t)])
        return len(rows) - n0

    # One request per trip area for food, stays, spas and nightlife; the category comes from the tags.
    every = [f for fs in LOCAL.values() for f in fs]
    for a in cfg["areas"]:
        box = km_box(a)
        q = "[out:json][timeout:180];(" + "".join(f"nwr{f}[\"name\"]({box});" for f in every) + ");out center tags;"
        els = safe(q, a['name'])
        got = sum(add([e], local_cat(e.get("tags", {}))) for e in els if local_cat(e.get("tags", {})))
        print(f"area    {a['name']:10} +{got}")
        time.sleep(3)
    for cat, filters in COUNTRY.items():
        for f in filters:
            q = (f'[out:json][timeout:300];area["ISO3166-1"="{cfg["country"]}"][admin_level=2]->.c;'
                 f'nwr{f}["name"](area.c);out center tags;')
            got = add(safe(q, f[:40]), cat)
            print(f"{cat:7} {f[:60]:60} +{got}")
            time.sleep(5)

    if skipped:
        rows = keep_old(rows, trip / "places.json")
    rows = merge_parts(rows)
    if len(rows) < 200:  # something went wrong; keep the old file rather than publish a near-empty one
        raise SystemExit(f"Only {len(rows)} places came back; not writing.")
    rows.sort(key=lambda r: (r[3], r[1].lower()))
    out = {"v": 1, "cols": ["id", "name", "name_he", "cat", "lat", "lon", "desc", "wikipedia", "web", "wikidata", "photo", "facts"], "at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
           "attr": "© OpenStreetMap contributors (ODbL)", "p": rows}
    (trip / "places.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
    counts = {}
    for r in rows:
        counts[r[3]] = counts.get(r[3], 0) + 1
    print(f"Wrote {len(rows)} places: {counts}")
    if skipped:
        print(f"Skipped {len(skipped)} request(s), they will be retried next run: {skipped}")


if __name__ == "__main__":
    run(Path(sys.argv[1] if len(sys.argv) > 1 else "trips/thailand-2027"))

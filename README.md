# WanderCrew

Plan trips with your crew: one shared map, an editable day-by-day timeline with travel times, an Explore tab with photo cards, likes and trip-style votes, shared plans, a cost calculator, and English/Hebrew.

```mermaid
flowchart LR
  A[Friend opens link<br/>trips/thailand-2027/?trip=SECRET] -->|loads page| B[GitHub Pages]
  B -->|votes + plans<br/>publishable key + trip id| C[(Supabase<br/>trip_votes)]
  C -->|realtime changes| B
  B -->|lead photo + credit| D[Wikipedia / Commons]
```

## Layout

| Path | What it is |
|---|---|
| `index.html` | Home page that lists trips |
| `app/` | Shared app: `template.html`, `app.js`, `ui.he.json`, `build.py` |
| `trips/<slug>/` | One trip: `data.js` (places, routes, safety, photos), `content.he.json`, `geo.json`, `sections.py`, built `index.html` |
| `config.js` | Supabase URL + publishable key (public by design) |
| `supabase/schema.sql` | The `trip_votes` table and access rules |

## Build a trip

```bash
python3 app/build.py trips/thailand-2027
```

## Add a new trip

1. Copy `trips/thailand-2027` to `trips/<new-slug>`.
2. Replace `data.js`, `content.he.json`, `geo.json` and `sections.py` with the new trip's content.
3. Build it: `python3 app/build.py trips/<new-slug>`.
4. Add the trip to the `TRIPS` list in `index.html`.

## Share with friends

> Warning: anyone with the trip id can read and change that trip's votes. Keep the link inside the group.

1. Make a trip id:
   ```bash
   python3 -c "import secrets;print('<slug>-'+secrets.token_hex(6))"
   ```
2. Send `https://omri2003.github.io/wandercrew/trips/<slug>/?trip=<id>`.
3. Ask each friend to open **Friends** and enter their name.

## Supabase

Project `thailand-trip` (eu-central-1) holds `public.trip_votes`. To recreate it elsewhere, run `supabase/schema.sql` in the SQL Editor and put the new URL and publishable key in `config.js`. Never put the `service_role` key in this repo.

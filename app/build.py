#!/usr/bin/env python3
"""Build one trip page: python3 app/build.py trips/<slug>  ->  trips/<slug>/index.html"""
import ast, json, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
trip = (root / sys.argv[1]).resolve()
app = root / 'app'
t = (app / 'template.html').read_text()
p = ast.literal_eval((trip / 'sections.py').read_text())
strip = lambda s: s.replace('<div><h3>', '<h3>').rstrip().removesuffix('</div>')
t = (t.replace('{{rules}}', p['safety_rules']).replace('{{foodtable}}', strip(p['food_table']))
      .replace('{{foodtips}}', strip(p['food_tips'])).replace('{{feb}}', p['feb_table']).replace('{{sources}}', p['sources']))
he = json.loads((trip / 'content.he.json').read_text())
he['html']['foodtable'] = strip(he['html']['foodtable'])
he['html']['foodtips'] = strip(he['html']['foodtips'])
he['ui'] = json.loads((app / 'ui.he.json').read_text())
depth = len(trip.relative_to(root).parts)
t = (t.replace('{{CONFIG}}', '../' * depth + 'config.js').replace('{{HOME}}', '../' * depth)
      .replace('{{SLUG}}', json.dumps(trip.name))
      .replace('/*DATA*/', (trip / 'data.js').read_text()).replace('/*GEO*/', (trip / 'geo.json').read_text())
      .replace('/*HE*/', json.dumps(he, ensure_ascii=False)).replace('/*APP*/', (app / 'app.js').read_text()))
(trip / 'index.html').write_text(t)
print('built', trip / 'index.html')

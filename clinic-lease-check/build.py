"""Builds the website code (embed-*.html) and the standalone previews (index.html, ar.html)."""
import json, os
from text import S, M, H
os.chdir(os.path.dirname(os.path.abspath(__file__)))
css, js = open('tool.css').read(), open('tool.js').read()
for l, out, font, lh, gf in (('en','index','"DM Sans","Segoe UI",Arial,sans-serif','1.15','DM+Sans'), ('ar','ar','"Tajawal","DM Sans","Segoe UI",Arial,sans-serif','1.45','Tajawal')):
    d = 'rtl' if l == 'ar' else 'ltr'; (h1, sub), guide = H[l], open(f'content-{l}.html').read().strip(); J = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    e = f'''<style>
{css.replace('%FONT%', font).replace('%LH%', lh)}</style>
<div id="mclc" lang="{l}" dir="{d}">
  <div class="hero"><div class="in"><h1>{h1}</h1><p>{sub}</p></div></div>
  <div class="in">
    <div class="form" id="mclc-f"></div>
    <section class="res" id="mclc-r" tabindex="-1" hidden></section>
  </div>
  <div class="guide"><div class="in">
    {guide}
  </div></div>
</div>
<script>
{js.replace('%STRINGS%', J(S[l])).replace('%MESSAGES%', J(M)).replace('%LANG%', l)}</script>
'''
    open(f'embed-{l}.html', 'w').write(e)
    open(f'{out}.html', 'w').write(f'<!doctype html>\n<html lang="{l}" dir="{d}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>{h1} (draft)</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family={gf}:wght@400;500;700;800&display=swap"><style>body{{margin:0}}</style></head><body>\n{e}</body></html>\n')

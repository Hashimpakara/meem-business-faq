"""Builds the WordPress post content (post-*.html, block editor markup) and simple previews (preview-*.html)."""
import json, os, re
from text import S, M, TITLES, LEAD
os.chdir(os.path.dirname(os.path.abspath(__file__)))
css, js = open('tool.css').read(), open('tool.js').read()
J = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))

def tool(l):
    font, lh = ('"Tajawal","DM Sans","Segoe UI",Arial,sans-serif', '1.45') if l == 'ar' else ('"DM Sans","Segoe UI",Arial,sans-serif', '1.15')
    return f'''<!-- wp:html -->
<style>
/* This page only: hide the large banner picture so the tool is on the first screen. */
body.single-post .elementor-widget-theme-post-featured-image{{display:none}}
{css.replace('%FONT%', font).replace('%LH%', lh)}</style>
<div id="mclc" lang="{l}" dir="{'rtl' if l == 'ar' else 'ltr'}">
  <p class="lead">{LEAD[l]}</p>
  <div class="form" id="mclc-f"></div>
  <section class="res" id="mclc-r" tabindex="-1" hidden></section>
</div>
<script>
{js.replace('%STRINGS%', J(S[l])).replace('%MESSAGES%', J(M)).replace('%LANG%', l)}</script>
<!-- /wp:html -->
'''

def blocks(h):
    out = []
    for m in re.finditer(r'<(h2|h3|p|ul|ol|table)>.*?</\1>', h, re.S):
        t, x = m[1], m[0].replace('\n', '')
        if t == 'p': out.append(f'<!-- wp:paragraph -->\n{x}\n<!-- /wp:paragraph -->')
        elif t in ('h2', 'h3'):
            a = ' {"level":3}' if t == 'h3' else ''
            out.append(f'<!-- wp:heading{a} -->\n{x.replace(f"<{t}>", f"<{t} class=\"wp-block-heading\">", 1)}\n<!-- /wp:heading -->')
        elif t == 'table': out.append(f'<!-- wp:table {{"hasFixedLayout":false}} -->\n<figure class="wp-block-table">{x}</figure>\n<!-- /wp:table -->')
        else:
            a = ' {"ordered":true}' if t == 'ol' else ''
            li = ''.join(f'<!-- wp:list-item -->\n{i}\n<!-- /wp:list-item -->\n' for i in re.findall(r'<li>.*?</li>', x)).strip()
            out.append(f'<!-- wp:list{a} -->\n<{t} class="wp-block-list">{li.replace("<b>", "<strong>").replace("</b>", "</strong>")}</{t}>\n<!-- /wp:list -->')
    assert re.sub(r'\s', '', re.sub(r'<(h2|h3|p|ul|ol|table)>.*?</\1>', '', h, flags=re.S)) == '', 'content outside a block'
    return '\n\n'.join(out) + '\n'

for page in ('location', 'opening'):
    for l in ('en', 'ar'):
        body = (tool(l) + '\n' if page == 'location' else '') + blocks(open(f'content/{page}-{l}.html').read())
        open(f'post-{page}-{l}.html', 'w').write(body)
        d, f = ('rtl', 'Tajawal') if l == 'ar' else ('ltr', 'DM+Sans')
        ff = f.replace('+', ' ')
        open(f'preview-{page}-{l}.html', 'w').write(f'''<!doctype html>
<html lang="{l}" dir="{d}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>{TITLES[page][l]} (draft)</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family={f}:wght@400;500;700;800&display=swap"><style>body{{margin:0;font:17px/1.65 "{ff}",Arial,sans-serif;color:#241038}}header{{background:#241038;color:#fff;padding:26px 20px;text-align:center}}h1{{margin:0;font-size:clamp(25px,3.4vw,38px);line-height:1.3}}main{{max-width:820px;margin:26px auto;padding:0 20px}}h2{{font-size:26px;line-height:1.35;margin:36px 0 12px}}h3{{font-size:19px;margin:22px 0 6px}}a{{color:#632B9F}}figure{{margin:0 0 16px;overflow-x:auto}}table{{width:100%;border-collapse:collapse}}th,td{{text-align:start;padding:11px 10px;border:1px solid #E3D8EE;vertical-align:top}}th{{background:#FAF8FD}}li{{margin-bottom:8px}}</style></head><body>
<header><h1>{TITLES[page][l]}</h1></header><main>
{body}</main></body></html>
''')

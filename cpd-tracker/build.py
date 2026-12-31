"""Puts content-*.html under the tool in index.html and ar.html, then writes the website code (embed-*.html)."""
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
A = '  <div class="guide"><div class="in">\n'
for page, l in (('index', 'en'), ('ar', 'ar')):
    s = open(page + '.html').read()
    i = s.index(A) + len(A); j = s.index('\n  </div></div>\n</div>\n<script>', i)
    s = s[:i] + open(f'content-{l}.html').read().strip() + s[j:]
    open(page + '.html', 'w').write(s)
    a = s.index('\n', s.index('<!-- WEBSITE CODE STARTS')) + 1
    open(f'embed-{l}.html', 'w').write(s[a:s.index('<!-- WEBSITE CODE ENDS')].strip() + '\n')

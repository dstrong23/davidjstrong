"""Check deployable HTML, relative links, and local assets without network access."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re

ROOT = Path(__file__).resolve().parents[1] / 'site'
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link',
        'meta', 'param', 'source', 'track', 'wbr'}


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.ids = set()
        self.links = []
        self.headings = []
        self.main_count = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        assert tag not in {'script', 'base'}, f'Unexpected runtime dependency: {tag}'
        if tag not in VOID:
            self.stack.append(tag)
        if 'id' in attrs:
            assert attrs['id'] not in self.ids, f'Duplicate ID: {attrs["id"]}'
            self.ids.add(attrs['id'])
        if tag == 'main':
            self.main_count += 1
        if re.fullmatch('h[1-6]', tag):
            self.headings.append(int(tag[1]))
        if tag == 'img':
            assert 'alt' in attrs and 'width' in attrs and 'height' in attrs
        for key in ('href', 'src'):
            if key in attrs:
                self.links.append(attrs[key])

    def handle_endtag(self, tag):
        assert self.stack and self.stack.pop() == tag, f'Unbalanced closing tag: {tag}'


pages = {}
for path in ROOT.rglob('*.html'):
    page = Page()
    page.feed(path.read_text())
    assert not page.stack, f'Unclosed elements in {path}'
    assert page.main_count == 1 and page.headings.count(1) == 1, path
    assert page.headings[0] == 1, path
    pages[path] = page

for path, page in pages.items():
    for link in page.links:
        url = urlsplit(link)
        if url.scheme or url.netloc:
            continue
        assert not url.path.startswith('/'), f'Root-relative link breaks project hosting: {link}'
        target = (path.parent / unquote(url.path)).resolve() if url.path else path
        assert target.is_relative_to(ROOT), f'Link escapes deployed folder: {link}'
        if target.is_dir():
            target /= 'index.html'
        assert target.is_file(), f'Missing link from {path}: {link}'
        if url.fragment:
            assert target in pages and unquote(url.fragment) in pages[target].ids, link

for path in ROOT.rglob('*.css'):
    for link in re.findall(r'url\([\'"]?([^\'"\)]+)', path.read_text()):
        assert (path.parent / link).is_file(), f'Missing CSS asset: {link}'

assert {p.relative_to(ROOT).as_posix() for p in pages} == {
    'index.html', 'work/index.html', '404.html'
}, 'Unexpected published page'
print(f'Checked {len(pages)} static pages, internal links, anchors, and CSS assets.')

#!/usr/bin/env python3
"""Convert legacy blog post HTML files to Astro blog Markdown posts."""
import re
from html.parser import HTMLParser
from pathlib import Path

SRC = Path('/home/interset/mywebsite/blog/_oldposts')
DST = Path('/home/interset/mywebsite/blog/src/content/blog')

VOID = {'img', 'br', 'hr', 'meta', 'link', 'input', 'area', 'base', 'col', 'embed', 'source'}
TAG_MAP = {'h1': '##', 'h2': '##', 'h3': '###', 'h4': '####', 'h5': '#####', 'h6': '######'}


class Converter(HTMLParser):
    """Feed the FULL document. Capture <title> and the body of div.in-post-body."""

    def __init__(self):
        super().__init__()
        self.title_parts = []
        self.in_title = False
        self.body = []
        self._in_body = False
        self._depth = 0
        self._skip = 0  # >0 while inside script/style
        self._lang = ''

    # -- tag classification -------------------------------------------------
    def _class_of(self, attrs):
        return dict(attrs).get('class', '')

    # -- parser callbacks ----------------------------------------------------
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        cls = a.get('class', '')
        if tag == 'title':
            self.in_title = True
            return
        if tag in VOID:
            if self._in_body:
                self.body.append(self._void_tag(tag, a))
            return
        if not self._in_body:
            if 'in-post-body' in cls:
                self._in_body = True
                self._depth = 1
            return
        # inside body
        self._depth += 1
        if tag in ('script', 'style'):
            self._skip += 1
            return
        self.body.append(self._open(tag, a))

    def handle_startendtag(self, tag, attrs):
        if self._in_body:
            self.body.append(self._void_tag(tag, dict(attrs)))

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False
            return
        if not self._in_body:
            return
        self._depth -= 1
        if tag in ('script', 'style'):
            self._skip -= 1
        if tag == 'pre':
            self.body.append('\n```\n\n')
        if self._depth <= 0:
            self._in_body = False

    def handle_data(self, data):
        if self.in_title:
            self.title_parts.append(data)
        if self._in_body and self._skip == 0:
            self.body.append(data)

    # -- tag → markdown ------------------------------------------------------
    def _void_tag(self, tag, a):
        if tag == 'img':
            src = a.get('src', '')
            alt = a.get('alt', '')
            if src.startswith('/'):
                src = 'https://d111kc.top' + src
            return f'![{alt}]({src})'
        if tag == 'br':
            return '\n'
        return ''

    def _open(self, tag, a):
        if tag in TAG_MAP:
            return '\n\n' + TAG_MAP[tag] + ' '
        if tag == 'p':
            return '\n\n'
        if tag == 'li':
            return '\n- '
        if tag == 'blockquote':
            return '\n> '
        if tag == 'pre':
            m = re.search(r'highlight-source-(\w+)', a.get('class', ''))
            self._lang = m.group(1) if m else ''
            return '\n\n```' + self._lang + '\n'
        if tag == 'a':
            href = a.get('href', '')
            return f'[LINK({href}):'
        if tag in ('strong', 'b'):
            return '**'
        if tag in ('em', 'i'):
            return '*'
        if tag == 'code':
            return '`'
        if tag in ('td', 'th'):
            return ' | '
        if tag in ('tr', 'table'):
            return '\n'
        return ''


def convert(path: Path):
    html = path.read_text(encoding='utf-8')
    p = Converter()
    p.feed(html)
    title = re.sub(r'\s+', ' ', ''.join(p.title_parts)).strip()
    title = re.sub(r'\s*[|·-]\s*(d111kc\.top|博客|首页).*$', '', title).strip()
    title = re.sub(r'(BilibiliQQWeChatRSSGitHub)+$', '', title).strip()
    body = ''.join(p.body)
    # [LINK(href):text] -> [text](href)
    body = re.sub(r'\[LINK\((.*?)\):(.*?)\]', r'[\2](\1)', body, flags=re.S)
    body = re.sub(r'\n{3,}', '\n\n', body)
    body = re.sub(r'[ \t]+\n', '\n', body).strip()
    dm = re.search(r'20\d{2}-\d{2}-\d{2}', html)
    date = dm.group(0) if dm else '2026-01-01'
    slug = f'legacy-{path.stem}'
    fm = (
        '---\n'
        f'title: "{title}"\n'
        'description: "从旧站 d111kc.top 迁移的文章"\n'
        f'pubDate: {date}\n'
        'tags: ["legacy"]\n'
        '---\n\n'
    )
    out = DST / f'{slug}.md'
    out.write_text(fm + body + '\n', encoding='utf-8')
    print(f'{path.name} -> {out.name}  title={title!r} date={date} len={len(body)}')


for f in sorted(SRC.glob('*.html')):
    convert(f)

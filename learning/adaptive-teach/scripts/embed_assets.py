#!/usr/bin/env python3
"""Inline canonical assets at explicit markers. Standard library only; no runtime build step."""
from pathlib import Path
import argparse
import tempfile
import os

ROOT = Path(__file__).resolve().parent.parent


def embed(html: str, key: str, payload: str) -> str:
    marker = f'<!-- adaptive-teach:{key} -->'
    begin = f'<!-- adaptive-teach:{key}:begin -->'
    end = f'<!-- adaptive-teach:{key}:end -->'
    block = f'{begin}\n{payload}\n{end}'
    if html.count(marker) == 1 and begin not in html and end not in html:
        return html.replace(marker, block, 1)
    if marker not in html and html.count(begin) == html.count(end) == 1 and html.index(begin) < html.index(end):
        start = html.index(begin)
        stop = html.index(end) + len(end)
        return html[:start] + block + html[stop:]
    raise ValueError(f'Expected one {key} marker or one matching managed block; no changes written.')


def read_asset(path: Path, label: str) -> str:
    if not path.is_file():
        raise SystemExit(f'Missing {label}: {path}')
    with path.open('r', encoding='utf-8', newline='') as f:
        text = f.read()
    if not text:
        raise SystemExit(f'Empty {label}: {path}')
    return text


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('html', type=Path)
    parser.add_argument('--foundation-dir', required=True, type=Path,
                        help='html-visual-design skill directory containing assets/style.css and assets/interactions.js')
    args = parser.parse_args()
    path = args.html.resolve(strict=True)
    foundation = args.foundation_dir
    if not foundation.is_dir():
        parser.error(f'html-visual-design foundation directory not found: {foundation}')
    foundation = foundation.resolve()
    with path.open('r', encoding='utf-8', newline='') as f:
        html = f.read()
    css = read_asset(foundation / 'assets' / 'style.css', 'html-visual-design CSS')
    js = read_asset(foundation / 'assets' / 'interactions.js', 'html-visual-design JavaScript')
    extra = read_asset(ROOT / 'assets' / 'classroom.css', 'adaptive-teach classroom CSS')
    result = embed(html, 'styles', '<style id="adaptive-teach-base">\n' + css + '\n</style>\n<style id="adaptive-teach-classroom">\n' + extra + '\n</style>')
    result = embed(result, 'scripts', '<script id="adaptive-teach-shared">\n' + js + '\n</script>')
    if result != html:
        # Preserve the existing file if either marker validation or a write fails.
        mode = path.stat().st_mode & 0o777
        tmp = None
        try:
            with tempfile.NamedTemporaryFile('w', encoding='utf-8', newline='', dir=path.parent, delete=False) as f:
                tmp = Path(f.name)
                f.write(result)
            os.chmod(tmp, mode)
            os.replace(tmp, path)
        finally:
            if tmp is not None and tmp.exists():
                tmp.unlink()
    print(f'Canonical assets embedded: {path}')


if __name__ == '__main__':
    main()

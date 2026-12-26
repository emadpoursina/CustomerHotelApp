#!/usr/bin/env python3
"""Add a content version (?v=hash) to every local CSS/JS link in app/*.html.

Cloudflare and browsers cache .css and .js for hours. A changed file gets a new URL, so guests
see a deploy at once. deploy.sh runs this; it changes nothing when the assets are unchanged.

  python3 scripts/stamp-assets.py
"""
import glob
import hashlib
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THEME_URL = "/upload/themes/survey/hotel-classic/"
LINK_RE = re.compile(r'((?:src|href)=")(/[^"?]+\.(?:css|js))(?:\?v=[0-9a-f]+)?(")')


def local_path(url):
    if url.startswith(THEME_URL):
        return os.path.join(ROOT, "limesurvey", "themes", "hotel-classic", url[len(THEME_URL):])
    return os.path.join(ROOT, url.lstrip("/"))


def stamp(html):
    def link(m):
        with open(local_path(m[2]), "rb") as fh:
            version = hashlib.sha256(fh.read()).hexdigest()[:10]
        return "%s%s?v=%s%s" % (m[1], m[2], version, m[3])
    return LINK_RE.sub(link, html)


def main():
    for path in sorted(glob.glob(os.path.join(ROOT, "app", "*.html"))):
        with open(path, encoding="utf-8") as fh:
            old = fh.read()
        new = stamp(old)
        if new != old:
            with open(path, "w", encoding="utf-8") as fh:
                fh.write(new)
            print("stamped", os.path.relpath(path, ROOT))


if __name__ == "__main__":
    main()

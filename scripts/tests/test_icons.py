"""Every full-colour icon named in the app or the survey theme has a file in app/img/icons/."""
import glob
import os
import re
import unittest

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), os.pardir, os.pardir))
ICONS = os.path.join(ROOT, 'app', 'img', 'icons')
VIEWS = os.path.join(ROOT, 'limesurvey', 'themes', 'hotel-classic', 'views')


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def used_names():
    names = set()
    for path in glob.glob(os.path.join(ROOT, 'app', 'js', '*.js')):
        names |= set(re.findall(r"colorIcon\('([^']+)'\)", read(path)))
    for path in glob.glob(os.path.join(VIEWS, '**', '*.twig'), recursive=True):
        names |= set(re.findall(r"ic\.color\('([^']+)'\)", read(path)))
    services = re.search(r'var SERVICES = (\[.*\]);', read(os.path.join(ROOT, 'app', 'js', 'home.js'))).group(1)
    names |= set(re.findall(r"\['([^']+)',", services))
    categories = re.search(r'var CAT_ICON = \{(.*)\};', read(os.path.join(ROOT, 'app', 'js', 'places.js'))).group(1)
    names |= set(re.findall(r":\s*'([^']+)'", categories))
    return names


class ColorIcons(unittest.TestCase):
    def test_used_icons_match_the_icon_files(self):
        files = {os.path.basename(p)[:-4] for p in glob.glob(os.path.join(ICONS, '*.svg'))}
        self.assertEqual(used_names(), files)

    def test_licence_ships_with_the_icons(self):
        self.assertIn('MIT License', read(os.path.join(ICONS, 'LICENSE.txt')))


if __name__ == '__main__':
    unittest.main()

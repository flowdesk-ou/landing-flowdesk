from html.parser import HTMLParser
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ""
        self.meta = {}
        self.links = []
        self.h1 = []
        self.anchors = []
        self._capture_title = False
        self._capture_h1 = False
        self._capture_anchor = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "title":
            self._capture_title = True
        if tag == "meta":
            key = attrs.get("name") or attrs.get("property")
            if key:
                self.meta[key] = attrs.get("content", "")
        if tag == "link":
            self.links.append(attrs)
        if tag == "h1":
            self._capture_h1 = True
        if tag == "a":
            self._capture_anchor = {"href": attrs.get("href", ""), "text": ""}

    def handle_endtag(self, tag):
        if tag == "title":
            self._capture_title = False
        if tag == "h1":
            self._capture_h1 = False
        if tag == "a" and self._capture_anchor is not None:
            self.anchors.append(self._capture_anchor)
            self._capture_anchor = None

    def handle_data(self, data):
        if self._capture_title:
            self.title += data
        if self._capture_h1:
            self.h1.append(data)
        if self._capture_anchor is not None:
            self._capture_anchor["text"] += data


def parse_page(path):
    parser = PageParser()
    parser.feed((ROOT / path).read_text(encoding="utf-8"))
    return parser


def normalized(text):
    return re.sub(r"\s+", " ", text).strip().lower()


class SeoLandingRoutesTest(unittest.TestCase):
    def test_workshop_intent_routes_have_clear_canonical_metadata(self):
        expected = {
            "teenindusettevotte-tarkvara.html": "teenindusettevõtte tarkvara",
            "tookoja-tarkvara.html": "töökoja tarkvara",
            "remonditookoja-tarkvara.html": "remonditöökoja tarkvara",
            "tookoja-haldustarkvara.html": "töökoja haldustarkvara",
            "lao-ja-arvete-tarkvara.html": "lao ja arvete tarkvara",
        }

        for path, keyword in expected.items():
            with self.subTest(path=path):
                page_path = ROOT / path
                self.assertTrue(page_path.exists(), f"{path} must exist and be indexable")
                page = parse_page(path)
                h1 = normalized(" ".join(page.h1))
                title = normalized(page.title)
                description = normalized(page.meta.get("description", ""))
                canonical = next((link.get("href", "") for link in page.links if link.get("rel") == "canonical"), "")

                self.assertIn(keyword, title)
                self.assertIn(keyword, h1)
                self.assertIn(keyword, description)
                self.assertEqual(canonical, f"https://flowdesk.ee/{path}")
                self.assertEqual(page.meta.get("og:url"), f"https://flowdesk.ee/{path}")

    def test_homepage_links_to_each_workshop_intent_route_with_natural_anchors(self):
        homepage = parse_page("index.html")
        anchors_by_text = {normalized(anchor["text"]): anchor["href"] for anchor in homepage.anchors}

        expected_links = {
            "teenindusettevõtte tarkvara": "./teenindusettevotte-tarkvara.html",
            "töökoja tarkvara": "./tookoja-tarkvara.html",
            "remonditöökoja tarkvara": "./remonditookoja-tarkvara.html",
            "töökoja haldustarkvara": "./tookoja-haldustarkvara.html",
            "lao ja arvete tarkvara": "./lao-ja-arvete-tarkvara.html",
        }

        for anchor, href in expected_links.items():
            with self.subTest(anchor=anchor):
                self.assertEqual(anchors_by_text.get(anchor), href)

    def test_sitemap_exposes_workshop_intent_routes(self):
        sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
        for path in [
            "teenindusettevotte-tarkvara.html",
            "tookoja-tarkvara.html",
            "remonditookoja-tarkvara.html",
            "tookoja-haldustarkvara.html",
            "lao-ja-arvete-tarkvara.html",
        ]:
            with self.subTest(path=path):
                self.assertIn(f"https://flowdesk.ee/{path}", sitemap)


if __name__ == "__main__":
    unittest.main()
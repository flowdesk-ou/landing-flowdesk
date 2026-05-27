#!/usr/bin/env python3
"""Validate Flowdesk static-page JSON-LD blocks.

This smoke test is intentionally dependency-free so it can run in CI or locally
without installing a test framework.
"""
from __future__ import annotations

import json
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML_PAGES = sorted(path.name for path in ROOT.glob("*.html"))
LANDING_PAGES = [
    "tookoja-tarkvara.html",
    "remonditookoja-tarkvara.html",
    "teenindusettevotte-tarkvara.html",
    "lao-ja-arvete-tarkvara.html",
]


class JsonLdParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.in_jsonld = False
        self.current: list[str] = []
        self.blocks: list[str] = []
        self.canonical: str | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr = dict(attrs)
        if tag == "link" and attr.get("rel") == "canonical":
            self.canonical = attr.get("href")
        if tag == "script" and attr.get("type") == "application/ld+json":
            self.in_jsonld = True
            self.current = []

    def handle_data(self, data: str) -> None:
        if self.in_jsonld:
            self.current.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "script" and self.in_jsonld:
            self.blocks.append("".join(self.current).strip())
            self.in_jsonld = False


def parse_page(path: Path, *, require_blocks: bool = True) -> tuple[str | None, list[dict]]:
    parser = JsonLdParser()
    parser.feed(path.read_text(encoding="utf-8"))
    parsed = []
    for index, block in enumerate(parser.blocks, start=1):
        try:
            parsed.append(json.loads(block))
        except json.JSONDecodeError as exc:
            raise AssertionError(f"{path.name} JSON-LD block {index} is invalid: {exc}") from exc
    if require_blocks and not parsed:
        raise AssertionError(f"{path.name} has no JSON-LD blocks")
    return parser.canonical, parsed


def nodes(blocks: list[dict]) -> list[dict]:
    result: list[dict] = []
    for block in blocks:
        graph = block.get("@graph")
        if isinstance(graph, list):
            result.extend(node for node in graph if isinstance(node, dict))
        else:
            result.append(block)
    return result


def node_types(page_nodes: list[dict]) -> set[str]:
    types: set[str] = set()
    for node in page_nodes:
        raw = node.get("@type")
        if isinstance(raw, list):
            types.update(str(item) for item in raw)
        elif raw:
            types.add(str(raw))
    return types


def require(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def validate_homepage() -> None:
    canonical, blocks = parse_page(ROOT / "index.html")
    require(canonical == "https://flowdesk.ee/", "index.html canonical changed or missing")
    types = node_types(nodes(blocks))
    for expected in ["Organization", "WebSite", "SoftwareApplication", "FAQPage"]:
        require(expected in types, f"index.html missing {expected} JSON-LD")


def validate_landing_page(filename: str) -> None:
    canonical, blocks = parse_page(ROOT / filename)
    require(canonical, f"{filename} missing canonical URL")
    page_nodes = nodes(blocks)
    types = node_types(page_nodes)
    require("BreadcrumbList" in types, f"{filename} missing BreadcrumbList JSON-LD")
    require("WebPage" in types, f"{filename} missing page-specific WebPage JSON-LD")
    require(
        "SoftwareApplication" in types or "Service" in types,
        f"{filename} missing page-specific SoftwareApplication or Service JSON-LD",
    )
    require("FAQPage" not in types, f"{filename} should not add FAQPage without visible FAQ content")

    web_pages = [node for node in page_nodes if node.get("@type") == "WebPage"]
    require(len(web_pages) == 1, f"{filename} should have exactly one WebPage node")
    web_page = web_pages[0]
    require(web_page.get("url") == canonical, f"{filename} WebPage.url must match canonical exactly")
    require(web_page.get("inLanguage") == "et", f"{filename} WebPage.inLanguage must be et")
    is_part_of = web_page.get("isPartOf")
    require(
        isinstance(is_part_of, dict) and is_part_of.get("@id") == "https://flowdesk.ee/#website",
        f"{filename} WebPage must point isPartOf to Flowdesk WebSite @id",
    )

    intent_nodes = [
        node for node in page_nodes if node.get("@type") in {"SoftwareApplication", "Service"}
    ]
    require(len(intent_nodes) == 1, f"{filename} should have exactly one page-intent node")
    require(
        intent_nodes[0].get("url") == canonical,
        f"{filename} page-intent node URL must match canonical exactly",
    )


def validate_all_jsonld_parses() -> None:
    for filename in HTML_PAGES:
        parse_page(ROOT / filename, require_blocks=False)


def main() -> int:
    try:
        validate_all_jsonld_parses()
        validate_homepage()
        for filename in LANDING_PAGES:
            validate_landing_page(filename)
    except AssertionError as exc:
        print(f"JSON-LD validation failed: {exc}", file=sys.stderr)
        return 1
    print(
        f"Validated parseable JSON-LD for {len(HTML_PAGES)} HTML pages and "
        f"page-specific schema for {len(LANDING_PAGES)} SEO landing pages."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

"""
Builds src/assets/fonts/newsreader-hero.woff2: the hero name's font, cut down to the
letters of the name (CONTEXT.md §4, "Fonts").

The full Newsreader file is ~129 KB (every weight from 200 to 800 plus the optical size
axis). The hero only shows two words in weight 300, so this keeps:
  - weight pinned at 300 (the `wght` axis is removed),
  - the optical size axis (`opsz`), so the browser still picks the display cut at
    large sizes (font-optical-sizing: auto),
  - only the glyphs of the name, with their kerning,
  - the copyright and license fields (SIL Open Font License 1.1).
Result: about 4 KB, small enough to arrive with the CSS, before the first paint.

Run it again whenever the name in src/content/site.ts changes:

    pip install fonttools brotli
    python3 scripts/subset-hero-font.py            # reads firstName/lastName from site.ts
    python3 scripts/subset-hero-font.py "Any Text" # or give the text yourself

The source is the variable Newsreader from the google/fonts repository (downloaded once
to a temporary folder), or a local file given with --source.
"""

import argparse
import re
import sys
import tempfile
import urllib.request
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "src" / "content" / "site.ts"
OUT = ROOT / "src" / "assets" / "fonts" / "newsreader-hero.woff2"
SOURCE_URL = "https://github.com/google/fonts/raw/main/ofl/newsreader/Newsreader%5Bopsz,wght%5D.ttf"
WEIGHT = 300


def name_from_site() -> str:
    source = SITE.read_text(encoding="utf-8")
    parts = [re.search(rf'{key}:\s*"([^"]+)"', source) for key in ("firstName", "lastName")]
    if not all(parts):
        sys.exit(f"Could not find firstName/lastName in {SITE}; pass the text as an argument.")
    return " ".join(match.group(1) for match in parts)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("text", nargs="?", help="text the font must cover (default: the name in site.ts)")
    parser.add_argument("--source", type=Path, help="local Newsreader[opsz,wght].ttf instead of downloading it")
    args = parser.parse_args()

    text = args.text or name_from_site()
    source = args.source
    if source is None:
        source = Path(tempfile.gettempdir()) / "Newsreader[opsz,wght].ttf"
        if not source.exists():
            print(f"Downloading {SOURCE_URL}")
            urllib.request.urlretrieve(SOURCE_URL, source)

    font = instancer.instantiateVariableFont(TTFont(source), {"wght": WEIGHT})

    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["kern", "liga", "calt"]
    options.name_IDs = ["*"]  # keep copyright and license (OFL)
    options.hinting = False
    subsetter = subset.Subsetter(options)
    subsetter.populate(text=text)
    subsetter.subset(font)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    font.flavor = "woff2"
    font.save(OUT)
    axes = ", ".join(f"{a.axisTag} {a.minValue:g}-{a.maxValue:g}" for a in font["fvar"].axes)
    print(f"{OUT.relative_to(ROOT)}: {OUT.stat().st_size} bytes, {len(font.getGlyphOrder())} glyphs, "
          f"weight {WEIGHT}, axes: {axes}, text: {text!r}")


if __name__ == "__main__":
    main()

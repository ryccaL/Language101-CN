"""Build the self-contained Rongsheng page offline with Python 3.8+."""

import argparse
import base64
import json
import re
from pathlib import Path
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
CONTENT = ROOT / "content"


def read(path):
    # Universal newlines let Git users check the sources out with LF or CRLF.
    return path.read_text(encoding="utf-8")


def course_payload():
    course = json.loads(read(CONTENT / "course.json"))
    seen = set()
    with ZipFile(CONTENT / "audio.zip") as sounds:
        for group in [*course["groups"], course["bonus"]]:
            for card in group["cards"]:
                if card["id"] in seen:
                    raise ValueError(f"Duplicate card ID: {card['id']}")
                seen.add(card["id"])
                # Keep upstream file IDs. Homophones may share a recording.
                name = "audio/Speaker_{speaker}/{file}.mp3".format(**card)
                raw = sounds.read(name)
                card["audio"] = base64.b64encode(raw).decode("ascii")

    # Literal '<' must never terminate the HTML script element containing JSON.
    data = json.dumps(course, ensure_ascii=False, separators=(",", ":"))
    return data.replace("<", "\\u003c")


def build():
    fragments = {
        "__STYLES__": read(SRC / "style.css").rstrip("\n"),
        "__RIVER__": read(SRC / "river.svg").rstrip("\n"),
        "__SCRIPT__": read(SRC / "study.js"),
        "__LESSONS__": read(CONTENT / "lessons.html").rstrip("\n"),
        "__PAYLOAD__": course_payload(),
    }
    template = read(SRC / "template.html")
    for key in fragments:
        if template.count(key) != 1:
            raise ValueError(f"Expected one template placeholder: {key}")
    html = re.sub("|".join(fragments), lambda m: fragments[m[0]], template)
    # Match the published offline file byte for byte on every platform.
    return html.replace("\n", "\r\n").encode("utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("-o", "--output", type=Path, default=ROOT / "index.html")
    output = parser.parse_args().output
    page = build()
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_bytes(page)
    print(f"Built {output.name} ({len(page):,} bytes)")


if __name__ == "__main__":
    main()

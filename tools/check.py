"""Offline release checks for the first Rongsheng course."""
import json
import re
import sys
from pathlib import Path
from zipfile import ZipFile

sys.dont_write_bytecode = True
from build import ROOT, CONTENT, build


def check(value, message):
    if not value:
        raise SystemExit("Check failed: " + message)


def main():
    course = json.loads((CONTENT / "course.json").read_bytes())
    groups = course["groups"]
    check(len(groups) == 40, "expected 40 groups")
    check(all(len(g["cards"]) == 25 for g in groups), "expected 25 cards per group")
    cards = [c for g in groups for c in g["cards"]]
    check(len({c["word"] for c in cards}) == 1000, "unexpected duplicate headword")
    bonus = course["bonus"]["cards"]
    check(len(bonus) == 8, "expected eight family terms")
    check(len({c["id"] for c in cards + bonus}) == 1008, "duplicate ID")
    files = set()
    for c in cards + bonus:
        check(all(c.get(k) for k in ("word", "meaning", "ipa", "roman")), c["id"])
        check(re.fullmatch(r"[a-f0-9]{32}", c["file"]), c["id"])
        check(c["speaker"] in ("1", "2"), c["id"])
        files.add("audio/Speaker_{speaker}/{file}.mp3".format(**c))
    with ZipFile(CONTENT / "audio.zip") as z:
        check(len(z.namelist()) == len(files) and set(z.namelist()) == files, "unexpected recording files")
        check(z.testzip() is None, "audio archive integrity")
        for name in files:
            data = z.read(name)
            check(len(data) > 1000 and (data[:3] == b"ID3" or data[0] == 255), name)
    html = (ROOT / "index.html").read_bytes()
    check(html == build(), "run python tools/build.py to refresh index.html")
    check(b"CC BY-NC-SA 4.0" in html, "license missing")
    check((ROOT / "Rongsheng-Fuzhou-101.pdf").read_bytes().startswith(b"%PDF-"), "handbook")
    for name in ("README.md", "README.en.md", "NOTICE.md", "CONTRIBUTING.md"):
        for dest in re.findall(r"\]\(([^)]+)\)", (ROOT / name).read_text(encoding="utf8")):
            if not dest.startswith(("https://", "#")):
                check((ROOT / dest).exists(), dest)
    print(f"OK: {len(cards)} cards + {len(bonus)} examples, {len(files)} MP3s, reproducible HTML, PDF and local links")


if __name__ == "__main__":
    main()

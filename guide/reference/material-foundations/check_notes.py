"""Check the Material 3 reading notes in this folder.

    python3 -I design/guide/reference/material-foundations/check_notes.py [--live]

Offline (the default) it checks that:
  1. index.md lists a note for every Foundations and Styles page the task names, and lists the
     watch and XR pages as left out;
  2. every note in the folder is in index.md and every note index.md links to exists;
  3. every note is complete: frontmatter (session_id, title, source, section, read: in full,
     applies_to_desktop, guide_pages), the sections Page structure, Rules, guidance and values,
     Where Apple's guidance differs and For this system, none of them empty;
  4. every "For this system" row has an ID <slug>-NN in sequence, a verdict of adopt, adapt or
     leave, a How for every adapt, a leave reason that starts with an allowed prefix, and guide
     page ids that exist in design/guide/ia.py.
With --live it also reads the live site's own page list, https://m3.material.io/sitemap.xml, and
fails if any Foundations or Styles page it lists (outside the watch and XR pages) has no note in
index.md, or if the sitemap cannot be read.
Exit 0 when everything holds, 1 otherwise.
"""
import re
import subprocess
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
IA = HERE.parent.parent / "ia.py"

# Every page the task names, as the site's paths. Each must appear in index.md as a note's URL or
# under "Also served at" (a parent address that serves its first tab).
REQUIRED = [
    "foundations", "styles",
    "foundations/overview", "foundations/designing", "foundations/writing", "foundations/building-for-all",
    "foundations/content-design/overview", "foundations/content-design/alt-text",
    "foundations/content-design/global-writing", "foundations/content-design/notifications",
    "foundations/content-design/style-guide", "foundations/customization", "foundations/desktop",
    "foundations/design-tokens", "foundations/interaction/gestures", "foundations/interaction/inputs",
    "foundations/interaction/selection", "foundations/interaction/states",
    "foundations/layout/layout-overview", "foundations/layout/scaffold", "foundations/layout/grids-spacing",
    "foundations/layout/breakpoints", "foundations/layout/bidirectionality-rtl",
    "foundations/layout/canonical-examples", "foundations/usability", "foundations/glossary",
    "styles/color/system", "styles/color/roles", "styles/color/choosing-a-scheme", "styles/color/static",
    "styles/color/dynamic", "styles/color/advanced", "styles/color/resources", "styles/elevation",
    "styles/icons", "styles/motion/overview", "styles/motion/easing-and-duration", "styles/motion/transitions",
    "styles/shape", "styles/spacing", "styles/typography",
]
SKIPPED = ["foundations/watches", "foundations/xr"]
KEYS = ("session_id:", "title:", "source:", "section:", "read: in full", "applies_to_desktop:", "guide_pages:")
SECTIONS = ["## Page structure", "## Rules, guidance and values", "## Where Apple's guidance differs",
            "## For this system"]
PREFIXES = (
    "outside the desktop-only scope:", "dark theme only:", "Dawid's rule: cut corners",
    "Dawid's rule: no pills or fully rounded shapes", "Dawid's rule: no coloured left border as a highlight",
    "Dawid's rule: no chevrons for expand and collapse", "Dawid's rule: no cyan",
    "Dawid's rule: status always icon plus word plus colour", "Dawid's rule: no tracked all-caps labels",
)
SITE = "https://m3.material.io/"


def path_of(url):
    return url.strip().removeprefix(SITE).strip("/")


def read_index():
    """Return {note file: (url, [also served at])} and the text of the index."""
    text = (HERE / "index.md").read_text()
    rows = {}
    for line in text.splitlines():
        m = re.match(r"^\| [^|]+ \| (https://m3\.material\.io/\S*) \| \[([a-z0-9-]+\.md)\]\(\2\) \| (.*) \|$", line)
        if m:
            also = [] if m.group(3).strip() == "—" else [a.strip() for a in m.group(3).split(",")]
            rows[m.group(2)] = (m.group(1), also)
    return rows, text


def section(text, head):
    rest = text.split(head, 1)[1]
    nxt = re.search(r"^## ", rest, re.M)
    return rest[: nxt.start()] if nxt else rest


def check_note(f, ids):
    probs = []
    t = f.read_text()
    slug = f.stem
    if not t.startswith("---\n") or t.count("---") < 2:
        return ["no frontmatter"], 0
    fm = t.split("---", 2)[1]
    probs += [f"frontmatter lacks {k!r}" for k in KEYS if k not in fm]
    for head in SECTIONS:
        if head not in t:
            probs.append(f"lacks {head}")
        elif len(section(t, head).strip()) < 20:
            probs.append(f"{head} is empty")
    if "## For this system" not in t:
        return probs, 0
    n = 0
    for row in section(t, "## For this system").splitlines():
        if not row.startswith("| ") or row.startswith("| ID ") or row.startswith("|---"):
            continue
        cells = [c.strip() for c in row.strip()[1:-1].split("|")]
        if len(cells) < 5:
            probs.append(f"row has {len(cells)} cells: {row[:60]}")
            continue
        rid, verdict, how, pages = cells[0], cells[2].strip("*").lower(), "|".join(cells[3:-1]), cells[-1]
        n += 1
        if rid != f"{slug}-{n:02d}":
            probs.append(f"ID {rid}, expected {slug}-{n:02d}")
        if verdict not in ("adopt", "adapt", "leave"):
            probs.append(f"{rid}: verdict {verdict!r}")
        if verdict == "adapt" and not how:
            probs.append(f"{rid}: adapt with no How")
        if verdict == "leave" and not how.startswith(PREFIXES):
            probs.append(f"{rid}: leave reason not an allowed one: {how[:60]!r}")
        for p in re.split(r"[,;\s]+", pages.replace("`", "")):
            if p in ("-", "—") and verdict == "leave":
                continue
            if p and p not in ids:
                probs.append(f"{rid}: guide page {p!r} is not in ia.py")
    if n == 0:
        probs.append("no practices in For this system")
    return probs, n


SITEMAP = SITE + "sitemap.xml"


def live_paths():
    """(in-scope Foundations and Styles paths listed in the site's sitemap, error or None).

    The sitemap is the site's own list of its pages, served as plain XML, so reading it needs no
    page rendering (the pages themselves are drawn by script and only readable through r.jina.ai,
    whose output varies with its load)."""
    err = "no answer"
    for attempt in range(3):
        r = subprocess.run(["curl", "-sS", "-m", "60", "-w", "\n%{http_code}", SITEMAP], capture_output=True, text=True)
        body, _, code = r.stdout.rpartition("\n")
        if r.returncode == 0 and code == "200" and "<urlset" in body:
            locs = re.findall(r"<loc>https://m3\.material\.io/((?:foundations|styles)[^<]*)</loc>", body)
            return {p.strip("/") for p in locs if not p.startswith(tuple(SKIPPED))}, None
        err = f"HTTP {code}" if r.returncode == 0 else f"curl exit {r.returncode}: {r.stderr.strip()[:80]}"
        time.sleep(10 * (attempt + 1))
    return set(), f"could not read {SITEMAP}: {err}"


def main():
    ids = set(re.findall(r'\("([a-z0-9-]+)", "(?:start|foundations|blocks|components|patterns|templates)"',
                         IA.read_text()))
    rows, index_text = read_index()
    covered = {path_of(u) for u, _ in rows.values()} | {path_of(a) for _, al in rows.values() for a in al}
    probs = []

    for p in REQUIRED:
        if p not in covered and not any(c.startswith(p + "/") for c in covered):
            probs.append(f"index.md: no note for {SITE + p}")
    left_out = index_text.split("## Pages left out", 1)[1].split("\n## ", 1)[0] if "## Pages left out" in index_text else ""
    for p in SKIPPED:
        if SITE + p not in left_out:
            probs.append(f"index.md: {SITE + p} is not listed as left out")
    if "## Pages that could not be read" not in index_text:
        probs.append("index.md: no 'Pages that could not be read' section")

    files = {f.name for f in HERE.glob("*.md")} - {"index.md"}
    probs += [f"index.md links {n}, which does not exist" for n in sorted(set(rows) - files)]
    probs += [f"{n} is not listed in index.md" for n in sorted(files - set(rows))]

    total = 0
    for name in sorted(files & set(rows)):
        note_probs, n = check_note(HERE / name, ids)
        total += n
        src = re.search(r"^source: (\S+)", (HERE / name).read_text(), re.M)
        if not src or src.group(1) != rows[name][0]:
            note_probs.append("frontmatter source differs from its index.md URL")
        probs += [f"{name}: {p}" for p in note_probs]

    if "--live" in sys.argv:
        live, err = live_paths()
        if err:
            probs.append(f"live: {err}")
        missing = sorted(p for p in live if p not in covered)
        probs += [f"live: {SITE + p} is in the site's sitemap but has no note in index.md" for p in missing]
        print(f"live: {SITEMAP} lists {len(live)} Foundations and Styles pages outside the watch and XR pages; "
              f"{len(live) - len(missing)} have a note, {len(missing)} do not")

    print(f"{len(rows)} notes in index.md covering {len(covered)} URLs; {len(REQUIRED)} named pages; "
          f"{total} practices checked")
    for p in probs:
        print("FAIL", p)
    print("PASS" if not probs else f"{len(probs)} problems")
    sys.exit(1 if probs else 0)


if __name__ == "__main__":
    main()

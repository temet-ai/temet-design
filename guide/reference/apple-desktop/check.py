"""Check the apple-desktop reading notes against the four guides in the archive.

Run from the repository root: python3 -I design/guide/reference/apple-desktop/check.py

It downloads each guide's PDF from https://aresluna.org/ui-style-guides/ (kept in a cache folder and fetched again
when the archive's copy changes), reads the chapter headings from the PDF itself (its outline where it has one, its
contents pages where it has none), and fails if:
- a chapter heading of a document has no note here (a note covers a heading when its front matter lists it under
  `chapters:` and its body has a `### <heading>` line);
- a note lists a heading its document does not have, or names a document or source URL that is not one of the four;
- a note lacks its front matter, its sections (Chapter structure, Rules, What still holds, For this system) or its
  For this system table;
- a table row has an ID out of sequence, a verdict other than adopt, adapt or leave, an adapt with no How, a leave
  whose reason is neither in BRIEF.md's list of allowed reasons nor `superseded by the current HIG:` with a note that
  exists under reference/, or a guide page id not in ia.py; or front matter guide_pages differs from the table's ids;
- index.md lacks a document's URL or a link to one of the notes.
Contents pages, figure and table lists and indexes are navigation aids, not chapters, and need no note.
Needs pdftotext and qpdf on the PATH."""
import ast
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
GUIDE = os.path.dirname(os.path.dirname(HERE))
ARCHIVE = "https://aresluna.org/ui-style-guides/"
DOCS = [
    {"key": "1987", "title": "Human Interface Guidelines: The Apple Desktop Interface (1987)",
     "path": "Apple historic/Apple Human Interface Guidelines - The Apple Desktop Interface (1987).pdf",
     "contents": (5, 10)},
    {"key": "1992", "title": "Macintosh Human Interface Guidelines (1992)",
     "path": "Apple historic/Macintosh Human Interface Guidelines (1992).pdf", "contents": (1, 26)},
    {"key": "2009", "title": "Apple Human Interface Guidelines (2009)",
     "path": "Apple Mac/Apple Human Interface Guidelines (2009).pdf"},
    {"key": "2014", "title": "OS X Human Interface Guidelines (2014)",
     "path": "Apple Mac/OS X Human Interface Guidelines (2014).pdf"},
]
NAVIGATION = {"contents", "figures and tables", "tables", "index"}
FRONT = ["session_id:", "title:", "document:", "source:", "pdf_pages:", "chapters:", "read: in full", "guide_pages:"]
SECTIONS = ["## Chapter structure", "## Rules", "## What still holds", "## For this system"]
HEADER = "| ID | Practice | Verdict | How, or why left | Guide page |"
SUPERSEDED = "superseded by the current HIG:"

failures = []


def fail(msg):
    failures.append(msg)
    print("FAIL", msg)


def norm(s):
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"').replace("`", "").replace("*", "")
    return re.sub(r"\s+", " ", s).strip().lower()


def url(doc):
    return ARCHIVE + urllib.parse.quote(doc["path"])


def cache_dir():
    base = os.environ.get("XDG_CACHE_HOME") or os.path.join(os.path.expanduser("~"), ".cache")
    d = os.path.join(base, "guide-reference", "apple-desktop")
    try:
        os.makedirs(d, exist_ok=True)
        return d
    except OSError:
        return tempfile.mkdtemp(prefix="apple-desktop-")


def request(u, method="GET"):
    req = urllib.request.Request(u, method=method, headers={"User-Agent": "guide-check"})
    last = None
    for attempt in range(3):
        try:
            return urllib.request.urlopen(req, timeout=120)
        except Exception as e:  # network or HTTP error: retry, then report it
            last = e
            time.sleep(1 + attempt)
    raise RuntimeError(f"{u}: {last}")


def fetch(doc):
    """The PDF from the archive, re-downloaded when the archive's size or date for it differs from the cached copy."""
    u = url(doc)
    folder = os.path.join(cache_dir(), doc["key"])
    os.makedirs(folder, exist_ok=True)
    pdf, stamp = os.path.join(folder, "doc.pdf"), os.path.join(folder, "stamp.json")
    with request(u, "HEAD") as r:
        live = {"length": r.headers.get("Content-Length"), "modified": r.headers.get("Last-Modified")}
    if os.path.exists(pdf) and os.path.exists(stamp) and json.load(open(stamp)) == live:
        return pdf, "cached, unchanged on the archive"
    with request(u) as r, open(pdf + ".part", "wb") as f:
        while True:
            block = r.read(1 << 20)
            if not block:
                break
            f.write(block)
    os.replace(pdf + ".part", pdf)
    json.dump(live, open(stamp, "w"))
    return pdf, "downloaded"


def pages(pdf):
    out = subprocess.run(["pdfinfo", pdf], capture_output=True, text=True, check=True).stdout
    return int(re.search(r"^Pages:\s+(\d+)", out, re.M).group(1))


def outline_headings(pdf):
    """Chapter headings from the PDF outline: top-level entries, with each Part replaced by its chapters."""
    raw = subprocess.run(["qpdf", "--json", "--json-key=outlines", pdf], capture_output=True, text=True).stdout
    items = json.loads(raw).get("outlines", [])
    if len(items) == 1 and items[0].get("kids"):
        items = items[0]["kids"]  # the document's own title wraps everything
    out = []
    for it in items:
        title = it.get("title", "").strip()
        if norm(title) in NAVIGATION:
            continue
        if re.match(r"Part [IVX]+:", title):
            out += [k.get("title", "").strip() for k in it.get("kids", [])]
        else:
            out.append(title)
    return out


def contents_headings(pdf, first, last):
    """Chapter headings from the contents pages of a book with no outline."""
    text = subprocess.run(["pdftotext", "-layout", "-f", str(first), "-l", str(last), pdf, "-"],
                          capture_output=True, text=True, check=True).stdout
    lines = text.splitlines()
    num = r"(?:[0-9]+|[xvil]+)"
    labelled = re.compile(rf"^\s*(Chapter\s+\d+|Appendix\s+[A-Z]|Preface)\s{{2,}}(.+?)\s+{num}\s*$")
    bare = re.compile(rf"^\s*(Foreword|Glossary|Index)\s+{num}\s*$")
    seen, out = set(), []
    for i, line in enumerate(lines):
        m = labelled.match(line)
        if m:
            label, title = re.sub(r"\s+", " ", m.group(1)), m.group(2).strip()
            prev = lines[i - 1] if i else ""
            # a title too long for one line wraps upward: "Human Interface Design and the" / "Chapter 3 Development ..."
            if prev.strip() and prev.startswith("    ") and not re.search(rf"\s{num}\s*$", prev) \
                    and not labelled.match(prev):
                title = prev.strip() + " " + title
            key = label if label != "Preface" else "Preface"
        else:
            m = bare.match(line)
            if not m:
                continue
            key = title = m.group(1)
        if key in seen:
            continue
        seen.add(key)
        if norm(title) not in NAVIGATION:
            out.append(re.sub(r"\s+", " ", title))
    return out


def parse_note(path):
    text = open(path, encoding="utf-8").read()
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None, text
    front = m.group(1)
    fields = {}
    for key in ["title", "document", "source", "pdf_pages", "read"]:
        f = re.search(rf"^{key}:\s*(.+)$", front, re.M)
        fields[key] = f.group(1).strip().strip('"') if f else None
    for key in ["chapters", "guide_pages"]:
        f = re.search(rf"^{key}:\s*\[(.*?)\]\s*$", front, re.M | re.S)
        fields[key] = [c.strip().strip('"').strip("'") for c in f.group(1).split(",") if c.strip()] if f else None
    fields["front"] = front
    return fields, text[m.end():]


def cells(line):
    return [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", line.strip().strip("|"))]


def reasons():
    """BRIEF.md's allowed reasons for `no`, which a leave must start with (or the superseded form)."""
    brief = open(os.path.join(GUIDE, "BRIEF.md"), encoding="utf-8").read()
    if "The only reasons for `no`:" not in brief:
        fail("BRIEF.md has no list headed 'The only reasons for `no`:'")
        return []
    block = brief.split("The only reasons for `no`:", 1)[1].split("\n## ", 1)[0]
    return re.findall(r"^- `([^`]+)`", block, re.M)


def ia_ids():
    src = open(os.path.join(GUIDE, "ia.py"), encoding="utf-8").read()
    m = re.search(r"^IA\s*=\s*(\[.*?^\])", src, re.S | re.M)
    return {row[0] for row in ast.literal_eval(m.group(1))}


def check_table(name, body, allowed, ids, guide_pages):
    stem = name[:-3]
    sec = body.split("## For this system", 1)
    if len(sec) < 2:
        return 0
    lines = [l for l in sec[1].splitlines() if l.strip().startswith("|")]
    if not lines or norm(lines[0]) != norm(HEADER):
        fail(f"{name}: For this system table header is not {HEADER}")
        return 0
    rows, used = 0, set()
    for n, line in enumerate(lines[2:], 1):
        c = cells(line)
        if len(c) != 5:
            fail(f"{name}: row {n} has {len(c)} cells, not 5: {line[:80]}")
            continue
        rid, practice, verdict, how, page = c
        want = f"{stem}-{n:02d}" if n < 100 else f"{stem}-{n:03d}"
        if rid != want:
            fail(f"{name}: row {n} has ID {rid}, expected {want}")
        if not practice:
            fail(f"{name}: {rid} has no practice")
        if verdict not in ("adopt", "adapt", "leave"):
            fail(f"{name}: {rid} verdict {verdict!r} is not adopt, adapt or leave")
        if verdict == "adapt" and not how:
            fail(f"{name}: {rid} is adapt with no How")
        if verdict == "leave":
            h = norm(how)
            if h.startswith(norm(SUPERSEDED)):
                refs = re.findall(r"reference/[\w./-]+?\.md", how.split(";", 1)[0])
                if not refs:
                    fail(f"{name}: {rid} is superseded by the current HIG but names no note under reference/")
                for ref in refs:
                    if not os.path.isfile(os.path.join(GUIDE, ref)):
                        fail(f"{name}: {rid} is superseded by {ref}, which does not exist")
            elif not any(h.startswith(norm(a)) and not h[len(norm(a)):len(norm(a)) + 1].isalnum() for a in allowed):
                fail(f"{name}: {rid} leave reason {how[:60]!r} does not start with an allowed reason")
        # a practice the guide leaves may have no owning page: "-"
        pids = [p.strip() for p in page.split(",") if p.strip() and not (verdict == "leave" and p.strip() == "-")]
        if not pids and verdict != "leave":
            fail(f"{name}: {rid} names no guide page")
        for p in pids:
            if p not in ids:
                fail(f"{name}: {rid} names guide page {p!r}, not in ia.py")
        used.update(pids)
        rows += 1
    if guide_pages is not None and set(guide_pages) != used:
        fail(f"{name}: guide_pages in front matter differs from the table's ids "
             f"(only in front matter: {sorted(set(guide_pages) - used)}, only in table: {sorted(used - set(guide_pages))})")
    return rows


def main():
    allowed = reasons()
    ids = ia_ids()
    titles = {d["title"]: d for d in DOCS}
    notes = {}
    for name in sorted(os.listdir(HERE)):
        if not name.endswith(".md") or name == "index.md":
            continue
        fields, body = parse_note(os.path.join(HERE, name))
        if fields is None:
            fail(f"{name}: no front matter")
            continue
        for key in FRONT:
            if key not in fields["front"]:
                fail(f"{name}: front matter lacks {key}")
        doc = titles.get(fields["document"])
        if not doc:
            fail(f"{name}: document {fields['document']!r} is not one of the four guides")
            continue
        if fields["source"] != url(doc):
            fail(f"{name}: source is not {url(doc)}")
        for s in SECTIONS:
            if not re.search(rf"^{re.escape(s)}\s*$", body, re.M):
                fail(f"{name}: lacks section {s}")
        rows = check_table(name, body, allowed, ids, fields["guide_pages"])
        if rows == 0:
            fail(f"{name}: For this system has no rows")
        heads = {norm(h) for h in re.findall(r"^### (.+?)\s*$", body, re.M)}
        notes[name] = {"doc": doc["key"], "chapters": fields["chapters"] or [], "heads": heads, "rows": rows}

    index = open(os.path.join(HERE, "index.md"), encoding="utf-8").read() if os.path.exists(
        os.path.join(HERE, "index.md")) else ""
    if not index:
        fail("index.md is missing")
    for name in notes:
        if f"({name})" not in index:
            fail(f"index.md does not link {name}")

    for doc in DOCS:
        try:
            pdf, how = fetch(doc)
        except Exception as e:
            fail(f"{doc['title']}: could not read {url(doc)}: {e}")
            continue
        if doc.get("contents"):
            heads = contents_headings(pdf, *doc["contents"])
        else:
            heads = outline_headings(pdf)
        if not heads:
            fail(f"{doc['title']}: found no chapter headings in the PDF")
            continue
        if url(doc) not in index:
            fail(f"index.md does not give {url(doc)}")
        mine = {n: v for n, v in notes.items() if v["doc"] == doc["key"]}
        real = {norm(h) for h in heads}
        for n, v in mine.items():
            for c in v["chapters"]:
                if norm(c) not in real:
                    fail(f"{n}: lists chapter {c!r}, which {doc['key']} does not have")
        missing = []
        for h in heads:
            covering = [n for n, v in mine.items()
                        if norm(h) in {norm(c) for c in v["chapters"]} and norm(h) in v["heads"]]
            if not covering:
                missing.append(h)
                fail(f"{doc['key']}: chapter {h!r} has no note (none lists it under chapters: with a ### heading)")
        rows = sum(v["rows"] for v in mine.values())
        print(f"{doc['key']}: {pages(pdf)} PDF pages ({how}), {len(heads)} chapter headings, "
              f"{len(heads) - len(missing)} with a note; {len(mine)} notes, {rows} practices")

    if failures:
        print(f"\n{len(failures)} failure(s)")
        sys.exit(1)
    print("\nOK: every chapter heading of the four guides has a note, and every note is well formed")


if __name__ == "__main__":
    main()

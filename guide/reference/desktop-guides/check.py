"""Check the desktop-guide reading notes against the live sources.

Run from the repository root:

    python3 -I design/guide/reference/desktop-guides/check.py              # notes, index, live contents
    python3 -I design/guide/reference/desktop-guides/check.py --pdf-text   # also download each PDF and read its headings

For each of the seven documents it confirms that every chapter heading has a note:

- HTML guides (GNOME HIG 3.0, the current GNOME HIG, Java Look and Feel 2nd edition): it fetches the live contents
  page, lists its chapter-level entries, and fails if any entry is not a chapter heading below, or a heading below is
  neither in the live contents nor one of the document's extra pages (which it fetches to prove they exist).
- PDF guides (NeXTSTEP 1993, Windows 1995, Windows 1999, Office 2007 guidelines): it asks the archive for each PDF and
  fails unless it is served as a PDF of the size that was read. With --pdf-text it downloads each PDF to a temporary
  folder, extracts its text with pdftotext, and fails if a heading below is not in the text, or if the text's running
  heads name a chapter number or appendix letter that has no heading below.

Then, for every chapter heading, exactly one note must list it under `chapters:` in its front matter, and every note
must have: complete front matter with `read: in full`; the sections What it covers, Principles, Rules and values (with
at least one ### section) and For this system; and a For this system table whose rows have five cells, IDs in sequence
with no gaps, a verdict of adopt, adapt or leave, a How for every adapt, a leave reason from BRIEF.md's allowed list or
`Apple says otherwise` citing an Apple note that exists under reference/, and guide page ids that are in ia.py.
index.md must give each document's URL and link every note. Nothing from the sources is stored here: they are read
live on each run."""
import ast
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
REF = os.path.dirname(HERE)
GUIDE = os.path.dirname(REF)
UA = {"User-Agent": "Mozilla/5.0 (guide-check)"}
ARCHIVE = "https://aresluna.org/ui-style-guides/"

DOCS = [
    {
        "slug": "nextstep-1993", "kind": "pdf", "size": 323068083,
        "title": "NeXTSTEP User Interface Guidelines (1993)",
        "url": ARCHIVE + "NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf",
        "chapters": ["Introduction", "Chapter 1: A Visual Guide to the User Interface", "Chapter 2: Design Philosophy",
                     "Chapter 3: User Actions: The Keyboard and Mouse",
                     "Chapter 4: The Window Interface to Applications", "Chapter 5: Panels", "Chapter 6: Menus",
                     "Chapter 7: Controls", "Chapter 8: The Interface to the File System", "Glossary", "Index"],
    },
    {
        "slug": "windows-1995", "kind": "pdf", "size": 317162883,
        "title": "The Windows Interface Guidelines for Software Design (1995)",
        "url": ARCHIVE + "Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf",
        "chapters": ["Introduction", "Chapter 1 Design Principles and Methodology", "Chapter 2 Basic Concepts",
                     "Chapter 3 The Windows Environment", "Chapter 4 Input Basics",
                     "Chapter 5 General Interaction Techniques", "Chapter 6 Windows",
                     "Chapter 7 Menus, Controls, and Toolbars", "Chapter 8 Secondary Windows",
                     "Chapter 9 Window Management", "Chapter 10 Integrating with the System",
                     "Chapter 11 Working with OLE Embedded and OLE Linked Objects", "Chapter 12 User Assistance",
                     "Chapter 13 Visual Design", "Chapter 14 Special Design Considerations",
                     "Appendix A Mouse Interface Summary", "Appendix B Keyboard Interface Summary",
                     "Appendix C Guidelines Summary", "Appendix D Supporting Specific Versions of Windows",
                     "Appendix E International Word Lists", "Glossary", "Bibliography", "Index"],
    },
    {
        "slug": "windows-1999", "kind": "pdf", "size": 285397015,
        "title": "Microsoft Windows User Experience: Official Guidelines for User Interface Developers and Designers (1999)",
        "url": ARCHIVE + "Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User"
                         "%20Interface%20Developers%20and%20Designers%20(1999).pdf",
        "chapters": ["Foreword", "Introduction", "Chapter 1 Getting Started",
                     "Chapter 2 Design Principles and Methodology", "Chapter 3 Basic Concepts",
                     "Chapter 4 The Windows Environment", "Chapter 5 Input Basics",
                     "Chapter 6 General Interaction Techniques", "Chapter 7 Windows",
                     "Chapter 8 Menus, Controls, and Toolbars", "Chapter 9 Secondary Windows",
                     "Chapter 10 Window Management", "Chapter 11 Integrating with the System",
                     "Chapter 12 Working with OLE Embedded and Linked Objects", "Chapter 13 User Assistance",
                     "Chapter 14 Visual Design", "Chapter 15 Special Design Considerations",
                     "Appendix A Mouse Interface Summary", "Appendix B Keyboard Interface Summary", "Glossary",
                     "Bibliography", "Index"],
    },
    {
        "slug": "office-2006", "kind": "pdf", "size": 4854707,
        "title": "2007 Microsoft Office System User Interface Design Guidelines (2006)",
        "url": ARCHIVE + "Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design"
                         "%20Guidelines%20(2006).pdf",
        "chapters": ["Introduction", "Application Menu (Required)", "Ribbon (Required)", "Tabs (Required)",
                     "Groups (Required)", "Controls (Required)", "Ribbon Resizing (Required)",
                     "Quick Access Toolbar (Required)", "Visual Appearance (Required)", "Keyboard Access (Required)",
                     "Contextual Tabs (Optional)", "Galleries (Optional)", "Mini Toolbar (Optional)",
                     "ScreenTips (Optional)"],
    },
    {
        "slug": "gnome-3-0", "kind": "gnome-3-0",
        "title": "GNOME Human Interface Guidelines 3.0 (2014)",
        "url": ARCHIVE + "GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html",
        "chapters": ["What's new?", "Introduction", "Applicability to GNOME 3", "Usability Principles",
                     "Desktop Integration", "Windows", "Menus", "Toolbars", "Controls", "Feedback", "Visual Design",
                     "Icons", "User Input", "Language", "Checklists", "Credit", "Bibliography", "General Design",
                     "Graphical Design", "Usability", "GConf Keys", "About This Document"],
        # read and noted as chapters of their own, though the contents list them inside another entry or not at all
        "extra": {"GConf Keys": "gconf-keys.html", "About This Document": "index-info.html"},
    },
    {
        "slug": "gnome-current", "kind": "gnome-current",
        "title": "GNOME Human Interface Guidelines (current)",
        "url": "https://developer.gnome.org/hig/",
        "chapters": [
            "GNOME Human Interface Guidelines (index)", "Design Principles (principles)",
            "Tools & Resources (resources)", "Guidelines (guidelines)", "App Naming (guidelines/app-naming)",
            "App Icons (guidelines/app-icons)", "Pointer & Touch (guidelines/pointer-touch)",
            "Keyboard (guidelines/keyboard)", "UI Icons (guidelines/ui-icons)", "UI Styling (guidelines/ui-styling)",
            "Writing Style (guidelines/writing-style)", "Typography (guidelines/typography)",
            "Navigation (guidelines/navigation)", "Scaling & Adaptiveness (guidelines/adaptive)",
            "Accessibility (guidelines/accessibility)", "Patterns (patterns)", "Containers (patterns/containers)",
            "Windows (patterns/containers/windows)", "Header Bars (patterns/containers/header-bars)",
            "Popovers (patterns/containers/popovers)", "Utility Panes (patterns/containers/utility-panes)",
            "Boxed Lists (patterns/containers/boxed-lists)", "Grid Views (patterns/containers/grid-views)",
            "List & Column Views (patterns/containers/list-column-views)",
            "Selection & Edit Modes (patterns/containers/selection-mode)", "Navigation (patterns/nav)",
            "Browsing (patterns/nav/browsing)", "View Switchers (patterns/nav/view-switchers)",
            "Tabs (patterns/nav/tabs)", "Sidebars (patterns/nav/sidebars)", "Search (patterns/nav/search)",
            "Controls (patterns/controls)", "Buttons (patterns/controls/buttons)", "Menus (patterns/controls/menus)",
            "Switches (patterns/controls/switches)", "Text Fields (patterns/controls/text-fields)",
            "Checkboxes (patterns/controls/checkboxes)", "Radio Buttons (patterns/controls/radio-buttons)",
            "Drop-Down Lists (patterns/controls/drop-downs)", "Sliders (patterns/controls/sliders)",
            "Spin Buttons (patterns/controls/spin-buttons)", "Overlaid Controls (patterns/controls/overlaid)",
            "Feedback (patterns/feedback)", "Notifications (patterns/feedback/notifications)",
            "Toasts (patterns/feedback/toasts)", "Banners (patterns/feedback/banners)",
            "Progress Bars (patterns/feedback/progress-bars)", "Spinners (patterns/feedback/spinners)",
            "Dialogs (patterns/feedback/dialogs)", "Placeholder Pages (patterns/feedback/placeholders)",
            "Tooltips (patterns/feedback/tooltips)", "Reference (reference)",
            "Standard Keyboard Shortcuts (reference/keyboard)", "Palette (reference/palette)",
            "Backgrounds (reference/backgrounds)"],
        "extra": {"GNOME Human Interface Guidelines (index)": "index.html"},
    },
    {
        "slug": "java-2001", "kind": "java-2001",
        "title": "Java Look and Feel Design Guidelines, second edition (2001)",
        "url": ARCHIVE + "Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html",
        "chapters": ["Foreword by James Gosling", "Preface", "Overview", "The Java Look and Feel",
                     "The Java Foundation Classes", "Fundamental Java Application Design", "Design Considerations",
                     "Visual Design", "Application Graphics", "Behavior",
                     "The Components of the Java Foundation Classes", "Windows and Panes",
                     "Dialog Boxes and Alert Boxes", "Menus and Toolbars", "Basic Controls", "Text Components",
                     "Selectable Lists, Tables, and Tree Components", "Backmatter",
                     "Keyboard Shortcuts, Mnemonics, and Other Keyboard Operations", "Graphics Repository",
                     "Localization Word Lists", "Switching Look and Feel Designs", "Glossary", "Colophon",
                     "Copyright"],
    },
]

FRONT = ["session_id:", "title:", "document:", "chapters:", "source:", "pages:", "read: in full"]
SECTIONS = ["## What it covers", "## Principles", "## Rules and values", "## For this system"]
TABLE_HEAD = "| ID | Practice | Verdict | How, or why left | Guide page |"
APPLE = "Apple says otherwise"

failures = []


def fail(msg):
    failures.append(msg)
    print("FAIL", msg)


def norm(s):
    return re.sub(r"\s+", " ", s.replace(" ", " ")).strip()


def letters(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def get(url, method="GET", headers=None, binary=False):
    last = None
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, method=method, headers={**UA, **(headers or {})})
            with urllib.request.urlopen(req, timeout=60) as r:
                body = r.read() if method == "GET" else b""
                return r, (body if binary else body.decode("utf-8", "replace"))
        except Exception as e:  # network or HTTP error: retry, then report it
            last = e
            time.sleep(1 + attempt)
    raise RuntimeError(f"{url}: {last}")


def html_text(s):
    import html as h
    return norm(h.unescape(re.sub(r"<[^>]+>", " ", s)))


def live_toc(doc):
    """The chapter-level entries of an HTML guide's live contents page."""
    base = doc["url"].rsplit("/", 1)[0] + "/"
    if doc["kind"] == "gnome-3-0":
        _, page = get(doc["url"])
        rows = re.findall(r'<span class="label">([^<]*)</span>\s*<a class="xref" href="[^"]+" title="([^"]*)"', page)
        return [html_text(t) for lab, t in rows if re.fullmatch(r"\s*(\d+\.|[A-Z]\.)?\s*", lab)]
    if doc["kind"] == "gnome-current":
        _, page = get(doc["url"])
        start = page.find("sidebar-tree")
        tree = page[start:page.find("</aside>", start)]  # the sidebar only, not the links in the page's body
        rows = re.findall(r'<a class="reference internal" href="([^"#]+)\.html">(.*?)</a>', tree, re.S)
        return [f"{html_text(t)} ({href})" for href, t in rows]
    if doc["kind"] == "java-2001":
        _, page = get(base + "HIGTOC.html")
        rows = re.findall(r'<a[^>]*href="([^"#]+)"[^>]*>(.*?)</a>', page, re.S | re.I)
        out = []
        for href, t in rows:
            if re.fullmatch(r"(HIG\.(Part\d+|[A-Za-z]+)|Appendix\.[A-Z])\.html", href) and html_text(t) not in out:
                out.append(html_text(t))
        return out
    raise ValueError(doc["kind"])


def check_live(doc, pdf_text):
    heads = [norm(c) for c in doc["chapters"]]
    if doc["kind"] == "pdf":
        r, _ = get(doc["url"], method="HEAD")
        size, ctype = int(r.headers.get("Content-Length", "0")), r.headers.get("Content-Type", "")
        if "pdf" not in ctype or size != doc["size"]:
            fail(f"{doc['slug']}: the archive serves {ctype or 'nothing'} of {size} bytes, not the {doc['size']}-byte PDF read")
        else:
            print(f"{doc['slug']}: live PDF, {size} bytes, as read")
        if pdf_text:
            check_pdf_text(doc)
        return
    toc = [norm(t) for t in live_toc(doc)]
    if not toc:
        fail(f"{doc['slug']}: the live contents page lists no chapters")
    for t in toc:
        if t not in heads:
            fail(f"{doc['slug']}: live chapter '{t}' has no heading in check.py, so no note covers it")
    if any(t not in heads for t in toc):
        return
    base = doc["url"].rsplit("/", 1)[0] + "/"
    for h in heads:
        if h in toc:
            continue
        extra = doc.get("extra", {}).get(h)
        if not extra:
            fail(f"{doc['slug']}: heading '{h}' is not in the live contents")
            continue
        get(base + extra if doc["kind"] != "gnome-current" else doc["url"] + extra)
    print(f"{doc['slug']}: live contents list {len(toc)} chapters, all with headings; {len(heads)} headings in all")


def check_pdf_text(doc):
    if not shutil.which("pdftotext"):
        fail("pdftotext is not installed, so --pdf-text cannot read the PDFs")
        return
    with tempfile.TemporaryDirectory() as tmp:
        pdf = os.path.join(tmp, "doc.pdf")
        with urllib.request.urlopen(urllib.request.Request(doc["url"], headers=UA), timeout=600) as r, open(pdf, "wb") as f:
            shutil.copyfileobj(r, f, 1 << 20)
        text = subprocess.run(["pdftotext", pdf, "-"], capture_output=True, text=True).stdout
    flat = letters(text)
    for h in doc["chapters"]:
        core = re.sub(r"^(chapter \d+:?|appendix [a-z])\s*", "", h.lower())
        if letters(core) not in flat:
            fail(f"{doc['slug']}: heading '{h}' is not in the PDF's text")
    # running heads repeat a chapter's number on every page of it: a number seen 3 times is a chapter
    nums = {int(n) for n in re.findall(r"\bchapter\s*(\d{1,2})\b", text, re.I)
            if len(re.findall(rf"\bchapter\s*{n}\b", text, re.I)) >= 3}
    ours = {int(m.group(1)) for m in (re.match(r"Chapter (\d+)", h) for h in doc["chapters"]) if m}
    apps_seen = {a.upper() for a in re.findall(r"\bappendix\s+([A-F])\b", text, re.I)}
    apps_ours = {m.group(1) for m in (re.match(r"Appendix ([A-Z])\b", h) for h in doc["chapters"]) if m}
    for n in sorted(nums - ours):
        fail(f"{doc['slug']}: the PDF has a Chapter {n} with no heading here")
    for a in sorted(apps_seen - apps_ours):
        fail(f"{doc['slug']}: the PDF names an Appendix {a} with no heading here")
    print(f"{doc['slug']}: PDF text holds all {len(doc['chapters'])} headings; chapters {sorted(nums)}, "
          f"appendixes {sorted(apps_seen)}")


def reasons():
    brief = open(os.path.join(GUIDE, "BRIEF.md")).read()
    block = brief.split("The only reasons for `no`:", 1)[1].split("\n## ", 1)[0]
    listed = re.findall(r"^- `([^`]+)`", block, re.M)
    if not listed:
        fail("BRIEF.md lists no allowed reasons")
    return listed + [APPLE]


def page_ids():
    src = open(os.path.join(GUIDE, "ia.py")).read()
    tree = ast.parse(src)
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(getattr(t, "id", "") == "IA" for t in node.targets):
            return {row[0] for row in ast.literal_eval(node.value)}
    return set(re.findall(r'^\s*\(\s*"([a-z0-9-]+)"', src, re.M))


def cells(row):
    parts = re.split(r"(?<!\\)\|", row.strip())
    return [p.strip() for p in parts[1:-1]]


def front_matter(text):
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None, {}
    fm = m.group(1)
    chapters = []
    block = re.search(r"^chapters:\n((?:\s+- .*\n?)+)", fm + "\n", re.M)
    if block:
        chapters = [norm(re.sub(r'^\s+- ', "", l).strip().strip('"').strip("'"))
                    for l in block.group(1).splitlines() if l.strip()]
    fields = dict(re.findall(r"^([a-z_]+):\s*(.*)$", fm, re.M))
    fields["chapters"] = chapters
    return fm, fields


def check_note(path, docs, allowed, ids):
    name = os.path.basename(path)
    text = open(path).read()
    fm, f = front_matter(text)
    if fm is None:
        fail(f"{name}: no front matter")
        return []
    for key in FRONT:
        if key not in fm:
            fail(f"{name}: front matter lacks '{key}'")
    doc = docs.get(f.get("document", ""))
    if not doc:
        fail(f"{name}: document '{f.get('document')}' is not one of {sorted(docs)}")
        return []
    if f.get("source", "").strip() != doc["url"]:
        fail(f"{name}: source is not {doc['url']}")
    if not name.startswith(doc["slug"]):
        fail(f"{name}: file name does not start with its document slug {doc['slug']}")
    pos = [text.find("\n" + s + "\n") for s in SECTIONS]
    for s, p in zip(SECTIONS, pos):
        if p < 0:
            fail(f"{name}: lacks the section '{s}'")
    if all(p >= 0 for p in pos):
        if pos != sorted(pos):
            fail(f"{name}: sections are out of order")
        rules = text[pos[2]:pos[3]]
        if not re.search(r"^### \S", rules, re.M):
            fail(f"{name}: Rules and values has no ### section")
        table = text[pos[3]:]
        lines = [l for l in table.splitlines() if l.startswith("|")]
        if not lines or lines[0].strip() != TABLE_HEAD:
            fail(f"{name}: For this system table header is not '{TABLE_HEAD}'")
        rows = lines[2:]
        if not rows:
            fail(f"{name}: For this system table has no rows")
        prefix, n = None, 0
        for row in rows:
            c = cells(row)
            if len(c) != 5:
                fail(f"{name}: row has {len(c)} cells, not 5: {row[:80]}")
                continue
            rid, practice, verdict, how, pages = c
            m = re.fullmatch(r"([a-z0-9]+-[a-z0-9]+)-(\d+)", rid)
            if not m:
                fail(f"{name}: bad ID '{rid}'")
                continue
            if prefix is None:
                prefix = m.group(1)
            n += 1
            if m.group(1) != prefix or int(m.group(2)) != n:
                fail(f"{name}: ID '{rid}' out of sequence (expected {prefix}-{n:02d})")
                n = int(m.group(2))
            if not practice:
                fail(f"{name}: {rid} has no practice")
            if verdict not in ("adopt", "adapt", "leave"):
                fail(f"{name}: {rid} verdict '{verdict}' is not adopt, adapt or leave")
            if verdict == "adapt" and not how:
                fail(f"{name}: {rid} is adapt with no How")
            if verdict == "leave":
                reason = next((r for r in allowed if how.startswith(r)), None)
                if not reason:
                    fail(f"{name}: {rid} leave reason is not an allowed one: '{how[:70]}'")
                elif reason == APPLE:
                    cited = re.findall(r"reference/[A-Za-z0-9_./-]+?\.md", how)
                    if not cited:
                        fail(f"{name}: {rid} says Apple says otherwise but cites no Apple note")
                    for p in cited:
                        if not re.match(r"reference/(apple-foundations|apple-desktop|components|patterns)/", p):
                            fail(f"{name}: {rid} cites {p}, which is not an Apple note")
                        elif not os.path.exists(os.path.join(GUIDE, p)):
                            fail(f"{name}: {rid} cites {p}, which does not exist")
            for pid in [p.strip() for p in pages.split(",")]:
                if pid != "-" and pid not in ids:
                    fail(f"{name}: {rid} guide page '{pid}' is not in ia.py")
    return [(doc["slug"], c) for c in f["chapters"]]


def main():
    pdf_text = "--pdf-text" in sys.argv
    offline = "--offline" in sys.argv
    docs = {d["slug"]: d for d in DOCS}
    allowed, ids = reasons(), page_ids()
    notes = sorted(p for p in os.listdir(HERE) if p.endswith(".md") and p != "index.md")
    covered = {}
    for name in notes:
        for slug, ch in check_note(os.path.join(HERE, name), docs, allowed, ids):
            if ch not in [norm(c) for c in docs[slug]["chapters"]]:
                fail(f"{name}: '{ch}' is not a chapter heading of {slug}")
            if (slug, ch) in covered:
                fail(f"{name}: '{ch}' is also covered by {covered[(slug, ch)]}")
            covered.setdefault((slug, ch), name)
    for d in DOCS:
        missing = [c for c in d["chapters"] if (d["slug"], norm(c)) not in covered]
        for c in missing:
            fail(f"{d['slug']}: chapter '{c}' has no note")
        print(f"{d['slug']}: {len(d['chapters']) - len(missing)} of {len(d['chapters'])} chapter headings have a note")
    index = open(os.path.join(HERE, "index.md")).read() if os.path.exists(os.path.join(HERE, "index.md")) else ""
    if not index:
        fail("index.md is missing")
    for d in DOCS:
        if d["url"] not in index:
            fail(f"index.md does not give {d['slug']}'s URL {d['url']}")
    for name in notes:
        if f"]({name})" not in index:
            fail(f"index.md does not link {name}")
    if not offline:
        for d in DOCS:
            try:
                check_live(d, pdf_text)
            except Exception as e:  # the site refused or failed: that is a failure, with its error
                fail(f"{d['slug']}: could not read the live source: {e}")
    print(f"{len(notes)} notes, {len(covered)} chapter headings covered, {len(failures)} failures")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()

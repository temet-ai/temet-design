"""Check the component reference notes against the live sources.

Run from the repository root: python3 -I design/guide/reference/components/check.py [--offline]

For every component in ia.py's Components section, its note reference/components/<id>.md must:
- carry front matter (session_id, component, title, sources) and the sections Apple, Material, Where they agree,
  Where they differ, Pages read and For this system, with For this system last;
- give the Apple and Material sub-sections Usage, Anatomy, Variants and styles, States, Behaviour, Best practices,
  Do and don't, Measurements and Accessibility (plus macOS under Apple and Tokens under Material);
- cite the URL of every source page in its scope (APPLE and MATERIAL below);
- give every For this system row an ID <id>-NN in sequence, a verdict of adopt, adapt or leave, a How for every
  adapt, a leave reason that checks/trace.py's REASONS accepts, and a Guide page that is an ia.py id.
index.md must link every note and list every source page in scope with its URL.

Live (the default; --offline skips it), it reads the sources again:
- Apple: the Components index and its eight groups, and the Patterns index. Every page they list must be in scope
  here or in ELSEWHERE with the reason it is not a page for these notes, so a page Apple adds fails the check until
  it is placed. Every in-scope page is fetched; every bold rule in its body and its macOS section (a paragraph or
  list item that opens with bold text) must appear word for word in a note that cites the page. Pages read only for
  their passages on one topic (PARTIAL) are fetched but not held to every rule: another reading task notes them in
  full.
- Material: the Components index, through r.jina.ai. Every component it links must be in scope or in ELSEWHERE.
  Every tab (overview, specs, guidelines, accessibility) of every in-scope component is fetched; a tab the site
  serves must be in index.md as read in full, and a tab the site redirects must be in index.md as no such tab.
  Every Do, Don't and Caution caption on a served tab must appear word for word in a note that cites it.
  The pages in GONE must still be missing from the site.
A page the site refuses fails the check with its error. Nothing from either site is stored. Exit 1 on any failure.
"""
import ast
import json
import pathlib
import re
import sys
import time
import urllib.error
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
GUIDE = HERE.parents[1]
HIG = "https://developer.apple.com/design/human-interface-guidelines/"
HIG_DATA = "https://developer.apple.com/tutorials/data/design/human-interface-guidelines"
M3 = "https://m3.material.io/components/"
JINA = "https://r.jina.ai/"
TABS = ["overview", "specs", "guidelines", "accessibility"]

ns = {}
exec((GUIDE / "ia.py").read_text(), ns)
IA = ns["IA"]
IDS = {r[0] for r in IA}
COMPONENTS = [r[0] for r in IA if r[1] == "components"]

tree = ast.parse((GUIDE / "checks" / "trace.py").read_text())
REASONS = next(ast.literal_eval(n.value) for n in ast.walk(tree)
               if isinstance(n, ast.Assign) and any(getattr(t, "id", "") == "REASONS" for t in n.targets))

# Source pages per component of this system.
APPLE = {
    "button": ["buttons", "offering-help"],
    "link": ["text-views", "web-views", "buttons", "color", "writing", "accessibility"],
    "menu": ["menus", "context-menus", "pull-down-buttons", "edit-menus", "the-menu-bar"],
    "text-field": ["text-fields", "search-fields", "token-fields", "combo-boxes", "entering-data", "searching"],
    "checkbox-radio": ["toggles", "entering-data"],
    "select": ["pop-up-buttons", "pickers", "combo-boxes"],
    "switch": ["toggles"],
    "tabs": ["tab-views", "segmented-controls", "tab-bars"],
    "nav-item": ["sidebars", "outline-views", "disclosure-controls", "tab-bars"],
    "status-label": ["labels", "color", "accessibility"],
    "inline-message": ["alerts", "feedback", "entering-data"],
    "progress": ["progress-indicators", "gauges", "loading"],
    "tooltip": ["offering-help", "buttons"],
}
# Foundation pages read here only for their passages on links and status; apple-foundations/ notes them in full.
PARTIAL = {"color", "writing", "accessibility"}
MATERIAL = {
    "button": ["all-buttons", "buttons", "icon-buttons", "button-groups", "split-button"],
    "link": ["buttons"],
    "menu": ["menus"],
    "text-field": ["text-fields", "search", "chips"],
    "checkbox-radio": ["checkbox", "radio-button"],
    "select": ["menus", "text-fields"],
    "switch": ["switch"],
    "tabs": ["tabs", "segmented-buttons"],
    "nav-item": ["navigation-drawer", "navigation-rail", "navigation-bar", "lists"],
    "status-label": ["badges", "chips"],
    "inline-message": ["snackbar", "text-fields"],
    "progress": ["progress-indicators", "loading-indicator"],
    "tooltip": ["tooltips"],
}
# Material pages a component's note looked for that the site does not have (they redirect to the home page).
GONE = {"inline-message": ["banners"]}

# Source pages the live indexes list that are not pages for these notes, and why.
R4 = "a pattern or template page: reference/patterns/ notes it"
NOT_HERE = "no component of this system matches it (ia.py's Components section)"
OUT = "outside the desktop-only scope"
SYSTEM = "a system surface of Apple's platforms, not a component an app or site draws"
ELSEWHERE = {
    "apple": {
        "charts": R4, "image-views": R4, "boxes": R4, "collections": R4, "column-views": NOT_HERE,
        "lists-and-tables": R4, "lockups": OUT + ": tvOS", "split-views": R4, "activity-views": OUT + ": iOS share sheet",
        "dock-menus": SYSTEM, "home-screen-quick-actions": OUT + ": iOS Home Screen", "ornaments": OUT + ": visionOS",
        "toolbars": R4, "path-controls": NOT_HERE, "action-sheets": OUT + ": iOS", "page-controls": OUT + ": iOS and tvOS",
        "panels": R4, "popovers": R4, "scroll-views": R4, "sheets": R4, "windows": R4, "color-wells": NOT_HERE,
        "digit-entry-views": OUT + ": watchOS and tvOS", "image-wells": NOT_HERE, "sliders": NOT_HERE,
        "steppers": NOT_HERE, "virtual-keyboards": OUT + ": on-screen keyboards", "activity-rings": OUT + ": watchOS",
        "rating-indicators": NOT_HERE, "app-shortcuts": SYSTEM, "complications": SYSTEM, "controls": SYSTEM,
        "live-activities": SYSTEM, "notifications": SYSTEM, "snippets": SYSTEM, "status-bars": SYSTEM,
        "top-shelf": SYSTEM, "watch-faces": SYSTEM, "widgets": SYSTEM,
    },
    "material": {
        "app-bars": R4, "bottom-sheets": OUT + ": phone sheet", "cards": R4, "carousel": NOT_HERE,
        "date-pickers": NOT_HERE, "dialogs": R4, "divider": "a building block: reference/material-foundations/ and the divider page",
        "extended-fab": OUT + ": phone floating action", "fab-menu": OUT + ": phone floating action",
        "floating-action-button": OUT + ": phone floating action", "scroll-fields": NOT_HERE, "side-sheets": R4,
        "sliders": NOT_HERE, "time-pickers": NOT_HERE, "toolbars": R4,
    },
}
# Patterns whose pages a component note reads; every other Apple pattern is apple-foundations/'s.
APPLE_PATTERNS = {"entering-data", "feedback", "loading", "offering-help", "searching"}
APPLE_GROUPS = ["content", "layout-and-organization", "menus-and-actions", "navigation-and-search", "presentation",
                "selection-and-input", "status", "system-experiences"]

SECTIONS = ["Apple", "Material", "Where they agree", "Where they differ", "Pages read", "For this system"]
SUBS = ["Usage", "Anatomy", "Variants and styles", "States", "Behaviour", "Best practices", "Do and don't",
        "Measurements", "Accessibility"]
FRONT = ["session_id:", "component:", "title:", "sources:"]

failures = []


def fail(msg):
    failures.append(msg)


def norm(s):
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    s = s.replace("—", "-").replace("–", "-").replace(" ", " ").replace("‑", "-")
    s = re.sub(r"[*_`]", "", s)
    return " ".join(s.lower().split())


def allowed(reason):
    r = norm(reason)
    return any(re.match(re.escape(norm(a)) + r"(?![\w-])", r) for a in REASONS)


def sections(text, level):
    """Map heading -> body for headings of exactly this level."""
    out, cur, buf = {}, None, []
    for line in text.splitlines():
        m = re.match(r"^(#+)\s+(.*?)\s*$", line)
        if m and len(m.group(1)) <= level:
            if cur is not None:
                out[cur] = "\n".join(buf)
            cur, buf = (m.group(2) if len(m.group(1)) == level else None), []
        else:
            buf.append(line)
    if cur is not None:
        out[cur] = "\n".join(buf)
    return out


def check_table(cid, body):
    rows = [l for l in body.splitlines() if l.startswith("|")]
    if len(rows) < 3:
        fail(f"{cid}: For this system has no table")
        return
    head = [c.strip().lower() for c in rows[0].strip("|").split("|")]
    want = ["id", "practice", "verdict", "how, or why left", "source", "guide page"]
    if head != want:
        fail(f"{cid}: For this system columns are {head}, want {want}")
        return
    n = 0
    for line in rows[2:]:
        cells = [c.strip() for c in re.split(r"(?<!\\)\|", line.strip()[1:-1])]
        if len(cells) != 6:
            fail(f"{cid}: row has {len(cells)} cells: {line[:80]}")
            continue
        rid, practice, verdict, how, source, page = cells
        n += 1
        if rid != f"{cid}-{n:02d}":
            fail(f"{cid}: row {n} has ID {rid!r}, want {cid}-{n:02d}")
            n = int(rid.rsplit("-", 1)[-1]) if re.fullmatch(rf"{re.escape(cid)}-\d+", rid) else n
        if not practice:
            fail(f"{cid}: {rid} has no practice")
        v = verdict.lower()
        if v not in ("adopt", "adapt", "leave"):
            fail(f"{cid}: {rid} verdict {verdict!r} is not adopt, adapt or leave")
        if v == "adapt" and not how:
            fail(f"{cid}: {rid} is adapt with no How")
        if v == "leave" and not allowed(how):
            fail(f"{cid}: {rid} leave reason {how[:60]!r} is not in trace.py's REASONS")
        if not source:
            fail(f"{cid}: {rid} has no source")
        pages = [p.strip().strip("`") for p in re.split(r"[,;/]| and ", page) if p.strip()]
        bad = [p for p in pages if p not in IDS]
        if not pages or bad:
            fail(f"{cid}: {rid} guide page {page!r} is not an ia.py id")
    if n == 0:
        fail(f"{cid}: For this system table has no rows")


def check_notes():
    notes = {}
    index = (HERE / "index.md").read_text() if (HERE / "index.md").exists() else ""
    if not index:
        fail("index.md is missing")
    for cid in COMPONENTS:
        p = HERE / f"{cid}.md"
        if not p.exists():
            fail(f"{cid}: no note {p.name}")
            continue
        text = p.read_text()
        notes[cid] = text
        fm = re.match(r"^---\n(.*?)\n---\n", text, re.S)
        if not fm:
            fail(f"{cid}: no front matter")
        else:
            for k in FRONT:
                if k not in fm.group(1):
                    fail(f"{cid}: front matter lacks {k}")
        h2 = sections(text, 2)
        for s in SECTIONS:
            if s not in h2:
                fail(f"{cid}: no section '## {s}'")
            elif not h2[s].strip():
                fail(f"{cid}: section '## {s}' is empty")
        h2_order = [m.group(1).strip() for m in re.finditer(r"^## (.*)$", text, re.M)]
        if h2_order and h2_order[-1] != "For this system":
            fail(f"{cid}: For this system is not the last section (last is {h2_order[-1]!r})")
        for src, extra in (("Apple", ["macOS"]), ("Material", ["Tokens"])):
            body = h2.get(src, "")
            h3 = sections(body, 3)
            for s in SUBS + extra:
                if s not in h3:
                    fail(f"{cid}: '## {src}' lacks '### {s}'")
        if "For this system" in h2:
            check_table(cid, h2["For this system"])
        for slug in APPLE[cid]:
            if HIG + slug not in text:
                fail(f"{cid}: does not cite {HIG + slug}")
            if HIG + slug not in index:
                fail(f"index.md does not list {HIG + slug}")
        for comp in MATERIAL[cid]:
            if M3 + comp not in text:
                fail(f"{cid}: does not cite {M3 + comp}")
        if f"({cid}.md)" not in index:
            fail(f"index.md does not link {cid}.md")
    for cid, comps in GONE.items():
        for comp in comps:
            if M3 + comp not in index:
                fail(f"index.md does not record the missing page {M3 + comp}")
    return notes, index


def get(url, headers=None, tries=5):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "guide-check/1", **(headers or {})})
            with urllib.request.urlopen(req, timeout=150) as r:
                return r.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            last = f"HTTP {e.code}"
            if e.code not in (429, 500, 502, 503, 504):
                break
        except Exception as e:  # network errors are reported with their text
            last = str(e)
        time.sleep(20 * (i + 1))
    raise RuntimeError(f"{url}: {last}")


def hig_json(slug):
    return json.loads(get(f"{HIG_DATA}/{slug}.json" if slug else f"{HIG_DATA}.json"))


def listed(d):
    refs = d.get("references", {})
    out = []
    for ts in d.get("topicSections", []) or []:
        for i in ts.get("identifiers", []):
            url = refs.get(i, {}).get("url", "")
            if url.startswith("/design/human-interface-guidelines/"):
                out.append(url.rsplit("/", 1)[-1])
    return out


def inline_text(nodes, refs):
    out = []
    for n in nodes or []:
        if n.get("type") == "text":
            out.append(n.get("text", ""))
        elif n.get("type") == "codeVoice":
            out.append(n.get("code", ""))
        elif n.get("type") == "reference":
            out.append(n.get("overridingTitle") or refs.get(n.get("identifier"), {}).get("title") or "")
        elif n.get("type") == "link":
            out.append(n.get("title") or n.get("destination", ""))
        elif "inlineContent" in n:
            out.append(inline_text(n["inlineContent"], refs))
        elif "text" in n:
            out.append(n["text"])
    return "".join(out)


def bold_rules(d):
    """Bold leads of paragraphs and list items in the body and the macOS platform section."""
    refs = d.get("references", {})
    rules = []
    state = {"platform": False, "keep": True}

    def para(p):
        ic = p.get("inlineContent") or []
        if ic and ic[0].get("type") == "strong" and state["keep"]:
            t = inline_text(ic[0].get("inlineContent"), refs).strip()
            if len(t) > 3:
                rules.append(t)

    def walk(nodes):
        for n in nodes or []:
            t = n.get("type")
            if t == "heading":
                txt = n.get("text", "")
                if n.get("level") == 2:
                    state["platform"] = txt.lower().startswith("platform considerations")
                    state["keep"] = not state["platform"] and not txt.lower().startswith("resources") \
                        and not txt.lower().startswith("change log")
                elif n.get("level") == 3 and state["platform"]:
                    state["keep"] = txt.strip().lower() == "macos"
            elif t == "paragraph":
                para(n)
            elif t in ("unorderedList", "orderedList"):
                for item in n.get("items", []):
                    c = item.get("content") or []
                    if c and c[0].get("type") == "paragraph":
                        para(c[0])
                    walk(c[1:])
            elif t == "aside":
                pass
            elif "content" in n:
                walk(n["content"])
            elif t == "tabNavigator":
                for tab in n.get("tabs", []):
                    walk(tab.get("content"))
            elif t == "row":
                for col in n.get("columns", []):
                    walk(col.get("content"))

    for sec in d.get("primaryContentSections", []):
        walk(sec.get("content"))
    return rules


def check_apple(notes):
    scope = {s for v in APPLE.values() for s in v}
    live = set()
    try:
        for g in APPLE_GROUPS:
            live.update(listed(hig_json(g)))
            time.sleep(0.3)
        patterns = set(listed(hig_json("patterns")))
    except RuntimeError as e:
        fail(f"Apple index could not be read: {e}")
        return
    for slug in sorted(live):
        if slug not in scope and slug not in ELSEWHERE["apple"]:
            fail(f"Apple lists component page {slug!r}, which is neither in scope nor placed in ELSEWHERE")
    for slug in sorted(scope):
        if slug not in live and slug not in patterns and slug not in PARTIAL:
            fail(f"Apple page {slug!r} is in scope but no longer listed in the Components or Patterns index")
    for slug in sorted(APPLE_PATTERNS - patterns):
        fail(f"Apple pattern {slug!r} is no longer in the Patterns index")
    citing = {}
    for cid, slugs in APPLE.items():
        for s in slugs:
            citing.setdefault(s, []).append(cid)
    total = missing = 0
    for slug in sorted(scope):
        try:
            d = hig_json(slug)
        except RuntimeError as e:
            fail(f"Apple page {slug} could not be read: {e}")
            continue
        time.sleep(0.3)
        if slug in PARTIAL:
            continue
        text = norm(" ".join(notes.get(c, "") for c in citing[slug]))
        for rule in bold_rules(d):
            total += 1
            if norm(rule).rstrip(".:") not in text:
                missing += 1
                fail(f"Apple {slug}: bold rule not in {'/'.join(citing[slug])} word for word: {rule!r}")
    print(f"Apple: {len(scope)} pages in scope fetched live; {total - missing} of {total} bold rules found")


def jina(url):
    """Fetch a page as text, spaced to stay under the proxy's limit of about 20 requests a minute."""
    for _ in range(2):
        time.sleep(7)
        txt = get(JINA + url, headers={"X-Timeout": "60", "X-No-Cache": "true"})
        if re.search(r"^#{2,3} ", txt, re.M) or "Final URL:" in txt or "components/" not in url:
            return txt
    return txt  # still the bare site menu: the caller finds no captions and no headings


CAPTION = re.compile(r"^(check Do|close Don[\u2019']t|exclamation Caution)\s*$")


def captions(text):
    """The Do, Don't and Caution captions of a Material tab: the first line after each marker."""
    lines = text.splitlines()
    out = []
    for i, line in enumerate(lines):
        if CAPTION.match(line.strip()):
            nxt = next((l.strip() for l in lines[i + 1:i + 4] if l.strip()), "")
            if nxt:
                out.append(nxt)
    return out


def check_material(index, notes):
    scope = {c for v in MATERIAL.values() for c in v}
    try:
        page = jina("https://m3.material.io/components")
    except RuntimeError as e:
        fail(f"Material index could not be read: {e}")
        return
    live = set(re.findall(r"https://m3\.material\.io/components/([a-z0-9-]+)", page))
    for comp in sorted(live):
        if comp not in scope and comp not in ELSEWHERE["material"]:
            fail(f"Material lists component {comp!r}, which is neither in scope nor placed in ELSEWHERE")
    for comp in sorted(scope - live):
        fail(f"Material component {comp!r} is in scope but no longer in the Components index")
    lines = {l for l in index.splitlines() if M3 in l}
    citing = {}
    for cid, comps in MATERIAL.items():
        for c in comps:
            citing.setdefault(c, []).append(cid)
    served = gone = caps = capmiss = 0
    for comp in sorted(scope):
        for tab in TABS:
            url = f"{M3}{comp}/{tab}"
            try:
                txt = jina(url)
            except RuntimeError as e:
                fail(f"Material {comp}/{tab} could not be read: {e}")
                continue
            final = re.search(r"^Final URL: (\S+)", txt, re.M)
            redirected = bool(final) and final.group(1).rstrip("/") != url
            row = next((l for l in lines if url in l), "")
            if not row:
                fail(f"index.md does not list {url}")
            elif redirected and "no such tab" not in row.lower():
                fail(f"{url} redirects to {final.group(1)} but index.md does not say no such tab")
            elif not redirected and "read in full" not in row.lower():
                fail(f"{url} is served but index.md does not say read in full")
            gone += redirected
            served += not redirected
            if not redirected:
                text = norm(" ".join(notes.get(c, "") for c in citing[comp]))
                for cap in captions(txt):
                    caps += 1
                    if norm(cap) not in text:
                        capmiss += 1
                        fail(f"Material {comp}/{tab}: caption not in {'/'.join(citing[comp])} word for word: {cap!r}")
    for comps in GONE.values():
        for comp in comps:
            try:
                txt = jina(f"{M3}{comp}/overview")
            except RuntimeError as e:
                fail(f"Material {comp} could not be checked: {e}")
                continue
            if "Title: Material Design" not in txt.splitlines()[0] and f"/components/{comp}" in txt.split("Markdown Content:")[-1]:
                fail(f"Material now has a {comp} page: read it")
    print(f"Material: {len(scope)} components in scope; {served} tabs served, {gone} redirected (no such tab); "
          f"{caps - capmiss} of {caps} Do, Don't and Caution captions found")


def main():
    notes, index = check_notes()
    if "--offline" not in sys.argv:
        check_apple(notes)
        check_material(index, notes)
    for f in failures:
        print("FAIL", f)
    print(f"{len(COMPONENTS)} components, {len(failures)} failures")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()

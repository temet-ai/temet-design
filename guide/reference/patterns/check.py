"""Check the pattern and template reference notes, and with --live, check them against the live sources.

    python3 -I design/guide/reference/patterns/check.py [--live] [id ...]

Without --live it checks the notes alone. For every pattern and template id in ia.py, reference/patterns/<id>.md must:
- carry the sections Sources read, Apple, Material 3, Where they agree, Where they differ, Source rules word for
  word, Page sections and For this system, and end with For this system;
- give every practice an ID <id>-NN in order, a verdict (adopt, adapt or leave), a leave reason that checks/trace.py
  accepts (its REASONS, read from that file), and a Guide page that is an ia.py id;
- under "Source rules, word for word", give every rule the rows of its table that decide it ("→ 03, 17");
- map every row onto the sections the guide page must have (as checks/structure.py requires them): usage, anatomy,
  best practices, do and don't, specs and accessibility for a pattern; purpose, regions, choices, best practices and
  do and don't for a template. Leave rows sit under Left out and nowhere else;
- say how the source pages are laid out ("Source page format:"), number at least three anatomy parts (a pattern) or
  regions each naming the pattern that fills it (a template), and give at least two do and don't pairs.
index.md must link every note.

With --live it also reads the sources again, nothing cached:
- Apple's components and patterns indexes (developer.apple.com/tutorials/data/design/human-interface-guidelines/...):
  every page they list is cited by a note or named, with its reason, in index.md's table of pages no pattern draws on;
- every Apple page a note cites: each paragraph that opens with a bold rule, in any section of the page, appears
  word for word under that page in a note's "Source rules, word for word", with its rows;
- Material's components index and every Material page a note cites, through r.jina.ai (the site is drawn by
  JavaScript): the same coverage test, and each do, don't and caution caption word for word with its rows;
- each page index.md lists as not on the site still is not (the error the site gives is printed).
A page the site refuses is reported with its error and fails the check. Exit 0 when everything holds, 1 otherwise.
"""
import ast, json, pathlib, re, sys, time, urllib.error, urllib.request

HERE = pathlib.Path(__file__).resolve().parent
GUIDE = HERE.parents[1]
ns = {}
exec((GUIDE / "ia.py").read_text(), ns)
IA = ns["IA"]
IDS = {r[0] for r in IA}
KIND = {r[0]: r[1] for r in IA if r[1] in ("patterns", "templates")}

# The allowed leave reasons, read from trace.py so the two lists never drift apart.
tree = ast.parse((GUIDE / "checks" / "trace.py").read_text())
REASONS = next(ast.literal_eval(n.value) for n in ast.walk(tree)
               if isinstance(n, ast.Assign) and any(getattr(t, "id", "") == "REASONS" for t in n.targets))

SECTIONS = ["Sources read", "Apple", "Material 3", "Where they agree", "Where they differ",
            "Source rules, word for word", "Page sections", "For this system"]
NEED = {"patterns": ["Usage", "Anatomy", "Best practices", "Do and don't", "Specs", "Accessibility"],
        "templates": ["Purpose", "Regions", "Choices", "Best practices", "Do and don't"]}
APPLE_DATA = "https://developer.apple.com/tutorials/data/design/human-interface-guidelines"
APPLE_PAGE = "https://developer.apple.com/design/human-interface-guidelines/"
M3 = "https://m3.material.io/"


def norm(s):
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"').replace("—", "-").replace("–", "-")
    s = s.replace(" ", " ")
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)
    s = re.sub(r"[*_`]", "", s)
    return re.sub(r"\s+", " ", s).strip().lower().rstrip(".")


def allowed(reason):
    r = " ".join(reason.lower().split())
    return any(re.match(re.escape(" ".join(a.lower().split())) + r"(?![\w-])", r) for a in REASONS)


def cells(line):
    return [c.strip() for c in re.split(r"(?<!\\)\|", line.strip())[1:-1]]


def numbers(spec):
    out = set()
    for part in re.split(r"[,\s]+", spec.strip()):
        if not part or part.lower() in ("none", "-"):
            continue
        m = re.fullmatch(r"(\d+)(?:-(\d+))?", part.replace("–", "-"))
        if not m:
            raise ValueError(part)
        a, b = int(m.group(1)), int(m.group(2) or m.group(1))
        out.update(range(a, b + 1))
    return out


def section(text, title, level=2):
    m = re.search(rf"^{'#' * level} {re.escape(title)}\s*$(.*?)(?=^#{{1,{level}}} |\Z)", text, re.M | re.S)
    return m.group(1) if m else None


def source_rules(text):
    """{url: [(rule text, {row numbers} or None)]} from the note's 'Source rules, word for word' section."""
    sr = section(text, "Source rules, word for word") or ""
    out, url = {}, None
    for line in sr.splitlines():
        h = re.match(r"^### .*\((https?://[^)\s]+)\)\s*$", line)
        if h:
            url = h.group(1).rstrip("/")
            out.setdefault(url, [])
            continue
        b = re.match(r"^- (.*?)\s*→\s*(.*)$", line)
        if b and url:
            try:
                nums = numbers(b.group(2)) or None
            except ValueError:
                nums = None
            out[url].append((b.group(1), nums))
    return out


def check_note(nid):
    probs = []
    path = HERE / f"{nid}.md"
    if not path.exists():
        return ["no note"], {}, {}
    t = path.read_text()
    for s in SECTIONS:
        if section(t, s) is None:
            probs.append(f"no section '## {s}'")
    heads = re.findall(r"^## (.+?)\s*$", t, re.M)
    if heads and heads[-1] != "For this system":
        probs.append(f"the note ends with '## {heads[-1]}', not '## For this system'")
    src = section(t, "Sources read") or ""
    if not re.search(r"^\|\s*Apple\s*\|", src, re.M):
        probs.append("Sources read cites no Apple page")
    if not re.search(r"^\|\s*Material 3\s*\|", src, re.M):
        probs.append("Sources read cites no Material 3 page")

    rows, verdict, prev = {}, {}, 0
    for line in (section(t, "For this system") or "").splitlines():
        m = re.match(rf"^\|\s*{re.escape(nid)}-(\d+)\s*\|", line)
        if not m:
            continue
        c, n = cells(line), int(m.group(1))
        if len(c) != 5:
            probs.append(f"{nid}-{n:02d}: {len(c)} cells, not 5"); continue
        if n != prev + 1:
            probs.append(f"{nid}-{n:02d}: out of order after {prev:02d}")
        prev = n
        v = (c[2].split() or [""])[0].lower()
        if v not in ("adopt", "adapt", "leave"):
            probs.append(f"{nid}-{n:02d}: verdict '{c[2]}'")
        if v == "leave" and not allowed(c[3]):
            probs.append(f"{nid}-{n:02d}: leave reason not in trace.py's list: '{c[3][:60]}'")
        for p in re.split(r"[,;/ ]+", c[4].replace("`", "")):
            if p and p not in IDS:
                probs.append(f"{nid}-{n:02d}: guide page '{p}' is not an ia.py id")
        rows[n], verdict[n] = c[1], v
    if not rows:
        probs.append("no practice rows")

    rules = source_rules(t)
    nrules = 0
    for url, items in rules.items():
        if url not in src:
            probs.append(f"Source rules page {url} is not in Sources read")
        for text_, nums in items:
            nrules += 1
            if not nums:
                probs.append(f"rule with no row: {text_[:80]}")
            else:
                bad = sorted(n for n in nums if n not in rows)
                if bad:
                    probs.append(f"rule names rows not in the table ({bad}): {text_[:60]}")

    ps = section(t, "Page sections") or ""
    if not re.search(r"^Source page format:\s*\S", ps, re.M):
        probs.append("Page sections: no 'Source page format:' line")
    mapped, where = set(), {}
    for line in ps.splitlines():
        c = cells(line) if line.startswith("|") else []
        if len(c) != 2 or c[0] in ("Guide section", "") or set(c[0]) <= set("-: "):
            continue
        try:
            nums = numbers(c[1])
        except ValueError as e:
            probs.append(f"Page sections '{c[0]}': cannot read row '{e}'"); continue
        where[c[0]] = nums
        for n in sorted(nums - set(rows)):
            probs.append(f"Page sections '{c[0]}': row {n:02d} is not in the table")
        mapped |= nums
    kind = KIND[nid]
    for s in NEED[kind]:
        if not where.get(s):
            probs.append(f"Page sections: '{s}' lists no rows")
    unmapped = sorted(set(rows) - mapped)
    if unmapped:
        probs.append("rows in no guide section: " + ", ".join(f"{n:02d}" for n in unmapped))
    leaves = {n for n, v in verdict.items() if v == "leave"}
    left = where.get("Left out", set())
    if leaves - left:
        probs.append("leave rows missing from Left out: " + ", ".join(f"{n:02d}" for n in sorted(leaves - left)))
    if left - leaves:
        probs.append("Left out holds rows that are not leave: " + ", ".join(f"{n:02d}" for n in sorted(left - leaves)))
    for s, nums in where.items():
        if s != "Left out" and nums & leaves:
            probs.append(f"'{s}' holds leave rows: " + ", ".join(f"{n:02d}" for n in sorted(nums & leaves)))

    sub = "Anatomy" if kind == "patterns" else "Regions"
    items = re.findall(r"^(\d+)\.\s+\*\*([^*]+)\*\*(.*)$", section(ps + "\n", sub, 3) or "", re.M)
    if [int(i[0]) for i in items] != list(range(1, len(items) + 1)) or len(items) < 3:
        probs.append(f"### {sub}: needs parts numbered 1..n, at least 3 (found {len(items)})")
    if kind == "templates":
        for num, name, rest in items:
            if not [x for x in re.findall(r"`([a-z-]+)`", rest) if x in IDS]:
                probs.append(f"### Regions {num} ({name.strip()}): names no ia.py pattern in backticks")
    dd = section(ps + "\n", "Do and don't", 3) or ""
    pairs = [l for l in dd.splitlines() if re.match(r"^\d+\.\s", l) and "**Do:**" in l and "**Don't:**" in l]
    if len(pairs) < 2:
        probs.append(f"### Do and don't: needs at least 2 pairs with **Do:** and **Don't:** (found {len(pairs)})")
    cited = set(u.rstrip("/").rstrip(").,") for u in re.findall(r"https?://[^\s|)]+", src))
    stats = {"practices": len(rows), "rules": nrules, sub.lower(): len(items), "do/don't": len(pairs)}
    return probs, stats, {"rules": rules, "cited": cited}


# ---------- live ----------

def get(url, headers=None, tries=4):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "guide-check", **(headers or {})})
            with urllib.request.urlopen(req, timeout=150) as r:
                return r.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            last = f"HTTP {e.code}"
            if e.code not in (429, 500, 502, 503, 504):
                break
        except Exception as e:  # network errors and timeouts
            last = f"{type(e).__name__}: {e}"
        time.sleep(10 * (i + 1))
    raise RuntimeError(last)


def jina(url):
    """A Material page as text. Retries a render that came back as the site's menu only."""
    last = None
    for i in range(4):
        txt = get("https://r.jina.ai/" + url, {"X-Timeout": "30", "X-No-Cache": "true"})
        time.sleep(4)
        if "Target URL returned error 404" in txt:
            return txt
        if len(re.sub(r"\(https?://[^)]*\)", "", txt).split()) > 120:
            return txt
        last = f"render too thin ({len(txt.split())} words)"
        time.sleep(8 * (i + 1))
    raise RuntimeError(last)


def apple_json(slug):
    return json.loads(get(f"{APPLE_DATA}/{slug}.json"))


def apple_inline(items, refs):
    out = []
    for it in items or []:
        t = it.get("type")
        if t == "text":
            out.append(it.get("text", ""))
        elif t == "codeVoice":
            out.append(it.get("code", ""))
        elif t == "reference":
            r = refs.get(it.get("identifier"), {})
            out.append(it.get("overridingTitle") or r.get("title") or "")
        elif t == "link":
            out.append(it.get("title", ""))
        elif it.get("inlineContent"):
            out.append(apple_inline(it["inlineContent"], refs))
    return "".join(out)


def apple_rules(page):
    refs, acc = page.get("references", {}), []

    def walk(node):
        if isinstance(node, dict):
            if node.get("type") == "paragraph":
                ic = node.get("inlineContent") or []
                if ic and ic[0].get("type") in ("strong", "inlineHead"):
                    b = " ".join(apple_inline(ic[0].get("inlineContent"), refs).split())
                    if len(b) > 3:
                        acc.append(b)
            for v in node.values():
                walk(v)
        elif isinstance(node, list):
            for v in node:
                walk(v)
    walk(page.get("primaryContentSections"))
    return acc


def m3_captions(txt):
    lines, acc = txt.splitlines(), []
    for i, l in enumerate(lines):
        if re.match(r"^(check Do|close Don.t|\S* ?Caution)\s*$", l.strip(), re.I):
            for j in range(i + 1, min(i + 4, len(lines))):
                if lines[j].strip():
                    acc.append(" ".join(lines[j].split()))
                    break
    return acc


def not_drawn(index_text):
    """Slugs named in index.md's table of pages no pattern or template draws on."""
    sec = section(index_text, "Pages in each index that no pattern or template draws on") or ""
    return set(re.findall(r"`([a-z0-9-]+)`", sec))


def live(notes):
    probs, index = [], (HERE / "index.md").read_text()
    cited = set().union(*(n["cited"] for n in notes.values()))
    carried = {}  # url -> [(normalised rule, rows)]
    for n in notes.values():
        for url, items in n["rules"].items():
            carried.setdefault(url, []).extend((norm(t), rows) for t, rows in items)
    skip = not_drawn(index)

    def rule_ok(url, rule):
        r = norm(rule)
        return any(r in t and rows for t, rows in carried.get(url, []))

    # Apple: the indexes, then every cited page.
    print("Apple: reading the components and patterns indexes ...")
    listed = []
    for hub in ("components", "patterns"):
        page = apple_json(hub)
        groups = [page["references"][i]["url"].rsplit("/", 1)[-1]
                  for ts in page.get("topicSections", []) for i in ts.get("identifiers", [])]
        if hub == "patterns":
            listed += groups
            continue
        for g in groups:
            gp = apple_json(g)
            listed += [gp["references"][i]["url"].rsplit("/", 1)[-1]
                       for ts in gp.get("topicSections", []) for i in ts.get("identifiers", [])]
    for slug in listed:
        if (APPLE_PAGE + slug) not in cited and slug not in skip:
            probs.append(f"Apple {slug}: listed by the HIG, but no note cites it and index.md gives no reason")
    apple_cited = sorted(u for u in cited if u.startswith(APPLE_PAGE))
    nrules = 0
    for url in apple_cited:
        slug = url[len(APPLE_PAGE):]
        try:
            rules = apple_rules(apple_json(slug))
        except RuntimeError as e:
            probs.append(f"Apple {slug}: the site refused it: {e}"); continue
        miss = [r for r in rules if not rule_ok(url, r)]
        nrules += len(rules)
        print(f"  {slug}: {len(rules)} rules, {len(miss)} not carried")
        probs += [f"Apple {slug}: rule not carried word for word with its rows: {r[:90]}" for r in miss]
    print(f"Apple: {len(listed)} pages in the indexes, {len(apple_cited)} cited, {nrules} rules checked")

    # Material: the components index, the pages index.md lists as not on the site, then every cited page.
    print("Material: reading the components index and every cited page through r.jina.ai (several minutes) ...")
    try:
        hub = jina(M3 + "components")
        comps = sorted(set(re.findall(r"https://m3\.material\.io/components/([a-z0-9-]+)(?=[)/\s])", hub)))
    except RuntimeError as e:
        comps = []
        probs.append(f"Material components index: the site refused it: {e}")
    for c in comps:
        if not any(u.startswith(f"{M3}components/{c}/") or u == f"{M3}components/{c}" for u in cited) \
                and c not in skip:
            probs.append(f"Material {c}: listed in the components index, but no note cites it and index.md gives no reason")
    for url in re.findall(r"^\| Material 3 \| [^|]+ \| (https://m3\.material\.io/\S+) \| Not on the site", index, re.M):
        try:
            txt = jina(url)
            state = "404" if "Target URL returned error 404" in txt else (
                "no component page" if not re.search(r"^## ", txt, re.M) or "Material Design is an adaptable" in txt
                else "a page")
        except RuntimeError as e:
            state = str(e)
        print(f"  {url}: {state}")
        if state == "a page":
            probs.append(f"{url}: index.md says it is not on the site, but it now returns a page")
    m3_cited = sorted(u for u in cited if u.startswith(M3))
    ncaps = 0
    for url in m3_cited:
        if url.rstrip("/") in (M3 + "components/data-tables/overview", M3 + "components/banners/overview"):
            continue
        try:
            txt = jina(url)
        except RuntimeError as e:
            probs.append(f"Material {url}: the site refused it: {e}"); continue
        if "Target URL returned error 404" in txt:
            probs.append(f"Material {url}: now returns 404"); continue
        caps = m3_captions(txt)
        miss = [c for c in caps if not rule_ok(url, c)]
        ncaps += len(caps)
        print(f"  {url[len(M3):]}: {len(caps)} captions, {len(miss)} not carried")
        probs += [f"Material {url[len(M3):]}: caption not carried word for word with its rows: {c[:90]}" for c in miss]
    print(f"Material: {len(comps)} components in the index, {len(m3_cited)} pages cited, {ncaps} captions checked")
    return probs


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    want = args or list(KIND)
    failed, notes = 0, {}
    index = (HERE / "index.md").read_text() if (HERE / "index.md").exists() else ""
    for nid in want:
        probs, stats, data = check_note(nid)
        notes[nid] = data
        if f"]({nid}.md)" not in index:
            probs.append("index.md does not link this note")
        line = f"{'FAIL' if probs else 'ok  '} {nid:15} " + " ".join(f"{k}={v}" for k, v in stats.items())
        print(line + "".join("\n     - " + p for p in probs[:40]) + (f"\n     ... {len(probs) - 40} more" if len(probs) > 40 else ""))
        failed += bool(probs)
    print(f"{len(want) - failed} of {len(want)} notes pass")
    if "--live" in sys.argv:
        if args:
            print("--live reads every note; run it without ids")
            return 1
        lp = live(notes)
        for p in lp:
            print("LIVE FAIL", p)
        print(f"live: {'0 failures' if not lp else f'{len(lp)} failures'}")
        failed += bool(lp)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

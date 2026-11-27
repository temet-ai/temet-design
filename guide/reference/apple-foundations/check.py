"""Check the Apple HIG reading notes against the live HIG.

Run from the repository root: python3 -I design/guide/reference/apple-foundations/check.py

It fetches the HIG's own section indexes (foundations.json, patterns.json) and every page they list, then fails if:
- a listed page has no note here, or index.md has no row for it;
- a bold rule on the page (a paragraph or list item that opens with bold text, in the body or any platform
  section, macOS included) is not in its note word for word;
- a note lacks its front matter, its sections (Page structure, Rules and best practices, Platform considerations,
  macOS, For this system) or its For this system table;
- index.md does not give the page's URL;
- a table row has an ID out of sequence, a verdict other than adopt, adapt or leave, an adapt with no How, a leave
  whose reason is not in BRIEF.md's list of allowed reasons (which checks/trace.py's REASONS must match), or a guide
  page id not in ia.py.
A page the site refuses is reported with its error and fails the check, as the run's criteria require.
Nothing from the HIG is stored: pages are read live each run."""
import ast
import json
import os
import re
import sys
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
GUIDE = os.path.dirname(os.path.dirname(HERE))
DATA = "https://developer.apple.com/tutorials/data/design/human-interface-guidelines"
SECTIONS = ["## Page structure", "## Rules and best practices", "## Platform considerations", "### macOS",
            "## For this system"]
FRONT = ["session_id:", "title:", "source:", "json:", "section:", "read: in full", "applies_to_desktop:",
         "guide_pages:"]


def fetch(url):
    last = None
    for attempt in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "guide-check"}),
                                        timeout=30) as r:
                return json.load(r)
        except Exception as e:  # network or HTTP error: retry, then report it
            last = e
            time.sleep(1 + attempt)
    raise RuntimeError(f"{url}: {last}")


def reasons():
    """BRIEF.md's allowed reasons, checked against checks/trace.py's REASONS so the notes match what traces accept."""
    brief = open(os.path.join(GUIDE, "BRIEF.md")).read()
    block = brief.split("The only reasons for `no`:", 1)[1].split("\n## ", 1)[0]
    listed = re.findall(r"^- `([^`]+)`", block, re.M)
    src = open(os.path.join(GUIDE, "checks", "trace.py")).read()
    m = re.search(r"^REASONS\s*=\s*(\[.*?\])", src, re.S | re.M)
    traced = ast.literal_eval(m.group(1))
    if sorted(map(norm, listed)) != sorted(map(norm, traced)):
        print("FAIL BRIEF.md's allowed reasons and checks/trace.py's REASONS differ:", listed, traced)
        sys.exit(1)
    print(f"leave reasons: {len(listed)} allowed in BRIEF.md (same as checks/trace.py)")
    return listed


def ia_ids():
    src = open(os.path.join(GUIDE, "ia.py")).read()
    m = re.search(r"^IA\s*=\s*(\[.*?^\])", src, re.S | re.M)
    return {row[0] for row in ast.literal_eval(m.group(1))}


def norm(s):
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"').replace("`", "").replace("*", "")
    return re.sub(r"\s+", " ", s).strip().lower()


def text(nodes, refs):
    out = []
    for n in nodes or []:
        t = n.get("type")
        if t == "text":
            out.append(n.get("text", ""))
        elif t == "codeVoice":
            out.append(n.get("code", ""))
        elif t == "reference":
            out.append(n.get("overridingTitle") or refs.get(n.get("identifier"), {}).get("title", ""))
        elif "inlineContent" in n:
            out.append(text(n["inlineContent"], refs))
    return "".join(out)


def bold_leads(node, refs, acc):
    """Every paragraph that opens with bold text, anywhere in the page."""
    if isinstance(node, dict):
        if node.get("type") == "paragraph":
            ic = node.get("inlineContent") or []
            if ic and ic[0].get("type") == "strong":
                lead = text(ic[0].get("inlineContent"), refs).strip()
                if lead:
                    acc.append(lead)
        for v in node.values():
            bold_leads(v, refs, acc)
    elif isinstance(node, list):
        for v in node:
            bold_leads(v, refs, acc)
    return acc


def check_note(slug, note, leads, allowed, ids):
    probs = []
    head = note.split("\n---", 1)[0]
    probs += [f"front matter lacks {f}" for f in FRONT if f not in head + "\n"]
    probs += [f"no section {s}" for s in SECTIONS if s not in note]
    flat = norm(note)
    for lead in leads:
        bare = norm(lead).rstrip(".")
        if norm(lead) not in flat and not (len(bare.split()) <= 2 and bare in flat):
            probs.append(f"bold rule not carried word for word: {lead[:90]}")
    rows = [l for l in note.split("## For this system", 1)[-1].splitlines() if l.startswith(f"| {slug}-")]
    if not rows:
        probs.append("For this system table has no rows")
    counts = {"adopt": 0, "adapt": 0, "leave": 0}
    last = 0
    for r in rows:
        c = [x.strip() for x in r.strip().strip("|").split("|")]
        if len(c) < 5:
            probs.append(f"short row {c[0]}")
            continue
        num = c[0].rsplit("-", 1)[1]
        if not num.isdigit() or int(num) != last + 1:
            probs.append(f"ID out of sequence: {c[0]} after {last}")
        last = int(num) if num.isdigit() else last
        v, how = c[2].lower(), c[3]
        if v not in counts:
            probs.append(f"{c[0]} verdict {v!r}")
            continue
        counts[v] += 1
        if v == "adapt" and not how:
            probs.append(f"{c[0]} adapt with no How")
        if v == "leave" and not any(norm(how).startswith(norm(a)) for a in allowed):
            probs.append(f"{c[0]} leave reason not in trace.py REASONS: {how[:60]}")
        for g in [x.strip().strip("`") for x in c[-1].split(",")]:
            if g != "-" and g not in ids:
                probs.append(f"{c[0]} guide page {g!r} not in ia.py")
    return probs, counts, len(rows)


def main():
    allowed, ids = reasons(), ia_ids()
    index_md = open(os.path.join(HERE, "index.md")).read()
    fails, total, nleads, pages = [], {"adopt": 0, "adapt": 0, "leave": 0}, 0, 0
    for section in ("foundations", "patterns"):
        try:
            d = fetch(f"{DATA}/{section}.json")
        except RuntimeError as e:
            fails.append(f"index {section}: could not be read: {e}")
            continue
        listed = [d["references"][i]["url"].rsplit("/", 1)[1]
                  for ts in d.get("topicSections", []) for i in ts.get("identifiers", [])]
        print(f"{section}: the HIG index lists {len(listed)} pages")
        for slug in listed:
            pages += 1
            path = os.path.join(HERE, slug + ".md")
            if not os.path.exists(path):
                fails.append(f"{slug}: no note")
                continue
            if f"[{slug}.md]({slug}.md)" not in index_md:
                fails.append(f"{slug}: no row in index.md")
            if f"https://developer.apple.com/design/human-interface-guidelines/{slug} " not in index_md:
                fails.append(f"{slug}: index.md does not give the page URL")
            try:
                page = fetch(f"{DATA}/{slug}.json")
            except RuntimeError as e:
                fails.append(f"{slug}: page could not be read: {e}")
                continue
            leads = bold_leads(page.get("primaryContentSections"), page.get("references", {}), [])
            nleads += len(leads)
            probs, counts, nrows = check_note(slug, open(path).read(), leads, allowed, ids)
            for k in total:
                total[k] += counts[k]
            print(f"  {slug}: {len(leads)} bold rules checked, {nrows} practices "
                  f"({counts['adopt']} adopt, {counts['adapt']} adapt, {counts['leave']} leave)"
                  + (f", {len(probs)} problems" if probs else ""))
            fails += [f"{slug}: {p}" for p in probs]
    print(f"\n{pages} pages listed by the HIG, {nleads} bold rules checked against the notes, "
          f"{sum(total.values())} practices ({total['adopt']} adopt, {total['adapt']} adapt, {total['leave']} leave)")
    for f in fails:
        print("FAIL", f)
    print(f"{len(fails)} failing")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())

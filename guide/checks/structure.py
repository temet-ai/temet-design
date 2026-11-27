"""Every page has its kind's sections, as BRIEF.md lists them. Run: python3 -I structure.py [--strict] [--all] [id ...]"""
import os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common
from common import Finding


def has(html, cls):
    return len(re.findall(r'class="(?:[^"]*\s)?' + cls + r'(?:\s[^"]*)?"', html))


def page_findings(pg):
    secs = pg["sections"]
    body = "".join(s[2] for s in secs)
    ids = [s[0] for s in secs]
    titles = [s[1].lower() for s in secs]
    kind = pg["section"]
    missing = []

    def need(ok, what):
        if not ok:
            missing.append(what)

    need(pg["lede"].strip(), "a lede")
    need(pg["hero"].strip(), "a hero")
    # Principles states no values: no bp() and no tokens table.
    principles = pg["id"] == "principles"
    if kind != "start":
        need(pg["thumb"].strip(), "a thumb")
        need(principles or has(body, "bp"), "best practices: bp()")
    if principles:  # a Get started page with its own parts: a topic section for each principle, and do and don't
        need(any(not (has(h, "bp") or has(h, "dd") or has(h, "specs")) for _, _, h in secs), "a topic section")
        need(has(body, "dd") >= 1, "do and don't: dd()")
    elif kind in ("components", "patterns"):
        need(has(body, "usage"), "usage: usage()")
        anats = [h for _, _, h in secs if has(h, "anat")]
        need(anats, "anatomy: anat()")
        for h in anats:
            marks = set(re.findall(r'data-n="(\d+)"', h))
            block = re.search(r"<ol>(.*)</ol>", h, re.S)
            listed = block.group(1).count("<li>") if block else 0
            need(marks and marks == {str(n) for n in range(1, listed + 1)},
                 f"anatomy parts numbered to match: marks {sorted(marks, key=int)}, {listed} names")
        need(has(body, "dd") >= 2, f"at least two do and don't pairs: dd() (has {has(body, 'dd')})")
        need(has(body, "specs"), "specs: specs()")
        need("access" in ids or "accessibility" in ids or "accessibility" in titles, "an Accessibility section")
    elif kind in ("foundations", "blocks"):
        need(any(not (has(h, "bp") or has(h, "dd") or has(h, "specs")) for _, _, h in secs), "a topic section")
        need(has(body, "dd") >= 1, "do and don't: dd()")
        need(principles or has(body, "specs"), "tokens: a specs() table")
    elif kind == "templates":
        need(has(body, "usage") or "purpose" in ids, "what the page is for: a section with id 'purpose'")
        need("regions" in ids, "the regions: a section with id 'regions'")
        need(has(pg["hero"] + body, "tpl"), "a region diagram")
        need("choices" in ids, "the variants it picks: a section with id 'choices'")
        need(has(body, "dd") >= 1, "do and don't: dd()")
    return [Finding("structure", pg["id"], "needs " + m) for m in missing]


def findings():
    out = []
    for pid, pg in common.pages().items():
        if common.is_stub(pid):
            out.append(Finding("structure", pid, "not written yet"))
        else:
            out += page_findings(pg)
    return out


if __name__ == "__main__":
    sys.exit(common.report(findings(), sys.argv[1:]))

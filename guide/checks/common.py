"""Shared by the checks: loading the pages, who a finding belongs to, and how it is reported.

A finding is a warning until its owner has handed in the trace: for a page, trace/<area>/<id>.md; for an
area's .extra.css, every trace of that area; for tokens-components.css, trace/design-language/tokens.md.
Findings on stubs are always warnings. --strict, or naming a page, area or file, makes its findings fail.
"""
import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
GUIDE = os.path.dirname(HERE)
for d in (GUIDE, HERE):
    if d not in sys.path:
        sys.path.insert(0, d)
import kit
from ia import IA

STUB_LEDE = "Not written yet."
AREA = {pid: ("templates" if section == "start" else section) for pid, section, _, _ in IA}
DL = "design-language"


class Finding:
    def __init__(self, check, key, message, missing_trace=False):
        """key: a page id, a CSS file name or 'design-language'."""
        self.check, self.key, self.message, self.missing_trace = check, key, message, missing_trace


def pages():
    """Page dicts by id, in ia.py order. A page no module defines is a stub."""
    if not kit.PAGES:
        kit.load_pages()
    got = {p["id"]: p for p in kit.PAGES}
    return {pid: got.get(pid) or dict(id=pid, section=s, title=t, lede=STUB_LEDE, sections=[], built_from=[], hero="", thumb="", summary="")
            for pid, s, _, t in IA}


def is_stub(pid):
    return pid in AREA and pages()[pid]["lede"] == STUB_LEDE


def trace_path(key):
    if key == DL:
        return os.path.join(GUIDE, "trace", DL, "tokens.md")
    return os.path.join(GUIDE, "trace", AREA[key], key + ".md")


def handed_in(key):
    if key == "tokens-components.css":
        return os.path.exists(trace_path(DL))
    if key.endswith(".extra.css"):
        area = key.split(".")[0]
        ids = [p for p, a in AREA.items() if a == area]
        return bool(ids) and all(os.path.exists(trace_path(p)) for p in ids)
    if key in AREA or key == DL:
        return os.path.exists(trace_path(key))
    return True


def named(key, names):
    return key in names or AREA.get(key) in names or (key.endswith(".css") and key.split(".")[0] in names)


def report(findings, argv, missing_fails=False):
    """Print findings and return the exit status. argv: [--strict] [--all] [page, area or CSS file ...]."""
    strict, every = "--strict" in argv, "--all" in argv
    names = [a for a in argv if not a.startswith("--")]
    unknown = [n for n in names if n != DL and not any(named(k, [n]) for k in list(AREA) + ["tokens-components.css"]) and not n.endswith(".css")]
    if unknown:
        print("unknown page, area or file:", ", ".join(unknown))
        return 2
    errors, warnings = [], []
    for f in findings:
        if names and not named(f.key, names):
            continue
        if is_stub(f.key):
            fails = False
        elif f.missing_trace:
            fails = strict or missing_fails or bool(names)
        elif strict or names:
            fails = True
        else:
            fails = handed_in(f.key)
        (errors if fails else warnings).append(f)
    if warnings:
        groups = {}
        for f in warnings:
            groups.setdefault((f.check, f.key), []).append(f.message)
        for (check, key), msgs in groups.items():
            if every:
                for m in msgs:
                    print(f"warning {check} {key}: {m}")
            else:
                more = f" (+{len(msgs) - 1} more)" if len(msgs) > 1 else ""
                print(f"warning {check} {key}: {msgs[0]}{more}")
    for f in errors:
        print(f"FAIL {f.check} {f.key}: {f.message}")
    print(f"{len(errors)} failing, {len(warnings)} warnings")
    return 1 if errors else 0

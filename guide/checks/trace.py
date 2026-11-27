"""Every page and the design language have a trace of the practices from their reference notes.
Run: python3 -I trace.py [--strict] [--all] [id, area or design-language ...]
Run on its own, a page with no trace fails; inside run.py it warns unless --strict. The format is in BRIEF.md."""
import os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common
from common import Finding

HEAD = ["practice", "source note", "followed", "where or reason"]
# The only reasons for 'no'. BRIEF.md lists the same ones.
REASONS = ["outside the desktop-only scope", "dark theme only",
           "Dawid's rule: cut corners", "Dawid's rule: no pills or fully rounded shapes", "Dawid's rule: no coloured left border as a highlight",
           "Dawid's rule: no chevrons for expand and collapse", "Dawid's rule: no cyan", "Dawid's rule: status always icon plus word plus colour",
           "Dawid's rule: no tracked all-caps labels",
           "superseded by the current HIG", "Apple says otherwise"]
CITED = ["superseded by the current HIG", "Apple says otherwise"]  # these name the note that says so


def cells(line):
    return [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", line.strip().strip("|"))]


def norm(s):
    return " ".join(s.replace("’", "'").strip(" `*").lower().split())


def allowed(reason):
    r = norm(reason)
    return any(re.match(re.escape(norm(a)) + r"(?![\w-])", r) for a in REASONS)


def uncited(reason):
    """True for a reason that must name an existing note and does not."""
    if not any(norm(reason).startswith(norm(a)) for a in CITED):
        return False
    notes = [n if n.startswith("reference/") else "reference/" + n for n in re.findall(r"[\w./-]+\.md", reason)]
    return not any(os.path.isfile(os.path.join(common.GUIDE, n)) for n in notes)


def rows(path):
    """The rows of every table headed Practice | Source note | Followed | Where or reason."""
    out, inside = [], False
    for n, line in enumerate(open(path).read().splitlines(), 1):
        if not line.strip().startswith("|"):
            inside = False
            continue
        c = cells(line)
        if [norm(x) for x in c] == HEAD:
            inside = True
        elif inside and not all(re.fullmatch(r":?-+:?", x) for x in c):
            out.append((n, c))
    return out


def file_findings(key, path):
    out = []

    def bad(msg):
        out.append(Finding("trace", key, msg))

    got = rows(path)
    if not got:
        bad("no rows in a table headed Practice | Source note | Followed | Where or reason")
    cited = set()
    for n, c in got:
        if len(c) != 4:
            bad(f"line {n}: {len(c)} cells, not 4")
            continue
        practice, source, followed, where = c
        if not practice:
            bad(f"line {n}: no practice")
        notes = re.findall(r"[\w./-]+\.md", source)
        if not notes:
            bad(f"line {n}: no source note")
        for note in notes:
            rel = note if note.startswith("reference/") else "reference/" + note
            if os.path.isfile(os.path.join(common.GUIDE, rel)):
                cited.add(rel)
            else:
                bad(f"line {n}: no such note {rel}")
        m = re.match(r"(yes|no)\b[\s,:;-]*(.*)$", followed.strip(" *`"), re.I)
        if not m:
            bad(f"line {n}: Followed is '{followed}', not yes or no")
        elif m.group(1).lower() == "yes":
            if not where:
                bad(f"line {n}: yes needs where the page follows it")
        elif not allowed(m.group(2) or where):
            bad(f"line {n}: 'no' with a reason outside BRIEF.md's list: '{m.group(2) or where}'")
        elif uncited(m.group(2) or where):
            bad(f"line {n}: this reason names the note that says so: '{m.group(2) or where}'")
    if key != common.DL:
        own = f"reference/{common.AREA[key]}/{key}.md"
        if got and os.path.isfile(os.path.join(common.GUIDE, own)) and own not in cited:
            bad(f"no row cites {own}")
    return out


def findings():
    out = []
    for key in list(common.AREA) + [common.DL]:
        path = common.trace_path(key)
        if os.path.exists(path):
            out += file_findings(key, path)
        else:
            out.append(Finding("trace", key, "no trace: " + os.path.relpath(path, common.GUIDE), missing_trace=True))
    return out


if __name__ == "__main__":
    sys.exit(common.report(findings(), sys.argv[1:], missing_fails=True))

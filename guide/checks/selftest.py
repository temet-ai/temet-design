"""Proves the build and the checks catch what they should. Run: python3 -I checks/selftest.py
Each case adds a made-up component page 'zz' to a scratch copy of the guide, breaks one thing and
expects the build or the checks to fail with that finding. The exit status is the verdict."""
import os, shutil, subprocess, sys, tempfile

GUIDE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

PAGE = '''from kit import *
pair = dd(("do", "<i></i>", "Right."), ("dont", "<i></i>", "Wrong."))
page("zz", "components", "Zz", "A made-up item.", group="Actions", built_from=["surface"], hero="<i></i>", thumb="<i></i>", sections=[
    sec("usage", "Usage", usage(["One."], ["Two."])),
    sec("anatomy", "Anatomy", anat('<i data-n="1"></i>', ["Box."])),
    sec("practices", "Best practices", bp(("Do it.", "So."))),
    sec("examples", "Do and don't", pair, pair),
    sec("specs", "Specs", specs([("Height", "--size-control"), ("Sum", "--s2 + --s2", tok("--s2 + --s2"))])),
    sec("access", "Accessibility", p("Reachable.")),
])
'''
TRACE = '''| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| One | reference/components/zz.md | yes | Best practices |
| Two | reference/components/zz.md | no | Dawid's rule: cut corners |
'''


def write(root, rel, text, mode="w"):
    path = os.path.join(root, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, mode) as f:
        f.write(text)


def run(root, script, *args):
    r = subprocess.run([sys.executable, "-I", os.path.join(root, script), *args], capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


failed = 0


def case(criterion, name, expect_exit, expect_text, script="checks/run.py", args=("zz",), page=PAGE, trace=TRACE, css="", also=None):
    """Build the scratch copy, then run script; expect its exit status and a line of its output."""
    global failed
    with tempfile.TemporaryDirectory() as tmp:
        root = os.path.join(tmp, "guide")
        shutil.copytree(GUIDE, root, ignore=shutil.ignore_patterns("look*", "__pycache__", "guide.html"))
        write(root, "ia.py", '\nIA.append(("zz", "components", "Actions", "Zz"))\n', "a")
        if page:
            if 'page("principles"' in page:  # stands in for the real page once it is written
                page += 'kit_pages = __import__("kit").PAGES\nkit_pages[:] = [x for x in kit_pages if x["id"] != "principles"] + [kit_pages[-1]]\n'
            write(root, "pages_zz.py", page)
        write(root, "reference/components/zz.md", "A note.\n")
        if trace:
            write(root, "trace/components/zz.md", trace)
        if css:
            write(root, "components.extra.css", css, "a")
        code, out = run(root, "build.py")
        if script != "build.py" and code == 0:
            code, out = run(root, script, *args)
        wanted = [expect_text] if isinstance(expect_text, str) else expect_text
        ok = code == expect_exit and all(w in out for w in wanted)
        if ok and also:
            ok = also(root)
        failed += not ok
        print(f"{'ok  ' if ok else 'FAIL'} {criterion} {name}: exit {code}")
        for w in wanted:
            print("       " + next((line for line in out.splitlines() if w in line), "missing: " + w + " / " + out.strip()[-300:])[:150])


def built(text):
    return lambda root: text in open(os.path.join(root, "guide.html")).read()


code, out = run(GUIDE, "build.py")
ok = code == 0 and "not written yet:" in out  # the count is the page tasks' to bring to 0
failed += not ok
print(f"{'ok  ' if ok else 'FAIL'} C1 the real guide builds: {out.strip()}")
code, out = run(GUIDE, "checks/run.py")
BASE = code  # a plain run of the real guide; the plain-run cases below add only zz to it
failed += code != 0
print(f"{'ok  ' if code == 0 else 'FAIL'} C1 the real guide's checks: exit {code}: {out.strip().splitlines()[-1]}")

NO_ACCESS = PAGE.replace('    sec("access", "Accessibility", p("Reachable.")),\n', "")
# run.py with no ids, as mike runs it: what warns and what fails.
case("C7", "plain run.py: an unwritten page only warns", BASE, "warning structure zz: not written yet", args=(), page="", trace="")
case("C7", "plain run.py: a written page with no trace only warns", BASE, ["warning structure zz: needs an Accessibility", "warning trace zz: no trace"],
     args=(), page=NO_ACCESS, trace="")
case("C7", "plain run.py: a written, traced page fails, from all four checks", 1,
     ["FAIL structure zz:", "FAIL tokens zz:", "FAIL text zz:", "FAIL trace zz:"], args=(),
     page=PAGE.replace('p("Reachable.")', 'p("Like Material.")').replace('("Height", "--size-control")', '("Height", "--size-control", "32 px")')
     .replace('["Box."]', '["Box.", "Label."]'), trace=TRACE.replace("Dawid's rule: cut corners", "we prefer ours"))
case("C1", "a complete page passes every check", 0, "0 failing, 0 warnings")
case("C3", "a component page without Accessibility fails", 1, "needs an Accessibility section",
     page=PAGE.replace('    sec("access", "Accessibility", p("Reachable.")),\n', ""))
case("C3", "one do and don't pair fails", 1, "at least two do and don't pairs", page=PAGE.replace("pair, pair", "pair"))
case("C3", "anatomy numbers that do not match fail", 1, "anatomy parts numbered to match", page=PAGE.replace('["Box."]', '["Box.", "Label."]'))
PRINCIPLES = '''from kit import *
page("principles", "start", "Principles", "How to decide.", hero="<i></i>", thumb="<i></i>", sections=[
    sec("clarity", "Clarity", p("Say it once.")),
    sec("examples", "Do and don't", dd(("do", "<i></i>", "Right."), ("dont", "<i></i>", "Wrong."))),
])
'''
case("C3", "Principles needs no bp() or tokens table", 0, "0 failing", "checks/structure.py", args=("principles",), page=PRINCIPLES)
case("C3", "Principles without do and don't fails", 1, "needs do and don't", "checks/structure.py", args=("principles",),
     page=PRINCIPLES.replace('''    sec("examples", "Do and don't", dd(("do", "<i></i>", "Right."), ("dont", "<i></i>", "Wrong."))),\n''', ""))
case("C4", "build refuses built_from in a higher layer", 1, "not a lower layer", "build.py", page=PAGE.replace('["surface"]', '["top-bar"]'))
case("C4", "specs values are read from the tokens", 0, "pages", "build.py",
     also=built("<tr><td>Height</td><td>--size-control</td><td>32 px</td></tr><tr><td>Sum</td><td>--s2 + --s2</td><td>16 px</td></tr>"))
case("C4", "a size in rem prints in px, alone and in a sum", 0, "pages", "build.py",
     page=PAGE.replace('p("Reachable.")', 'p("Sum " + tok("--s2 + --size-icon-sm") + "; icon " + tok("--size-icon-sm"))'),
     css="\n:root { --size-icon-sm: 0.875rem; }\n", also=built("Sum 22 px; icon 14 px"))
case("C4", "build refuses an unknown token", 1, "no token --nope", "build.py", page=PAGE.replace('("Height", "--size-control")', '("Height", "--nope")'))
case("C4", "a typed specs value fails", 1, "typed by hand", page=PAGE.replace('("Height", "--size-control")', '("Height", "--size-control", "32 px")'))
for name, css, found in [("a raw colour", ".x-zz { color: #123456; }", "raw colour #123456"),
                         ("a raw size", ".x-zz { width: 13px; }", "raw px size 13px"),
                         ("a raw duration", ".x-zz { transition: opacity 250ms; }", "raw duration 250ms"),
                         ("restyling a component class", ".x-zz .c-btn { color: inherit; }", "restyles a component class: .x-zz .c-btn")]:
    case("C4", name + " in component CSS fails", 1, found, args=("components.extra.css",), css="\n" + css + "\n")
for name, words, found in [("another system's name", "Like Material.", "another design system: 'Material'"),
                           ("a date", "Since 12 March 2025.", "a date"),
                           ("an attribution", "Inspired by others.", "an attribution"),
                           ("Dawid's words", "We are not going to create a sprawl.", "a quote of Dawid")]:
    case("C5", name + " in page text fails", 1, found, page=PAGE.replace('p("Reachable.")', f'p("{words}")'))
case("C5", "a marked example date passes", 0, "0 failing", page=PAGE.replace('p("Reachable.")', 'p(date_example("12 March 2025"))'))
for reason, expect, found in [("Apple says otherwise", 1, "names the note that says so"),
                              ("Apple says otherwise; reference/components/zz.md", 0, "0 failing")]:
    case("C2", f"'{reason}'", expect, found, trace=TRACE.replace("Dawid's rule: cut corners", reason))
case("C2", "a written page without a trace fails trace.py", 1, "no trace", "checks/trace.py", trace="")
case("C2", "a 'no' with a reason outside the list fails", 1, "reason outside", trace=TRACE.replace("Dawid's rule: cut corners", "we prefer ours"))

print(f"{failed} case(s) failed" if failed else "all cases passed")
sys.exit(1 if failed else 0)

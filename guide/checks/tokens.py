"""Values come from tokens. Run: python3 -I tokens.py [--strict] [--all] [id, area or CSS file ...]
- no raw colour, px size or duration in component CSS outside :root (tokens-components.css and *.extra.css);
- no *.extra.css rule selects a c-* component class;
- every value in a specs table is read with tok(), and every token it names exists."""
import os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common, cssread
from common import Finding

NAMED = "white|black|red|green|blue|yellow|orange|purple|pink|gray|grey|silver|maroon|navy|teal|aqua|cyan|magenta|lime|olive|fuchsia"
RAW = [("colour", re.compile(r"(?<![\w-])#[0-9a-fA-F]{3,8}\b|%23[0-9a-fA-F]{3,8}|\b(?:rgba?|hsla?|hwb|oklab|oklch|lab|lch)\(|(?<![\w.#-])(?:" + NAMED + r")(?![\w(-])", re.I)),
       ("px size", re.compile(r"(?<![\w.-])-?(?:\d*\.)?\d+px\b")),
       ("duration", re.compile(r"(?<![\w.-])-?(?:\d*\.)?\d+m?s\b"))]
TYPED = re.compile(r"#[0-9a-fA-F]{3,8}\b|\brgba?\(|(?<![\w.-])(?:\d*\.)?\d+\s?(?:px|ms|ch|rem|em|s|%)(?![\w])")


def css_findings():
    out = []
    for path in cssread.css_files():
        name = os.path.basename(path)
        for at, sel, decls, line in cssread.rules(open(path).read()):
            if name != "tokens-components.css" and not sel.startswith("@") and re.search(r"\.c-[a-zA-Z]", sel):
                out.append(Finding("tokens", name, f"line {line}: restyles a component class: {sel}"))
            if sel == ":root":
                continue
            for prop, val, at_line in decls:
                bare = re.sub(r"var\(\s*--[\w-]+", "var(", val)
                if "url(" not in bare:
                    bare = re.sub(r"\"[^\"]*\"|'[^']*'", "", bare)
                for kind, rx in RAW:
                    for m in rx.finditer(bare):
                        if kind != "colour" and float(re.match(r"-?[\d.]+", m.group(0)).group(0)) == 0:
                            continue
                        out.append(Finding("tokens", name, f"line {at_line}: raw {kind} {m.group(0)} in {sel} {{ {prop} }}"))
    return out


def spec_findings():
    out, toks = [], cssread.tokens()
    for pid, pg in common.pages().items():
        for _, _, h in pg["sections"]:
            for table in re.findall(r'<table class="specs">.*?</table>', h, re.S):
                for row in re.findall(r"<tr><td>(.*?)</td><td>(.*?)</td><td>(.*?)</td></tr>", table, re.S):
                    prop, names, val = row
                    typed = TYPED.search(re.sub(r"<[^>]+>", " ", re.sub("\x02[^\x03]*\x03", " ", val)))
                    if typed:
                        out.append(Finding("tokens", pid, f"specs row '{prop}': value {typed.group(0)} typed by hand; use tok()"))
                    for n in re.findall(r"(?<![\w-])--[a-zA-Z][\w-]*", names):
                        if n not in toks:
                            out.append(Finding("tokens", pid, f"specs row '{prop}': no token {n}"))
    return out


def findings():
    return css_findings() + spec_findings()


if __name__ == "__main__":
    sys.exit(common.report(findings(), sys.argv[1:]))

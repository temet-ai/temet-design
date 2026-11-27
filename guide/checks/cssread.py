"""A small CSS reader for the build and the checks: rules with their selector, declarations and line,
and the token values in every :root block (tokens-components.css first, then *.extra.css by name)."""
import ast, glob, operator, os, re

GUIDE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def _blank(m):
    return re.sub(r"[^\n]", " ", m.group(0))


def rules(text):
    """Yield (at_rules, selector, declarations, line). declarations: [(property, value, line)]."""
    text = re.sub(r"/\*.*?\*/", _blank, text, flags=re.S)
    stack, buf, quote, depth, line, start = [], "", "", 0, 1, 1

    def flush():
        s = buf.strip()
        if s and stack and ":" in s:
            prop, val = s.split(":", 1)
            stack[-1][1].append((prop.strip(), val.strip(), start))

    for ch in text:
        if ch == "\n":
            line += 1
        if quote:
            buf += ch
            if ch == quote:
                quote = ""
            continue
        if ch in "\"'":
            quote = ch
        elif ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
        elif depth == 0 and ch == "{":
            stack.append((" ".join(buf.split()), [], start))
            buf = ""
            continue
        elif depth == 0 and ch == ";":
            flush()
            buf = ""
            continue
        elif depth == 0 and ch == "}":
            flush()
            buf = ""
            if stack:
                sel, decls, at_line = stack.pop()
                if not sel.startswith("@") or decls:
                    yield [s for s, _, _ in stack], sel, decls, at_line
            continue
        if not buf.strip():
            start = line
        buf += ch


def css_files():
    return [os.path.join(GUIDE, "tokens-components.css")] + sorted(glob.glob(os.path.join(GUIDE, "*.extra.css")))


def tokens():
    out = {}
    for f in css_files():
        for at, sel, decls, _ in rules(open(f).read()):
            if sel == ":root" and not at:
                out.update({p: v for p, v, _ in decls if p.startswith("--")})
    return out


NUM = re.compile(r"^(-?(?:\d+\.?\d*|\.\d+))(px|ms|s|ch|em|rem|%)?$")
OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}


def _raw(name, toks, seen=()):
    if name not in toks or name in seen:
        raise KeyError(name)
    return re.sub(r"var\(\s*(--[\w-]+)\s*\)", lambda m: _raw(m.group(1), toks, seen + (name,)), toks[name])


def _num(v):
    return str(int(v)) if v == int(v) else f"{v:g}"


def _one(name, toks):
    """(number, unit) for a measurement, or (None, text) for a colour, face, curve or shadow.
    A rem measurement is given in px, at 16 px to the rem."""
    v = " ".join(_raw(name, toks).split())
    m = NUM.match(v)
    if m:
        if m.group(2) == "rem":
            return float(m.group(1)) * 16, "px"
        return float(m.group(1)), m.group(2) or ""
    if v.startswith("#"):
        return None, v.upper()
    if name.startswith("--face"):
        return None, v.split(",")[0].strip().strip("\"'")
    return None, v


def _calc(expr, toks):
    """Arithmetic on tokens, such as '--s2 + --size-icon + --s2'. Operators need a space on each side."""
    units = set()

    def sub(m):
        n, u = _one(m.group(0), toks)
        if n is None:
            raise ValueError(f"{m.group(0)} is not a number")
        if u:
            units.add(u)
        return repr(n)

    src = re.sub(r"--[a-zA-Z][\w-]*", sub, expr.replace("−", "-").replace("×", "*"))
    if len(units) > 1:
        raise ValueError(f"mixed units in {expr}")

    def ev(node):
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
            return node.value
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub):
            return -ev(node.operand)
        if isinstance(node, ast.BinOp) and type(node.op) in OPS:
            return OPS[type(node.op)](ev(node.left), ev(node.right))
        raise ValueError(f"cannot work out {expr}")

    return float(ev(ast.parse(src.strip(), mode="eval").body)), units.pop() if units else ""


def _unit(n, u):
    return _num(n) + (u if u in ("", "ch", "%", "em") else " " + u)


def value(exprs, toks):
    """The text for one or more token names or sums: '28, 32, 40 px', '#B0135F, #850D47', '30 px'.
    Raises KeyError for an unknown token and ValueError or SyntaxError for a sum that cannot be worked out."""
    got = [_one(e, toks) if re.fullmatch(r"--[\w-]+", e) else _calc(e, toks) for e in exprs]
    if len(got) > 1 and all(n is not None for n, _ in got) and len({u for _, u in got}) == 1 and got[0][1] in ("px", "ms"):
        return ", ".join(_num(n) for n, _ in got) + " " + got[0][1]
    return ", ".join(u if n is None else _unit(n, u) for n, u in got)

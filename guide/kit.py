"""Helpers every page module uses. A page is one dict made with page(); all HTML comes from these helpers.

Sections, in order, match the five layers:
  start (Get started), foundations (layer 1), blocks (layer 2: building blocks), components (layer 3),
  patterns (layer 4), templates (layer 5).
A page's built_from lists page ids in lower sections only; build.py refuses anything else.
"""
import glob, importlib, os, re

SECTIONS = [
    ("start", "Get started", ""),
    ("foundations", "Foundations", "How a screen is laid out, how people move around it and how its areas open and close, then the values every item uses: colour, type, spacing, shape, elevation, motion, icons, writing and accessibility."),
    ("blocks", "Building blocks", "The base items every component is made from: surface, text styles, divider and interaction states."),
    ("components", "Components", "Single controls and labels, each built from building blocks."),
    ("patterns", "Patterns", "Groups of components that make up part of a screen."),
    ("templates", "Templates", "Whole pages, composed from patterns."),
]
LAYER = {sid: n for n, (sid, _, _) in enumerate(SECTIONS)}
PAGES = []


def load_pages():
    """Import every pages_*.py, in ia.py's section order; used by build.py and the checks."""
    here = os.path.dirname(os.path.abspath(__file__))
    order = [s[0] for s in SECTIONS]
    mods = [os.path.basename(f)[:-3] for f in glob.glob(os.path.join(here, "pages_*.py"))]
    for mod in sorted(mods, key=lambda m: (order.index(m[6:]) if m[6:] in order else len(order), m)):
        importlib.import_module(mod)


def page(id, section, title, lede, sections, group=None, built_from=(), hero="", hero_cls="", thumb="", summary=""):
    """Register one page.
    id: url id, lower-case with hyphens. section: one of SECTIONS. group: heading it sits under in the nav (components, patterns).
    lede: one or two sentences: what it is and what it is for.
    sections: list made with sec(). hero: HTML drawn large under the lede. thumb: small HTML for the overview card.
    summary: one line for the overview card (defaults to the lede's first sentence).
    """
    PAGES.append(dict(id=id, section=section, group=group, title=title, lede=lede, sections=list(sections),
                      built_from=list(built_from), hero=hero, hero_cls=hero_cls, thumb=thumb,
                      summary=summary or lede.split(". ")[0].rstrip(".") + "."))


def sec(id, title, *parts):
    """One h2 section. parts: HTML strings in order (use p(), bp(), dd(), anat(), specs()...)."""
    return (id, title, "".join(parts))


def p(*texts):
    return "".join(f"<p>{t}</p>" for t in texts)


def h3(t):
    return f"<h3>{t}</h3>"


def icon(name, cls=""):
    return f'<svg class="ic {cls}" aria-hidden="true"><use href="#i-{name}"/></svg>'


def bp(*items):
    """Best practices. Each item: (lead, detail). The lead is a short imperative sentence; the detail says why or how."""
    return '<ul class="bp">' + "".join(f"<li><b>{a}</b> {b}</li>" for a, b in items) + "</ul>"


def usage(use, avoid):
    """When to use it and when to use something else. Each: list of short lines."""
    def col(title, ic, lines):
        return f'<div><b>{icon(ic)}{title}</b><ul>' + "".join(f"<li>{x}</li>" for x in lines) + "</ul></div>"
    return '<div class="usage">' + col("Use it for", "ok", use) + col("Use something else for", "stop", avoid) + "</div>"


def dd(left, right):
    """A pair of examples. Each side: (kind, html, caption) with kind 'do', 'dont' or 'caution'.
    The html is drawn on a stage; the caption is one sentence saying what is right or wrong in it."""
    labels = {"do": ("Do", "ok"), "dont": ("Don’t", "stop"), "caution": ("Caution", "warn")}
    def item(kind, html, cap):
        word, ic = labels[kind]
        return (f'<div class="dd-item {kind}"><div class="stage center">{html}</div>'
                f'<div class="dd-cap"><b>{icon(ic, "sm")}{word}</b><span>{cap}</span></div></div>')
    return '<div class="dd">' + item(*left) + item(*right) + "</div>"


def anat(stage_html, parts, white=False):
    """Anatomy. Mark each part in stage_html with data-n="1", data-n="2"... ; parts lists their names in that order."""
    return (f'<div class="anat"><div class="stage{" white" if white else ""}">{stage_html}</div><ol>'
            + "".join(f"<li><span>{x}</span></li>" for x in parts) + "</ol></div>")


def variants(items, n=3, white=False):
    """Variants or states side by side. items: (name, html, one line)."""
    return (f'<div class="vars" style="--n:{n}">' + "".join(
        f'<div><div class="stage center{" white" if white else ""}">{h}</div><b>{a}</b><p>{c}</p></div>' for a, h, c in items) + "</div>")


def tok(*names):
    """A token's value, read from the :root blocks when the guide is built.
    tok("--size-control") gives "32 px"; tok("--size-control-sm", "--size-control") gives "28, 32 px";
    tok("--s2 + --size-icon + --s2") adds them up (a space on each side of + - * /).
    build.py refuses a token that no :root block defines."""
    return "\x02" + "|".join(names) + "\x03"


def specs(rows):
    """Measurements and tokens. rows: (property, token) or (property, token, value).
    Without a value, the values of the tokens named in the token cell are shown.
    A value holds words and tok() calls: f"{tok('--cut-s')} cut". Never type a measurement or colour."""
    out = ""
    for row in rows:
        a, b = row[0], row[1]
        c = row[2] if len(row) > 2 else None
        if c is None:
            names = re.findall(r"(?<![\w-])--[a-zA-Z][\w-]*", b)
            c = tok(*names) if names else ""
        out += f"<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>"
    return '<table class="specs"><thead><tr><th>Property</th><th>Token</th><th>Value</th></tr></thead><tbody>' + out + "</tbody></table>"


def date_example(text):
    """A date shown as example data, the one place a date may appear: date_example("26 Nov 2026")."""
    return f'<span data-date-example>{text}</span>'


def stage(html, cls=""):
    return f'<div class="stage {cls}">{html}</div>'


def cap(t):
    return f'<p class="fig-cap">{t}</p>'


def link(page_id, text=None):
    """A link to another page. text defaults to that page's title (filled in by build.py)."""
    return f'<a href="#{page_id}" data-title="{text or ""}">{text or page_id}</a>'


def table(head, rows):
    """A plain table (no token column styling). head: column names; rows: lists of cell HTML."""
    return ('<table class="tbl"><thead><tr>' + "".join(f"<th>{h}</th>" for h in head) + "</tr></thead><tbody>"
            + "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows) + "</tbody></table>")

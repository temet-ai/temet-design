"""Builds guide.html from the page modules. Run: python3 -I build.py
Checks: every built_from id exists and sits in a lower section; every link(#id) points at a page; ids are unique."""
import glob, html, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(1, os.path.join(HERE, "checks"))
import cssread
import kit
from kit import SECTIONS, LAYER, PAGES, icon

kit.load_pages()

E = html.escape
from ia import IA
written = {pg["id"] for pg in PAGES}
stubbed = []
for pid, sec_, grp, title in IA:
    if pid not in written:
        stubbed.append(pid)
        kit.page(pid, sec_, title, "Not written yet.", [], group=grp, built_from=[])
# Order pages as the IA lists them, and check each written page matches it.
ia_pos = {x[0]: i for i, x in enumerate(IA)}
for pg in PAGES:
    if pg["id"] not in ia_pos:
        print("page not in ia.py:", pg["id"]); sys.exit(1)
    _, s2, g2, t2 = IA[ia_pos[pg["id"]]]
    if (pg["section"], pg["group"], pg["title"]) != (s2, g2, t2):
        print("page differs from ia.py:", pg["id"], (pg["section"], pg["group"], pg["title"]), "!=", (s2, g2, t2)); sys.exit(1)
PAGES.sort(key=lambda pg: ia_pos[pg["id"]])
by_id = {}
errors = []
for pg in PAGES:
    if pg["id"] in by_id:
        errors.append(f"duplicate page id {pg['id']}")
    by_id[pg["id"]] = pg
for sid, _, _ in SECTIONS:
    by_id.setdefault(sid, {"id": sid, "title": dict((a, b) for a, b, _ in SECTIONS)[sid], "section": sid})
for pg in PAGES:
    for b in pg["built_from"]:
        if b not in by_id:
            errors.append(f"{pg['id']}: built from unknown page {b}")
        elif LAYER[by_id[b]["section"]] >= LAYER[pg["section"]]:
            errors.append(f"{pg['id']} ({pg['section']}) is built from {b} ({by_id[b]['section']}), not a lower layer")
    if pg["section"] not in ("start", "foundations") and not pg["built_from"] and pg["id"] not in stubbed:
        errors.append(f"{pg['id']}: no built_from")

def fill_links(h):
    def rep(m):
        pid, txt = m.group(1), m.group(2)
        target = pid.split(":")[0]
        if target not in by_id:
            errors.append(f"link to unknown page #{pid}")
            return m.group(0)
        return f'<a href="#{pid}">{txt or E(by_id[target]["title"])}</a>'
    return re.sub(r'<a href="#([a-z0-9:-]+)" data-title="([^"]*)">[^<]*</a>', rep, h)

def built_line(pg):
    if not pg["built_from"]:
        return ""
    return '<p class="pg-from">Built from ' + ", ".join(f'<a href="#{b}">{E(by_id[b]["title"].lower() if by_id[b]["section"] != "start" else by_id[b]["title"])}</a>' for b in pg["built_from"]) + ".</p>"

order = []
for sid, stitle, sdesc in SECTIONS:
    if sid != "start":
        order.append(("overview", sid))
    for pg in PAGES:
        if pg["section"] == sid:
            order.append(("page", pg["id"]))

HEADS = []  # (anchor, page title, heading) for every page, section and sub-heading: the search finds them all

def _slug(x):
    return re.sub(r"[^a-z0-9]+", "-", re.sub(r"<[^>]+>", "", x).lower()).strip("-") or "h"

def link_h3s(pg, sid, stitle, h, used):
    """Gives each plain <h3> in a section an id and a link to itself, so it can be navigated to."""
    def rep(m):
        inner = m.group(1)
        base = f"{sid}--{_slug(inner)}"
        aid, n = base, 2
        while aid in used:
            aid, n = f"{base}-{n}", n + 1
        used.add(aid)
        HEADS.append((f'{pg["id"]}:{aid}', pg["title"], stitle + " › " + re.sub(r"<[^>]+>", "", inner)))
        return f'<h3 id="{pg["id"]}:{aid}"><a class="hd" href="#{pg["id"]}:{aid}">{inner}</a></h3>'
    return re.sub(r"<h3>(.*?)</h3>", rep, h, flags=re.S)

def render_page(pg):
    sname = dict((a, b) for a, b, _ in SECTIONS)[pg["section"]]
    path = f'<div class="pg-path"><a href="#{pg["section"]}">{E(sname)}</a>' + (f" / {E(pg['group'])}" if pg["group"] else "") + "</div>" if pg["section"] != "start" else ""
    hero = f'<div class="pg-hero {pg["hero_cls"]}">{pg["hero"]}</div>' if pg["hero"] else ""
    used = set()
    HEADS.append((pg["id"], pg["title"], ""))
    body = "".join(f'<section id="{pg["id"]}:{sid}" data-toc="{E(t)}"><h2><a class="hd" href="#{pg["id"]}:{sid}">{E(t)}</a></h2>{link_h3s(pg, sid, t, h, used)}</section>'
                   + ("" if HEADS.append((f'{pg["id"]}:{sid}', pg["title"], t)) else "") for sid, t, h in pg["sections"])
    return (f'<article class="pg" data-page="{pg["id"]}" data-section="{pg["section"]}" hidden>{path}<h1><a class="hd" href="#{pg['id']}">{E(pg["title"])}</a></h1>'
            f'<p class="pg-lede">{pg["lede"]}</p>{built_line(pg)}{hero}{body}</article>')

def render_overview(sid):
    stitle = dict((a, b) for a, b, _ in SECTIONS)[sid]
    sdesc = dict((a, c) for a, _, c in SECTIONS)[sid]
    pages = [pg for pg in PAGES if pg["section"] == sid]
    groups = []
    for pg in pages:
        g = pg["group"] or ""
        if not groups or groups[-1][0] != g:
            groups.append((g, []))
        groups[-1][1].append(pg)
    out = ""
    for g, pgs in groups:
        # Three to a row; a row that would be left short is drawn as halves, so every row fills the width.
        halves = {0: 0, 1: 4, 2: 2}[len(pgs) % 3] if len(pgs) > 1 else 0
        cards = "".join(f'<div class="ov-page{" half" if n >= len(pgs) - halves else ""}{" whole" if len(pgs) == 1 else ""}"><div class="ov-thumb">{pg["thumb"]}</div><div class="ov-text"><a href="#{pg["id"]}">{E(pg["title"])}</a><span>{pg["summary"]}</span></div></div>' for n, pg in enumerate(pgs))
        gid = re.sub(r"[^a-z0-9]+", "-", (g or "all").lower()).strip("-")
        out += f'<section class="ov-group" id="{sid}:{gid}" data-toc="{E(g or stitle)}">' + (f'<h2><a class="hd" href="#{sid}:{gid}">{E(g)}</a></h2>' if g else "") + f'<div class="ov">{cards}</div></section>'
    return f'<article class="pg" data-page="{sid}" data-section="{sid}" hidden><h1>{E(stitle)}</h1><p class="pg-lede">{sdesc}</p>{out}</article>'

articles = []
for kind, x in order:
    articles.append(render_overview(x) if kind == "overview" else render_page(by_id[x]))
main_html = fill_links("".join(articles))

# Nav: one block per section; the router shows the current section's block.
nav = ""
for sid, stitle, _ in SECTIONS:
    items = f'<a href="#{sid}" data-to="{sid}">Overview</a>' if sid != "start" else ""
    last_g = None
    for pg in PAGES:
        if pg["section"] != sid:
            continue
        if pg["group"] and pg["group"] != last_g:
            items += f'<div class="c-nav-group">{E(pg["group"])}</div>'
            last_g = pg["group"]
        items += f'<a href="#{pg["id"]}" data-to="{pg["id"]}" data-search="{E((pg["title"] + " " + pg["summary"]).lower())}">{E(pg["title"])}</a>'
    nav += f'<div class="s-navsec" data-section="{sid}" hidden><div class="c-nav-group">{E(stitle)}</div>{items}</div>'

sections_links = "".join(f'<a href="#{sid}" data-sec="{sid}">{E(t)}</a>' for sid, t, _ in SECTIONS)
seq = [x if k == "page" else x for k, x in order]
first = PAGES[0]["id"] if PAGES else "foundations"

TOKENS = cssread.tokens()

def fill_tokens(h):
    def rep(m):
        names = m.group(1).split("|")
        try:
            return E(cssread.value(names, TOKENS))
        except KeyError as e:
            errors.append(f"tok(): no token {e.args[0]} in any :root block")
        except (ValueError, SyntaxError) as e:
            errors.append(f"tok({', '.join(names)}): {e}")
        return m.group(0)
    return re.sub("\x02([^\x03]*)\x03", rep, h)

main_html = fill_tokens(main_html)
nav = fill_tokens(nav)

if errors:
    print("BUILD ERRORS:\n  " + "\n  ".join(errors))
    sys.exit(1)

heads_html = '<div class="s-navsec" data-section="headings" hidden>' + "".join(
    f'<a href="#{a}" data-search="{E((pt + " " + ht).lower())}">{E(pt + (" › " + ht if ht else ""))}</a>' for a, pt, ht in HEADS if ht) + "</div>"
css = open(os.path.join(HERE, "tokens-components.css")).read() + open(os.path.join(HERE, "site.css")).read()
for f in sorted(glob.glob(os.path.join(HERE, "*.extra.css"))):
    css += f"\n/* {os.path.basename(f)} */\n" + open(f).read()
# motion.js holds every movement and comes first: the components and the demos all call it.
extra_js = open(os.path.join(HERE, "motion.js")).read() + "\n" + "".join(open(f).read() + "\n" for f in sorted(glob.glob(os.path.join(HERE, "*.extra.js"))))
js = open(os.path.join(HERE, "router.js")).read().replace("__SEQ__", repr(seq)).replace("__FIRST__", first)
titles = {k: v["title"] for k, v in by_id.items()}
js = js.replace("__TITLES__", repr(titles))
doc = f'''<!doctype html><meta charset="utf-8">
<title>Design system</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..700&family=Big+Shoulders+Display:wght@700&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>{css}</style>
{open(os.path.join(HERE, "sprite.html")).read()}
<header class="s-top c-top"><a class="c-brand" href="#{first}"><span class="c-mark"></span>Design system</a><nav class="s-sections c-top-links" aria-label="Sections">{sections_links}</nav>
<div class="c-top-end"><label class="s-search c-search">{icon("search")}<input class="c-input" type="search" placeholder="Search the guide" aria-label="Search the guide" id="q"></label></div></header>
<div class="s-body"><nav class="s-nav c-nav" aria-label="Pages">{nav}{heads_html}<div class="s-navsec" data-section="search" hidden></div></nav>
<main class="s-main"><div class="s-pages">{main_html}</div><nav class="s-toc" aria-label="On this page"><span class="lbl">On this page</span><div id="toc"></div></nav></main></div>
<script>window.PLAY = {{}};\n{extra_js}</script>\n<script>{js}</script>'''
open(os.path.join(HERE, "guide.html"), "w", encoding="utf-8").write(doc)
print(f"built guide.html: {len(PAGES)} pages, {len(doc)//1024} KB; not written yet: {len(stubbed)}" + (f" ({', '.join(stubbed)})" if stubbed else ""))

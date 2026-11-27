"""The first three Foundations pages: Layout, Navigation, and Opening and closing.
They cover the area a person sees and how they move through it, so they come before Colour. Drawing classes are
f-lay-, f-nav- and f-oc-, at the end of foundations.extra.css."""
from kit import *

T = 'tabindex="-1"'  # drawings are pictures: not in the keyboard order
_STI = {"info": "info", "success": "ok", "warning": "warn", "danger": "stop", "neutral": "wait"}


def st(kind, word, ic=None):
    """A status label: its icon, its word and its colour."""
    return f'<span class="c-status {kind}">{icon(ic or _STI[kind], "sm")}{word}</span>'


def k(t):
    """A token or class name in running text."""
    return f"<code class='code'>{t}</code>"


def num(n, cls="f-nav-m"):
    """A numbered mark on a drawing, keyed to the list under it."""
    return f'<span class="f-ord {cls}" aria-hidden="true">{n}</span>'


def keys(items, cls=""):
    return f'<ol class="f-keys {cls}">' + "".join(f"<li>{num(i + 1, '')}<span>{t}</span></li>" for i, t in enumerate(items)) + "</ol>"


def lines(items, cls="f-lay-row"):
    return "".join(f'<div class="{cls}">{a}<span class="end">{b}</span></div>' for a, b in items)


def vgrid(items, n=3):
    """Variants side by side whose stages share one height."""
    return (f'<div class="vars f-lay-eq" style="--n:{n}">' + "".join(
        f'<div><div class="stage center">{h}</div><b>{a}</b><p>{c}</p></div>' for a, h, c in items) + "</div>")


def sk(w, cls=""):
    return f'<span class="f-sk {cls} f-w-{w}"></span>'


def csec(title, cnt, rows, open_=False, end="", work=False):
    """One section of a section stack. Clicking its header opens and closes it; work=True keeps it in the keyboard order."""
    body = "".join(f'<div class="c-line">{a}<span class="end">{b}</span></div>' for a, b in rows)
    t = "" if work else f" {T}"
    return (f'<div class="c-sec"{" data-open" if open_ else ""}>'
            f'<button class="c-sec-head"{t} aria-expanded="{"true" if open_ else "false"}">{title}<span class="cnt">{cnt}</span>'
            + (f'<span class="end">{end}</span>' if end else "") + "</button>"
            f'<div class="c-sec-body"{"" if open_ else " style=height:0px"}><div>{body}</div></div></div>')


RUN = st("info", "Running", "running")
AGENTS = [("planner", RUN), ("worker 1", RUN), ("reviewer", st("neutral", "Queued")), ("worker 2", st("success", "Done"))]
CHECKS = [("types", st("success", "Passed")), ("lint", st("warning", "2 warnings")), ("tests", st("danger", "3 failed"))]
SESSIONS = [("Fix the session sort order", RUN, True), ("Route links by profile", st("danger", "Checks failed"), False),
            ("Add the docker kit", st("warning", "Waiting for you"), False)]
NAV = [("Live", [("run", "Running", "4"), ("clock", "Waiting for you", "2")]),
       ("History", [("file", "Today", "12"), ("layers", "All sessions", "316")])]


# ---------- Frame parts, drawn with the system's own components ----------
def topbar(cur="Sessions", links=("Sessions", "Fleets", "Knowledge"), end=True, mark=None):
    ls = "".join(f'<a {T}' + (' aria-current="page"' if l == cur else "") + f">{l}</a>" + (num(mark) if mark and l == cur else "") for l in links)
    e = (f'<div class="c-top-end"><button class="c-btn quiet icon" {T} aria-label="Help">{icon("help", "lg")}</button>'
         f'<button class="c-btn quiet icon" {T} aria-label="Account">{icon("user", "lg")}</button></div>') if end else ""
    return f'<header class="c-top"><span class="c-brand"><span class="c-mark"></span>mike</span><nav class="c-top-links" aria-label="Main">{ls}</nav>{e}</header>'


def navlist(cur="Running", groups=NAV, mark=None, counts=True):
    out = '<nav class="c-nav" aria-label="Sessions">'
    for g, items in groups:
        out += f'<div class="c-nav-group">{g}</div>'
        for ic, label, n in items:
            c = ' aria-current="page"' if label == cur else ""
            out += f'<a {T}{c}>{icon(ic)}{label}' + (f'<span class="cnt">{n}</span>' if counts else "") + (num(mark) if mark and label == cur else "") + "</a>"
    return out + "</nav>"


def stable(rows=SESSIONS, sel=True, head=True):
    h = '<thead><tr><th>Session</th><th>Status</th></tr></thead>' if head else ""
    body = "".join(f'<tr class="{"sel" if s and sel else ""}"><td><a {T}>{a}</a></td><td>{b}</td></tr>' for a, b, s in rows)
    return f'<div class="f-lay-box"><table class="c-table">{h}<tbody>{body}</tbody></table></div>'


def pane_head(name="temet-work", status=RUN, close=True):
    c = f'<button class="c-btn quiet icon sm f-lay-push" {T} aria-label="Close details of {name}">{icon("close")}</button>' if close else ""
    return f'<div class="f-lay-pane-head"><b>{name}</b>{status}{c}</div>'


# ====================================================================================================
# Layout
# ====================================================================================================
def lay_window():
    main = ('<div class="f-lay-head"><div class="f-lay-head-row"><div class="c-text-title">All sessions</div>'
            f'<button class="c-btn primary sm f-lay-push" {T}>{icon("plus")}Start</button></div>'
            '<span class="f-lay-meta">316 sessions, 4 running</span></div>'
            f'<div class="f-lay-body">{stable()}</div>')
    pane = pane_head() + csec("Checks", "3", CHECKS, True, st("danger", "1 failed")) + csec("Agents", "4", AGENTS, False, "2 running")
    return (f'<div class="f-lay-win"><div class="f-lay-r-top">{topbar(cur="Sessions")}</div>'
            f'<div class="f-lay-r-nav">{navlist(cur="All sessions")}</div>'
            f'<div class="f-lay-r-main">{main}</div><div class="f-lay-r-pane">{pane}</div></div>')


lay_hero = ('<div class="f-lay-hero"><span class="f-lay-key top">Top bar</span>' + lay_window()
            + '<div class="f-lay-keys"><span>Nav bar</span><span>Main area</span><span>Side pane</span></div></div>')

TILES = [("Sessions", "14", "today"), ("Turns", "312", "today"), ("Cost", "$9.40", "today"), ("Checks run", "86", "today"), ("Fleets", "2", "this week"), ("Agents", "6", "this week")]


def tile(n, v, l=""):
    return f'<div class="f-lay-tile"><span>{n}</span><b>{v}</b>' + (f"<span>{l}</span>" if l else "") + "</div>"


def areas():
    head = ('<div class="f-lay-o"><span class="f-tag">page header</span><div class="f-lay-head-row"><div class="c-text-title">temet-work</div>'
            f'{RUN}<button class="c-btn secondary sm f-lay-push" {T}>Pause</button></div></div>')
    figs = '<div class="f-lay-o"><span class="f-tag">area: figures, in a Grid</span><div class="f-lay-figs">' + "".join(tile(*t) for t in TILES[:3]) + "</div></div>"
    tbl = ('<div class="f-lay-o"><span class="f-tag">area: a table under its heading</span><b class="c-text-subsection">Recent sessions</b>'
           + stable(sel=False) + "</div>")
    return f'<div class="f-lay-areas">{head}<div class="f-lay-body">{figs}{tbl}</div></div>'


def bu(step):
    a = ""
    if step >= 2:
        rows = (sk(70, "d") + sk(100) + sk(85) + sk(90)) if step >= 4 else ""
        a = f'<div class="a{" line" if step >= 3 else ""}">{rows}</div>'
    return f'<div class="f-lay-bu"><i class="t"></i><i class="n"></i><div class="m">{a}</div></div>'


def win(cols, pane, w):
    m = "".join("<i></i>" for _ in range(cols * 2))
    return (f'<div class="f-lay-col"><div class="f-lay-winmini{"" if pane else " nop"}"><div class="t"></div><div class="n"></div><div class="m" style="--c:{cols}">{m}</div>'
            + ('<div class="p"></div>' if pane else "") + f'</div><span class="f-lay-note">{w}</span></div>')


def dtbl():
    items = [("planner", "temet-work", "12"), ("worker 1", "ask-kit", "4"), ("reviewer", "riski", "9")]
    return ('<div class="f-lay-box"><table class="c-table"><thead><tr><th>Agent</th><th>Project</th><th class="n">Turns</th></tr></thead><tbody>'
            + "".join(f'<tr><td>{a}</td><td>{b}</td><td class="n">{c}</td></tr>' for a, b, c in items) + "</tbody></table></div>")


def tiles(cls=""):
    return f'<div class="f-lay-tiles {cls}">' + "".join(tile(*t) for t in TILES) + "</div>"


def cols(short):
    return (f'<div class="f-lay-cols{" short" if short else ""}"><div><div class="c-card{"" if short else " grow"}"><h4>Checks</h4>{st("success", "types passed")}{st("warning", "lint, 2 warnings")}{st("success", "tests passed")}</div></div>'
            f'<div><div class="c-card"><h4>Agents</h4>{st("info", "4 running", "running")}</div><div class="c-card grow"><h4>Budget</h4><span class="muted">$12 of $40</span></div></div></div>')


def nums(rtl):
    d = ' dir="rtl"' if rtl else ""
    return (f'<div class="f-lay-col"{d}><div class="f-lay-lay mini rw">' + "".join(f"<i>{n}</i>" for n in (1, 2, 3)) + "</div>"
            '<div class="f-lay-lay mini sp"><i></i><i></i></div></div>')


def lay_items():
    stack = ('<div class="c-stack f-lay-hst">' + "".join(f'<div class="c-field"><span class="c-label">{l}</span><input class="c-input sm" {T} value="{v}"></div>' for l, v in (("Project", "temet-work"), ("Budget in dollars", "40"))) + "</div>")
    row = f'<div class="c-row"><button class="c-btn quiet sm" {T}>Cancel</button><button class="c-btn secondary sm" {T}>Save draft</button><button class="c-btn primary sm" {T}>Start</button></div>'
    grid = '<div class="c-grid f-lay-hgr">' + "".join(f'<div class="f-lay-tile"><span>{n}</span><b>{v}</b></div>' for n, v, _ in TILES) + "</div>"
    split = (f'<div class="c-split f-lay-hsp"><div class="pane">{lines(AGENTS[:3])}</div><span class="c-handle"></span>'
             f'<div class="pane"><b>planner</b><span class="muted">temet-work</span>{RUN}</div></div>')
    items = [("Stack", ".c-stack", stack, "Items one under another, with one gap."), ("Row", ".c-row", row, "Items side by side, centred on one line; it wraps when it runs out of room."),
             ("Grid", ".c-grid", grid, "Equal columns that fill the width."), ("Split", ".c-split", split, "A region that fills and a fixed one, meeting at one line.")]
    return '<div class="f-lay-lays">' + "".join(f'<div><div class="f-lay-lay2">{h}</div><b class="f-lay-name">{a} <span class="f-tag">{c}</span></b><p class="f-lay-note">{d}</p></div>' for a, c, h, d in items) + "</div>"


page("layout", "foundations", "Layout",
     "Layout divides the window into regions and the regions into areas, and places everything in them with four layout items: Stack, Row, Grid and Split. The layout items alone set the space between things, so a component never carries a margin of its own.",
     hero=lay_hero, hero_cls="left",
     thumb='<div class="f-lay-th"><i class="t"></i><i class="n"></i><i class="m"></i><i class="p"></i></div>',
     summary="The window's regions, the areas in them, the four layout items, filling the width and density.",
     sections=[
    sec("window", "The window and its regions",
        p("Every screen is one window divided into four regions. The top bar runs across the top, and the nav bar runs down the start side under it. The main area takes the rest of the width, and while an item is selected the side pane sits at the end beside it. Regions meet at one line, and every item on the screen sits inside one of them; only a menu, popover, dialog or toast is drawn over them, while it is open."),
        table(["Region", "Where", "What it holds", "Pattern"], [
            ["Top bar", "Across the top of the window", "The product's name, the main sections, search, help and the account", link("top-bar")],
            ["Nav bar", "Down the start side, under the top bar", "The pages of the current section", link("nav-bar")],
            ["Main area", "The rest of the width", "The page: its header, then its areas", link("page-header")],
            ["Side pane", "At the end, beside the main area, while an item is selected", "The details of the item selected in the main area", link("panel")]]),
        p("Every screen has the same regions in the same places, so people find the pages, search and the account where they found them on the last screen. The widths of the regions and what scrolls are set on " + link("app-shell") + ", how people move from screen to screen on " + link("navigation") + ", and how the side pane opens and closes on " + link("opening-closing") + ".")),
    sec("areas", "Regions hold areas",
        p("Inside a region, content is grouped into areas. An area is one block with one job, such as a table, a set of figures, a chart, a form or a panel, and it is a surface of its own or a group under a heading. The main area holds the page header first and the page's areas under it, with the one people read first at the top. The side pane holds one panel. Areas of the same rank sit side by side in a Row or a Grid, an area that belongs to another sits inside it, and an action sits in the area it acts on."),
        stage(areas(), "f-lay-mt"),
        cap("Each dashed outline is one area of the main area.")),
    sec("items", "Layout items",
        table(["Item", "Class", "Arranges", "Gap", "Used for"], [
            ["Stack", k(".c-stack"), "Top to bottom", k("--gap") + ", " + tok("--s3") + " by default", "Fields in a form, lines in a card, the areas of a page"],
            ["Row", k(".c-row"), "Start to end, centred on the row's height; wraps when it runs out of room", k("--gap") + ", " + tok("--s3") + " by default", "Buttons, toolbars, a label and its value"],
            ["Grid", k(".c-grid"), "Equal columns, " + k("--cols") + " of them, in rows of equal height", k("--gap") + ", " + tok("--s4") + " by default", "Cards and dashboard tiles; a lead item may span two columns"],
            ["Split", k(".c-split"), "A region that fills beside a fixed one at the end, meeting at one line; a " + k(".c-handle") + " on the line resizes them", "None; " + k(".c-split.apart") + " sets two surfaces " + k("--gap-pane") + " apart", "The main area and the side pane; a list and its detail"]]),
        p("Each gap is a step of the scale on " + link("spacing") + "."),
        lay_items()),
    sec("nesting", "Nesting",
        p("Layout items nest, and each runs in one direction, so a layout that runs both ways is two items, one inside the other. A Split joins the main area and the side pane, the main area is a Stack of a header and a Grid, and each card in the Grid is a Stack. A window has at most one Split each way."),
        stage('<div class="f-lay-nesting f-lay-o"><span class="f-tag">.c-split</span>'
              '<div class="main f-lay-o"><span class="f-tag">.c-stack</span><div class="head"><i class="sk"></i></div>'
              '<div class="cards f-lay-o"><span class="f-tag">.c-grid</span>'
              + "".join('<div class="card f-lay-o"><span class="f-tag">.c-stack</span><i class="sk"></i><i class="sk short"></i></div>' for _ in range(3))
              + '</div></div><div class="pane f-lay-o"><span class="f-tag">side pane</span><i class="sk"></i><i class="sk short"></i></div></div>', "f-lay-mt")),
    sec("buildup", "How a screen builds up",
        p("A screen builds up in the order it is made: region by region, and inside each region area by area. An area appears first, then its border draws around it, then its rows arrive one after another from the top. The order shows what holds what. An area that opens later, such as the side pane, builds up the same way. The time each step takes is set on " + link("motion") + "."),
        vgrid([("The regions", bu(1), ""), ("An area", bu(2), ""),
               ("Its border", bu(3), ""), ("Its rows", bu(4), "")], n=4)),
    sec("space", "Only layout items set space",
        p("A component has padding inside its own frame and nothing outside it. The gap of the layout item around it sets the space to its neighbours, so the same button sits in a toolbar Row and at the foot of a form Stack unchanged."),
        vgrid([("In a toolbar Row", f'<div class="c-row f-lay-gap2"><button class="c-btn quiet sm" {T}>Cancel</button><button class="c-btn secondary sm" {T}>Save draft</button><button class="c-btn primary sm" {T}>Start</button></div>', k("--gap") + " on the Row."),
               ("At the foot of a form Stack", f'<div class="c-stack f-lay-gap4"><div class="c-field"><span class="c-label">Budget in dollars</span><input class="c-input sm" {T} value="40"></div><div class="c-row f-lay-gap2"><button class="c-btn primary sm" {T}>Start</button></div></div>', k("--gap") + " on the Stack.")], n=2),
        '<pre class="f-lay-code">&lt;div class="c-row" style="--gap: var(--s2)"&gt;\n  &lt;button class="c-btn secondary"&gt;Save draft&lt;/button&gt;\n  &lt;button class="c-btn primary"&gt;Start session&lt;/button&gt;\n&lt;/div&gt;</pre>'),
    sec("alignment", "Alignment",
        p("Items line up on one start edge: the content of the top bar, the page header and the columns of the main area begin on the same line. Inside a row, controls and text centre on its height; a list keeps one alignment and one icon size for every row; in a column of fields, labels and controls share one start edge; and groups of controls side by side hold a similar number of controls. Pages and forms align to the start, and a dialog that sets labels beside their controls centres the two columns as a pair. Place the primary content at the top start edge."),
        stage('<div class="f-lay-edge"><div class="top"><i class="sk d"></i></div><div class="nav"></div><div class="main"><i class="sk d"></i><i class="sk"></i>'
              '<div class="cols"><i></i><i></i><i></i></div></div><span class="mark"></span></div>', "f-lay-mt"),
        cap("The dashed line is the shared start edge.")),
    sec("width", "Filling the width",
        p("A Grid fills its area: a wider area gets more columns while controls keep their width, columns end level at the bottom, and the regions of a Split run its full height. Extra width goes to tables and to more columns. Reading text stops at its line length on " + link("text-styles") + ", a form at its width on " + link("form") + ", and a page with one region at " + k("--size-content-max") + ", centred. A Grid of cards may set a smallest card width and fit as many columns as reach it. Region widths are set on " + link("app-shell") + ".")),
    sec("panes", "Split and panes",
        p("A Split puts two parts of one record, or a list and its detail, side by side, where a second window or an overlay would hide one of them. One region fills and one has a fixed width at the end. A side pane holds what supports the main area, and a hierarchy opens each choice's detail toward the end."),
        p(f"A {k('.c-handle')} on the line resizes the regions; its target and pointer are on " + link("interaction") + f". A drag snaps to {k('--size-pane')} and to half the width, and with the handle focused, Enter closes or opens the pane and each arrow key moves the line by {tok('--s4')}. A pane has a smallest and a largest width, set with its region on " + link("app-shell") + "; dragged to its end it closes, and it keeps the width it was left at unless it opens for a single task. The other ways the side pane opens and closes are on " + link("opening-closing") + ". Two separate surfaces sit " + k("--gap-pane") + " apart, with the handle in the gap."),
        stage('<div class="c-split f-lay-splitd"><div class="pane"><b class="c-text-subsection">Sessions</b>' + lines(AGENTS) + '<span class="f-tag w">fills</span></div>'
              '<span class="c-handle f-lay-hitshow"></span><div class="pane"><b class="c-text-subsection">planner</b><span class="muted">temet-work, started 14:05</span>' + RUN + '<span class="f-tag w">fixed, --size-pane</span></div></div>', "f-lay-mt")),
    sec("narrower", "Narrower windows show less",
        p("Screens are designed at 1440 px and follow the width of their own area as the window changes, down to the narrowest window the app allows. A narrower area shows less at the same scale: the side pane closes first, then a Grid drops a column, then a Split becomes a Stack. A wider one adds columns, panes or secondary text. Every function stays at every width, the page never scrolls sideways, and a wide table scrolls in its own frame. Check a screen at full width, at the narrowest window and on the widest screen."),
        p("When the text grows, as set on " + link("accessibility") + ", a Row wraps into a Stack and a Grid drops columns. Strings have room to run half again as long, for other languages."),
        stage('<div class="f-lay-wins">' + win(3, True, "Full width: nav bar, three columns, side pane.") + win(3, False, "Narrower: the side pane closes.") + win(2, False, "Narrower still: the Grid drops a column.") + "</div>", "f-lay-mt")),
    sec("density", "Density",
        p(f"Rows come in two heights: comfortable, {tok('--size-row')}, the default, and compact, {tok('--size-row-compact')}, for lists and tables people scan. {k('.is-compact')} on a region switches it. Density changes the row height and the space above and below; the text size, the side padding and the spacing scale stay, and every field, row and bar in the region takes the row height. Each screen uses one density, and the template it follows says which: see "
          + link("tool-page") + ", " + link("reading-page") + " and " + link("dashboard") + ". On a screen of data the person may switch it, and it stays as they left it."),
        '<div class="f-lay-dens">' + "<div>" + stage('<div class="f-fill">' + dtbl() + "</div>") + '<b class="f-lay-name">Comfortable</b></div><div>' + stage('<div class="is-compact f-fill">' + dtbl() + "</div>") + '<b class="f-lay-name">Compact</b></div></div>'),
    sec("direction", "Right to left",
        p("Layout items place things in reading order and name their sides start and end, so under " + k('dir="rtl"') + " a Row, a Split and the side pane mirror with the text, and the nav bar moves to the right. Check boxes in a group share one width, so they still line up, and images in a meaningful order, such as steps, reverse. Directional icons are on " + link("icons") + "."),
        vgrid([("Left to right", nums(False), "Items run from the left; the fixed pane is at the right end."),
               ("Right to left", nums(True), "Items run from the right; the fixed pane is at the left end.")], n=2)),
    sec("practices", "Best practices",
        bp(("Keep the same regions on every screen.", "People find the pages, search and the account by their place, and a screen that drops a region moves them."),
           ("Give every area one job.", "A table, a set of figures or a form, each with its own surface or heading, so the page reads as a set of parts."),
           ("Place items with a layout item.", "Stack, Row, Grid or Split sets the space; the items carry no margins."),
           ("Use one gap per layout item.", "A Row or a Grid keeps one gap between all its members, even when their heights differ."),
           ("Build up in the order of what holds what.", "The region, then the area, then its border, then its rows."),
           ("End columns level.", "Columns side by side stop on the same line, so no column leaves a hole under it."),
           ("Use the whole width.", "Spread content across the area in a Grid; one narrow column beside an empty side wastes the window."),
           ("Show less in a narrower window.", "Close the side pane, then drop a column; text and controls keep their size."),
           ("Lay out a floating panel like a page.", "It uses the same layout items, gaps and alignment."),
           ("Keep the screen in source order.", "Nothing is placed out of the flow, so the keyboard moves through the screen in the order the reader sees it; see " + link("accessibility") + "."))),
    sec("examples", "Do and don't",
        dd(("do", cols(False), "Both columns end on the same line."),
           ("dont", cols(True), "The left column stops short and leaves a hole.")),
        dd(("do", tiles(), "The tiles spread across the width in a Grid."),
           ("dont", tiles("narrow"), "One narrow column leaves the right side empty.")),
        dd(("do", f'<div class="c-row"><button class="c-btn secondary" {T}>Save draft</button><button class="c-btn secondary" {T}>Run checks</button><button class="c-btn primary" {T}>Start</button></div>', "The Row sets one gap between the buttons."),
           ("dont", f'<div class="f-lay-gaps none"><button class="c-btn secondary mr" {T}>Save draft</button><button class="c-btn secondary ml" {T}>Run checks</button><button class="c-btn primary ml" {T}>Start</button></div>', "Each button carries its own margin, so the gaps differ."))),
    sec("specs", "Specs",
        specs([("Gap: Stack and Row, by default", "--s3"), ("Gap: Grid, by default", "--s4"),
               ("Between two separate panes", "--gap-pane"), ("Fixed pane width", "--size-pane"), ("Page with one region, at most", "--size-content-max"),
               ("Resize target on a Split line", "--size-handle"), ("Resize step with an arrow key", "--s4"), ("Row height: comfortable, compact", "--size-row, --size-row-compact")])),
])


# ====================================================================================================
# Navigation
# ====================================================================================================
TABS = (("Overview", ""), ("Turns", "48"), ("Changed files", "12"))


def tabs(sel=0, mark=None, items=TABS):
    out = '<div class="c-tabs" role="tablist">'
    for i, (l, n) in enumerate(items):
        out += f'<button class="c-tab" role="tab" aria-selected="{"true" if i == sel else "false"}" {T}>{l}' + (f' <span class="cnt">{n}</span>' if n else "") + "</button>"
    return out + (num(mark) if mark else "") + '<span class="c-tab-ind"></span></div>'


def session_head(path=True, tab=0, marks=False, back=False, title_cls="c-text-title"):
    m = (lambda n: num(n)) if marks else (lambda n: "")
    pth = (f'<nav class="f-nav-path" aria-label="Path"><a {T}>All sessions</a>{m(3)}</nav>' if path else "")
    bk = f'<div><button class="c-btn quiet sm" {T}>{icon("arrow", "f-nav-flip")}Back</button></div>' if back else ""
    t = f'<div class="f-nav-title"><div class="{title_cls}">Fix the session sort order</div>{RUN}{m(4)}</div>'
    tb = f'<div class="f-nav-tabs">{tabs(tab, 5 if marks else None)}</div>' if tab is not None else ""
    return f'<div class="f-nav-head{"" if tab is not None else " plain"}">{bk}{pth}{t}{tb}</div>'


def overview_rows():
    return lines([("Project", "temet-work"), ("Started", "13:25"), ("Agents", "4")])


def nav_window():
    return (f'<div class="f-nav-win wide"><div class="f-nav-r-top">{topbar(cur="Sessions", mark=1)}</div>'
            f'<div class="f-nav-r-nav">{navlist(cur="All sessions", mark=2)}</div>'
            f'<div class="f-nav-r-main">{session_head(marks=True)}<div class="f-nav-body"><div class="f-lay-box">{overview_rows()}</div></div></div></div>')


nav_hero = (nav_window() + keys(["Section: the top bar marks the section the page is in.",
                                 "Page: the nav bar marks the page, and keeps it marked on the pages below it.",
                                 "Path: the way up, to the pages above this one.",
                                 "Title: names the page; the browser tab shows it too.",
                                 "View: the chosen tab, one of the page's views."], "f-nav-keys"))

SHORT_NAV = [("Live", [("run", "Running", "4")]), ("History", [("file", "Today", "12"), ("layers", "All sessions", "316")])]


def still_window(cur, title):
    body = sk(40, "d") + sk(90) + sk(80) + sk(85) + sk(70)
    return (f'<div class="f-nav-win"><div class="f-nav-r-top">{topbar(cur="Sessions", links=("Sessions", "Fleets"), end=False)}</div>'
            f'<div class="f-nav-r-nav">{navlist(cur=cur, groups=SHORT_NAV, counts=False)}</div>'
            f'<div class="f-nav-r-main"><div class="f-nav-head plain"><div class="c-text-subsection">{title}</div></div><div class="f-nav-body">{body}</div></div></div>')


def lead_window(current):
    return (f'<div class="f-nav-win notop"><div class="f-nav-r-nav">{navlist(cur=current, groups=SHORT_NAV, counts=False)}</div>'
            f'<div class="f-nav-r-main">{session_head(tab=None, title_cls="c-text-subsection")}<div class="f-nav-body">{sk(90)}{sk(80)}{sk(85)}</div></div></div>')


def step_list():
    first = ('<div class="f-nav-pg"><div class="f-nav-head plain"><div class="c-text-subsection">All sessions</div></div>'
             f'<div class="f-nav-body">{stable(head=False, sel=False)}</div></div>')
    second = f'<div class="f-nav-pg">{session_head(tab=0, title_cls="c-text-subsection")}<div class="f-nav-body"><div>{overview_rows()}</div></div></div>'
    third = (f'<div class="f-nav-pg">{session_head(tab=1, title_cls="c-text-subsection")}<div class="f-nav-body"><div>'
             + lines([("planner", "Turn 48, 14:10"), ("worker 1", "Turn 47, 14:08"), ("reviewer", "Turn 46, 14:02")]) + "</div></div></div>")
    caps = ["All sessions, opened from the nav bar. A page of the nav bar has no path.",
            "The session, opened from its row. The path leads up to All sessions; Back returns to the list as it was left, with the row selected.",
            "The Turns view of the same page. It has its own address, so it can be linked to and opened again."]
    return '<div class="f-nav-steps">' + "".join(f'{f}<p>{num(i + 1, "")}<span>{c}</span></p>' for i, (f, c) in enumerate(zip((first, second, third), caps))) + "</div>"


page("navigation", "foundations", "Navigation",
     "Navigation is how people move between the places of the app: its sections, the pages of each section and the views of a page. Every place has its own address, and the frame marks which one is open.",
     hero=nav_hero, hero_cls="left",
     thumb='<div class="f-nav-th"><div class="t"><i class="cur"></i><i></i><i></i></div><div class="n"><i></i><i class="cur"></i><i></i><i></i></div><div class="m">'
           + sk(55, "d") + sk(90) + sk(80) + "</div></div>",
     summary="Sections, pages and views; where you are; links, the path, Back and addresses.",
     sections=[
    sec("places", "Sections, pages and views",
        p("The app's places come in levels, and each level has one list. Sections are the product's main parts, linked from the top bar. The pages of the current section are the items of the nav bar, in groups at most two levels deep, as set on " + link("nav-bar") + ". A page that shows one thing in several ways has a view for each, chosen with the tabs in its page header. One item of a list, such as one session, opens beside the list in the side pane, or as a page of its own below the list's page."),
        table(["Level", "Listed in", "Examples"], [
            ["Section", link("top-bar", "The top bar"), "Sessions, Fleets, Knowledge"],
            ["Page", link("nav-bar", "The nav bar"), "Running, Waiting for you, All sessions"],
            ["View", link("tabs", "The tabs") + " in the page header", "Overview, Turns, Changed files"],
            ["Item", "A row of a " + link("data-table", "table") + " or a " + link("card", "card") + " in the main area", "One session or one fleet"]]),
        p("Search in the top bar reaches any place by name; how it works is set on " + link("top-bar") + ".")),
    sec("current", "Where you are",
        p("The current place is marked once at each level: its section in the top bar, its page in the nav bar and its view among the tabs. On a page below a nav item's page, such as one session opened from All sessions, that item stays current. The marks take the current-place look set on " + link("colour") + ", and screen readers hear them as the current page, as set on " + link("nav-item") + ". The title in the page header names the page, and the browser tab shows the same title, as set on " + link("page-header") + ".")),
    sec("links", "Links and buttons",
        p("A link takes people to a place: another page, a view, a part of the same page or another site. A button runs an action where they are. The items of the top bar and the nav bar, the steps of the path and the name of a record in a table or a card are links; Start session and Pause are buttons. A link's words name the place it goes to. How a link opens, in the same window or in a new tab, is set on " + link("link") + ".")),
    sec("back", "Going up and going back",
        p("A page below another shows a path at the top of its page header: a link to each page above it, from the top level down. The path is the way up. The pages of the nav bar are the top level and have no path; the path's parts are on " + link("page-header") + "."),
        p("The browser's Back and Forward move through the pages people have opened, and the app has no Back button of its own: the path links to parent pages, while Back follows browser history. A page returned to with Back shows the view, scroll position, selection and open side pane it was left with. Choosing the current nav item again takes its page back to the top."),
        stage(step_list(), "f-lay-mt")),
    sec("address", "An address for every place",
        p("Every page and every view has its own address, which the browser shows and keeps in its history. A link or a bookmark opens that page on that view. Coming back to a page, with Back, a reload or by opening the app again, shows it as it was left: its view, scroll position, selection and open side pane.")),
    sec("still", "What stays still when the page changes",
        p("When people move to another page, only the main area changes. The top bar and the nav bar stay where they are, each with its own scroll position, and only their current marks move. A page opened from the nav bar or from a link starts at its top. The side pane stays open, as set on " + link("opening-closing") + ", and how the old page gives way to the new one is set on " + link("motion") + "."),
        vgrid([("On Running", still_window("Running", "Running"), "The page Running, from the nav bar."),
               ("On Today", still_window("Today", "Today"), "Only the main area and the nav bar's mark have changed.")], n=2)),
    sec("keyboard", "Moving with the keyboard",
        p("Tab moves through the regions in the order they are drawn, starting with a skip link to the main area, and F6 moves from one region to the next; the order and the skip link are set on " + link("app-shell") + ", and the keys on " + link("accessibility") + ". The browser's own keys for Back, Forward and reloading keep working.")),
    sec("practices", "Best practices",
        bp(("Mark one current place at each level.", "One section, one page and one view; two marks in one list leave people unsure where they are."),
           ("Keep one list of places at each level.", "A second list of pages inside the main area competes with the nav bar."),
           ("Give every page and view its own address.", "People link to it, bookmark it and come back to it as they left it."),
           ("Use a link to go somewhere and a button to act.", "People expect a link to take them to a place and a button to change something where they are."),
           ("Use the browser's Back control.", "Keep app navigation for sections, views and parent pages."),
           ("Keep the frame still between pages.", "The top bar and the nav bar stay in place, so the way to every other place stays where it was."))),
    sec("examples", "Do and don't",
        dd(("do", lead_window("All sessions"), "On a session's page, All sessions stays current."),
           ("dont", lead_window(""), "On a session's page no item is current, so the nav bar no longer says where the page is.")),
        dd(("do", '<div class="f-nav-pg f-fill">' + session_head(tab=None, title_cls="c-text-subsection") + "</div>", "The path leads up to All sessions."),
           ("dont", '<div class="f-nav-pg f-fill">' + session_head(path=False, tab=None, back=True, title_cls="c-text-subsection") + "</div>", "A Back button of the page's own does not say whether it goes up or back.")),
        dd(("do", f'<div class="f-lay-box f-fill"><div class="f-lay-row"><a {T}>Fix the session sort order</a><button class="c-btn secondary sm f-lay-push" {T}>Pause</button></div></div>',
            "The session's name is a link to its page; Pause is a button."),
           ("dont", f'<div class="f-lay-box f-fill"><div class="f-lay-row"><span>Fix the session sort order</span><a class="f-lay-push" {T}>Pause</a><button class="c-btn secondary sm" {T}>Open</button></div></div>',
            "Pause drawn as a link looks like a place to go, and the name of the session goes nowhere."))),
    sec("specs", "Specs",
        specs([("Current place: fill, text", "--accent-subtle, --accent-strong"),
               ("Current nav item: icon colour, icon stroke", "--accent, --stroke-icon-heavy"),
               ("Current top-bar link: line under it", "--line-2, --accent", f"{tok('--line-2')}, {tok('--accent')}"),
               ("Path", "--type-label, --text-muted", f"{tok('--type-label')}, {tok('--text-muted')}"),
               ("Link line", "--line, --accent", f"{tok('--line')}, {tok('--accent')}")])),
])


# ====================================================================================================
# Opening and closing
# ====================================================================================================
def stack(open_=("c",), work=False):
    return ('<div class="c-panel f-fill">'
            + csec("Checks", "3", CHECKS, "c" in open_, st("danger", "1 failed"), work)
            + csec("Agents", "4", AGENTS, "a" in open_, "2 running", work)
            + csec("Changed files", "2", [("router.js", "+40 −12"), ("site.css", "+8 −2")], "f" in open_, "+48 −14", work) + "</div>")


def pane_win(open_=True):
    rows = [("temet-work", True), ("herdr", False), ("ask-kit", False), ("riski", False)]
    tbl = ('<div class="f-lay-box"><table class="c-table"><tbody>'
           + "".join(f'<tr class="{"sel" if s and open_ else ""}"><td>{a}</td></tr>' for a, s in rows) + "</tbody></table></div>")
    pane = (f'<div class="f-oc-pane">{pane_head(status="")}' + lines([("Agents", "4"), ("Turns", "48"), ("Cost", "$12.40")]) + "</div>") if open_ else ""
    return f'<div class="f-oc-win{"" if open_ else " closed"}"><div class="f-oc-main"><b class="c-text-subsection">Projects</b>{tbl}</div>{pane}</div>'


MENU = (f'<div class="c-menu" role="menu"><button class="c-mi" {T}>{icon("edit")}Rename</button><button class="c-mi" {T}>{icon("layers")}Move to fleet…</button>'
        f'<button class="c-mi" {T}>{icon("book")}Open transcript</button><div class="c-sep"></div><button class="c-mi danger" {T}>{icon("stop")}Delete</button></div>')


def page_rows(n=6):
    return "".join(f'<div class="f-lay-row">{sk(w)}</div>' for w in (70, 55, 80, 40, 85, 55, 70, 80)[:n])


def menu_scene(cover=False):
    pressed = "" if cover else " is-pressed"
    pos = "f-oc-over" if cover else "f-oc-below"
    return (f'<div class="f-oc-scene"><div class="f-oc-under"><div><button class="c-btn secondary{pressed}" {T} aria-haspopup="menu" aria-expanded="true">{icon("more")}Actions</button></div>'
            f'<div>{page_rows()}</div></div><div class="{pos}">{MENU}</div></div>')


POP = (f'<div class="c-pop" role="dialog" aria-label="Filter sessions"><span class="lbl">Status</span>'
       f'<div class="f-col"><label class="c-choice"><input type="checkbox" class="c-check" checked {T}>Running</label>'
       f'<label class="c-choice"><input type="checkbox" class="c-check" checked {T}>Waiting for you</label>'
       f'<label class="c-choice"><input type="checkbox" class="c-check" {T}>Done</label></div>'
       f'<div class="acts"><button class="c-btn quiet sm" {T}>Clear</button><button class="c-btn primary sm" {T}>Apply</button></div></div>')


def pop_scene():
    return (f'<div class="f-oc-scene"><div class="f-oc-under"><div><button class="c-btn secondary is-pressed" {T} aria-haspopup="dialog" aria-expanded="true">{icon("filter")}Filter</button></div>'
            f'<div>{page_rows()}</div></div><div class="f-oc-below">{POP}</div></div>')


def dialog(value="docker-kit", changed=False):
    return (f'<div class="c-dialog f-oc-dialog" role="dialog" aria-modal="true" aria-label="Rename fleet"><div class="head"><h4>Rename</h4>'
            f'<button class="c-btn quiet icon sm" aria-label="Close" {T}>{icon("close")}</button></div>'
            f'<div class="c-field"><label class="c-label">Name</label><input class="c-input{" is-focus" if changed else ""}" value="{value}" {T}></div>'
            f'<div class="acts"><button class="c-btn quiet" {T}>Cancel</button><button class="c-btn primary" {T}>Rename</button></div></div>')


def dialog_scene(inner):
    under = sk(40, "d") + f"<div>{page_rows(8)}</div>"
    return f'<div class="f-oc-scene"><div class="f-oc-under">{under}</div><div class="scrim-frame f-oc-scrim">{inner}</div></div>'


oc_hero = variants([("Section", stack(), "Opens in place, under its header."),
                    ("Side pane", pane_win(), "Opens at the end of the window; the main area narrows beside it."),
                    ("Menu and popover", menu_scene(), "Opens beside its button, over the page."),
                    ("Dialog", dialog_scene(dialog()), "Opens in the middle of the window, over a scrim.")], n=2, white=True)

page("opening-closing", "foundations", "Opening and closing",
     "Sections of a stack, the side pane, menus, popovers and dialogs open while people work and close again. Each kind opens in its own place and closes the same few ways, and keyboard focus goes back to where it started.",
     hero=oc_hero, hero_cls="left",
     thumb='<div class="f-oc-th"><i class="b"></i><i class="p"></i></div>',
     summary="Sections, the side pane, menus, popovers and dialogs: what opens them, where they appear and what closes them.",
     sections=[
    sec("kinds", "What opens and closes",
        table(["Area", "Opens from", "Appears", "Meanwhile the page", "Closes with"], [
            ["Section of a stack", "A click on its header, or Enter or Space on it", "In place, under its header; what is below it moves down", "Stays in use", "Its header again"],
            ["Side pane", "Selecting an item in the main area, or Show details", "At the end of the window, beside the main area, which narrows", "Stays in use; nothing is covered", "Its close button, Escape, or its line dragged to the end"],
            ["Menu", "A click on its button, or Enter, Space or Down on it", "Below its button, or above it when there is no room", "Stays in view and in use", "Choosing an item, Escape, Tab, or a click outside"],
            ["Popover", "A click on its button", "Below its button, or above it when there is no room", "Stays in view and in use", "Apply, Escape, a click outside, or its button again"],
            ["Dialog", "A button whose action needs a short task first", "In the middle of the window, over a scrim", "Dimmed, and cannot be used until the dialog closes", "Its buttons, its close button, Escape, or a click on the scrim"],
            ["Alert dialog", "An action that destroys data", "In the middle of the window, over a scrim", "Dimmed, and cannot be used until the dialog closes", "Its two buttons; Escape and a click on the scrim do what the safe button does"]]),
        p("A tooltip shows and goes by itself, as set on " + link("tooltip") + ", and so does a toast, as set on " + link("messages") + ".")),
    sec("sections", "Sections of a stack",
        p("A click anywhere on a section's header, or Enter or Space on it, opens or closes that section. It opens in place under its header, which stays where it is, and what is below it moves down. The other sections stay as they are, so several can be open at once, and focus stays on the header."),
        p("When a stack first appears, only the sections that hold something that needs action are open, such as a failed check. A section people open or close stays that way for that item until the page closes. The parts and look of a section are on " + link("panel") + "."),
        stage(stack(work=True), "f-lay-mt"),
        cap("Click a header to open or close its section.")),
    sec("pane", "The side pane",
        p("Selecting an item in the main area opens the side pane at the end of the window with that item's details, and the item stays selected. The main area narrows to make room, so nothing is covered and both stay in use. Selecting another item changes what the pane shows. The pane stays open while people work in the main area and move between pages, and its own buttons leave it open."),
        p("Its close button or Escape closes it, and so does dragging its line to the end, as set on " + link("layout") + ". A Show details button, or selecting an item, brings it back with what it held. When the window is too narrow for both, the pane closes first."),
        p("Opening the pane leaves focus where it was, on the selected item, so the arrow keys keep moving through the list while the pane follows; F6 moves focus into the pane, as set on " + link("accessibility") + ". Closing the pane puts focus back on the item or the button that opened it."),
        vgrid([("Closed", pane_win(False), "The list takes the whole main area."),
               ("Open", pane_win(True), "The row is selected, and the list narrows beside the pane.")], n=2)),
    sec("popouts", "Menus and popovers",
        p("A menu or a popover opens when its button is clicked, never when the pointer rests on it. It sits beside its button, below it or above it when there is no room, as set on " + link("menu") + " and " + link("popover-dialog") + ". The button shows its pressed look while it is open. The rest of the page stays in view and in use, with no scrim, and the selection on the page stays as it was."),
        p("Choosing an item in a menu runs it and closes the menu; a menu of checks stays open while people tick them. A popover stays open while people set its controls, and Apply closes it. Escape, a click outside or a click on its button closes either one. Closed that way, a menu runs nothing, and a popover keeps what was set in it."),
        vgrid([("Menu", menu_scene(), "Below its button, which looks pressed while the menu is open."),
               ("Popover", pop_scene(), "Below its button, with Apply at the end.")], n=2)),
    sec("dialogs", "Dialogs",
        p("A dialog opens from a button whose action needs a short task or a decision first, such as Rename or Delete. It appears in the middle of the window over the scrim set on " + link("elevation") + ", and the page behind it, the side pane too, cannot be used until it closes."),
        p("It closes with its buttons, its close button, Escape or a click on the scrim. With nothing changed in it, Escape and a click on the scrim close it at once. When it holds changed input, such as a half-filled form, they ask first; how it asks is on " + link("popover-dialog") + ". Cancel and the close button always close it at once."),
        p("Focus moves into the dialog when it opens, to its first field, or to the safe button of an alert dialog, and Tab stays inside it until it closes. Closing puts focus back on the button that opened it."),
        vgrid([("Nothing changed", dialog_scene(dialog()), "A click on the scrim closes the dialog."),
               ("A changed name", dialog_scene(dialog("docker-kit-2", True)), "A click on the scrim, or Escape, asks before the new name is lost.")], n=2)),
    sec("focus", "Focus",
        table(["Area", "When it opens, focus", "When it closes, focus"], [
            ["Section of a stack", "Stays on its header", "Stays on its header"],
            ["Side pane", "Stays on the selected item; F6 moves it into the pane", "Goes back to the item or button that opened the pane"],
            ["Menu", "Moves to the first item", "Goes back to its button; after Tab, moves on"],
            ["Popover", "Moves into the popover", "Goes back to its button"],
            ["Dialog", "Moves to its first field", "Goes back to the button that opened it"],
            ["Alert dialog", "Moves to its safe button", "Goes back to the button that opened it"]])),
    sec("one", "One at a time",
        p("One menu, popover or dialog is open at a time, and none opens another from inside it. Opening one closes any other, so a click on a second menu's button swaps the two. A task that needs a second step changes the content of the dialog already open. Open sections and the side pane stay as they are while a menu, popover or dialog is open.")),
    sec("practices", "Best practices",
        bp(("Open each kind in its own place.", "Sections under their header, the side pane beside the main area, menus and popovers beside their button, dialogs in the middle: people know where to look."),
           ("Put what people keep in view in the side pane.", "A dialog holds the page until it closes, so it is for a short task; details people read while they work go beside the list."),
           ("Close at once when nothing would be lost.", "A click outside or Escape closes a menu, a popover and an unchanged dialog without a question."),
           ("Ask before throwing away changed input.", "A dialog with a changed field asks before a click on the scrim or Escape closes it."),
           ("Send focus back where it came from.", "Closing puts focus on the control that opened the area, so the keyboard carries on from there."),
           ("Open one at a time.", "A second menu, popover or dialog closes the first, and none opens from inside another."))),
    sec("examples", "Do and don't",
        dd(("do", menu_scene(), "The menu opens below its button, which looks pressed while it is open."),
           ("dont", menu_scene(cover=True), "The menu covers the button that opened it.")),
        dd(("do", '<div class="c-panel f-fill">' + csec("Checks", "3", CHECKS, True, st("danger", "1 failed")) + "</div>", "The header opens and closes the section."),
           ("dont", '<div class="c-panel f-fill">' + csec("Checks", "3", CHECKS[:1], True, st("danger", "1 failed"))
            + f'<div class="f-oc-more"><button class="c-btn quiet sm" {T}>Show more</button></div></div>', "A Show more button under the section is a second control for the same thing."))),
    sec("specs", "Specs",
        specs([("Section opens; closes", "--d-panel, --d-small", f"{tok('--d-panel')}; {tok('--d-small')}"),
               ("Side pane opens", "--d-panel"), ("Menu, popover and dialog open", "--d-small"),
               ("Menu or popover to its button", "--s1"),
               ("Menu and popover level", "--depth-raised", "raised"), ("Dialog level", "--depth-overlay", "overlay"),
               ("Scrim", "--scrim, --scrim-blur", "ink at 42 percent, blurred")])),
])

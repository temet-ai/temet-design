from kit import *

T = 'tabindex="-1"'  # drawings are pictures: not in the keyboard order

STATUS_ICON = {"info": "info", "success": "ok", "warning": "warn", "danger": "stop", "neutral": "wait"}


def st(kind, word):
    ic = "running" if "running" in word.lower() else STATUS_ICON[kind]
    return f'<span class="c-status {kind}">{icon(ic, "sm")}{word}</span>'


def anat_wide(stage_html, parts):
    """Anatomy for wide items: the drawing on top, the numbered parts in two columns under it."""
    return (f'<div class="anat wide"><div class="stage">{stage_html}</div><ol>'
            + "".join(f"<li>{x}</li>" for x in parts) + "</ol></div>")


def sk(w, cls=""):
    return f'<i class="sk {cls}" style="width:{w}"></i>'


def wide(html, w="var(--size-pane)"):
    """Give a drawing a fixed width on its stage."""
    return f'<div style="width:{w};max-width:100%">{html}</div>'


# ---------- shared drawings ----------
def topbar(cur="Sessions", links=("Sessions", "Fleets", "Knowledge", "Settings"), search=True, cls="", n=False, mid=""):
    a = lambda k: f' data-n="{k}"' if n else ""
    ls = "".join(f'<a {T}' + (' aria-current="page"' if l == cur else "") + f'>{l}</a>' for l in links)
    s = (f'<label class="p-search"{a(3)}>{icon("search")}<input class="c-input sm p-search-input" type="search" placeholder="Search sessions" aria-label="Search sessions" {T}></label>'
         if search else "")
    return (f'<header class="c-top p-full {cls}"><a class="c-brand" href="#top-bar" aria-label="mike, start page" {T}{a(1)}><span class="c-mark"></span>mike</a>'
            f'<nav class="c-top-links" aria-label="Main"{a(2)}>{ls}</nav>{mid}<div class="c-top-end">{s}'
            f'<button class="c-btn quiet icon" aria-label="Help" {T}{a(4)}>{icon("help", "lg")}</button>'
            f'<button class="c-btn quiet icon" aria-label="Account" {T}{a(5)}>{icon("user", "lg")}</button></div></header>')


def navbar(cls="", n=False, cur="Running", style="", many=False):
    AT = {1: "l", 2: "l", 3: "l", 4: "t", 5: "b"}
    a = lambda k: f' data-n="{k}" data-at="{AT[k]}"' if n else ""
    def item(ic, label, cnt="", k=None):
        c = ' aria-current="page"' if label == cur else ""
        return f'<a {T}{c}{a(k) if k else ""}>{icon(ic)}{label}' + (f'<span class="cnt"{a(4) if k == 3 else ""}>{cnt}</span>' if cnt else "") + "</a>"
    def group(i, name, items, first=False):
        return (f'<button class="c-nav-group" {T} aria-expanded="true" aria-controls="ng{"m" if many else ""}{i}"{a(1) if first else ""}>{name}</button>'
                f'<div class="c-nav-items" id="ng{"m" if many else ""}{i}">{items}</div>')
    if many:
        return (f'<nav class="c-navbar c-nav {cls}" aria-label="Sessions" style="{style}">'
                f'<button class="c-nav-pick" {T} aria-haspopup="listbox" aria-expanded="false"><span>Group</span><b>Live</b></button>'
                + item("run", "Running", "4") + item("clock", "Waiting for you", "2") + "</nav>")
    return (f'<nav class="c-navbar c-nav {cls}" aria-label="Sessions"{a(5)} style="{style}">'
            + group(1, "Live", item("run", "Running", "4", 3) + item("clock", "Waiting for you", "2"), True)
            + group(2, "History", item("file", "Today", "12", 2) + item("layers", "All sessions", "316"))
            + group(3, "Projects", item("grid", "temet-work") + item("grid", "ask-kit") + item("grid", "riski")) + "</nav>")


def pagehead(n=False, tabs=True, acts=None, title="Fix the session sort order", status=("info", "Running"), cls="", path=True):
    a = lambda k: f' data-n="{k}"' if n else ""
    acts = acts if acts is not None else (f'<button class="c-btn secondary" {T}>Pause</button>'
                                          f'<button class="c-btn primary" {T}>Open in terminal</button>')
    tb = (f'<div class="c-tabs" role="tablist"{a(6)}><button class="c-tab" role="tab" aria-selected="true" {T}>Overview</button>'
          f'<button class="c-tab" role="tab" aria-selected="false" {T}>Turns <span class="cnt">48</span></button>'
          f'<button class="c-tab" role="tab" aria-selected="false" {T}>Changed files <span class="cnt">12</span></button>'
          f'<span class="c-tab-ind"></span></div>') if tabs else ""
    tb = f'<div class="p-head-tabs">{tb}</div>' if tabs else ""
    return (f'<div class="p-head{" tabs" if tabs else ""} {cls}">'
            + (f'<nav class="p-head-path" aria-label="Path"{a(1)}><a {T}>Sessions</a><span aria-hidden="true">/</span><span>temet-work</span></nav>' if path else "") +
            f'<div class="p-head-row"><div class="p-head-title"><div><div class="c-text-title"{a(2)}>{title}</div>'
            + (f'<span{a(3)} style="display:inline-flex">{st(*status)}</span>' if status else "")
            + f'</div><div class="p-head-meta"{a(4)}><span>Started <b>13:25</b></span><span>Agents <b class="num">4</b></span></div></div>'
            f'<div class="p-head-acts"{a(5)}>{acts}</div></div>{tb}</div>')


# ====================================================================================================
# Top bar
# ====================================================================================================
page("top-bar", "patterns", "Top bar",
     "The top bar runs across the top of every screen. It names the product and holds what is global: the main sections, search, help and the account.",
     group="Frame", built_from=["link", "button", "text-field", "tooltip", "surface", "divider", "layout", "icons"],
     hero=topbar(), hero_cls="left",
     thumb='<div class="p-th-top"><span class="c-mark"></span>mike<span class="end"></span></div>',
     summary="The product name, the main sections, search, help and the account.",
     sections=[
    sec("usage", "Usage",
        usage(["The name of the product and a way back to its start.", "Links to the 2 to 5 main sections.", "Search across the whole product.", "Help and the account, at the right end."],
              ["The title and actions of the current page: " + link("page-header") + ".", "The pages inside a section: " + link("nav-bar") + ".", "A message about the whole product: a banner, see " + link("messages") + "."])),
    sec("anatomy", "Anatomy",
        anat_wide(topbar(n=True), ["Mark and product name. They share a top line and link to the product's start page.",
                                   "Global links: one per main section. The current section is marked.",
                                   "Search: a text field with a search icon. Its placeholder names what it searches.",
                                   "Help: a quiet icon button.", "Account: a quiet icon button that opens the account menu."])),
    sec("variants", "Variants",
        variants([("With search", topbar(links=("Sessions", "Fleets")), "Products where people look things up by name."),
                  ("Without search", topbar(links=("Sessions", "Fleets", "Knowledge"), search=False), "Small products with a few pages.")], n=1)),
    sec("states", "States",
        p("Links and buttons take their states from " + link("interaction") + ". The link of the current section has the accent subtle fill, accent strong text and a 2 px accent line under it; the others are muted until hovered."),
        variants([("Rest", f'<nav class="c-top-links"><a {T}>Fleets</a></nav>', "Muted text."),
                  ("Hover", f'<nav class="c-top-links"><a class="is-hover" {T}>Fleets</a></nav>', "The hover layer, full text colour."),
                  ("Current", f'<nav class="c-top-links"><a {T} aria-current="page">Sessions</a></nav>', "Accent subtle fill, accent strong text and line.")], n=3)),
    sec("behaviour", "Behaviour",
        p("The top bar stays in place while the page scrolls; " + link("app-shell") + " sets what scrolls, and " + link("navigation") + " what stays still when the page changes."),
        p("The mark and the name go to the product's start page. Search opens its results as a page of their own; pressing / anywhere puts the cursor in the search field. Help and account open a menu below the button, aligned to its right edge.")),
    sec("practices", "Best practices",
        bp(("Keep the top bar the same on every page.", "People find search and the account by place. A page that adds its own items there moves them."),
           ("Name sections in one or two words.", "Sessions, Fleets, Knowledge. A long name pushes search toward the middle."),
           ("Put page titles and actions in the page header.", "The top bar is global; anything about one page belongs in " + link("page-header") + "."),
           ("Keep icon buttons to help and the account.", "Each extra icon at the right end is one more thing to learn. A product-wide action goes in a menu."))),
    sec("examples", "Do and don't",
        dd(("do", topbar(links=("Sessions", "Fleets"), search=False), "The bar holds only global items."),
           ("dont", f'<header class="c-top p-full"><span class="c-brand"><span class="c-mark"></span>mike</span><b style="font-weight:600">temet-work</b><div class="c-top-end"><button class="c-btn primary sm" {T}>Open in terminal</button></div></header>',
            "A page title and its action in the top bar; they belong in the page header.")),
        dd(("do", f'<header class="c-top p-full"><span class="c-brand"><span class="c-mark"></span>mike</span><nav class="c-top-links"><a {T} aria-current="page">Sessions</a><a {T}>Fleets</a></nav></header>', "Mark and name share a top line."),
           ("dont", f'<header class="c-top p-full"><span class="c-brand p-mark-lg" style="align-items:center;font-size:var(--type-caption)"><span class="c-mark"></span>mike</span><nav class="c-top-links"><a {T} aria-current="page">Sessions</a><a {T}>Fleets</a></nav></header>',
            "A mark larger than the name and centred on it; their top edges do not line up."))),
    sec("specs", "Specs",
        specs([("Height", "--size-top-bar"), ("Side padding; gap between groups", "--s4, --s5"),
               ("Link height, side padding; gap between links", "--size-control, --s2, --s1", f"{tok('--size-control')}, {tok('--s2')}; {tok('--s1')}"),
               ("Mark; mark to name", "--size-mark, --s2", f"{tok('--size-mark')}; {tok('--s2')}"),
               ("Product name", "--type-reading, --weight-title", f"{tok('--type-reading')}, weight {tok('--weight-title')}"),
               ("Link text: rest, current", "--type-label, --weight-label, --weight-label-em", f"{tok('--type-label')}, weight {tok('--weight-label')}; current {tok('--weight-label-em')}"),
               ("Current link: fill, text", "--accent-subtle, --accent-strong"),
               ("Search field: width, height", "--size-top-search, --size-control-sm"),
               ("Icon buttons; icon", "--size-control, --size-icon-lg", f"{tok('--size-control')}; {tok('--size-icon-lg')}"),
               ("Background", "--material-bar, --material-blur", "thin material, blurred; opaque grey without translucency"),
               ("Lower line", "--line, --rule", f"{tok('--line')}, {tok('--rule')}"),
               ("State change", "--d-state, --ease-effects", tok("--d-state"))])),
    sec("access", "Accessibility",
        bp(("The bar is a <code class='code'>&lt;header&gt;</code> with a <code class='code'>&lt;nav&gt;</code> for the links.", "The nav is named \"Main\"; the current link has <code class='code'>aria-current=\"page\"</code>."),
           ("Icon buttons have names.", "\"Help\" and \"Account\", with the same words in their tooltips."),
           ("Search has a label.", "The placeholder disappears when typing starts, so the field also carries <code class='code'>aria-label</code>."),
           ("A skip link comes first.", "\"Skip to main area\" is the first stop in the keyboard order; see " + link("app-shell") + "."))),
])

# ====================================================================================================
# Nav bar
# ====================================================================================================
page("nav-bar", "patterns", "Nav bar",
     "The nav bar lists the pages of the current section, down the left side of the screen. It shows where you are and how many things wait on each page.",
     group="Frame", built_from=["nav-item", "surface", "divider", "text-styles", "layout"],
     hero='<div class="row" style="align-items:stretch">' + navbar() + "</div>",
     thumb='<div class="p-th-nav"><i></i><i class="cur"></i><i></i><i></i></div>',
     summary="The pages of the current section, down the left side.",
     sections=[
    sec("usage", "Usage",
        usage(["Moving between the pages of one section.", "Showing counts that change: items waiting, items running.", "Saved views and projects that people open often."],
              ["The main sections of the product: " + link("top-bar") + ".", "Views of the same page: " + link("tabs") + ".", "Actions: " + link("button") + " or " + link("menu") + "."])),
    sec("anatomy", "Anatomy",
        anat(navbar(n=True),
             ["Group label: a button, in the caption style, that opens and closes its group.", "Item: an icon and a label; the whole row is the link.",
              "Current item: accent subtle fill, accent strong text.", "Count, optional, at the right end.", "Container: a surface the height of the window."])),
    sec("variants", "Variants",
        variants([("Nav bar", navbar(), "Icons, labels and counts. The default."),
                  ("Rail", f'<nav class="c-rail" aria-label="Sessions"><a {T} aria-current="page" aria-label="Running">{icon("run")}</a><a {T} aria-label="Waiting for you">{icon("clock")}</a><a {T} aria-label="Today">{icon("file")}</a><a {T} aria-label="All sessions">{icon("layers")}</a><div class="c-sep" style="margin:var(--s1) 0"></div><a {T} aria-label="temet-work">{icon("grid")}</a><a {T} aria-label="ask-kit">{icon("grid")}</a><a {T} aria-label="riski">{icon("grid")}</a></nav>',
                   "Icons only, each with a tooltip. Used where " + link("layout") + " gives the nav less width."),
                  ("Group selector", navbar(many=True), "Past about five groups: a selector at the top names the current group, and the bar lists only that group's items.")], n=3)),
    sec("behaviour", "Behaviour",
        p("Each item is a link to a page, and the item for the page on screen is current, as set on " + link("navigation") + "; nothing else in the bar carries the accent. Counts update while the page is open and do not move the label."),
        p("The bar scrolls on its own when its items are taller than the window, and keeps its scroll position from page to page."),
        h3("Groups"),
        p("A group label is a button. Clicking it opens or closes the group's items; the label carries no chevron or triangle, and <code class='code'>aria-expanded</code> says which state it is in. Each group keeps its state between visits."),
        p("The bar goes two levels deep at most: a group label and its items. Deeper data leaves the nav for a list and a detail beside it in the main area; see " + link("app-shell") + " and " + link("data-table") + "."),
        p("Past about five groups the bar shows one at a time. A selector at the top names the current group and changes the list below it.")),
    sec("practices", "Best practices",
        bp(("Mark exactly one current item.", "The accent marks the current place once; see " + link("colour") + "."),
           ("Keep labels to one line.", "Two or three words. A label that would wrap needs a shorter name."),
           ("Give every item an icon, or none.", "Mixed rows break the left edge the eye runs down."),
           ("Show a count only where it changes what people do.", "Items waiting for you, items running. Omit totals that do not inform an action."),
           ("Order groups by use.", "Live work first, history after, settings last."),
           ("Stop at two levels.", "A group label and its items. A third level goes to a list and detail in the main area."),
           ("Show the current group's items by a selector once groups pass five.", "A bar of six open groups runs off the window."))),
    sec("examples", "Do and don't",
        dd(("do", f'<nav class="c-navbar c-nav"><a {T} aria-current="page">{icon("run")}Running<span class="cnt">4</span></a><a {T}>{icon("clock")}Waiting for you<span class="cnt">2</span></a><a {T}>{icon("file")}Today<span class="cnt">12</span></a></nav>', "One item is current."),
           ("dont", f'<nav class="c-navbar c-nav"><a {T} aria-current="page">{icon("run")}Running<span class="cnt">4</span></a><a {T} aria-current="page">{icon("clock")}Waiting for you<span class="cnt">2</span></a><a {T}>{icon("file")}Today<span class="cnt">12</span></a></nav>', "Two current items: neither says where you are.")),
        dd(("do", f'<nav class="c-navbar c-nav"><a {T}>{icon("clock")}Waiting for you<span class="cnt">2</span></a><a {T}>{icon("layers")}All sessions<span class="cnt">316</span></a></nav>', "Short labels with counts at the right end."),
           ("dont", f'<nav class="c-navbar c-nav"><a {T} style="height:auto;padding-block:var(--s1)">{icon("clock")}Sessions that are waiting for your answer (2)</a><a {T}>{icon("layers")}Every session ever</a></nav>', "A wrapping label with its count in brackets.")),
        dd(("do", '<div class="row" style="align-items:stretch;gap:var(--s4)"><nav class="c-navbar c-nav" aria-label="Clients"><button class="c-nav-group" ' + T + ' aria-expanded="true">Client</button><a ' + T + ' aria-current="page">' + icon("grid") + 'temet-work</a><a ' + T + '>' + icon("grid") + 'temet-proxy</a><a ' + T + '>' + icon("grid") + 'ask-kit</a></nav><div class="c-card"><h4>temet-work milestones</h4><p>M1 Frame, M2 Components, M3 Patterns</p></div></div>', "Client is a group label over its projects; the milestones are in the main area."),
           ("dont", '<nav class="c-navbar c-nav" aria-label="Clients"><div class="c-nav-group">Client</div><a ' + T + '>temet-work</a><a ' + T + ' style="padding-inline-start:var(--s5)">Milestones</a><a ' + T + ' style="padding-inline-start:var(--s7)" aria-current="page">M3</a></nav>', "Three levels, Client, temet-work, milestone M3: the third belongs in a list and detail."))),
    sec("specs", "Specs",
        specs([("Width; as a rail", "--size-nav, --size-rail", f"{tok('--size-nav')}; {tok('--size-rail')}"),
               ("Padding: top and bottom, sides", "--s3, --s2"), ("Item height", "--size-nav-item"),
               ("Item side padding; icon to label", "--s2"), ("Icon", "--size-icon"),
               ("Group label", "--type-caption, --weight-label, --text-muted", f"{tok('--type-caption')}, weight {tok('--weight-label')}, {tok('--text-muted')}"),
               ("Space above and below a group label", "--s3, --s1"),
               ("Item label: rest, current", "--type-label, --weight-label, --weight-label-em", f"{tok('--type-label')}, weight {tok('--weight-label')}; current {tok('--weight-label-em')}"),
               ("Count", "--type-caption, --text-muted", f"{tok('--type-caption')}, {tok('--text-muted')}, tabular figures"),
               ("Current item: fill, text, icon", "--accent-subtle, --accent-strong"),
               ("Current icon stroke", "--stroke-icon-heavy"),
               ("Rail item height", "--size-control-lg"),
               ("Corner of an item", "--cut-s", f"{tok('--cut-s')} cut, top left and bottom right"),
               ("Background", "--material-sidebar, --material-blur", "regular material, blurred"),
               ("Line on the side that meets the main area", "--line, --rule", f"{tok('--line')}, {tok('--rule')}")])),
    sec("access", "Accessibility",
        bp(("The bar is a <code class='code'>&lt;nav&gt;</code> named for its section.", "\"Sessions\", so it is told apart from the top bar's \"Main\" nav."),
           ("The current item has <code class='code'>aria-current=\"page\"</code>.", "Screen readers say \"current page\"; the fill alone says nothing to them."),
           ("Counts are read with their label.", "\"Waiting for you, 2\". A count that changes is not announced on its own."),
           ("Rail items have names and tooltips.", "<code class='code'>aria-label</code> carries the label the rail hides."))),
])

# ====================================================================================================
# Page header
# ====================================================================================================
page("page-header", "patterns", "Page header",
     "The page header sits at the top of the main area. It says where the page is, names what it shows, gives its state and holds the actions and tabs for the whole page.",
     group="Frame", built_from=["link", "status-label", "button", "tabs", "text-styles", "layout", "divider"],
     hero='<div class="p-win">' + pagehead() + "</div>", hero_cls="left",
     thumb='<div class="p-th-box">' + sk("60px") + sk("150px", "d") + '<div class="row" style="gap:6px;justify-content:flex-end"><i class="sk" style="width:40px;height:12px"></i><i class="sk" style="width:40px;height:12px;background:var(--accent)"></i></div></div>',
     summary="Where the page is, its title, its state, its actions and its tabs.",
     sections=[
    sec("usage", "Usage",
        usage(["The title of every page in the main area.", "Actions that apply to the whole page.", "Tabs that switch between views of the same thing."],
              ["Product-wide items: " + link("top-bar") + ".", "Actions on one row or one item: put them in the row, see " + link("data-table") + ".", "Messages about the page: a callout under the header, see " + link("messages") + "."])),
    sec("anatomy", "Anatomy",
        anat_wide('<div class="p-win">' + pagehead(n=True) + "</div>",
                  ["Path: links to the pages above this one. Left out on top-level pages.", "Title: the page title text style.",
                   "Status label, optional, after the title.", "Details, optional: label and value pairs that add to the title and path.",
                   "Actions: secondary buttons, then the primary one at the right end.", "Tabs, optional, along the lower edge."])),
    sec("variants", "Variants",
        variants([("With tabs", '<div class="p-win">' + pagehead() + "</div>", "A thing with several views: a session's overview, turns and files."),
                  ("Without tabs", '<div class="p-win">' + pagehead(tabs=False, path=False, title="Sessions", status=None, acts=f'<button class="c-btn primary" {T}>{icon("plus")}Start</button>').replace('<div class="p-head-meta"><span>Started <b>13:25</b></span><span>Agents <b class="num">4</b></span></div>', '<div class="p-head-meta"><span>316 total, 4 running</span></div>') + "</div>",
                   "A list or a single view. Top-level pages drop the path.")], n=1)),
    sec("behaviour", "Behaviour",
        p("The header scrolls away with the page. Tabs switch the view below the header without changing the title; each view has its own address, as set on " + link("navigation") + "."),
        p("When the thing on the page changes state, the status label changes in place. Actions that no longer apply are removed; an action that cannot run yet stays and says why, as " + link("button") + " describes.")),
    sec("practices", "Best practices",
        bp(("Name the thing in the title.", "\"Fix the session sort order\", the name of the session. A title like \"Session details\" makes every page look the same."),
           ("Treat the header as one area for buttons.", "It holds one primary button; " + link("button") + " covers the rest."),
           ("Keep details to label and value pairs.", "Started 13:25, Agents 4. Omit details already shown in the path or title."),
           ("Put tabs here only when they switch the whole page.", "Tabs inside a panel or a card belong to that panel or card."))),
    sec("examples", "Do and don't",
        dd(("do", '<div class="p-win">' + pagehead(tabs=False, acts="", title="Add the docker kit", status=("warning", "Waiting for you")).replace("p-head-meta", "p-head-meta vh") + "</div>", "The title names the session."),
           ("dont", '<div class="p-win">' + pagehead(tabs=False, acts="", title="Session details", status=("warning", "Waiting for you")).replace("p-head-meta", "p-head-meta vh") + "</div>", "A generic title: every session page reads the same.")),
        dd(("do", f'<div class="row"><button class="c-btn secondary sm" {T}>Pause</button><button class="c-btn primary sm" {T}>Open in terminal</button></div>', "Secondary first, the one primary action at the right end."),
           ("dont", f'<div class="row"><button class="c-btn primary sm" {T}>Pause</button><button class="c-btn primary sm" {T}>Rename</button><button class="c-btn primary sm" {T}>Open in terminal</button></div>', "Three primary buttons in one header."))),
    sec("specs", "Specs",
        specs([("Padding: top and bottom, sides", "--s4, --s5"), ("Gap between rows", "--s2"),
               ("Path", "--type-label, --text-muted", f"{tok('--type-label')}, {tok('--text-muted')}"),
               ("Title", "--type-title, --weight-title, --wdth-heading", f"{tok('--type-title')}, weight {tok('--weight-title')}, width {tok('--wdth-heading')}"),
               ("Title to status label; title to details", "--s3, --s1", f"{tok('--s3')}; {tok('--s1')}"),
               ("Details: text, gap between pairs", "--type-label, --s4", f"{tok('--type-label')}; {tok('--s4')}"),
               ("Gap between buttons", "--s2"), ("Tabs: height, space above", "--size-control-lg, --s2", f"{tok('--size-control-lg')}; {tok('--s2')}"),
               ("Background", "--surface"), ("Lower line", "--line, --rule", f"{tok('--line')}, {tok('--rule')}; the tabs' own line when there are tabs")])),
    sec("access", "Accessibility",
        bp(("The title is the page's <code class='code'>&lt;h1&gt;</code>.", "Headings below it start at <code class='code'>&lt;h2&gt;</code>; see " + link("text-styles") + "."),
           ("The path is a <code class='code'>&lt;nav&gt;</code> named \"Path\".", "Its last item is the current page and is text, not a link."),
           ("A status change is announced.", "The status label sits in a polite live region, so \"Waiting for you\" is read when it appears."),
           ("The browser title matches.", "The document title starts with the page title: \"Fix the session sort order | mike\"."))),
])

# ====================================================================================================
# App shell
# ====================================================================================================
def shell(cls="", k=None, labels=True, n=False, pane=True, overlay=False, second_nav=False):
    AT = {1: "l", 2: "l", 3: "b", 4: "r"}
    a = lambda i: f' data-n="{i}" data-at="{AT[i]}"' if n else ""
    s = f' style="--k:{k}"' if k else ""
    if labels:
        top = f'<div class="top"{a(1)}><b>Top bar</b><span>--size-top-bar, 48 px. Fixed.</span></div>'
        nav = f'<div class="nav"{a(2)}><b>Nav bar</b><span>--size-nav</span><span>232 px</span><span>Scrolls on its own.</span><div class="p-fill"></div></div>'
        main = f'<div class="main"{a(3)}><b>Main area</b><span>The rest of the width: 848 px with the side pane, 1208 px without.</span><span>Scrolls with the page.</span><div class="p-fill short"></div></div>'
        pn = f'<div class="pane"{a(4)}><b>Side pane</b><span>--size-pane, 360 px</span><span>Opens for a selected item. Scrolls on its own.</span><div class="p-fill"></div></div>'
    else:
        ov = ('<div style="position:absolute;right:0;top:0;bottom:0;width:calc(var(--size-pane) * var(--k));background:var(--surface);box-shadow:var(--depth-overlay)"></div>' if overlay else "")
        sn = ('<div style="position:absolute;left:0;top:0;bottom:0;width:calc(var(--size-nav) * var(--k));background:var(--surface);border-right:1px solid var(--rule-strong);padding:var(--s1)"><div class="p-fill short" style="height:100%"></div></div>' if second_nav else "")
        top = f'<div class="top"{a(1)}></div>'
        nav = f'<div class="nav"{a(2)}><div class="p-fill short"></div></div>'
        main = f'<div class="main" style="position:relative{";padding-left:calc(var(--size-nav) * var(--k) + var(--s2))" if second_nav else ""}"{a(3)}><div class="p-fill short"></div>{ov}{sn}</div>'
        pn = f'<div class="pane"{a(4)}><div class="p-fill"></div></div>'
    return f'<div class="p-shell {cls}"{s}>{top}{nav}{main}{pn if pane else ""}</div>'


page("app-shell", "patterns", "App shell",
     "The app shell divides the window into regions: top bar, nav bar, main area and side pane. It sets the width of each, what scrolls and the order the keyboard moves through them.",
     group="Frame", built_from=["surface", "divider", "layout", "accessibility"],
     hero=shell() + cap("Window: 1440 × 900 px."),
     thumb=shell(k=".14", labels=False),
     summary="The regions of a window, their widths, what scrolls and the keyboard order.",
     sections=[
    sec("usage", "Usage",
        usage(["Every screen of a desktop app.", "Sites with more than one section, such as this guide."],
              ["A single page with no sections: the main area alone, under a " + link("top-bar") + ".", "Something that asks for a decision before anything else: " + link("popover-dialog") + "."])),
    sec("anatomy", "Anatomy",
        anat(shell(k=".28", labels=False, n=True),
             ["<span>Top bar: across the full width. Holds the " + link("top-bar") + ".</span>", "<span>Nav bar: down the left side. Holds the " + link("nav-bar") + ".</span>",
              "Main area: the page header and the content.", "Side pane, optional: details of the item selected in the main area."])),
    sec("regions", "Regions and widths",
        p("Regions meet with a 1 px line and square corners. Space inside the main area, its margins and its columns, comes from " + link("layout") + " and " + link("spacing") + "; what a narrower window drops is set in " + link("layout") + "."),
        table(["Region", "Width", "Height", "Scrolls"], [
            ["Top bar", "The window", "<span class='code'>--size-top-bar</span>, 48 px", "Never. It stays at the top."],
            ["Nav bar", "<span class='code'>--size-nav</span>, 232 px; <span class='code'>--size-rail</span>, 56 px as a rail", "The window below the top bar", "On its own, when its items do not fit."],
            ["Main area", "What is left: 848 px with the side pane at 1440 px, 1208 px without", "The page", "With the page. The only region that moves the window's scroll bar."],
            ["Side pane", "<span class='code'>--size-pane</span>, 360 px", "The window below the top bar", "On its own."]])),
    sec("variants", "Variants",
        variants([("Full", shell(k=".15", labels=False), "Top bar, nav bar, main area and side pane."),
                  ("Without side pane", shell(k=".15", labels=False, pane=False, cls="no-pane"), "The main area takes the pane's width. The default until an item is selected."),
                  ("With rail", shell(k=".15", labels=False, cls="rail"), "The nav bar as a rail of icons.")], n=3)),
    sec("behaviour", "Behaviour",
        p("The side pane opens beside the main area, which narrows, and what opens and closes it is set on " + link("opening-closing") + "."),
        p("Each region keeps its own scroll position. What changes and what stays still when people move to another page is set on " + link("navigation") + "."),
        h3("Keyboard order"),
        p("Tab moves through the regions in their reading order: a skip link, the top bar, the nav bar, the main area, then the side pane. The skip link, \"Skip to main area\", is the first stop on every page and appears only when it has focus.")),
    sec("practices", "Best practices",
        bp(("Open the side pane beside the main area.", "A pane drawn over the main area hides the rows it describes."),
           ("Let only the main area scroll the window.", "The top bar and nav bar stay visible."))),
    sec("examples", "Do and don't",
        dd(("do", shell(k=".22", labels=False), "The side pane is a region beside the main area."),
           ("dont", shell(k=".22", labels=False, pane=False, cls="no-pane", overlay=True), "A pane over the main area hides the rows it describes.")),
        dd(("do", shell(k=".22", labels=False, pane=False, cls="no-pane"), "One nav bar for the section's pages."),
           ("dont", shell(k=".22", labels=False, pane=False, cls="no-pane", second_nav=True), "A second nav column inside the main area."))),
    sec("specs", "Specs",
        specs([("Window drawn on this page", "--size-window, --size-window-h", f"{tok('--size-window')} by {tok('--size-window-h')}"),
               ("Top bar height", "--size-top-bar"), ("Nav bar width; as a rail", "--size-nav, --size-rail", f"{tok('--size-nav')}; {tok('--size-rail')}"),
               ("Side pane width", "--size-pane"),
               ("Main area width at 1440 px: with the side pane, without", "--size-window - --size-nav - --size-pane, --size-window - --size-nav",
                f"{tok('--size-window - --size-nav - --size-pane')}, {tok('--size-window - --size-nav')}"),
               ("Main area margin", "--margin-page"), ("Main area background", "--ground"),
               ("Top bar, nav bar, side pane", "--material-bar, --material-sidebar, --surface", "thin material, regular material, surface"),
               ("Line where regions meet", "--line, --rule", f"{tok('--line')}, {tok('--rule')}; square corners"),
               ("Side pane opening, closing", "--d-panel, --ease-out, --ease-in", f"{tok('--d-panel')}")])),
    sec("access", "Accessibility",
        bp(("Each region is a landmark.", "<code class='code'>&lt;header&gt;</code> for the top bar, <code class='code'>&lt;nav&gt;</code> for the nav bar, <code class='code'>&lt;main&gt;</code> for the main area, <code class='code'>&lt;aside&gt;</code> for the side pane, each named."),
           ("The skip link comes first.", "It moves focus to <code class='code'>&lt;main&gt;</code>, past the top bar and the nav bar."),
           ("The side pane moves focus as set on " + link("opening-closing") + ".", "It is the last region in the keyboard order."),
           ("Keyboard order follows region order.", "No <code class='code'>tabindex</code> above 0 anywhere in the shell."))),
])

# ====================================================================================================
# Card
# ====================================================================================================
def card(name, status, body, figs=(), cls="", n=False):
    AT = {1: "t", 2: "l", 3: "l", 4: "l", 5: "l"}
    a = lambda k: f' data-n="{k}" data-at="{AT[k]}"' if n else ""
    f = ('<div class="figs"' + a(5) + ">" + "".join(f'<div class="fig"><b>{x}</b><span>{y}</span></div>' for x, y in figs) + "</div>") if figs else ""
    return (f'<div class="c-card {cls}"{a(1)}><h4><a href="#card" {T}{a(2)}>{name}</a></h4>'
            f'<span{a(3)} style="display:inline-flex">{st(*status)}</span><p{a(4)}>{body}</p>{f}</div>')


CARDS = [
    card("temet-work", ("info", "Running"), "Fix the sort order in the session list.", [("4", "agents"), ("$12.40", "spent today")]),
    card("ask-kit", ("warning", "Waiting for you"), "Add the docker kit. The reviewer asked which compose file to read first.", [("2", "agents"), ("$3.85", "spent today")]),
    card("riski", ("success", "Done"), "Score the best day per hour.", [("1", "agent"), ("$0.92", "spent today")]),
]
TEXT_CARD = card("riski", ("success", "Done"), "Score the best day per hour.")

page("card", "patterns", "Card",
     "A card is a surface that stands for one thing, such as a project or a fleet, and opens it. It holds a title link, a status label, a short body and optional figures.",
     group="Content", built_from=["surface", "text-styles", "link", "status-label", "layout", "interaction", "typography"],
     hero='<div class="p-cards">' + "".join(CARDS) + "</div>", hero_cls="left",
     thumb='<div class="p-th-cards"><div><i class="sk" style="width:40px"></i><b>4</b></div><div><i class="sk" style="width:30px"></i><b>2</b></div><div><i class="sk" style="width:44px"></i></div></div>',
     summary="A surface that stands for one thing and opens it.",
     sections=[
    sec("usage", "Usage",
        usage(["A set of up to about 12 things of one kind, each opened on its own page.", "Things people recognise by name and state: projects, fleets.", "A dashboard's figures, grouped by the thing they belong to."],
              ["Many rows to compare, sort or select: " + link("data-table") + ".", "Grouping parts of one thing: " + link("panel") + ".", "A message: " + link("messages") + "."])),
    sec("anatomy", "Anatomy",
        anat(card("temet-work", ("info", "Running"), "Fix the sort order in the session list.", [("4", "agents"), ("$12.40", "spent today")], n=True).replace('class="c-card ', 'style="width:280px" class="c-card '), ["Container: a card surface with a " + tok("--cut-m") + " cut.", "Title: a link; its area covers the whole card.", "Status label.", "Body: one or two sentences, muted.", "Figures, optional: a number and its unit."])),
    sec("variants", "Variants",
        variants([("With figures", CARDS[0].replace('class="c-card ', 'style="width:260px" class="c-card '),"Things with numbers people check: agents, cost, checks."),
                  ("Text only", TEXT_CARD.replace('class="c-card ', 'style="width:260px" class="c-card '),"Things with no figures worth showing.")], n=2)),
    sec("layout", "In a grid",
        p("Cards sit in a Grid from " + link("layout") + ", with the gap it sets. Every card in a row is as tall as the tallest one, so the figures and the lower edges line up. A card never holds another card."),
        '<div class="stage" style="margin-top:var(--s3)">' + '<div class="p-cards two">' + "".join(CARDS) + card("herdr", ("danger", "Checks failed"), "Route browser links by profile.", [("3", "agents"), ("$7.10", "spent today")]) + "</div></div>"),
    sec("states", "States",
        p("A card takes its states from " + link("interaction") + ". On hover it rises to the raised level of " + link("elevation") + " and its border turns strong; keyboard focus rings the whole card."),
        variants([("Rest", CARDS[2].replace('class="c-card ', 'style="width:220px" class="c-card '),""),
                  ("Hover", CARDS[2].replace('class="c-card ', 'style="width:220px;border-color:var(--rule-strong);box-shadow:var(--depth-raised)" class="c-card '),""),
                  ("Focus", CARDS[2].replace('class="c-card ', 'style="width:220px;outline:2px solid var(--accent);outline-offset:2px" class="c-card '),"")], n=3)),
    sec("practices", "Best practices",
        bp(("Make the whole card the link.", "The title link's area covers the card; there is no separate Open button."),
           ("Give every card in a set the same parts.", "If one card has figures, the others show the same figures, or a dash where a value is missing."),
           ("Keep the body to two lines.", "A card is for recognising and opening a thing. Detail goes on the page it opens."),
           ("Put a button on a card only for a second action.", "It sits above the link area and gets its own name: \"Stop fleet ask-kit\"."))),
    sec("examples", "Do and don't",
        dd(("do", '<div class="p-cards two">' + CARDS[1] + CARDS[2] + "</div>", "Cards in a row share one height."),
           ("dont", '<div class="p-cards two top">' + CARDS[1] + CARDS[2] + "</div>", "Ragged heights; the lower edges do not line up.")),
        dd(("do", card("riski", ("success", "Done"), "Score the best day per hour.").replace('class="c-card ', 'style="width:240px" class="c-card '),"The whole card opens the project."),
           ("dont", f'<div class="c-card" style="width:240px"><h4>riski</h4>{st("success", "Done")}<p>Score the best day per hour.</p><div class="row"><button class="c-btn secondary sm" {T}>Open</button><a class="p-cardlink" {T} href="#card">View details</a></div></div>',
            "A button and a link that both open the same project."))),
    sec("specs", "Specs",
        specs([("Padding", "--pad-surface"), ("Gap between parts", "--s2"), ("Gap between cards", "--s4"),
               ("Corner", "--cut-m", f"{tok('--cut-m')} cut, top left and bottom right"),
               ("Border: rest, hover", "--line, --rule, --rule-strong", f"{tok('--line')}, {tok('--rule')}; {tok('--rule-strong')}"),
               ("Level: rest, hover", "--depth-card, --depth-raised", "card; raised"),
               ("Title", "--type-subsection, --weight-heading", f"{tok('--type-subsection')}, weight {tok('--weight-heading')}"),
               ("Body", "--type-body, --text-muted", f"{tok('--type-body')}, {tok('--text-muted')}"),
               ("Figure", "--type-figure-sm, --face-figure", f"{tok('--type-figure-sm')} Big Shoulders Display"),
               ("Figure unit", "--type-caption, --text-muted", f"{tok('--type-caption')}, {tok('--text-muted')}"),
               ("Gap between figures; above them", "--s5, --s1", f"{tok('--s5')}; {tok('--s1')}"),
               ("State change", "--d-state, --ease-effects", tok("--d-state"))])),
    sec("access", "Accessibility",
        bp(("The title is the one link in the card.", "Screen readers list one link per card, named by the title: \"temet-work\"."),
           ("The card title is a heading.", "One level below the section that holds the grid, so cards can be jumped between."),
           ("Status and figures follow the title in the reading order.", "Read as \"temet-work, Running, 4 agents, $12.40 spent today\"."),
           ("A second action has its own name.", "\"Stop fleet ask-kit\", never a bare \"Stop\" repeated on every card."))),
])

# ====================================================================================================
# Panel and section stack
# ====================================================================================================
def secblock(sid, title, cnt, end, lines, open_=False, work=True, n=None, headn=None):
    t = "" if work else f" {T}"
    nh = f' data-n="{n[0]}" data-at="l"' if n and n[0] else ""
    nc = ""
    ne = ""
    nb = f' data-n="{n[2]}" data-at="l"' if n and len(n) > 2 else ""
    e = f'<span class="end"{ne}>{end}</span>' if end else ""
    nh = nh or (f' data-n="{headn}" data-at="r"' if headn else "")
    return (f'<div class="c-sec"{" data-open" if open_ else ""}><button class="c-sec-head" aria-expanded="{"true" if open_ else "false"}" aria-controls="{sid}"{t}{nh}>'
            f'{title}<span class="cnt"{nc}>{cnt}</span>{e}</button>'
            f'<div class="c-sec-body" id="{sid}" style="height:{"auto" if open_ else "0px"}"><div class="p-rows"{nb}>{lines}</div></div></div>')


def line(label, right, n=None):
    a = f' data-n="{n}" data-at="l"' if n else ""
    return f'<div class="c-line"{a}><span class="p-ln">{label}</span>{right}</div>'


def path(head, tail):
    """A file path that truncates in the middle: the start gives way, the file name stays."""
    return f'<span class="p-midpath" title="{head}{tail}"><span>{head}</span><span>{tail}</span></span>'


def panel_body(pre, work=True, open_=("c",), n=False, summaries=True):
    checks = line("types", st("success", "Passed")) + line("lint", st("success", "Passed")) + line("tests", st("danger", "Failed"))
    agents = line("planner", st("success", "Done")) + line("worker 1", st("info", "Running")) + line("worker 2", st("info", "Running")) + line("reviewer", st("neutral", "Waiting"))
    files = (line(path("src/sessions/", "sort.ts"), '<span class="n">+34 &minus;8</span>')
             + line(path("src/sessions/components/session-table/", "sort.test.ts"), '<span class="n">+56 &minus;0</span>')
             + line(path("src/sessions/", "list.tsx"), '<span class="n">+12 &minus;3</span>'))
    s = (lambda x: x) if summaries else (lambda x: "")
    return (secblock(pre + "-c", "Checks", "3" if summaries else "", s(st("danger", "1 failed")), checks, open_="c" in open_, work=work, n=(3, None, 5) if n else None)
            + secblock(pre + "-a", "Agents", "4" if summaries else "", s(st("info", "2 running")), agents, open_="a" in open_, work=work, n=(None, None) if n else None, headn=4 if n else None)
            + secblock(pre + "-f", "Changed files", "3" if summaries else "", s("+102 &minus;11 lines"), files, open_="f" in open_, work=work))


def panel(pre, work=True, open_=("c",), head=True, acts=True, n=False, summaries=True):
    a = lambda k, at: f' data-n="{k}" data-at="{at}"' if n else ""
    t = "" if work else f" {T}"
    h = (f'<div class="p-panel-head"{a(2, "r")}><h3 class="p-panel-title" id="{pre}-t">temet-work</h3>{st("info", "Running")}'
         f'<button class="c-btn quiet icon sm" aria-label="Close details of temet-work" data-pn-close{t}>{icon("close")}</button></div>') if head else ""
    ac = (f'<div class="p-panel-acts"{a(6, "r")}><button class="c-btn secondary sm" data-pn-rerun{t}>Rerun tests</button></div>') if acts else ""
    lab = f' role="complementary" aria-labelledby="{pre}-t"' if head else ""
    return f'<div class="c-panel p-panel"{lab}{a(1, "t")}>{h}{panel_body(pre, work, open_, n, summaries)}{ac}</div>'


def pane_window(inner, pre="pw"):
    rows = [("temet-work", "Fix the session sort order", ("info", "Running"), True), ("herdr", "Route links by profile", ("danger", "Checks failed"), False),
            ("temet-proxy", "Cache token counts", ("neutral", "Paused"), False), ("ask-kit", "Add the docker kit", ("warning", "Waiting for you"), False),
            ("gg", "Rename the fleet seats", ("success", "Done"), False), ("riski", "Score the best day", ("success", "Done"), False)]
    body = "".join(f'<tr class="{"sel" if s else ""}"><td class="p-name">{a}</td><td class="p-wrap">{b}</td><td>{st(*c)}</td></tr>' for a, b, c, s in rows)
    return (f'<div class="p-win p-split"><div class="p-pmain"><div class="p-titlerow"><div class="p-title">Sessions</div>'
            f'<button class="c-btn secondary sm" data-pn-show hidden>{icon("sidebar")}Show details</button></div>'
            f'<table class="c-table p-tbl p-static"><thead><tr><th>Project</th><th>Task</th><th>Status</th></tr></thead><tbody>{body}</tbody></table></div>'
            f'<button class="c-handle" role="separator" aria-orientation="vertical" aria-label="Resize details" {T}></button><div class="p-pside">{inner}</div></div>')


page("panel", "patterns", "Panel and section stack",
     "A panel is a surface that groups the parts of one thing, most often the item selected in the main area, shown in the side pane. Inside it, a section stack splits those parts into sections that open and close when their header is clicked.",
     group="Content", built_from=["surface", "divider", "text-styles", "interaction", "status-label", "button", "motion"],
     hero=pane_window(panel("pn")) + cap("Click a section header to expand or collapse it. Use Up and Down to move between headers."), hero_cls="left",
     thumb='<div class="p-th"><div class="p-th-row h"><i class="ln s"></i></div><div class="p-th-row"><i class="ln s"></i></div><div class="p-th-row"><i class="ln s"></i></div><div class="p-th-row"><i class="ln s"></i></div></div>',
     summary="A surface that groups the parts of one thing, in sections that open and close.",
     sections=[
    sec("usage", "Usage",
        usage(["The details of the item selected in the main area, in the side pane: its checks, agents and changed files.",
               "A preview of the file selected in the main area.", "Settings for one task, beside that task: how many days of mike captures to keep.",
               "Help beside the work it explains.", "Long settings split into groups that people open one at a time.",
               "Controls people keep in view while they work, which a popover would close on the next click."],
              ["A set of separate things: " + link("card") + ".", "Views of the same thing that replace each other: " + link("tabs") + ", at the top of the panel when the views belong to it.",
               "Rows to compare or sort: " + link("data-table") + ".", "Details that never change with the selection: the item's own page.",
               "A few controls for one thing, or a task that must finish first: " + link("popover-dialog") + "."])),
    sec("anatomy", "Anatomy",
        anat(panel("pa", work=False, open_=("c",), n=True),
             [f"Panel: a surface with cut corners of {tok('--cut-m')}, on the flat level.", "Panel header, optional: the item's name, its status, a switch when the panel's contents can be turned off, and a close button.",
              "Section header: the title and the count of rows inside. The whole header opens and closes the section.", "Summary at the end: what the closed section would show first.",
              "Rows: label at the start, value or status at the end.", "Actions, optional: small buttons for this item, under a rule."])),
    sec("variants", "Variants",
        '<div class="p-eqv">' + variants([("Panel", panel("pv", work=False, open_=(), acts=False),
                   "A surface with a header. In the side pane it is docked beside the main area with no scrim. Region widths: " + link("app-shell") + "."),
                  ("Section stack alone", '<div class="p-flow">' + panel_body("ps", work=False, open_=()) + "</div>",
                   "Sections straight in the page flow, between two rules; the space around them comes from " + link("layout") + ".")], n=2) + "</div>"),
    sec("states", "States",
        p("A section header takes its states from " + link("interaction") + ". An open header has a strong rule under it, so open and closed sections are told apart without hovering."),
        anat(wide('<div class="c-panel p-panel">'
                  + secblock("st1", "Checks", "3", st("danger", "1 failed"), "", work=False, headn=1)
                  + secblock("st2", "Agents", "4", st("info", "2 running"), line("planner", st("success", "Done")) + line("worker 1", st("info", "Running")) + line("worker 2", st("info", "Running")) + line("reviewer", st("neutral", "Waiting")), open_=True, work=False, headn=2)
                  + secblock("st3", "Changed files", "0", "", line("<span class=muted>Files appear after worker 1 commits.</span>", ""), open_=True, work=False, headn=3)
                  + "</div>"),
             ["Closed: the header alone, with its count and summary.", "Open: a strong rule under the header, and its rows below it.",
              "<span>Empty: the count 0; opened, the empty state that " + link("writing") + " sets out.</span>"])),
    sec("behaviour", "Behaviour",
        h3("Sections"),
        p("What opens and closes a section, which sections start open and how long they stay so are set on " + link("opening-closing") + ". The opening follows the expand pattern in " + link("motion") + "."),
        h3("In the side pane"),
        p("The side pane shows the item selected in the main area, and a change made in the panel applies at once. The pane slides in from its edge and leaves the same way, as " + link("motion") + " sets out; what opens and closes it is set on " + link("opening-closing") + "."),
        p("Its buttons apply their action and leave the pane open. The handle on the rule between the main area and the pane resizes it, as " + link("layout") + " sets out for a Split, and " + link("app-shell") + " sets the widths."),
        p("When the window is too narrow for both, the pane closes first, as " + link("layout") + " sets out. A panel that has to cover the page opens as a dialog over the scrim: " + link("popover-dialog") + "."),
        h3("Scrolling"),
        p("The panel body scrolls on its own and keeps its place while the main area scrolls. Nothing in it scrolls sideways: values wrap, and long paths are cut as " + link("typography") + " sets out.")),
    sec("practices", "Best practices",
        bp(("Make the header the control.", "There is no separate button or arrow beside the title."),
           ("Give each closed section a summary.", "\"1 failed\", \"+340 &minus;85 lines\". People decide what to open from the closed headers."),
           ("Open what needs action.", "The section with the failed check opens; the rest stay closed."),
           ("Keep one level of sections.", "A section inside a section, or a panel inside a panel, hides content two clicks deep. Split the panel instead, into sections of about the same length."),
           ("Keep actions in the panel they act on.", "A few small buttons for this item, under a rule at the end. Editing happens on the item's own page; order and emphasis follow " + link("button") + "."))),
    sec("examples", "Do and don't",
        dd(("do", wide(panel("pd1", work=False, open_=(), head=False, acts=False)), "Closed sections still show a count and a summary."),
           ("dont", wide(panel("pd2", work=False, open_=(), head=False, acts=False, summaries=False)), "Closed sections with names only; the failed check is hidden.")),
        dd(("do", wide(panel("pd3", work=False, open_=("c",), head=False, acts=False)), "The section with the failed check is open."),
           ("dont", wide(panel("pd4", work=False, open_=("a",), head=False, acts=False)), "Agents is open and the failed check is closed."))),
    sec("specs", "Specs",
        specs([("Panel width in the side pane", "--size-pane"),
               ("Panel corner", "--cut-m", f"{tok('--cut-m')} cut, top left and bottom right"),
               ("Panel border; level", "--line, --rule, --depth-flat", f"{tok('--line')}, {tok('--rule')}; flat"),
               ("Panel header padding: top and bottom, sides", "--s3, --pad-surface"),
               ("Panel header title", "--type-subsection, --weight-heading", f"{tok('--type-subsection')}, weight {tok('--weight-heading')}"),
               ("Section header: height, side padding", "--size-row, --pad-surface"),
               ("Section title", "--type-label, --weight-label-em", f"{tok('--type-label')}, weight {tok('--weight-label-em')}"),
               ("Rule under an open header", "--line, --rule-strong", f"{tok('--line')}, {tok('--rule-strong')}"),
               ("Count, and a summary that is not a status", "--type-caption, --text-muted", f"{tok('--type-caption')}, {tok('--text-muted')}"),
               ("A summary that is a status", "--type-label", f"a {link('status-label')}, {tok('--type-label')}"),
               ("Gap between title, count and summary", "--s2"), ("Gap between a row's label and its value", "--s3"),
               ("Body padding: top, sides and bottom", "--s1, --pad-surface", f"{tok('--s1')}, {tok('--pad-surface')}"), ("Row height inside a section", "--size-row-compact"),
               ("Rules between sections and between rows", "--line, --rule", f"{tok('--line')}, {tok('--rule')}"),
               ("Actions: padding, buttons", "--s3, --pad-surface, --size-control-sm", f"{tok('--s3')} above, {tok('--pad-surface')} at the sides and below; small buttons, {tok('--size-control-sm')}"),
               ("Section open; close", "--d-panel, --d-small", f"{tok('--d-panel')}; {tok('--d-small')}, as " + link("motion") + " sets out for Expand")])),
    sec("access", "Accessibility",
        bp(("Each section header is a <code class='code'>&lt;button&gt;</code>.", "It has <code class='code'>aria-expanded</code>, and <code class='code'>aria-controls</code> pointing at the section body."),
           ("The header's name includes its summary.", "\"Checks, 3, 1 failed\", so a screen reader hears what a sighted reader sees on the closed header."),
           ("A closed body is hidden from screen readers.", "Its contents are not reached by Tab until it opens."),
           ("The side pane is a complementary region named by its header.", "The item's name is a heading that <code class='code'>aria-labelledby</code> points at. Tab goes from the close button to each section header in order; Up and Down also move between headers."),
           ("Focus moves with the pane as set on " + link("opening-closing") + ".", "Opening it leaves focus on the selected row; F6 reaches the pane."),
           ("The close button names the item.", "\"Close details of temet-work\"."))),
])


# ====================================================================================================
# Data table
# ====================================================================================================
ROWS = [
    ("temet-work", "Fix the session sort order", ("info", "Running"), 4, 12.40, "13:25", True),
    ("herdr", "Route links by profile", ("danger", "Checks failed"), 3, 7.10, "Yesterday", True),
    ("temet-proxy", "Cache token counts", ("neutral", "Paused"), 2, 5.36, "Yesterday", False),
    ("ask-kit", "Add the docker kit", ("warning", "Waiting for you"), 2, 3.85, "12:02", False),
    ("gg", "Rename the fleet seats", ("success", "Done"), 1, 1.20, "Mon 23 Nov", False),
    ("riski", "Score the best day", ("success", "Done"), 1, 0.92, "09:40", False),
]


def dt_hero():
    rows = ""
    for proj, task, stt, ag, cost, when, sel in ROWS:
        rows += (f'<tr><td><input type="checkbox" class="c-check" aria-label="Select {proj}"{" checked" if sel else ""}></td>'
                 f'<td><b style="font-weight:600">{proj}</b></td><td>{task}</td><td>{st(*stt)}</td>'
                 f'<td class="n" data-v="{cost}">${cost:.2f}</td><td class="muted">{when}</td>'
                 f'<td class="acts"><button class="c-btn quiet icon sm p-rowbtn" aria-label="More actions for {proj}" aria-haspopup="menu" aria-expanded="false" data-row="{proj}">{icon("more")}</button></td></tr>')
    return (
        '<div class="p-dt">'
        '<div class="p-dt-bar" role="status"><span class="p-dt-none" hidden><span class="lbl">6 sessions</span>'
        f'<button class="c-btn secondary sm">{icon("filter")}Filter</button></span>'
        '<span class="p-dt-some"><span class="lbl" data-count="# selected">2 selected</span>'
        '<button class="c-btn quiet sm" data-clear aria-label="Clear selection">Clear</button>'
        '<button class="c-btn secondary sm" aria-label="Stop selected sessions">Stop</button></span></div>'
        '<table class="c-table" aria-label="Sessions"><thead><tr><th><input type="checkbox" class="c-check" aria-label="Select all sessions"></th>'
        '<th>Project</th><th>Task</th><th>Status</th>'
        f'<th class="n sorted" aria-sort="descending"><button class="p-sort" data-name="Cost" aria-label="Cost, sorted high to low. Sort low to high">Cost{icon("sort", "sm")}</button></th>'
        '<th>Last active</th><th><span class="vh">Actions</span></th></tr></thead>'
        f'<tbody>{rows}</tbody></table>'
        f'<div class="c-menu p-rowmenu" id="dt-rowmenu" role="menu" hidden><button class="c-mi" role="menuitem">{icon("arrow")}Open</button>'
        f'<button class="c-mi" role="menuitem">{icon("edit")}Rename</button><div class="c-sep"></div>'
        f'<button class="c-mi danger" role="menuitem">{icon("close")}Stop</button></div></div>')


def dt_small(n=False, rows=ROWS[:3], right=True, acts="menu", status=True):
    def a(k, at):
        return f' data-n="{k}" data-at="{at}"' if n else ""
    last = len(rows) - 1
    body = ""
    for i, (proj, task, stt, ag, cost, when, sel) in enumerate(rows):
        if acts == "menu":
            ac = f'<td class="acts"><button class="c-btn quiet icon sm" aria-label="More actions for {proj}" {T}{a(6, "b") if i == last else ""}>{icon("more")}</button></td>'
        elif acts == "many":
            ac = f'<td style="white-space:nowrap"><button class="c-btn secondary sm" {T}>Open</button> <button class="c-btn secondary sm" {T}>Pause</button> <button class="c-btn secondary sm" {T}>Delete</button></td>'
        else:
            ac = ""
        stcell = st(*stt) if status else f'<span style="color:var(--{stt[0]})">{stt[1]}</span>'
        body += (f'<tr class="{"sel" if sel else ""}"{a(4, "l") if i == 0 else ""}><td><input type="checkbox" class="c-check" {T}{" checked" if sel else ""}{a(3, "l") if i == last else ""} aria-label="Select {proj}"></td>'
                 f'<td>{proj}</td>' + (f'<td>{stcell}</td>' if acts != "many" else "") + f'<td class="{"n" if right else ""}"><span{a(5, "b") if i == last else ""}>${cost:.2f}</span></td>{ac}</tr>')
    return (f'<table class="c-table p-tbl"><thead><tr><th><input type="checkbox" class="c-check" {T} aria-label="Select all"></th><th><span{a(1, "t")}>Project</span></th>' + ("<th>Status</th>" if acts != "many" else "")
            + f'<th class="{"n " if right else ""}sorted" aria-sort="descending"><span{a(2, "t")}>Cost{icon("sort", "sm")}</span></th>' + ("<th></th>" if acts else "") + f'</tr></thead><tbody>{body}</tbody></table>')


page("data-table", "patterns", "Data table",
     "A data table shows many items of one kind as rows, with one column per field, so they can be compared, sorted, selected and acted on.",
     group="Content", built_from=["checkbox-radio", "button", "menu", "status-label", "divider", "interaction", "layout", "typography"],
     hero=dt_hero() + cap("Sort by cost, select rows, or open a row's actions."), hero_cls="left",
     thumb='<div class="p-th-box" style="gap:0;padding:0">' + "".join(f'<div style="display:flex;gap:8px;align-items:center;height:18px;padding:0 8px;border-bottom:1px solid var(--{"rule-strong" if i == 0 else "rule"}){";background:var(--accent-subtle)" if i == 2 else ""}"><i class="sk" style="width:60px"></i><i class="sk" style="width:40px;margin-left:auto"></i></div>' for i in range(5)) + "</div>",
     summary="Rows of items of one kind, to compare, sort, select and act on.",
     sections=[
    sec("usage", "Usage",
        usage(["Lists that people scan, compare or sort: sessions, checks, files.", "Selecting several items to act on them at once.", "Any list longer than about 12 items."],
              ["A few things people open by name: " + link("card") + ".", "Label and value pairs about one item: lines in a " + link("panel") + ".", "Showing a trend: " + link("chart") + "."])),
    sec("anatomy", "Anatomy",
        anat(dt_small(n=True),
             ["Header row: column names over a strong line.", "Sorted column: full text colour and the sort mark.", "Row checkbox, for selection.",
              "Row: one item; the selected row takes the accent subtle fill and an accent line above and below.", "Number column: right aligned, tabular figures.", "Row actions: a quiet icon button that opens a menu."])),
    sec("density", "Density",
        p("Rows follow the density set in " + link("layout") + ". Comfortable is the default; compact suits tables people scan for a long time."),
        variants([("Comfortable", dt_small(acts=None), "40 px rows."),
                  ("Compact", dt_small(acts=None).replace("<td", '<td style="height:var(--size-row-compact)"'), "32 px rows.")], n=2)),
    sec("states", "States",
        p("Rows take their states from " + link("interaction") + ". A hovered row takes the hover layer. A selected row has the accent subtle fill and an accent line above and below, and keeps them on hover; in a region without focus it keeps only a grey fill. The sorted column's header turns full text colour and shows the sort mark.")),
    sec("behaviour", "Behaviour",
        h3("Sorting"),
        p("A column that can be sorted has a button in its header. The first click sorts high to low, the next low to high. One column is sorted at a time; the table opens sorted by the column people use most."),
        h3("Selecting"),
        p("Each row's checkbox selects it. The header checkbox selects every row, clears them all, and shows a dash when only some are selected. While rows are selected, the bar above the table shows the count once, beside actions such as Stop."),
        h3("Row actions"),
        p("Each row has one quiet icon button that opens a " + link("menu") + " of its actions. Its name includes the row: \"More actions for temet-work\". Clicking the row's name opens the item.")),
    sec("practices", "Best practices",
        bp(("Right-align numbers and use tabular figures.", "Digits line up by place, so sizes compare down the column. See " + link("typography") + "."),
           ("Put the column that names the row first.", "It is what people scan for and what each row's actions are named after."),
           ("Show status with the status label.", "Icon, word and colour, as " + link("status-label") + " sets out; a coloured word alone fails for many readers."),
           ("Keep one button per row.", "A menu holds the row's actions; a row of buttons repeated on every line buries the data."),
           ("Write empty cells as a dash.", "A blank cell reads as still loading."))),
    sec("examples", "Do and don't",
        dd(("do", dt_small(acts=None), "Costs right aligned; the places line up."),
           ("dont", dt_small(acts=None, right=False).replace("$7.10", "$7.1").replace("$12.40", "$12.4"), "Left-aligned numbers with mixed decimals cannot be compared at a glance.")),
        dd(("do", dt_small(rows=ROWS[:2]), "One action button per row, named for that row."),
           ("dont", dt_small(rows=ROWS[:2], acts="many"), "Three buttons on every row crowd out the data.")),
        dd(("do", dt_small(rows=ROWS[:3], acts=None), "Status as icon, word and colour."),
           ("dont", dt_small(rows=ROWS[:3], acts=None, status=False), "Status as coloured text only."))),
    sec("specs", "Specs",
        specs([("Header row height", "--size-row-compact"), ("Row height: comfortable, compact", "--size-row, --size-row-compact"),
               ("Cell side padding", "--s3"),
               ("Header text", "--type-label, --weight-label, --text-muted", f"{tok('--type-label')}, weight {tok('--weight-label')}, {tok('--text-muted')}"),
               ("Cell text", "--type-body"),
               ("Line under the header; between rows", "--rule-strong, --rule", f"{tok('--line')} {tok('--rule-strong')}; {tok('--line')} {tok('--rule')}"),
               ("Hover", "--state-hover", f"text colour at {tok('--state-hover')} over the row"),
               ("Selected row", "--accent-subtle"),
               ("Checkbox column; row action column", "--size-col-check, --size-col-acts", f"{tok('--size-col-check')}; {tok('--size-col-acts')}"),
               ("Sort mark", "--size-icon-sm", f"{tok('--size-icon-sm')}, on the side of the label away from the column edge"),
               ("Bar above the table: controls, padding", "--size-control-sm, --s2, --s3", f"{tok('--size-control-sm')} controls; {tok('--s2')} above and below, {tok('--s3')} at the sides")])),
    sec("access", "Accessibility",
        bp(("Use a real <code class='code'>&lt;table&gt;</code> with <code class='code'>&lt;th&gt;</code> headers.", "Screen readers then read each cell with its column name."),
           ("The sorted header has <code class='code'>aria-sort</code>.", "Its button says the current order and what the next click does: \"Cost, sorted high to low. Sort low to high\"."),
           ("Each checkbox names its row.", "\"Select temet-work\"; the header one is \"Select all sessions\"."),
           ("Row actions are named per row.", "\"More actions for temet-work\". The menu opens with Enter, arrows move through it, and Escape closes it and returns focus to the button."),
           ("The selection count is announced.", "The bar above the table is a polite live region: \"2 selected\"."))),
])

# ====================================================================================================
# Chart
# ====================================================================================================
DAYS = ["Fri 20", "Sat 21", "Sun 22", "Mon 23", "Tue 24", "Wed 25", "Thu 26"]
SERIES = [("temet-work", [6, 2, 1, 8, 7, 9, 5]), ("ask-kit", [4, 1, 1, 5, 9, 6, 3]), ("riski", [2, 1, 2, 3, 1, 4, 2])]


def plural(v, w):
    return f"{v} {w if v == 1 else w + 's'}"


def bar_chart(w=760, plot_h=200, bw=16, gap=4, series=SERIES, days=DAYS, ymax=10, ticks=(0, 5, 10), work=True, n=False, colours=None):
    L, R, top = 28, w - 4, 26
    H = top + plot_h + 26
    gw = (R - L) / len(days)
    o = [f'<svg viewBox="0 0 {w} {H}" role="group" aria-label="Sessions started per day by project, Fri 20 to Thu 26 Nov">']
    o.append(f'<g><text x="0" y="12"{" data-n=\"3\" data-at=\"r\"" if n else ""}>Sessions</text>')
    for t in ticks:
        y = top + plot_h - t / ymax * plot_h
        o.append(f'<line class="{"base" if t == 0 else "grid"}" x1="{L}" x2="{R}" y1="{y}" y2="{y}"/><text x="{L - 8}" y="{y + 4}" text-anchor="end">{t}</text>')
    o.append("</g>")
    first = True
    for i, d in enumerate(days):
        gx = L + gw * i + gw / 2
        total = len(series) * bw + (len(series) - 1) * gap
        x0 = gx - total / 2
        o.append(f'<g{" data-n=\"4\"" if n and i == 3 else ""}>')
        for j, (name, vals) in enumerate(series):
            v = vals[i]
            h = v / ymax * plot_h
            x, y = x0 + j * (bw + gap), top + plot_h - h
            col = (colours or [f"var(--chart-{k + 1})" for k in range(6)])[j]
            tip = f"{name}, {d} Nov: {plural(v, 'session')}"
            ti = ('tabindex="0"' if first else 'tabindex="-1"') if work else T
            o.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{bw}" height="{h:.1f}" style="fill:{col}" data-tip="{tip}" role="img" aria-label="{tip}" {ti}/>')
            first = False
        o.append("</g>")
        o.append(f'<text x="{gx:.1f}" y="{top + plot_h + 18}" text-anchor="middle"{" data-n=\"5\" data-at=\"r\"" if n and i == len(days) - 1 else ""}>{d}</text>')
    o.append("</svg>")
    return "".join(o)


def legend(series=SERIES, n=False, colours=None):
    cols = colours or [f"var(--chart-{k + 1})" for k in range(6)]
    return f'<div class="p-legend"{" data-n=\"2\" data-at=\"r\"" if n else ""}>' + "".join(f'<span><i style="background:{cols[j]}"></i>{name}</span>' for j, (name, _) in enumerate(series)) + "</div>"


def chart_box(work=True, w=760, plot_h=200, bw=16, gap=4, n=False, cls="", colours=None, caption=True, title="Sessions started per day, by project", **kw):
    a = lambda k: f' data-n="{k}" data-at="r"' if n else ""
    tip = '<div class="c-tip p-ctip" role="status" hidden></div>' if work else ""
    capt = (f'<p class="fig-cap"{a(6)}>Fri 20 to Thu 26 Nov. temet-work started the most sessions; ask-kit peaked on Tue 24 Nov with 9.</p>' if caption else "")
    return (f'<figure class="p-chart {cls}" style="margin:0"><div class="p-chart-title"{a(1)}>{title}</div>{legend(n=n, colours=colours)}'
            f'{bar_chart(w=w, plot_h=plot_h, bw=bw, gap=gap, work=work, n=n, colours=colours, **kw)}{capt}{tip}</figure>')


COST = [("temet-work", [8.2, 3.1, 1.4, 11.6, 10.2, 13.9, 12.4]), ("ask-kit", [5.0, 1.2, 0.8, 6.3, 12.1, 7.4, 3.9])]


def line_chart(w=360, plot_h=120, work=False):
    L, R, top = 36, w - 12, 22
    H = top + plot_h + 24
    ymax = 15
    gw = (R - L) / (len(DAYS) - 1)
    o = [f'<svg viewBox="0 0 {w} {H}" role="group" aria-label="Cost per day by project">', '<text x="0" y="10">Dollars</text>']
    for t in (0, 5, 10, 15):
        y = top + plot_h - t / ymax * plot_h
        o.append(f'<line class="{"base" if t == 0 else "grid"}" x1="{L}" x2="{R}" y1="{y}" y2="{y}"/><text x="{L - 8}" y="{y + 4}" text-anchor="end">{t}</text>')
    for j, (name, vals) in enumerate(COST):
        pts = [(L + gw * i, top + plot_h - v / ymax * plot_h) for i, v in enumerate(vals)]
        dash = ";stroke-dasharray:6 3" if j == 1 else ""
        o.append(f'<polyline points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}" style="fill:none;stroke:var(--chart-{j + 1});stroke-width:var(--size-chart-line){dash}"/>')
        for i, (x, y) in enumerate(pts):
            tip = f"{name}, {DAYS[i]} Nov: ${vals[i]:.2f}"
            fill = f"fill:var(--chart-{j + 1})" if j == 0 else f"fill:var(--surface);stroke:var(--chart-{j + 1});stroke-width:1.5"
            o.append(f'<rect class="pt" x="{x - 3.5:.1f}" y="{y - 3.5:.1f}" width="7" height="7" style="{fill}" data-tip="{tip}" role="img" aria-label="{tip}" {T}/>')
    for i, d in enumerate(DAYS):
        if i % 2 == 0:
            o.append(f'<text x="{L + gw * i:.1f}" y="{top + plot_h + 16}" text-anchor="middle">{d}</text>')
    o.append("</svg>")
    return "".join(o)


def line_legend():
    keys = ['border-top:var(--size-chart-line) solid var(--chart-1)', 'border-top:var(--size-chart-line) dashed var(--chart-2)']
    return '<div class="p-legend">' + "".join(f'<span><i style="height:0;width:var(--s4);{k}"></i>{name}</span>' for k, (name, _) in zip(keys, COST)) + "</div>"


page("chart", "patterns", "Chart",
     "A chart draws numbers as shapes so their sizes and changes can be compared at a glance. Give each chart a title, legend and labelled axes, with exact values on hover and focus. Add a caption when it explains a finding or context beyond those labels.",
     group="Content", built_from=["colour", "typography", "text-styles", "divider", "tooltip", "accessibility"],
     hero=chart_box() , hero_cls="left",
     thumb='<svg width="180" height="90" viewBox="0 0 180 90" aria-hidden="true"><line x1="0" x2="180" y1="86" y2="86" style="stroke:var(--rule-strong)"/>' + "".join(f'<rect x="{12 + i * 40 + j * 9}" y="{86 - h}" width="8" height="{h}" style="fill:var(--chart-{j + 1})"/>' for i, hs in enumerate([[50, 34, 16], [66, 40, 24], [58, 74, 10], [72, 48, 30]]) for j, h in enumerate(hs)) + "</svg>",
     summary="Numbers drawn as bars or lines, with title, legend, axes, caption and exact values.",
     sections=[
    sec("usage", "Usage",
        usage(["Comparing amounts across a few categories: sessions per project.", "Showing change over time: cost per day.", "Seeing a pattern that a table of the same numbers hides."],
              ["Exact values people look up one by one: " + link("data-table") + ".", "One number and its change: a figure on a " + link("card") + ".", "Status of a thing: " + link("status-label") + "."])),
    sec("anatomy", "Anatomy",
        anat(chart_box(work=False, w=420, plot_h=110, bw=6, gap=2, n=True, caption=True).replace("Fri 20 to Thu 26 Nov. temet-work started the most sessions; ask-kit peaked on Tue 24 Nov with 9.", "temet-work started the most sessions."),
             ["Title: names what is counted and how it is split.", "Legend: one key per series, in chart order.", "Value axis: its unit, and ticks starting at 0.",
              "Marks: one bar per series per category.", "Category axis: one label per group.", "Caption: the period and what the chart shows."])),
    sec("variants", "Variants",
        variants([("Bar chart", chart_box(work=False, w=320, plot_h=100, bw=5, gap=1, caption=False, title="Sessions per day", cls="sm").replace("Fri 20", "Fri").replace("Sat 21", "Sat").replace("Sun 22", "Sun").replace("Mon 23", "Mon").replace("Tue 24", "Tue").replace("Wed 25", "Wed").replace("Thu 26", "Thu"),
                   "Amounts across a few categories. The value axis starts at 0."),
                  ("Line chart", f'<figure class="p-chart sm" style="margin:0"><div class="p-chart-title">Cost per day</div>{line_legend()}{line_chart()}</figure>',
                   "Change over many points in time. Each series has its own line style and point mark.")], n=2)),
    sec("colour", "Colour",
        p("Series take the chart colours in the order " + link("colour") + " sets: the first series Chart 1, the second Chart 2. A series keeps its colour in every chart on the page. Status colours stay out of charts."),
        '<div class="p-legend" style="margin-top:var(--s3)">' + "".join(f'<span><i style="background:var(--chart-{k})"></i>Chart {k}</span>' for k in range(1, 7)) + "</div>"),
    sec("behaviour", "Behaviour",
        p("Hovering a mark, or moving focus to it, shows its exact value in a " + link("tooltip") + " above it: the series, the category and the value with its unit. The tooltip appears at once, with no delay, and goes when the pointer or focus leaves."),
        p("The plot is one stop in the keyboard order. Tab reaches the first mark; the left and right arrow keys move through the rest in reading order.")),
    sec("practices", "Best practices",
        bp(("Start a bar chart's value axis at 0.", "A bar's length is its value; a cut axis makes small differences look large."),
           ("Use at most six series.", "There are six chart colours. More series need a table or several charts."),
           ("Name the unit on the value axis.", "\"Sessions\", \"Dollars\". The tooltip repeats it with each value."),
           ("Use a caption for a finding or needed context.", "For example, \"ask-kit peaked on Tue 24 Nov with 9.\" Leave it out when it would only repeat the title or axes."),
           ("Put the legend above the plot, in series order.", "The eye reads the keys before the bars, in the same order as the bars in each group."))),
    sec("examples", "Do and don't",
        dd(("do", chart_box(work=False, w=360, plot_h=90, bw=5, gap=1, caption=False, title="Sessions per day", cls="sm", days=DAYS[:4]).replace(" Nov", ""), "Series in chart order."),
           ("dont", chart_box(work=False, w=360, plot_h=90, bw=5, gap=1, caption=False, title="Sessions per day", cls="sm", days=DAYS[:4], colours=["var(--danger)", "var(--success)", "var(--accent)"]),
            "Danger and success colours read as failures and passes.")),
        dd(("do", chart_box(work=False, w=360, plot_h=90, bw=8, gap=2, caption=False, title="Sessions on Tue 24 Nov", cls="sm", days=["Tue 24"], series=[("temet-work", [7]), ("ask-kit", [9]), ("riski", [1])]), "The axis starts at 0; bar lengths match the values."),
           ("dont", chart_box(work=False, w=360, plot_h=90, bw=8, gap=2, caption=False, title="Sessions on Tue 24 Nov", cls="sm", days=["Tue 24"], series=[("temet-work", [3]), ("ask-kit", [5]), ("riski", [0.2])], ymax=6, ticks=(0, 3, 6)).replace(">0</text>", ">4</text>").replace(">3</text>", ">7</text>").replace(">6</text>", ">10</text>"),
            "The axis starts at 4: 9 looks almost twice 7."))),
    sec("specs", "Specs",
        specs([("Plot height", "--size-chart-plot"), ("Bar width; gap between bars in a group", "--size-chart-bar, --s1", f"{tok('--size-chart-bar')}; {tok('--s1')}"),
               ("Series colours, in order", "--chart-1, --chart-2, --chart-3, --chart-4, --chart-5, --chart-6"),
               ("Title", "--type-subsection, --weight-heading", f"{tok('--type-subsection')}, weight {tok('--weight-heading')}"),
               ("Legend text; key", "--type-label, --size-chart-key", f"{tok('--type-label')}; {tok('--size-chart-key')} square"),
               ("Axis labels", "--type-caption, --text-muted", f"{tok('--type-caption')}, {tok('--text-muted')}, tabular figures"),
               ("Grid lines; base line", "--line, --rule, --rule-strong", f"{tok('--line')} {tok('--rule')}; {tok('--line')} {tok('--rule-strong')}"),
               ("Line width; point mark", "--line-2, --size-chart-point", f"{tok('--line-2')}; {tok('--size-chart-point')} square, filled for the first series, hollow for the second"),
               ("Hover and focus outline on a mark", "--line-2, --text", f"{tok('--line-2')}, {tok('--text')}"),
               ("Frame: padding, corner", "--pad-surface, --cut-m", f"{tok('--pad-surface')} on every side; {tok('--cut-m')} cut")])),
    sec("access", "Accessibility",
        bp(("Colour is never the only key.", "Bars keep their series order in every group; lines differ in dash and point mark; see " + link("accessibility") + "."),
           ("Every mark has a name.", "\"ask-kit, Tue 24 Nov: 9 sessions\", read when the mark has focus."),
           ("The chart has a text version.", "A table of the same numbers sits behind a \"Show as table\" button under the caption."),
           ("The chart's name says what it counts.", "The SVG is a group named by the title and the period."))),
])

# ====================================================================================================
# Images and logos
# ====================================================================================================
FLEET_SVG = ('<svg viewBox="0 0 560 190" role="img" aria-label="A fleet: planner sends tasks to worker 1; reviewer checks each commit and sends it back or accepts it.">'
             '<rect x="0" y="0" width="560" height="190" style="fill:var(--ground)"/>'
             + "".join(f'<rect x="{x}" y="64" width="128" height="52" style="fill:var(--surface);stroke:var(--rule-strong)"/><text x="{x + 64}" y="95" text-anchor="middle">{t}</text>'
                       for x, t in [(24, "planner"), (216, "worker 1"), (408, "reviewer")])
             + '<path d="M152 90h56M200 84l8 6-8 6" style="fill:none;stroke:var(--text);stroke-width:1.5"/>'
             + '<path d="M344 90h56M392 84l8 6-8 6" style="fill:none;stroke:var(--text);stroke-width:1.5"/>'
             + '<path d="M472 116v34H280v-26M274 130l6-8 6 8" style="fill:none;stroke:var(--text);stroke-width:1.5"/>'
             + '<text x="376" y="168" text-anchor="middle" style="fill:var(--text-muted)">sends back</text>'
             + '<text x="180" y="80" text-anchor="middle" style="fill:var(--text-muted)">task</text><text x="372" y="80" text-anchor="middle" style="fill:var(--text-muted)">commit</text>'
             + "</svg>")


def brand(cls="", m=None):
    mk = f'<span class="c-mark {cls}"' + (f' style="--m:{m}"' if m else "") + "></span>"
    return mk


def figure(caption, img=FLEET_SVG, w="560px", n=False):
    a = lambda k: f' data-n="{k}"' if n else ""
    return f'<figure class="p-fig" style="max-width:{w}"{a(1)}><div class="p-fig-img"{a(2)}>{img}</div><figcaption{a(3)}>{caption}</figcaption></figure>'


FIG_CAP = "<b>Figure 1.</b> A fleet of 3 seats. The planner sends tasks to worker 1; the reviewer checks each commit and sends it back or accepts it."

page("images", "patterns", "Images and logos",
     "The mark identifies the product; images and diagrams show what words cannot. Each sits on a surface that suits it and carries a caption or a text name.",
     group="Content", built_from=["surface", "shape", "colour", "text-styles", "accessibility"],
     hero=('<div class="p-grounds">'
           f'<div class="p-ground g"><span class="c-brand"><span class="c-mark"></span>mike</span></div>'
           f'<div class="p-ground s"><span class="c-brand"><span class="c-mark"></span>mike</span></div>'
           f'<div class="p-ground k"><span class="c-brand"><span class="c-mark"></span>mike</span></div></div>'),
     hero_cls="left",
     thumb='<div class="row" style="gap:8px"><span class="p-ground g" style="width:56px;height:56px"><span class="c-mark"></span></span><span class="p-ground s" style="width:56px;height:56px"><span class="c-mark"></span></span><span class="p-ground k" style="width:56px;height:56px"><span class="c-mark"></span></span></div>',
     summary="The mark on each ground, and figures with their captions.",
     sections=[
    sec("usage", "Usage",
        usage(["The mark beside the product name in the " + link("top-bar") + ".", "A diagram or screenshot that shows how something is laid out or connected.", "A project's own logo beside its name in a list."],
              ["Numbers: " + link("chart") + ".", "Meaning that an icon already carries: " + link("icons") + ".", "Decoration with nothing to show."])),
    sec("mark", "The mark",
        p("The mark is an ink square with cut corners and an accent square near its lower right corner. It sits at the left of the product name, top-aligned with it, so the mark and the first line of the name share a top line."),
        variants([("14 px", f'<span class="c-brand" style="font-size:var(--type-label);line-height:14px"><span class="c-mark p-mk" style="--m:var(--size-mark-min)"></span>mike</span>', "The smallest size, beside 12&ndash;13 px text."),
                  ("20 px", '<span class="c-brand"><span class="c-mark"></span>mike</span>', "Top bar and lists."),
                  ("48 px", '<span class="c-mark p-mk" style="--m:var(--size-mark-lg)"></span>', "Alone, on a sign-in or empty page.")], n=3)),
    sec("grounds", "On each ground",
        p("The mark is ink, the light grey, with its accent square. It sits straight on the page ground, a surface or a well, with nothing behind it, and keeps the same colours on all three."),
        variants([("Ground", '<div class="p-ground g" style="width:100%;height:80px"><span class="c-brand"><span class="c-mark"></span>mike</span></div>', "The page behind everything."),
                  ("Surface", '<div class="p-ground s" style="width:100%;height:80px"><span class="c-brand"><span class="c-mark"></span>mike</span></div>', "A card, a panel or a dialog."),
                  ("Sunken", '<div class="p-ground k" style="width:100%;height:80px"><span class="c-brand"><span class="c-mark"></span>mike</span></div>', "A well, such as an empty state.")], n=3)),
    sec("anatomy", "Figure anatomy",
        anat(figure("<b>Figure 1.</b> A fleet of 3 seats: planner, worker 1, reviewer.", w="380px", n=True),
             ["Figure: the image and its caption, kept together.", "Image frame: a surface with a 1 px border and a " + tok("--cut-m") + " cut. The image fills it edge to edge.",
              "Caption: label size, muted; starts with the figure number."])),
    sec("figures", "Figures",
        p("A figure is an image with its caption. The caption says what the reader sees in it, in one or two sentences. Figures are numbered in the order they appear on a page."),
        '<div class="stage">' + figure(FIG_CAP) + "</div>",
        p("Images keep their own proportions and are never stretched. Screenshots are taken at 1440 px and shown at a whole fraction of that width, such as a half, so their text stays sharp.")),
    sec("states", "States",
        p("While an image loads, its frame keeps the image's size so nothing below it moves. An image that fails to load shows its text name in a sunken box of the same size."),
        variants([("Loaded", figure("<b>Figure 1.</b> A fleet of 3 seats.", w="100%"), ""),
                  ("Failed to load", f'<figure class="p-fig"><div class="p-fig-img"><div class="p-imgmiss">{icon("file")}<span>A fleet of 3 seats: planner, worker 1, reviewer.</span></div></div><figcaption><b>Figure 1.</b> A fleet of 3 seats.</figcaption></figure>', "")], n=2)),
    sec("practices", "Best practices",
        bp(("Top-align the mark with the name.", "Their top edges meet one line, at every size."),
           ("Put the mark straight on its ground.", "Never inside a box of its own, such as a white square around it."),
           ("Caption what the image shows.", "Where the arrows go and what the boxes are. How the image was made does not belong in the caption."),
           ("Give every image a text name.", "Describe the meaningful visual content in its <code class='code'>alt</code>. Avoid repeating the full caption."),
           ("Use a diagram when the point is a structure.", "Boxes and arrows drawn with the system's colours and type, never a picture of text."))),
    sec("examples", "Do and don't",
        dd(("do", '<div class="p-ground g" style="width:100%;height:96px"><span class="c-brand"><span class="c-mark"></span>mike</span></div>', "The mark sits straight on the ground."),
           ("dont", '<div class="p-ground g" style="width:100%;height:96px"><span class="c-brand"><span class="p-whitebox"><span class="c-mark on-ink"></span></span>mike</span></div>', "The mark in a white box on the dark ground.")),
        dd(("do", figure("<b>Figure 1.</b> The planner sends tasks to worker 1; the reviewer checks each commit.", w="100%"), "The caption says what the figure shows."),
           ("dont", figure("<b>Figure 1.</b> Diagram exported at 1440 px on 24 Nov.", w="100%"), "The caption says how the image was made."))),
    sec("specs", "Specs",
        specs([("Mark: top bar, smallest, largest", "--size-mark, --size-mark-min, --size-mark-lg"),
               ("Mark: accent square", "--size-mark", "about a third of the mark's side, inset a fifth of it from the lower right corner"),
               ("Mark: corner", "--cut-s", f"{tok('--cut-s')} cut, top left and bottom right"),
               ("Mark: colours", "--ink, --accent", f"{tok('--ink')}, {tok('--accent')}"),
               ("Mark to name", "--s2"),
               ("Image frame", "--surface, --line, --rule, --cut-m", f"{tok('--surface')}, {tok('--line')} {tok('--rule')}, {tok('--cut-m')} cut"),
               ("Image to caption", "--s2"),
               ("Caption", "--type-label, --text-muted, --measure", f"{tok('--type-label')}, {tok('--text-muted')}, at most {tok('--measure')} a line"),
               ("Image that fails to load", "--sunken, --text-muted", f"{tok('--sunken')} box with the image's text name in {tok('--text-muted')}")])),
    sec("access", "Accessibility",
        bp(("Every image has <code class='code'>alt</code> text.", "It says what the image shows. A purely decorative image has <code class='code'>alt=\"\"</code>."),
           ("The mark beside the name is hidden from screen readers.", "The name says it already; the link is named \"mike, start page\"."),
           ("A figure is a <code class='code'>&lt;figure&gt;</code> with a <code class='code'>&lt;figcaption&gt;</code>.", "The caption is read with the image."),
           ("Diagrams carry their words as text.", "Labels in an SVG are <code class='code'>&lt;text&gt;</code>, so they can be found, read and zoomed."))),
])

# ====================================================================================================
# Form
# ====================================================================================================
def form_hero(pre="pf", work=True, n=False):
    a = lambda k: f' data-n="{k}"' if n else ""
    t = "" if work else f" {T}"
    return (
        f'<form class="p-form" novalidate aria-label="Start a fleet"><h4 class="c-text-subsection">Start a fleet</h4>'
        f'<div class="c-errsum" tabindex="-1" role="alert"{a(1)}><b>{icon("stop", "")}<span>Fix 2 fields</span></b><ul>'
        f'<li class="p-errsum-li"><a href="#{pre}-name" data-field="{pre}-name"{t}>Name: use 3–40 letters, numbers or hyphens.</a></li>'
        f'<li class="p-errsum-li"><a href="#{pre}-budget" data-field="{pre}-budget"{t}>Budget: enter a number in dollars, for example 40.</a></li></ul></div>'
        f'<div class="c-field"><label class="c-label" for="{pre}-name"{a(2)}>Name</label>'
        f'<input class="c-input err" id="{pre}-name" aria-invalid="true" aria-describedby="{pre}-name-err" data-rule="required" data-msg="Name: use 3–40 letters, numbers or hyphens."{t}{a(3)}>'
        f'<span class="c-err" id="{pre}-name-err">{icon("stop", "sm")}Use 3–40 letters, numbers or hyphens.</span></div>'
        f'<div class="c-field"><label class="c-label" for="{pre}-proj">Project</label><select class="c-input c-select" id="{pre}-proj"{t}><option>ask-kit</option><option>temet-work</option><option>riski</option></select></div>'
        f'<div class="c-field"><label class="c-label" for="{pre}-budget">Budget in dollars</label>'
        f'<input class="c-input short err" id="{pre}-budget" value="forty" aria-invalid="true" aria-describedby="{pre}-budget-help {pre}-budget-err" data-rule="number" data-msg="Budget: enter a number in dollars, for example 40."{t}>'
        f'<span class="c-help" id="{pre}-budget-help"{a(4)}>The fleet stops when it has spent this much.</span>'
        f'<span class="c-err" id="{pre}-budget-err"{a(5)}>{icon("stop", "sm")}Enter a number, for example 40.</span></div>'
        f'<fieldset><legend class="c-label">Workers</legend><div class="row" style="gap:var(--s4)">'
        f'<label class="c-choice"><input type="radio" class="c-radio" name="{pre}-w"{t}>1</label><label class="c-choice"><input type="radio" class="c-radio" name="{pre}-w" checked{t}>2</label><label class="c-choice"><input type="radio" class="c-radio" name="{pre}-w"{t}>4</label></div></fieldset>'
        f'<label class="c-choice"><input type="checkbox" class="c-check" checked{t}>Mail me when the fleet needs an answer <span class="muted">(optional)</span></label>'
        f'<div class="acts"{a(6)}><button type="button" class="c-btn quiet"{t}>Cancel</button><button type="submit" class="c-btn primary" data-validate{t}>Start</button></div>'
        f'</form>')


page("form", "patterns", "Form",
     "A form collects what an action needs before it runs: fields in one column, each with its label, and the action at the end. When something is wrong it says what and where, at the top and at each field.",
     group="Input and feedback", built_from=["text-field", "select", "checkbox-radio", "button", "inline-message", "link", "layout", "writing"],
     hero=form_hero() + cap("Fix the fields and press Start. The summary links move to the fields with errors."),
     thumb='<div class="p-th-box" style="width:150px">' + sk("40px") + '<i class="sk" style="width:100%;height:14px;background:var(--surface);border:1px solid var(--rule-strong)"></i>' + sk("50px") + '<i class="sk" style="width:60%;height:14px;background:var(--surface);border:1px solid var(--danger)"></i><i class="sk" style="width:50px;height:14px;background:var(--accent);justify-self:end"></i></div>',
     summary="Fields in one column, the action at the end, errors at the top and at each field.",
     sections=[
    sec("usage", "Usage",
        usage(["Creating something: a fleet, a filter rule, a lesson.", "Settings that are saved together with one button.", "Anything that needs more than one value before it can run."],
              ["One value changed in place: an inline edit, see " + link("text-field") + ".", "A setting that takes effect at once: " + link("switch") + ".", "Filtering a list: a " + link("popover-dialog", "popover") + " next to the list."])),
    sec("anatomy", "Anatomy",
        anat(form_hero(pre="pfa", work=False, n=True).replace('class="p-form"', 'class="p-form sm"'),
             ["Error summary: shown after a failed submit, above the first field.", "Label, above its field.", "Field, marked when its value is wrong.",
              "Help text, optional: what the value is used for.", "Error message: what is wrong and what to enter.", "Actions: the primary button last."])),
    sec("layout", "Layout",
        p("Fields stand in one column, in the order people think of the answers. Each field is as wide as the answer it expects: a name fills the column, a budget takes the short width. Related choices, such as the number of workers, share a fieldset with a legend."),
        p("Space between fields and groups comes from " + link("layout") + ". Optional fields say \"(optional)\" after the label; required fields carry no mark.")),
    sec("behaviour", "Behaviour",
        h3("Checking"),
        p("A form checks its fields when the primary button is pressed, never while someone is still typing. After the first failed submit, each field is checked again when focus leaves it, and its error goes as soon as the value is right."),
        h3("Errors"),
        p("A failed submit shows the error summary at the top of the form and moves focus to it. The summary lists each error as a link that moves focus to its field. Describe the error under its field too, with the border in the danger colour. Messages follow " + link("writing") + ": what happened, then what to enter."),
        h3("Sending"),
        p("While the form is being sent, the primary button shows its loading state and the fields stay as they are. On success the form closes or the page moves on, and a toast from " + link("messages") + " says what was made.")),
    sec("practices", "Best practices",
        bp(("Put every label above its field.", "A label beside its field breaks the column; a placeholder as a label disappears when typing starts."),
           ("Size a field for its answer.", "A short field says a short answer is expected."),
           ("Ask only for what the action needs.", "Every optional field is a question people stop to read."),
           ("Keep the values on a failed submit.", "Only the wrong fields change, and only by being marked."),
           ("Name the primary button after the action.", "Use the action wording on Writing; the form title identifies what is being created."))),
    sec("examples", "Do and don't",
        dd(("do", f'<div class="c-field" style="width:100%;max-width:260px"><label class="c-label">Budget in dollars</label><input class="c-input" style="width:var(--size-field-short)" value="40" {T}></div>', "The label stays above the field after it is filled."),
           ("dont", f'<div class="c-field" style="width:100%;max-width:260px"><input class="c-input" placeholder="Budget in dollars" style="width:var(--size-field-short)" {T}><input class="c-input" value="40" style="width:var(--size-field-short)" {T}></div>', "A placeholder as the label: once filled, the field has no name.")),
        dd(("do", f'<div class="c-field" style="width:100%;max-width:300px"><label class="c-label">Budget in dollars</label><input class="c-input err" style="width:var(--size-field-short)" value="forty" {T}><span class="c-err">{icon("stop", "sm")}Enter a number, for example 40.</span></div>', "The error says what is wrong and what to enter."),
           ("dont", f'<div class="c-field" style="width:100%;max-width:300px"><label class="c-label">Budget in dollars</label><input class="c-input err" style="width:var(--size-field-short)" value="forty" {T}><span class="c-err">{icon("stop", "sm")}Invalid input.</span></div>', "\"Invalid input\" leaves people guessing."))),
    sec("specs", "Specs",
        specs([("Field column width", "--size-form"), ("Short field width", "--size-field-short"),
               ("Gap between fields", "--s5"), ("Label to field; field to help or error", "--s1"),
               ("Label", "--type-label, --weight-label", f"{tok('--type-label')}, weight {tok('--weight-label')}"),
               ("Help and error text", "--type-caption", f"{tok('--type-caption')}; error weight {tok('--weight-label')}, {tok('--danger')}"),
               ("Field height", "--size-control"),
               ("Error border", "--line, --danger", f"{tok('--line')}, {tok('--danger')}"),
               ("Error summary: fill, edge, padding, corner", "--danger-subtle, --danger, --s3, --s4, --cut-s", f"{tok('--danger-subtle')}; a {tok('--line')} {tok('--danger')} edge; {tok('--s3')} and {tok('--s4')}; {tok('--cut-s')} cut"),
               ("Gap between buttons", "--s2")])),
    sec("access", "Accessibility",
        bp(("Every field has a <code class='code'>&lt;label&gt;</code>.", "Groups of radios or checkboxes sit in a <code class='code'>&lt;fieldset&gt;</code> with a <code class='code'>&lt;legend&gt;</code>."),
           ("Help and error text are tied to the field.", "<code class='code'>aria-describedby</code> lists both, so they are read when the field has focus."),
           ("A wrong field has <code class='code'>aria-invalid=\"true\"</code>.", "The danger border alone tells a screen reader nothing."),
           ("The error summary takes focus after a failed submit.", "It is announced as an alert, and each of its links moves focus to its field."))),
])

# ====================================================================================================
# Popover and dialog
# ====================================================================================================
def dialog(title="Rename fleet", work=False):
    t = "" if work else f" {T}"
    return (f'<div class="c-dialog" role="dialog" aria-modal="true" aria-label="{title}"><div class="head"><h4>{title}</h4>'
            f'<button class="c-btn quiet icon sm" aria-label="Close"{t}>{icon("close")}</button></div>'
            f'<div class="c-field"><label class="c-label">Name</label><input class="c-input" value="docker-kit"{t}></div>'
            f'<div class="acts"><button class="c-btn quiet"{t}>Cancel</button><button class="c-btn primary"{t}>Rename</button></div></div>')


def alertdialog():
    return (f'<div class="c-dialog" role="alertdialog" aria-modal="true" aria-label="Delete temet-work?"><div class="head"><h4>Delete temet-work?</h4></div>'
            f'<p>Its 48 turns and 12 changed files are removed from mike. This cannot be undone.</p>'
            f'<div class="acts"><button class="c-btn secondary" {T}>Cancel</button><button class="c-btn danger" {T}>Delete</button></div></div>')


def discard_step():
    return (f'<div class="c-dialog" role="dialog" aria-modal="true" aria-label="Discard the new fleet name?"><div class="head"><h4>Discard the new fleet name?</h4></div>'
            f'<p>The fleet keeps the name docker-kit.</p>'
            f'<div class="acts"><button class="c-btn secondary" {T}>Keep editing</button><button class="c-btn danger" {T}>Discard</button></div></div>')


def under_page():
    return ('<div class="p-under">' + sk("30%", "d") + '<div class="p-fill"></div></div>')


def over(html, h="300px"):
    return f'<div class="p-win p-behind" style="height:{h}">{under_page()}<div class="scrim-frame p-scrim">{html}</div></div>'


def popover(pid, work=True):
    t = "" if work else f" {T}"
    return (f'<div class="c-pop" id="{pid}" role="dialog" aria-label="Filter sessions"><span class="lbl">Status</span>'
            f'<div style="display:grid;gap:var(--s2)"><label class="c-choice"><input type="checkbox" class="c-check" checked{t}>Running</label>'
            f'<label class="c-choice"><input type="checkbox" class="c-check" checked{t}>Waiting for you</label>'
            f'<label class="c-choice"><input type="checkbox" class="c-check"{t}>Done</label></div>'
            f'<div class="acts"><button class="c-btn quiet sm" data-pop-close{t}>Clear</button><button class="c-btn primary sm" data-pop-close{t}>Apply</button></div></div>')


page("popover-dialog", "patterns", "Popover and dialog",
     "Popovers and dialogs are surfaces that open above the page for a short task. A popover sits beside the control that opened it; a dialog sits in the middle of the window over a scrim and holds the page until it closes.",
     group="Input and feedback", built_from=["surface", "elevation", "button", "text-field", "checkbox-radio", "motion", "accessibility"],
     hero=('<div class="p-pd" style="grid-template-columns:320px minmax(0,1fr)"><div class="p-popwrap">'
           f'<button class="c-btn secondary p-pop-trig" aria-haspopup="dialog" aria-expanded="true" aria-controls="pd-pop">{icon("filter")}Filter</button>'
           + popover("pd-pop") + "</div>" + over(dialog(), "272px") + "</div>"
           + cap("Press Filter to toggle the popover. Escape closes it and returns focus to the button.")),
     hero_cls="left",
     thumb='<div style="width:200px;height:100px;background:var(--scrim);display:grid;place-items:center"><div style="width:120px;height:60px;background:var(--surface);display:grid;gap:6px;padding:8px;align-content:start">' + sk("60px", "d") + sk("90px") + '<i class="sk" style="width:36px;height:10px;background:var(--accent);justify-self:end"></i></div></div>',
     summary="A popover beside its control; a dialog over a scrim; an alert dialog for a destructive choice.",
     sections=[
    sec("usage", "Usage",
        usage(["Popover: a few controls for the thing that opened it, such as filters for a list.", "Dialog: a short task that must finish or be cancelled before the page goes on: renaming, a short form.", "Alert dialog: confirming an action that destroys data."],
              ["A list of actions: " + link("menu") + ".", "A short hint about a control: " + link("tooltip") + ".", "Details of a selected item that stay open while people work: the side pane of " + link("app-shell") + ".", "A message: " + link("messages") + "."])),
    sec("anatomy", "Anatomy",
        anat(f'<div class="c-dialog" data-n="1" style="max-width:340px"><div class="head"><h4 data-n="2">Rename</h4><button class="c-btn quiet icon sm" aria-label="Close" {T} data-n="3" data-at="r">{icon("close")}</button></div>'
             f'<div class="c-field" data-n="4" data-at="l"><label class="c-label">Name</label><input class="c-input" value="docker-kit" {T}></div>'
             f'<div class="acts" data-n="5" data-at="b"><button class="c-btn quiet" {T}>Cancel</button><button class="c-btn primary" {T}>Rename</button></div></div>',
             ["Container: an overlay-level surface with a " + tok("--cut-l") + " cut.", "Title: what the dialog is for.", "Close button. Left out of alert dialogs.", "Content: text and fields.", "Actions: the primary or danger button last."])),
    sec("variants", "Variants",
        variants([("Popover", '<div class="p-popwrap" style="height:236px;width:100%;border:0;background:none;padding:0">' + f'<button class="c-btn secondary" {T}>{icon("filter")}Filter</button>' + popover("pd-pop2", work=False).replace('class="c-pop"', 'class="c-pop" style="left:0;top:calc(var(--size-control) + var(--s1))"') + "</div>",
                   "Opens beside its control, here below its left edge. No scrim; the page stays usable."),
                  ("Dialog", over(dialog(), "236px"), "Centred over a scrim. Closes with its close button, Cancel, Escape or a click on the scrim."),
                  ("Alert dialog", over(alertdialog(), "236px"), "For a destructive action. No close button; Escape or a click on the scrim does what the safe button does.")], n=2)),
    sec("behaviour", "Behaviour",
        h3("Opening"),
        p("A popover places itself below its control, aligned to its left edge, or above it when there is no room below. A dialog sits in the middle of the window, over the scrim from " + link("elevation") + ". Both open with the timing set in " + link("motion") + ". What opens each one and what the page does meanwhile are set on " + link("opening-closing") + "."),
        h3("Closing"),
        p("What closes a popover or a dialog, where focus goes and why only one is open at a time are set on " + link("opening-closing") + "."),
        p("When a dialog holds a changed field and Escape or a click on the scrim would close it, its content changes to a question that names what would be lost. Focus goes to Keep editing, which puts the dialog back as it was."),
        stage(over(discard_step(), "236px"))),
    sec("practices", "Best practices",
        bp(("Use the confirmation wording on " + link("writing:questions", "Writing") + ".", "The title identifies what will be affected; the body describes the loss."),
           ("Say what will be lost.", "\"Its 48 turns and 12 changed files are removed from mike.\""),
           ("Keep a dialog to one short task.", "More than about four fields belongs on a page of its own."),
           ("Keep popovers small.", "A few controls and an Apply button. A popover that scrolls should be a dialog or a panel."))),
    sec("examples", "Do and don't",
        dd(("do", over(alertdialog(), "220px"), "The title names the action and the session."),
           ("dont", over(alertdialog().replace("Delete temet-work?", "Are you sure?").replace("Its 48 turns and 12 changed files are removed from mike. This cannot be undone.", "This action cannot be undone. Press Yes to go on or No to go back.").replace("Cancel", "No").replace("Delete<", "Yes<"), "220px"),
            "\"Are you sure?\" does not say what will happen.")),
        dd(("do", '<div class="p-popwrap" style="height:220px;width:300px;border:0;background:none;padding:0">' + f'<button class="c-btn secondary sm" {T}>{icon("filter")}Filter</button>' + popover("pd-pop3", work=False).replace('class="c-pop"', 'class="c-pop" style="left:0;top:calc(var(--size-control-sm) + var(--s1))"') + "</div>", "One popover, beside its control."),
           ("dont", '<div class="p-popwrap" style="height:220px;width:330px;border:0;background:none;padding:0">' + f'<button class="c-btn secondary sm" {T}>{icon("filter")}Filter</button>' + popover("pd-pop4", work=False).replace('class="c-pop"', 'class="c-pop" style="left:0;top:calc(var(--size-control-sm) + var(--s1));width:220px"') + f'<div class="c-menu" style="position:absolute;left:150px;top:96px;min-width:150px"><button class="c-mi" {T}>Running</button><button class="c-mi" {T}>Running or paused</button><button class="c-mi" {T}>Any status</button></div></div>',
            "A menu opened from inside a popover."))),
    sec("specs", "Specs",
        specs([("Popover width", "--size-popover"), ("Popover padding; gap", "--pad-surface, --s3", f"{tok('--pad-surface')}; {tok('--s3')}"),
               ("Popover corner", "--cut-m", f"{tok('--cut-m')} cut, top left and bottom right"),
               ("Popover background, level", "--material-menu, --depth-raised", "regular material, blurred; raised"),
               ("Popover to its control", "--s1"),
               ("Dialog width", "--size-dialog", f"at most {tok('--size-dialog')}"), ("Dialog padding; gap", "--pad-dialog, --s4", f"{tok('--pad-dialog')}; {tok('--s4')}"),
               ("Dialog corner", "--cut-l", f"{tok('--cut-l')} cut, top left and bottom right"),
               ("Dialog background, level", "--surface, --depth-overlay", "surface; overlay"),
               ("Scrim", "--scrim, --scrim-blur", "ink at 42 percent, blurred"),
               ("Dialog title", "--type-subsection, --weight-heading", f"{tok('--type-subsection')}, weight {tok('--weight-heading')}"),
               ("Gap between buttons", "--s2"),
               ("Opening; closing", "--d-small, --ease-out, --ease-in", f"{tok('--d-small')}, decelerating; accelerating to close")])),
    sec("access", "Accessibility",
        bp(("A dialog has <code class='code'>role=\"dialog\"</code> and <code class='code'>aria-modal=\"true\"</code>.", "An alert dialog has <code class='code'>role=\"alertdialog\"</code>; both are named by their title."),
           ("Focus moves in and stays in.", "A dialog puts focus on its first field, or on the safe button in an alert dialog; Tab cycles inside it until it closes."),
           ("The control that opens a popover says so.", "<code class='code'>aria-expanded</code> and <code class='code'>aria-controls</code> on the button."),
           ("Focus returns on close.", "To the control that opened it, as set on " + link("opening-closing") + "."))),
])

# ====================================================================================================
# Toast, banner and callout
# ====================================================================================================
def toast(kind="success", text="Fleet docker-kit started with 2 workers.", act="Open", about="docker-kit", work=False, n=False):
    t = "" if work else f" {T}"
    ic = {"success": "ok", "danger": "stop"}[kind]
    role = "alert" if kind == "danger" else "status"
    if n:
        # Anatomy: each part sits in a cell as tall as the toast's content, so its mark clears the toast's edge.
        return (f'<div class="c-toast {kind}" role="{role}" data-n="1" data-at="t">'
                f'<span class="p-cell p-tone-{kind}" data-n="2" data-at="b">{icon(ic)}</span><span class="p-cell" data-n="3" data-at="b">{text}</span>'
                + (f'<span class="p-cell" data-n="4" data-at="b"><a href="#messages"{t}>{act}</a></span>' if act else "<span></span>")
                + f'<button class="c-btn quiet icon sm" aria-label="Close message about {about}"{t} data-n="5" data-at="r">{icon("close")}</button></div>')
    return (f'<div class="c-toast {kind}" role="{role}">' + icon(ic) + f'<span>{text}</span>'
            + (f'<a href="#messages"{t}>{act}</a>' if act else "<span></span>")
            + f'<button class="c-btn quiet icon sm" aria-label="Close message about {about}" data-msg-close{t}>{icon("close")}</button></div>')


WORKERS = [("planner", ("success", "Done"), "$12.40"), ("worker 1", ("info", "Running"), "$9.80"),
           ("worker 2", ("info", "Running"), "$8.75"), ("reviewer", ("neutral", "Waiting"), "$7.25")]


def msg_fleet():
    """The docker-kit fleet page under the banner: the budget callout over its workers, with a working Pause button."""
    rows = "".join(f'<tr><td class="p-name">{w}</td><td data-msg-st>{st(*s_)}</td><td class="n">{c}</td></tr>' for w, s_, c in WORKERS)
    return ('<div class="p-pad"><div class="p-titlerow"><div class="p-title">docker-kit</div>'
            '<button class="c-btn secondary sm" data-msg-demo>Pause</button></div>' + callout(work=True)
            + f'<table class="c-table p-tbl p-static"><thead><tr><th>Agent</th><th>Status</th><th class="n">Spent</th></tr></thead><tbody>{rows}</tbody></table></div>')


BANNER_TEXT = "Capture is paused on deus. New turns there are not recorded until it restarts."


def banner(text=BANNER_TEXT, kind="warning", act="Restart", work=False):
    ic = {"info": "info", "warning": "warn", "danger": "stop"}[kind]
    a = f'<a href="#messages" data-msg-restart>{act}</a>' if work else f'<a {T}>{act}</a>'
    return f'<div class="c-banner {kind}" role="status">{icon(ic)}<span>{text}</span>' + (a if act else "") + "</div>"


def callout(text="Spent $38.20 of $40. The fleet stops at the limit.", kind="warning", act="Raise budget", work=False):
    ic = {"info": "info", "success": "ok", "warning": "warn", "danger": "stop"}[kind]
    a = f'<a href="#messages" data-msg-raise>{act}</a>' if work else f'<a {T}>{act}</a>'
    return f'<div class="c-msg {kind}">{icon(ic)}<span>{text}</span>' + (a if act else "") + "</div>"


def framed(inner, gap=True):
    """A strip of window: the top bar, then what sits under it."""
    return ('<div class="p-win">' + topbar(cur="Fleets", search=False, links=("Sessions", "Fleets")) + inner
            + ('<div class="p-gap"></div>' if gap else "") + "</div>")


page("messages", "patterns", "Toast, banner and callout",
     "Messages tell people about something they did not ask to see. A toast reports the result of an action, a banner reports the state of the whole product, and a callout reports something about the content of one page.",
     group="Input and feedback", built_from=["inline-message", "button", "link", "status-label", "progress", "icons", "elevation", "motion", "writing"],
     hero=('<div class="p-win p-msgwin">' + topbar(cur="Fleets", search=False) + banner(work=True) + msg_fleet()
           + '<div class="p-toast-at" aria-live="polite">' + toast(text="Agent worker 2 restarted.", act=None, about="worker 2", work=True) + "</div></div>"
           + cap("Try Pause, Restart and Raise budget to see their result. Close a toast with its close button or Escape.")),
     hero_cls="left",
     thumb='<div class="p-th p-th-msg"><div class="b"></div><div class="c"></div><div class="t"></div></div>',
     summary="A toast for the result of an action, a banner for the product, a callout for the page.",
     sections=[
    sec("usage", "Usage",
        usage(["Toast: a fleet started, a session deleted, a long task finished.",
               "Banner: capture paused, a lost connection, a read-only mode.",
               "Callout: a budget nearly spent, a failed check, a tip about the task in hand."],
              ["An error in a field: " + link("form") + ".", "A choice that must be made before going on: " + link("popover-dialog") + ".",
               "Work in progress: show it in place with its progress and a Cancel where it can stop; see " + link("progress") + ".",
               "A short hint about a control: " + link("tooltip") + "."]),
        table(["Message", "Reports", "Where", "Leaves"], [
            ["Toast", "The result of an action people just took.", "The lower right corner of the window, above everything.", "After the toast time when it has no action; when acted on or closed when it has one."],
            ["Banner", "A state of the whole product.", "Across the top of the main area, under the top bar.", "When the state ends."],
            ["Callout", "Something about this page's content.", "In the page flow, under the page header or next to what it is about.", "When the thing it reports changes."]]),
        p("Use the lowest level that will be seen: a callout, then a toast, then a banner, then an alert dialog. A higher level is never used for less urgent news.")),
    sec("anatomy", "Anatomy",
        anat(wide(toast(text="Fleet docker-kit started.", n=True), "var(--size-toast)"),
             [f"Container: a raised surface with cut corners of {tok('--cut-m')}. Banners and callouts use the status's subtle fill and an edge in the status colour instead.",
              "Status icon, in the status colour.", "Text: what happened, in two lines at most, with no title. The action, or a sentence when there is none, says what to do.",
              "Action, optional: one link, labelled as " + link("writing:actions", "Actions") + " sets out. It never deletes, and the message makes sense without it.",
              "Close button. Banners and callouts that report a state have none."])),
    sec("variants", "Variants",
        '<div class="p-eqv">' + variants([("Toast", toast(text="Fleet docker-kit started."), "The result of an action, with a link to what it made."),
                  ("Toast with Undo", toast(text="Session temet-work deleted.", act="Undo", about="temet-work"), "After an action that can be reversed."),
                  ("Toast after a failure", toast("danger", "Fleet docker-kit did not start: the request timed out.", "Try again"), "Danger, for a failure that trying again can fix, with that action. It stays until it is acted on or closed."),
                  ("Banner", framed(banner("Capture is paused on deus.")), "Under the top bar; info, warning or danger."),
                  ("Callout", callout(), "In the page; info, success, warning or danger."),
                  ("Callout as a tip", callout("Sessions that wait for you longer than 10 minutes move to the top of the list.", "info", None), "An info callout of one or two sentences, shown during the task it helps with, for what people must not miss.")], n=2) + "</div>"),
    sec("behaviour", "Behaviour",
        h3("Toast"),
        p("A toast slides in at the lower right corner and leaves the same way; nothing else on the page moves. One without an action leaves after the toast time in " + link("motion") + "; one with an action stays until it is acted on or closed. Hovering it or moving focus into it holds it."),
        p("A new toast replaces the one on screen; toasts never stack. No toast shows while a dialog is open: it waits until the dialog closes. A toast moves up to clear a focused control or a video's control bar in its corner, and never holds the only way to do something: its action is also on the page."),
        h3("Undo"),
        p("Undo brings the restored item back into view, selected. Ctrl+Z undoes the last change on the page, one step at a time, and an action on several rows undoes as one step: \"Undo\"."),
        h3("Banner"),
        p("One banner at a time, under the top bar and above the page header. It pushes the page down and leaves when the state it reports ends; where two states apply, the more serious one shows. A problem found when the app opens shows as a banner over the last data it had. An update shows as a banner when the app opens, and the app reloads only when people choose Reload."),
        h3("Callout"),
        p("A callout sits where its subject is: under the page header for the whole page, or above the table or field it is about. It changes or goes when its subject changes.")),
    sec("practices", "Best practices",
        bp(("Show an error that needs a fix where the fix is made.", "That is a callout or a field error, worded as " + link("writing") + " sets out for errors. A toast reports only a failure that trying again can fix, with that action."),
           ("Offer Undo after an action that can be reversed.", "A common action that can be reversed runs at once, and its toast offers Undo. Only what cannot be undone asks first, in an alert dialog."),
           ("Report the end of long work.", "Work people start keeps running when they change page, and a toast reports its end: \"Fleet docker-kit finished 3 of 3 tasks.\" The item's own row shows the same result. With the window in the background, the report also goes to a desktop notification; the app asks to send them the first time one is needed, and Settings can turn them off."),
           ("Show new data without a toast.", "A new session appears in its list and a routine save shows nothing. Several events about one fleet update one toast."),
           ("Warn before a loss, and say how to avoid it.", "\"The mike proxy restarts at 14:00. Finish running turns before then.\""),
           ("Let people turn off a kind of message where it shows.", "A banner that comes back has the action \"Stop capture warnings\", and the same switch is in Settings."),
           ("Keep messages to state and results.", "A message never advertises a feature or asks for a rating."),
           ("Keep secrets out of messages.", "Keys and tokens never appear in a toast or banner. A message about sending data says whether it leaves the machine and whether it is encrypted."),
           ("Let only urgent desktop notifications break through.", "Most wait in the system's list. Only something happening now, such as a fleet waiting for an answer, may break through Do Not Disturb, and Settings can turn that off."),
           ("Give a message one status.", "Its edge colour and icon come from " + link("status-label") + ", and its first words name the state: \"Fleet docker-kit started\", \"Capture is paused\"."))),
    sec("examples", "Do and don't",
        dd(("do", callout("3 tests failed on worker 1.", "danger", "Check details"), "An error to act on stays on the page as a callout."),
           ("dont", wide(toast("danger", "Tests failed on worker 1.", None, "the tests check"), "var(--size-toast)"), "A toast with no action for a failed check leaves before the fix is made.")),
        dd(("do", framed(banner("Capture is paused on deus.")), "One banner for the product's state."),
           ("dont", framed(banner("Capture is paused on deus.") + banner("The mike proxy is restarting.", act="Show log") + banner("3 lessons were added today.", "info", "Read lessons"), gap=False),
            "Stacked banners push the page down and bury the one that matters.")),
        dd(("do", wide(toast(text="Session temet-work deleted.", act="Undo", about="temet-work"), "var(--size-toast)"), "The message identifies the deleted session; Undo restores it."),
           ("dont", wide(toast(text="Done!", act="OK", about="the delete"), "var(--size-toast)"), "\"Done!\" says nothing about what happened, and \"OK\" is not an action."))),
    sec("specs", "Specs",
        specs([("Toast width", "--size-toast"), ("Toast inset from the lower right corner", "--s4"),
               ("Toast padding", "--pad-surface"),
               ("Toast border", "--line, --rule-strong", f"{tok('--line')}, {tok('--rule-strong')}"),
               ("Toast: gap between icon, text, action and close button", "--s2"), ("Toast close button", "--size-control-sm"),
               ("Toast corner", "--cut-m", f"{tok('--cut-m')} cut, top left and bottom right"),
               ("Toast background, level", "--material-menu, --depth-raised", "the menu material, blurred; raised"),
               ("Toast text", "--type-body", f"{tok('--type-body')}, two lines at most"),
               ("Toast time", "--d-toast"), ("Banner padding: top and bottom, sides", "--s2, --s4"),
               ("Banner fill: info, warning, danger", "--info-subtle, --warning-subtle, --danger-subtle"), ("Banner lower rule", "--line, --info, --warning, --danger", f"{tok('--line')}, in the banner's status colour"),
               ("Callout padding: top and bottom, sides", "--s2, --s3", f"{tok('--s2')}, {tok('--s3')}: the {link('inline-message')} component"),
               ("Icon; icon to text", "--size-icon, --s2", f"{tok('--size-icon')}; {tok('--s2')}"),
               ("Size in compact density", "--size-toast", "unchanged: messages keep their size in both densities of " + link("layout"))])),
    sec("access", "Accessibility",
        bp(("Announce toasts, banners and callouts that change in place.", "How each is read is set on " + link("accessibility") + ", under Announcements."),
           ("A toast's action can be reached from the keyboard.", "While it shows, the toast follows the main area in the Tab order; Escape closes it and focus goes back to where it was."),
           ("The close button names what it closes.", "\"Close message about docker-kit\"."),
           ("A callout is part of the page.", "It is read in its place in the page order."),
           ("Messages make no sound.", "Each one is seen on screen with its icon, word and colour, and read by screen readers."))),
])

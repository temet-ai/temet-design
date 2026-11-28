from kit import *

T = 'tabindex="-1"'  # drawings are pictures: not in the keyboard order
_IC = {"info": "info", "success": "ok", "warning": "warn", "danger": "stop", "neutral": "wait"}


def st(kind, word, ic=None):
    """A status label: icon, word and colour."""
    return f'<span class="c-status {kind}">{icon(ic or _IC[kind], "sm")}{word}</span>'


def k(t):
    """A token or class name in running text."""
    return f"<code class='code'>{t}</code>"


def parts(*items):
    """Anatomy part names, each kept in one grid cell next to its number."""
    return [f"<span>{x}</span>" for x in items]


def vgrid(items, n=3):
    """Variants side by side whose stages share one height."""
    return (f'<div class="vars b-eq" style="--n:{n}">' + "".join(
        f'<div><div class="stage center">{h}</div><b>{a}</b><p>{c}</p></div>' for a, h, c in items) + "</div>")


def lines(items, cls="b-row"):
    return "".join(f'<div class="{cls}">{a}<span class="end">{b}</span></div>' for a, b in items)


RUN = st("info", "Running", "running")
AGENTS = [("planner", RUN), ("worker 1", RUN), ("reviewer", st("neutral", "Queued")), ("worker 2", st("success", "Done"))]


# ---------- Surface ----------
def mat(name, cls, token, note, inner=None):
    under = ('<b>Turns per agent</b><span>planner 12 turns, worker 1 9 turns</span><span>reviewer 4 turns, worker 2 7 turns</span>'
             '<div class="bars"><i></i><i></i><i></i><i></i></div>')
    over = inner or f'<b>{name}</b><span class="b-tag">{token}</span>'
    return (f'<div class="b-mat">{under}<div class="c-material {cls} b-over">{over}</div></div>'
            + (f'<b class="b-name">{name}</b><p class="b-note">{note}</p>' if note else ""))


MATS = [("Ultrathin", "ultrathin", "--material-ultrathin", "The lightest: a view laid over the whole window that holds no text."),
        ("Thin", "thin", "--material-thin", "A strip of icon controls over content, with no text."),
        ("Regular", "", "--material-regular", "What a bare " + k(".c-material") + " takes. Like the thinner steps it holds no text, so an item with text adds " + k(".thick") + " or takes its role token."),
        ("Thick", "thick", "--material-thick", "Every item that holds text: the top bar, nav bar, menus, popovers and toasts.")]

surf_hero = ('<div class="b-surfs">'
             f'<div><div class="c-surface card b-tile"><b>temet-work</b>{lines(AGENTS[:3])}</div>'
             f'<b class="b-name">Surface</b><p class="b-note">A grey a step above the ground, with a {tok("--line")} border: cards, panels, fields, dialogs.</p></div>'
             '<div><div class="c-surface b-tile"><div class="c-surface sunken b-well"><code class="c-text-code">ask --about code</code><code class="c-text-code">2 matches</code><code class="c-text-code">Exit 0 in 1.2 s</code></div></div>'
             '<b class="b-name">Sunken</b><p class="b-note">A well inside a surface: code, previews, the track of a bar.</p></div>'
             f'<div><div class="c-surface b-tile b-tipd"><span class="c-tip">Copy ID</span><button class="c-btn quiet icon" {T} aria-label="Copy ID">{icon("file")}</button></div>'
             '<b class="b-name">Inverse</b><p class="b-note">Light, for short text over everything: tooltips.</p></div>'
             f'<div><div class="b-under">{lines(AGENTS)}<div class="c-material thick b-float"><b>planner</b><span class="muted">12 turns, started 14:05</span></div></div>'
             '<b class="b-name">Translucent</b><p class="b-note">Bars, menus and popovers over content.</p></div>'
             "</div>")

page("surface", "blocks", "Surface",
     "A surface is the frame an item is drawn on: its background, border, cut, level and padding. No item sets these itself; it takes them from its surface.",
     built_from=["colour", "shape", "elevation", "spacing"],
     hero=surf_hero, hero_cls="left",
     thumb='<span class="c-surface card b-thumb"></span><span class="c-surface sunken b-thumb"></span><span class="c-surface inverse b-thumb"></span>',
     summary="Background, border, cut, level and padding; solid surfaces and translucent materials.",
     sections=[
    sec("anatomy", "Anatomy",
        anat('<div class="c-surface card b-anat"><span class="b-cutmark" data-n="3" data-at="t"></span><span class="b-padband b-hatch" data-n="5" data-at="l"></span>'
             '<div class="b-in"><b class="c-text-subsection">ask-kit</b><span class="c-text-caption">12 sessions this week</span><span class="c-text-caption">Last change 5 min ago</span></div>'
             '<span class="b-pin bg" data-n="1" data-at="r"></span><span class="b-pin edge" data-n="2" data-at="r"></span><span class="b-pin lvl" data-n="4" data-at="b"></span></div>',
             parts(f"Background: a colour role, {k('--surface')} here.", f"Border: {tok('--line')} of {k('--rule')}; {k('--rule-strong')} on controls and on what floats; or none.",
                   "Cut: sized to the surface; where it sits is set on " + link("shape") + ".", "Level: the shadow of the level it sits on, or none.",
                   "Padding: the same on every side, sized to the surface."))),
    sec("variants", "Variants",
        table(["Variant", "Class", "Background", "Border", "Text", "Used for"], [
            ["Surface", k(".c-surface"), k("--surface"), f"{tok('--line')} {k('--rule')}", k("--text"), "Cards, panels, dialogs"],
            ["Surface, on a control", k(".c-surface"), k("--surface"), f"{tok('--line')} {k('--rule-strong')}", k("--text"), "Fields, check boxes, secondary buttons"],
            ["Sunken", k(".c-surface.sunken"), k("--sunken"), "None", k("--text"), "Code, wells, previews, the track of a bar"],
            ["Inverse", k(".c-surface.inverse"), k("--ink"), "None", k("--on-ink"), "Tooltips"],
            ["Translucent", k(".c-material"), "A translucent grey, blurred", f"{tok('--line')} {k('--rule')} on bars; {k('--rule-strong')} on menus, popovers and toasts", k("--text"), "Top bar, nav bar, menus, popovers, toasts"]]),
        p("The level is set apart from the variant: " + k(".card") + ", " + k(".raised") + " and " + k(".overlay") + " add the shadow of their level, and a surface without one is flat. Which item sits on which level is set on " + link("elevation") + ".",
          "The page ground, " + k("--ground") + ", sits behind every surface and is not one: it has no border, cut, level or padding. A drawing area smaller than its window, such as a fixed-size preview, sits on a sunken surface so its edge shows.")),
    sec("materials", "Materials",
        p("A material is a translucent surface for what floats over content: the top bar, the nav bar, menus, popovers and toasts. Content that scrolls under it shows through, blurred. The thicknesses and their uses are listed below."),
        '<div class="b-mats">' + "".join(f"<div>{mat(*m)}</div>" for m in MATS) + "</div>",
        table(["Role", "Token", "Thickness", "Items"], [
            ["Bar", k("--material-bar"), "Thick", "Top bar"],
            ["Sidebar", k("--material-sidebar"), "Thick", "Nav bar and rail"],
            ["Menu", k("--material-menu"), "Thick", "Menus, popovers, toasts"],
            ["Bottom bar", k("--material-bar"), "Thick", "A bar along the foot of the window, matching the top bar"],
            ["Clear", k("--material-clear"), "Clear, over " + k("--material-dim"), "Controls over images and video"]]),
        p("Choose a material by the role of the item. Check the contrast of text and icons over the content beneath it. Over an image or a video, use " + k(".c-material.clear") + ": the clear fill over " + k("--material-dim") + ", with " + k("--text") + " text.",
          "A neutral layer on a material, such as hover, stays translucent; a coloured fill, such as a selection or a status, is opaque. Check a material over every kind of content that scrolls under it, dense text and charts alike, and check what sits on it against the colours that show through. A page blurs only its own content: nothing behind the window shows through. The layers are set on " + link("interaction") + ".",
          "A bar along the foot of a pane takes the pane's own surface. Content is solid: cards, panels, fields, the side pane and the ground never take a material. A dialog is solid too, over the scrim on " + link("elevation") + ". When the reader asks for less transparency or more contrast, or the browser cannot blur, the four thicknesses turn opaque grey and clear turns " + k("--surface") + ".")),
    sec("sizes", "Padding and cut by size",
        p("Padding and cut grow with the surface, and a card, panel, popover or dialog is padded by exactly its cut. Its text starts where the cut ends: clear of the corner, and no further in, so the frame is no larger than what it holds. Rows that run to the frame's edge, such as the section headers of a panel or a list of settings, are inset at the sides by the same cut, so their text lines up with the rest of the frame. A control centres its label in its own height instead. The cut sizes themselves are set on " + link("shape") + "."),
        stage('<div class="b-sizes">'
              '<div><div class="b-box s"><span></span></div><b class="b-name">Small</b><span class="b-tag">--cut-s</span></div>'
              '<div><div class="b-box m"><span></span></div><b class="b-name">Medium</b><span class="b-tag">--cut-m, --pad-surface</span></div>'
              '<div><div class="b-box l"><span></span></div><b class="b-name">Large</b><span class="b-tag">--cut-l, --pad-dialog</span></div></div>', "b-mt"),
        specs([("Small: buttons, fields, nav items", "--cut-s, --s2, --s4", f"{tok('--cut-s')} cut; {tok('--s2')} to {tok('--s4')} at the sides"),
               ("Medium: cards, panels, popovers, toasts", "--cut-m, --pad-surface", f"{tok('--cut-m')} cut; {tok('--pad-surface')} on every side"),
               ("Medium: menus", "--cut-m, --s1", f"{tok('--cut-m')} cut; {tok('--s1')} on every side, around items with their own padding"),
               ("Large: dialogs", "--cut-l, --pad-dialog", f"{tok('--cut-l')} cut; {tok('--pad-dialog')} on every side")])),
    sec("nesting", "Surfaces inside surfaces",
        p("A surface inside another surface is sunken, or a plain group with no frame of its own. It casts no shadow, and nesting stops at two deep. Two surfaces of the same kind never nest: inside a card, group with space or a " + link("divider") + "."),
        vgrid([("Sunken inside a surface", '<div class="c-card b-nest"><h4>Last command</h4><div class="well">ask --about code "where is SETOPEN defined"</div><span class="muted">Answered in 4.1 s</span></div>', "The card carries the level; the well inside it is flat."),
                  ("A plain group", f'<div class="c-card b-nest"><h4>temet-proxy</h4><div class="grp"><b>Budget</b><span class="muted">$40, $12 spent</span></div><div class="grp"><b>Agents</b>{RUN}</div></div>', "Space and a heading group the parts; no second frame.")], n=2)),
    sec("practices", "Best practices",
        bp(("Take background, border and shadow from a surface.", "An item never sets its own: it sits on a surface variant and takes all three from it."),
           ("Group with space before adding a frame.", "A heading and the space under it often hold a group together; add a surface when the group needs an edge of its own."),
           ("Put supporting notes on a quieter surface.", "A hint or a note beside the main content sits on a sunken surface, with no border and no level, so it reads as secondary."),
           ("Keep nested surfaces flat.", "An inner frame is sunken or bare, so only the outer one carries a level."),
           ("Keep materials for what floats.", "Bars, menus, popovers and toasts take one; content stays solid, so it reads at full contrast."),
           ("Choose the material by role.", k("--material-bar") + " for the top bar, " + k("--material-sidebar") + " for the nav bar, " + k("--material-menu") + " for menus, popovers and toasts."),
           ("Leave surfaces hueless.", "A tinted card reads as selected; what each colour means is set on " + link("colour") + "."))),
    sec("examples", "Do and don't",
        dd(("do", '<div class="c-card b-nest"><h4>Last command</h4><div class="well">ask --about code</div><span class="muted">Answered in 4.1 s</span></div>', "The inner well is sunken and flat."),
           ("dont", '<div class="c-card b-nest"><h4>Last command</h4><div class="inner">ask --about code</div><span class="muted">Answered in 4.1 s</span></div>', "A second surface with its own shadow sits inside the first.")),
        dd(("do", f'<div class="c-card b-nest"><h4>herdr</h4>{st("info", "2 running", "running")}</div>', "The card is the surface grey, with its border and the card shadow."),
           ("dont", f'<div class="c-card b-nest b-tint"><h4>herdr</h4>{st("info", "2 running", "running")}</div>', "An accent edge on a card reads as a selection. The one coloured edge a card may have is the moving hue edge, on the card for the item the person is in: the shown space, the current machine.")),
        dd(("do", f'<div class="b-under b-wide">{lines(AGENTS)}<div class="c-material thick b-float"><b>planner</b><span class="muted">Started 14:05, 12 turns</span></div></div>', "The popover floats over the list on a material; the list is solid."),
           ("dont", '<div class="b-wide">' + mat("", "ultrathin", "", "", inner=lines(AGENTS[:2])) + "</div>", "The list itself is on a material, so the chart behind it shows through its rows."))),
    sec("specs", "Specs",
        specs([("Background: surface, sunken, inverse", "--surface, --sunken, --ink"), ("Text on inverse", "--on-ink"), ("Page ground", "--ground"),
               ("Border: width; colour, on controls and what floats", "--line, --rule, --rule-strong"), ("Cut: small, medium, large", "--cut-s, --cut-m, --cut-l"),
               ("Padding: surface, dialog", "--pad-surface, --pad-dialog"),
               ("Levels: card, raised, overlay", "--depth-card, --depth-raised, --depth-overlay", "one shadow for each level, set on " + link("elevation")),
               ("Ultrathin material", "--material-ultrathin"), ("Thin material", "--material-thin"),
               ("Regular material", "--material-regular"), ("Thick material", "--material-thick"),
               ("Clear material", "--material-clear"), ("Dim under a clear material", "--material-dim"), ("Blur under every material", "--material-blur"),
               ("Top bar material", "--material-bar"), ("Nav bar and rail material", "--material-sidebar"), ("Menu, popover and toast material", "--material-menu")])),
])


# ---------- Text styles ----------
ROLES = [("Figure", "c-text-figure", "1,284 turns", "--type-figure"), ("Figure small", "c-text-figure sm", "$9.40", "--type-figure-sm"),
         ("Display", "c-text-display", "Fleet review", "--type-display"), ("Page title", "c-text-title", "Sessions", "--type-title"),
         ("Section", "c-text-section", "Recent sessions", "--type-section"), ("Subsection", "c-text-subsection", "Checks", "--type-subsection"),
         ("Reading", "c-text-reading", "Each worker runs its checks before it reports back.", "--type-reading"),
         ("Body", "c-text-body", "The planner split the work into 4 tasks for 2 workers.", "--type-body"),
         ("Label", "c-text-label", "Budget", "--type-label"), ("Caption", "c-text-caption", "Updated 5 min ago", "--type-caption"),
         ("Code", "c-text-code", "ask --about code", "--type-caption")]


def role_row(n, c, s, t):
    return f'<div><span class="r">{n}</span><span class="s {c}">{s}</span><span class="b-tag">.{c.replace(" ", ".")}</span><span class="v">{tok(t)}</span></div>'


def fld(label_cls, value="40"):
    return f'<div class="c-field b-fld"><label class="{label_cls}">Budget in dollars</label><input class="c-input" {T} value="{value}"></div>'


page("text-styles", "blocks", "Text styles",
     "Text styles are the named roles every piece of text takes, from figure to code. Each role sets the face, size, weight and line height of its text together.",
     built_from=["typography", "colour"],
     hero='<div class="b-roles">' + "".join(role_row(*r) for r in ROLES) + "</div>", hero_cls="left",
     thumb='<div class="b-col b-thtext"><span class="c-text-title">Sessions</span><span class="c-text-section">Recent sessions</span><span class="c-text-body">The planner split the work.</span></div>',
     summary="Figure, display, titles, reading, body, label, caption and code.",
     sections=[
    sec("roles", "Roles",
        table(["Role", "Class", "Used for"], [
            ["Figure", k(".c-text-figure"), "The one number a tile or card is about: a count, a total, a cost. " + k(".sm") + " is the smaller figure."],
            ["Display", k(".c-text-display"), "The title of a reading page, in place of the page title: it is that page's one " + k("h1") + "."],
            ["Page title", k(".c-text-title"), "The title of a tool page or dashboard, its one " + k("h1") + "."],
            ["Section", k(".c-text-section"), "A heading that splits a page."],
            ["Subsection", k(".c-text-subsection"), "A heading inside a section; the titles of cards, panels and dialogs."],
            ["Reading", k(".c-text-reading"), "Paragraphs meant to be read through: guides, notes, descriptions, and text people wrote themselves."],
            ["Body", k(".c-text-body"), "Text in tables, lists, panels, dialogs and forms, and in an editor until its writer picks another style. The default."],
            ["Label", k(".c-text-label"), "Text inside controls: buttons, tabs, fields, menu items, column headers."],
            ["Caption", k(".c-text-caption"), "Help text, tooltips, timestamps, chart ticks, the line under a figure. The smallest text there is."],
            ["Code", k(".c-text-code"), "Commands, paths, token names and ids."]]),
        p("The faces, sizes and weights behind the roles are set on " + link("typography") + ", and the text colours on " + link("colour") + ". No text takes a size, weight or line height of its own: text that needs another look takes another role.",
          "A list or a group of settings without a frame takes a subsection heading above it, in sentence case as set on " + link("writing") + ", and its rows take body. The title of a few fields inside a form takes label with " + k(".em") + ".")),
    sec("classes", "Applying a role",
        p("One class applies a role. A component that sets type in its own rules uses the same role's tokens. Headings also set the width axis and their tracking; the other roles take the text width and tracking from the page."),
        '<pre class="b-code">&lt;h2 class="c-text-section"&gt;Recent sessions&lt;/h2&gt;\n&lt;p class="c-text-body"&gt;4 sessions, 1 waiting&lt;/p&gt;\n&lt;span class="c-text-caption"&gt;Updated 5 min ago&lt;/span&gt;</pre>',
        p("Line heights have no unit, so they grow with the text when the reader makes it larger; how far a page must hold up is set on " + link("accessibility") + ". " + k(".loose") + " and " + k(".tight") + " change only a role's line height. Tight is for a heading of one or two lines; loose is for short notes set apart from the text around them.")),
    sec("emphasis", "Emphasis",
        p(f"{k('.em')} switches a role to its emphasised weight and keeps its size, line height and tracking: body and reading go from {tok('--weight-text')} to {tok('--weight-text-em')}, label from {tok('--weight-label')} to {tok('--weight-label-em')}, and caption from {tok('--weight-text')} to {tok('--weight-label')}. Use it for a selected or primary item, an unread row, a total or the title of a group. The weights themselves are on " + link("typography") + "; italic is kept for the name of a work."),
        stage('<div class="b-list-em">'
              '<div class="b-row"><span class="c-text-body em">planner, temet-work</span><span class="end c-text-caption em">3 new turns</span></div>'
              '<div class="b-row"><span class="c-text-body em">reviewer, riski</span><span class="end c-text-caption em">1 new turn</span></div>'
              '<div class="b-row"><span class="c-text-body">worker 1, ask-kit</span><span class="end c-text-caption">14:05</span></div>'
              '<div class="b-row"><span class="c-text-body">worker 2, gg</span><span class="end c-text-caption">13:40</span></div></div>', "center b-mt"),
        cap("Sessions with new turns take " + k(".em") + "; the rest keep the regular weight.")),
    sec("order", "Heading order",
        p("A page has one " + k("h1") + ": its page title, or the display title of a reading page. Sections sit under it and subsections under them, and no level is skipped to get a smaller size: the element follows the outline and the class sets the look. A heading is larger than the text it heads, so a section heading is larger than the card titles below it."),
        stage('<div class="b-outline">'
              '<div><span class="b-tag">h1</span><span class="c-text-title">Sessions</span></div>'
              '<div class="i1"><span class="b-tag">h2</span><span class="c-text-section">Recent sessions</span></div>'
              '<div class="i2"><span class="b-tag">h3</span><span class="c-text-subsection">planner, temet-work</span></div>'
              '<div class="i2"><span class="b-tag">p</span><span class="c-text-body">Started 14:05. 12 turns, 4 checks.</span></div>'
              '<div class="i1"><span class="b-tag">h2</span><span class="c-text-section">Older sessions</span></div></div>', "b-mt")),
    sec("measure", "Line length",
        p(f"Reading text stops at {k('--measure')}, {tok('--measure')}, so the eye finds the start of the next line. {k('.c-text-reading')} carries the limit itself. In a wider window the extra width becomes margin and the lines keep their length. Body text in tables, panels and cards runs to the width of its container. How long text wraps and where it may be cut short is set on " + link("typography") + "."),
        stage('<div class="b-meas"><p class="c-text-reading">Each worker runs its checks before it reports back to the planner. When a check fails, the worker fixes the cause and runs the checks again, and the planner hears about the task only once every check has passed or the worker has asked for help.</p>'
              '<span class="dim"></span><span class="b-tag">--measure</span></div>', "b-mt")),
    sec("direction", "Text direction",
        p("Text starts at the start edge of its box, so it mirrors with the page in right-to-left text. " + k("dir") + " on the page sets the direction, and alignment follows it. Text people wrote, and a paragraph in another language, takes its " + k("lang") + " and " + k('dir="auto"') + " so it aligns to its own script, and a number inside right-to-left text takes " + k(".num") + ", which keeps its digits in order. Text marked as Arabic, Persian, Urdu or Hebrew is set " + tok("--type-script-boost") + " larger, and those scripts, with Hindi, Thai and Vietnamese, take taller line heights."),
        vgrid([("Left to right", '<div class="b-dirbox"><b class="c-text-subsection">Checks</b><span class="c-text-body">types passed in <span class="num">1.2 s</span></span></div>', "Text starts at the left edge."),
               ("Right to left", '<div class="b-dirbox" dir="rtl" lang="he"><b class="c-text-subsection">בדיקות</b><span class="c-text-body">types עברו ב־<span class="num">1.2 s</span></span></div>', "The same box in Hebrew starts at the right; the number keeps its order.")], n=2)),
    sec("practices", "Best practices",
        bp(("Give every piece of text a role.", "Text with no role, or with a size of its own, drifts away from the scale."),
           ("Use one page title per page.", "It names the page; everything below it is a section or a subsection."),
           ("Make every heading larger than what it heads.", "A section heading smaller than the card titles under it reads as a caption."),
           ("Keep figures for numbers.", "The figure role is for the one number a tile is about, never for a heading, a label or an action."),
           ("Head a group with a subsection.", "A subsection heading and the space under it hold a set of settings together; a frame is a " + link("surface") + ", added only when the group needs an edge."),
           ("Keep the weight on a light surface.", "Text on the inverse surface takes the same role and weight as on the dark ones."))),
    sec("examples", "Do and don't",
        dd(("do", '<div class="b-col"><span class="c-text-section">Projects</span><div class="b-pair"><div class="c-card"><h4>temet-work</h4><span class="muted">4 sessions</span></div><div class="c-card"><h4>ask-kit</h4><span class="muted">2 sessions</span></div></div></div>', "The section heading is larger than the card titles under it."),
           ("dont", '<div class="b-col"><span class="c-text-label muted">Projects</span><div class="b-pair"><div class="c-card"><h4 class="c-text-section">temet-work</h4><span class="muted">4 sessions</span></div><div class="c-card"><h4 class="c-text-section">ask-kit</h4><span class="muted">2 sessions</span></div></div></div>', "The heading is smaller than the titles it heads.")),
        dd(("do", fld("c-label"), "A field label in the label style."),
           ("dont", fld("c-text-section"), "A field label in the section style shouts over its value.")),
        dd(("do", '<p class="c-text-reading b-run">The planner split the work into 4 tasks. Each worker runs its checks before it reports back.</p>', "Reading size and line height for text that is read through."),
           ("dont", '<p class="c-text-caption tight b-run">The planner split the work into 4 tasks. Each worker runs its checks before it reports back to the planner, and the reviewer reads every change before the fleet ends.</p>', "Caption size with tight lines, too small to read through."))),
    sec("specs", "Specs",
        specs([("Figure: face, size, weight, line height", "--face-figure, --type-figure, --weight-figure, --leading-figure"),
               ("Figure small: size", "--type-figure-sm"),
               ("Display: size, weight", "--type-display, --weight-title"), ("Page title: size, weight", "--type-title, --weight-title"),
               ("Section: size, weight", "--type-section, --weight-title"), ("Subsection: size, weight", "--type-subsection, --weight-heading"),
               ("Headings: face, line height, width", "--face-text, --leading-heading, --wdth-heading"),
               ("Tracking: display and page title", "--tracking-title"), ("Tracking: section", "--tracking-heading"), ("Tracking: subsection", "--tracking-subsection"),
               ("Reading: size, weight, line height", "--type-reading, --weight-text, --leading-reading"),
               ("Body: size, weight, line height", "--type-body, --weight-text, --leading-body"),
               ("Label: size, weight, line height", "--type-label, --weight-label, --leading-label"),
               ("Caption: size, line height, tracking, colour", "--type-caption, --leading-caption, --tracking-caption, --text-muted"),
               ("Code: face, size, line height", "--face-code, --type-caption, --leading-body"),
               ("Emphasised weight: body and reading", "--weight-text-em"), ("Emphasised weight: label", "--weight-label-em"), ("Emphasised weight: caption", "--weight-label"),
               ("Line height: loose, tight", "--leading-loose, --leading-tight"),
               ("Larger script: Arabic, Persian, Urdu, Hebrew", "--type-script-boost"),
               ("Reading line length", "--measure")])),
])


# ---------- Divider ----------
def lst(cls=""):
    return f'<div class="b-list {cls}"><div class="hd">Agents</div><div class="bd">{lines(AGENTS[:3])}</div></div>'


def tbl(cls=""):
    items = [("types", st("success", "Passed"), "1.2 s"), ("lint", st("warning", "2 warnings"), "3.4 s"), ("tests", st("success", "Passed"), "8.1 s")]
    return (f'<div class="b-tblbox"><table class="c-table {cls}"><thead><tr><th>Check</th><th>Result</th><th class="n">Time</th></tr></thead><tbody>'
            + "".join(f'<tr><td>{a}</td><td>{b}</td><td class="n">{c}</td></tr>' for a, b, c in items) + "</tbody></table></div>")


REGIONS = ('<div class="b-regions"><div><span class="b-tag">Top bar</span></div><div><span class="b-tag">Nav</span></div>'
           '<div><span class="b-tag">Main area</span></div><div><span class="b-tag">Pane</span></div></div>')
TOOLBAR = (f'<div class="b-toolbar"><button class="c-btn quiet sm" {T}>{icon("play")}Run checks</button><button class="c-btn quiet sm" {T}>Stop</button>'
           f'<span class="c-divider vertical"></span><button class="c-btn quiet icon sm" {T} aria-label="Filter sessions">{icon("filter")}</button>'
           f'<button class="c-btn quiet icon sm" {T} aria-label="Sort sessions">{icon("sort")}</button></div>')


FOOTBAR = (f'<div class="b-foot"><div class="bd">{lines(AGENTS[:2])}</div><hr class="c-divider">'
           f'<div class="c-row b-footrow"><button class="c-btn secondary sm" {T}>Save draft</button><button class="c-btn primary sm" {T}>Start fleet</button></div></div>')
MENU = (f'<div class="c-menu b-menud"><button class="c-mi" {T}><span>Copy ID</span></button><button class="c-mi" {T}><span>Open in terminal</span></button>'
        f'<div class="c-sep" role="separator"></div><button class="c-mi" {T}><span>Stop</span></button></div>')


def groups(between):
    return (f'<div class="c-card"><div class="b-grp {"spaced" if not between else ""}"><div><b>Project</b><span class="muted">temet-work</span></div>'
            + ('<hr class="c-divider">' if between else "") + f'<div><b>Budget</b><span class="muted">$40, $12 spent</span></div></div></div>')


page("divider", "blocks", "Divider",
     f"A divider is a {tok('--line')} line between the members of a group: the rows of a list, the sections of a stack, the regions of a window. The container draws it; the members carry none of their own.",
     built_from=["colour", "shape", "spacing"],
     hero=f'<div class="b-dhero">{lst()}{tbl()}{REGIONS}</div>', hero_cls="left",
     thumb='<div class="b-thlines"><i class="s"></i><i></i><i></i><i></i></div>',
     summary="A 1 px line between the members of a group, drawn by their container.",
     sections=[
    sec("anatomy", "Anatomy",
        anat('<div class="b-list b-anlist" data-n="3" data-at="b"><div class="hd">Agents</div><div class="bd">'
             f'<div class="b-row" data-n="2" data-at="l">planner<span class="end">{RUN}</span></div>'
             f'<div class="b-row"><span class="b-pin b-linepin" data-n="1" data-at="r"></span>worker 1<span class="end">{RUN}</span></div>'
             f'<div class="b-row">reviewer<span class="end">{st("neutral", "Queued")}</span></div></div></div>',
             parts(f"Line: {tok('--line')} of {k('--rule')}, across the width of the rows.", "Members: rows of one kind.",
                   "Container: draws the lines; its own edge ends the group.")),
        p(f"Between rows and regions the line has no space of its own: the row height sets it. Between groups it has {tok('--s3')} above and below, as on " + link("spacing") + ".")),
    sec("kinds", "Kinds",
        vgrid([("Between rows", lst(), k("--rule") + ". Lists, section stacks, table rows; the grid lines of a chart take it too."),
               ("Where a header ends", tbl(), k(".c-divider.strong") + ", " + k("--rule-strong") + ": under a table's header row and under the open head of a section stack."),
               ("Between regions", REGIONS, k("--rule") + ". Where the top bar, nav bar, main area and side pane meet."),
               ("Between groups of controls", TOOLBAR, k(".c-divider.vertical") + " between groups of buttons in a toolbar."),
               ("Between groups in a menu", MENU, k("--rule") + ", with " + tok("--s1") + " above and below; the menu itself is on " + link("menu") + "."),
               ("Above an action row", FOOTBAR, k("--rule") + " above the buttons at the foot of a pane; the row keeps the pane's own surface.")], n=2)),
    sec("container", "The container draws the lines",
        p("A list, a table, a section stack or a menu puts a line between each pair of its members. The first member has no line above it and the last none below, because the container's own edge closes the group. A member moved to another container brings no lines with it."),
        '<pre class="b-code">.c-line { border-top: var(--line) solid var(--rule); }\n.c-line:first-child { border-top: 0; }</pre>'),
    sec("when", "Line or space",
        p("Space is the first way to separate groups, as set on " + link("spacing") + ". A line separates members of one kind repeated, such as rows, and regions that touch. Each kind of group on a page uses one of the two. In a menu or a toolbar, a line splits commands that act from settings that change a state, so each group holds one kind. A line never carries text: a group that needs a name takes a heading above it, as on " + link("text-styles") + ".")),
    sec("regions", "Between regions and panes",
        p("Regions of a window meet at one line. A line that resizes the regions on either side is the same plain line, with no grip and no bar: on hover and focus it lightens to " + k("--rule-strong") + ", and the pointer becomes the resize arrow. Its target is set on " + link("interaction") + ", how it resizes on " + link("layout") + ", and which regions resize, with their widths, on " + link("app-shell") + "."),
        stage('<div class="b-split"><div class="pane"><div class="b-row sel">planner</div><div class="b-row">worker 1</div><div class="b-row">reviewer</div></div>'
              f'<span class="c-handle b-hitshow"></span><div class="pane"><b class="c-text-subsection">planner</b><span class="muted">temet-work, 12 turns</span>{RUN}</div>'
              '<span class="b-cursor b-tag">col-resize</span></div>', "center b-mt"),
        cap("The dashed strip marks where the pointer becomes the resize arrow; the line itself stays " + tok("--line") + ".")),
    sec("practices", "Best practices",
        bp(("Let the container draw the lines.", "Members carry no border of their own, so the first and last never double up with the container's edge."),
           ("Keep the strong line for where a header ends.", "One " + k("--rule-strong") + " line closes a table's header row or an open section head; every line between members is " + k("--rule") + "."),
           ("Draw every divider at one width.", f"Every divider is {tok('--line')}; a line takes its weight from its grey, never from a thicker stroke."),
           ("Split a menu into a few groups.", "Group the commands a reader looks for together; a line after every item or two breaks the menu into pieces."),
           ("Keep the line greys off text and icons.", "Text and icons take the text colours on " + link("colour") + ", never " + k("--rule") + " or " + k("--rule-strong") + "."),
           ("Keep lines plain.", "A divider is one grey line with nothing drawn on it; a line that resizes only lightens and changes the pointer."),
           ("Put unrelated topics on separate tabs.", "Each topic gets its own view on " + link("tabs") + "; a line across the whole window never splits a page into two."))),
    sec("examples", "Do and don't",
        dd(("do", lst(), "Lines between the rows only."),
           ("dont", lst("extra"), "Lines above the first row and below the last double the edges of the list.")),
        dd(("do", tbl(), "The strong line under the header, the plain line between rows."),
           ("dont", tbl("b-heavy"), "Strong lines under every row, so the header no longer stands apart.")),
        dd(("do", groups(False), "Space alone separates two groups in a card."),
           ("caution", groups(True), "A line between two groups adds weight; keep lines for repeated rows."))),
    sec("specs", "Specs",
        specs([("Width", "--line"), ("Colour: between members and regions, on every surface and material", "--rule"), ("Colour: where a header ends", "--rule-strong"),
               ("Space above and below, between groups", "--s3"), ("Space above and below, in a menu", "--s1"),
               ("Resize target, centred on the line", "--size-handle")])),
])


# ---------- Interaction states ----------
STATES = ["Rest", "Hover", "Focus", "Pressed", "Selected", "Disabled"]


def ctl(cls="", extra=""):
    return f'<button class="c-btn secondary {cls}" {T}{extra}>Pin session</button>'


def nav(cls="", extra="", label="Sessions"):
    return f'<nav class="c-nav"><a class="{cls}" {T}{extra}>{icon("run")}{label}</a></nav>'


def rowd(cls=""):
    on = " checked" if "is-sel" in cls else ""
    return f'<div class="rowd {cls}"><input type="checkbox" class="c-check" {T}{on}{" disabled" if "is-off" in cls else ""}>planner</div>'


PRESSED, CURRENT = ' aria-pressed="true"', ' aria-current="page"'

STATE_ROWS = [("Button", [ctl(), ctl("is-hover"), ctl("is-focus"), ctl("is-pressed"), ctl("", ' aria-pressed="true"'), ctl("is-off")]),
              ("Nav item", [nav(), nav("is-hover"), nav("is-focus"), nav("is-pressed"), nav("", ' aria-current="page"'), nav("is-off", ' aria-disabled="true"')]),
              ("List row", [rowd(), rowd("is-hover"), rowd("is-focus"), rowd("is-pressed"), rowd("is-sel"), rowd("is-off")])]

states_hero = ('<div class="b-states"><span></span>' + "".join(f'<span class="h">{s}</span>' for s in STATES)
               + "".join(f'<span class="k">{name}</span>' + "".join(cells) for name, cells in STATE_ROWS) + "</div>")


def layer_col(name, btn, note, cls=""):
    return (f'<div><div class="st {cls}">' + "".join(f'<span class="b-tag">{s}</span>{btn(c)}' for s, c in (("Rest", ""), ("Hover", "is-hover"), ("Pressed", "is-pressed")))
            + f'</div><b class="b-name">{name}</b><p class="b-note">{note}</p></div>')


def rowhit(only_name=False):
    first = (f'<div>{icon("run")}<a class="nm hov" {T}>planner</a><span class="end muted">temet-work</span></div>' if only_name
             else f'<div class="hov">{icon("run")}planner<span class="end muted">temet-work</span></div>')
    return f'<div class="b-rowhit">{first}<div>{icon("run")}worker 1<span class="end muted">ask-kit</span></div><div>{icon("run")}reviewer<span class="end muted">riski</span></div></div>'


def navlist(focus_cls, hover=True):
    return (f'<nav class="c-nav b-navd"><a {T}>{icon("run")}Sessions</a><a class="{focus_cls}" {T}>{icon("layers")}Fleets</a>'
            f'<a class="{"is-hover" if hover else ""}" {T}>{icon("book")}Notes</a><a {T}>{icon("clock")}History</a></nav>')


def toggles(only_colour):
    sel = ' class="c-btn secondary" style="color:var(--accent-strong)"' if only_colour else ' class="c-btn secondary" aria-pressed="true"'
    return f'<div class="c-row"><button{sel} {T}>Comfortable</button><button class="c-btn secondary" {T}>Compact</button></div>'


POINTERS = [("default", "Buttons, controls, bars and empty space"), ("pointer", "Links, and cards that open a record"),
            ("text", "Text that can be edited or selected"), ("crosshair", "A canvas in a drawing or marquee mode"), ("cell", "A grid of cells"),
            ("not-allowed", "Disabled items"), ("progress", "A button whose action is running"),
            ("col-resize", "The line of a Split; a column edge"), ("row-resize", "A row edge"),
            ("e-resize", "An edge at its limit, which moves one way only; w-, n- and s-resize for the other sides"),
            ("grab", "An item that can be dragged; grabbing while it is"), ("copy", "A drag that will copy the item"),
            ("alias", "A drag that will make a link to the item"), ("no-drop", "A drag over a target that refuses it")]

page("interaction", "blocks", "Interaction states",
     "Every control shows six states the same way: rest, hover, focus, pressed, selected and disabled. A state changes how an item looks, never its size or position.",
     built_from=["colour", "motion", "accessibility"],
     hero=states_hero, hero_cls="left",
     thumb=f'<button class="c-btn secondary sm" {T}>Rest</button><button class="c-btn secondary sm is-hover" {T}>Hover</button><button class="c-btn secondary sm is-focus" {T}>Focus</button>',
     summary="Rest, hover, focus, pressed, selected and disabled.",
     sections=[
    sec("states", "States",
        table(["State", "When", "Look"], [
            ["Rest", "Nothing is happening to it.", "Its own fill, border and text."],
            ["Hover", "The pointer is over it.", k("--layer-hover") + " over its fill."],
            ["Focus", "It has keyboard focus.", "The ring, over " + k("--layer-focus") + "."],
            ["Pressed", "The pointer button or a key is down on it.", k("--layer-pressed") + " over its fill, in place of hover; a filled button darkens with " + k("--layer-pressed-fill") + "."],
            ["Selected", "It is the chosen one of a set, or a toggle that is on.", k("--accent-subtle") + " fill and " + k("--accent-strong") + " text, with an edge, a weight or a check."],
            ["Disabled", "It cannot be used now.", "Dimmed text, with no layers."]]),
        p("Hover only shows; it never opens, selects or runs anything. Pressed shows as soon as the button or key goes down and lasts while the pointer stays over the item: the action runs on release there, and moving off cancels it. Holding the button does no more than a click, except on a control that repeats, such as a stepper's arrows. Controls, rows and items take hover and press; a bar, a pane or a dialog takes neither as a whole. Focus, selection and disabled each show two signs, so none rests on colour alone, as set on " + link("accessibility") + ". Which states use the accent is set on " + link("colour") + ", and a component lists only the states it adds, such as loading on " + link("button") + "."),
        h3("Working controls"),
        stage(f'<div class="b-try"><button class="c-btn secondary">Save draft</button><button class="c-btn primary">Start</button>'
              f'<button class="c-btn secondary" aria-pressed="false" data-b-toggle>Pin session</button>'
              f'<button class="c-btn quiet icon" aria-label="More actions for temet-work">{icon("more")}</button>'
              '<label class="c-choice"><input type="checkbox" class="c-check" checked>Run checks before reporting</label></div>', "b-mt")),
    sec("layers", "State layers",
        p(f"Hover, focus, pressed and dragged are layers of the item's own text colour over its fill: {tok('--state-hover')} for hover, {tok('--state-focus')} for focus, {tok('--state-pressed')} for pressed and {tok('--state-dragged')} while dragged. A layer takes the colour of the text on it, so hover lightens a grey button and the accent one alike; a filled button darkens when pressed, with " + k("--layer-pressed-fill") + ". An item shows one layer at a time, over its whole shape, and the text on it keeps its contrast minimum from " + link("colour") + "."),
        '<div class="b-layers">'
        + layer_col("On a surface", lambda c: f'<button class="c-btn secondary sm {c}" {T}>Save draft</button>', "A grey layer of the light text.")
        + layer_col("On the accent", lambda c: f'<button class="c-btn primary sm {c}" {T}>Start</button>', "Hover lightens it; pressed darkens it.")
        + layer_col("On no fill", lambda c: f'<button class="c-btn quiet icon sm {c}" {T} aria-label="More actions for temet-work">{icon("more")}</button>', "The layer is the only fill.")
        + "</div>"),
    sec("focus", "Focus",
        p(f"Focus is always the ring: {tok('--ring')} of {k('--ring-color')}, {tok('--ring-offset')} outside the shape and following its cut, over the focus layer. In a list, a menu or a nav bar the ring sits inside the item, offset by {tok('0 - --ring')}, so the items next to it never cover it. A container takes no ring; its controls do. Which items take focus, and in what order, is set on " + link("accessibility") + "."),
        vgrid([("Button", ctl("is-focus"), "The ring sits outside the frame."),
               ("Field", f'<div class="c-field b-fld"><span class="c-label">Budget in dollars</span><input class="c-input is-focus" {T} value="40"></div>', "The same ring around a field."),
               ("Nav item", '<div class="b-fill">' + navlist("is-focus", hover=False) + "</div>", "In a nav bar the ring sits inside the item.")], n=3)),
    sec("selected", "Selection",
        p("Selection marks the chosen one of a set, or a toggle that is on: " + k("--accent-subtle") + " fill and " + k("--accent-strong") + " text, plus an " + k("--accent") + " edge on a button, the emphasised weight and a heavier icon on a nav item, or a ticked check box in a row. A single click selects and replaces the old selection, a click on empty space in the region clears it, and selecting changes nothing until an action runs. When focus moves to another region, the selection stays, in " + k("--selected-inactive") + ". Selected text is one flat " + k("--accent-subtle") + " fill with the text in " + k("--text") + ". On a canvas, a selected object shows square handles " + tok("--s2") + " wide, and a drag across empty space draws a still, dashed " + k("--line") + " outline in " + k("--accent") + "."),
        vgrid([("Toggle on", f'<div class="c-row">{ctl("", PRESSED)}{ctl()}</div>', "The fill, the edge and the text colour."),
               ("Current place", '<div class="b-fill">' + nav("", ' aria-current="page"') + "</div>", "The fill, the weight and a heavier icon."),
               ("Selected row", '<div class="b-tblbox b-fill"><table class="c-table"><tbody>'
                f'<tr class="sel"><td class="w0"><input type="checkbox" class="c-check" {T} checked></td><td>planner</td></tr>'
                f'<tr><td class="w0"><input type="checkbox" class="c-check" {T}></td><td>worker 1</td></tr></tbody></table></div>', "The fill and the ticked box."),
               ("Region not focused", '<div class="b-tblbox b-fill is-inactive"><table class="c-table"><tbody>'
                f'<tr class="sel"><td class="w0"><input type="checkbox" class="c-check" {T} checked></td><td>planner</td></tr>'
                f'<tr><td class="w0"><input type="checkbox" class="c-check" {T}></td><td>worker 1</td></tr></tbody></table></div>', "The selection stays, in grey.")], n=4)),
    sec("disabled", "Disabled",
        p(f"A disabled item stays in its place, dimmed, and takes no hover, focus, press or drag; the pointer over it is {k('not-allowed')}. A button takes {tok('--state-disabled')} text over a {tok('--state-disabled-fill')} fill and loses its border. A field, a check box, a nav item and a menu item turn their text {k('--text-faint')}, and a field or check box keeps a {k('--rule')} edge on {k('--disabled-fill')}. The label stays readable, though it need not meet the contrast minimum. Say why the item is disabled next to it, as set on " + link("button") + ". A menu item is the one exception to focus: it stays in the arrow-key order, as set on " + link("menu") + "."),
        stage(f'<div class="b-dispanel"><div class="c-field"><span class="c-label">Budget in dollars</span><input class="c-input" {T} value="40" disabled></div>'
              f'<label class="c-choice is-disabled"><input type="checkbox" class="c-check" {T} disabled>Run checks before reporting</label>'
              f'<div class="c-row b-gap2"><button class="c-btn secondary" {T} disabled>Merge fleet</button><span class="c-help">Merging needs 2 passing reviews.</span></div></div>', "center b-mt")),
    sec("together", "States together",
        p("Focus combines with every other state: a selected item with focus shows its fill and the ring. Hover and pressed lay their layer over the selected fill, and a disabled item takes no other state. In one window, one item at a time has hover, one has focus, one is pressed and one drag is under way. An action shown in two places, such as a toolbar button and its menu item, shows the same state in both."),
        stage('<div class="b-combos">'
              f'<div>{ctl("is-hover", PRESSED)}<span class="b-note">Selected and hover</span></div>'
              f'<div>{ctl("is-focus", PRESSED)}<span class="b-note">Selected and focus</span></div>'
              f'<div>{ctl("is-focus is-pressed")}<span class="b-note">Focus and pressed</span></div>'
              f'<div class="b-fill">{nav("is-focus", CURRENT)}<span class="b-note">Current and focus</span></div></div>', "b-mt")),
    sec("dragged", "Dragging",
        p(f"Rows and cards that can be moved can be dragged; buttons, bars, menus and dialogs cannot. Where a drag starts sets what it does: on an item it moves the item, on an edge or a handle it resizes, on empty space it draws a marquee. A drag starts once the pointer has moved {tok('--drag-threshold')} with the button down, with no hold, and pressing an unselected item selects it, so one gesture picks it up. The item follows the pointer as a translucent copy of the same shape, at the level set on " + link("elevation") + f", while its place keeps {k('--layer-dragged')}. Several items travel as one stacked copy with a count of how many the target under the pointer will take, and the copy changes only to show what the drop will do, such as Remove."),
        p(f"Targets are content regions. The narrowest target under the pointer that takes every item shows a dashed {k('--text')} outline {tok('--line-2')} wide; a reorder inside a list shows only a {k('--text')} line that thick where the item will land. A target that refuses shows nothing, and the pointer becomes {k('no-drop')}. Holding Alt as the item drops copies it. Let go outside every target and the item goes back; a drop shows by its result, with the item selected in its new place."),
        vgrid([("Moving a row", '<div class="b-drag"><div class="b-row">planner</div><div class="b-row src">worker 1</div><div class="b-row">reviewer</div><div class="b-row is-drop-line">worker 2</div><div class="b-row">worker 3</div>'
                '<div class="ghost is-dragging">worker 1</div></div>', "The line marks where the row will land."),
               ("Several rows", '<div class="b-stack-drag"><div class="ghost is-dragging"></div><div class="ghost is-dragging">worker 2</div><span class="cnt">3</span></div>', "Three rows travel as one copy with their count."),
               ("Over a target", '<div class="b-drops"><div class="b-drop is-drop-over"><b>Fleet review</b><span class="muted">3 sessions</span></div><div class="b-drop"><b>Archive</b><span class="muted">Takes no new sessions</span></div></div>', "Only the fleet that takes the session is outlined.")], n=3)),
    sec("target", "Target size",
        p(f"Anything that can be clicked is at least {tok('--size-control-sm')} in each direction, and its whole visible shape reacts: text, icon, padding and fill. A {tok('--size-icon-sm')} icon or a {tok('--size-check')} check box sits in a target that large, and a label toggles its check box. A row that opens something reacts across its full width, and a card that opens a record is one link. Compact rows keep every target at the minimum. The one narrower target is the line of a Split, set on " + link("layout") + ", and targets side by side keep the gap set on " + link("spacing") + "."),
        vgrid([("Small controls", '<div class="b-tgt"><div class="hd"><b>Sessions</b><span class="tools">' + "".join(f'<span class="b-target"><button class="c-btn quiet icon sm" {T} aria-label="{a}">{icon(i)}</button></span>' for i, a in (("filter", "Filter sessions"), ("sort", "Sort sessions"), ("more", "More actions for temet-work")))
                + '</span></div>' + "".join(f'<div class="b-row"><span class="b-target chk"><input type="checkbox" class="c-check" {T}{c}></span>{n}</div>' for n, c in (("planner", " checked"), ("worker 1", ""), ("reviewer", ""))) + '</div>', "Each dashed square is a target."),
               ("The whole row", rowhit(), "The hover and the click cover the full row.")], n=2)),
    sec("pointer", "Pointer",
        p("Change the pointer when the available action changes. Keep it for the duration of a temporary mode. Buttons, controls and bars keep the arrow; the hand is for links and cards that open a record. Every pointer, scroll bars included, is the browser's own."),
        table(["Pointer", "Shown over"], [[f'<span class="b-cur b-cur-{c}">{c}</span>', d] for c, d in POINTERS])),
    sec("still", "What a state changes",
        p("A state changes the fill, the layer, the text colour and the ring, and a selection adds an edge, a weight, an icon stroke or a check. It never changes size, position, border width or the place of the label, so nothing around the item moves. A card that opens something is the one exception: its shadow steps up a level on hover, as set on " + link("elevation") + ". A scrolling region keeps room for its scroll bar, so nothing moves when one appears, and content that updates changes in place, as set on " + link("motion") + ", which also gives the timing of a state change.")),
    sec("practices", "Best practices",
        bp(("Use the same look for a state everywhere.", "Use the defined hover layer and focus ring."),
           ("Keep the ring for focus.", "A layer, a border or a colour alone never shows where focus is."),
           ("Give selection two signs.", "A fill with an edge, a weight or a check, so it never rests on colour alone."),
           ("Make the whole shape the target.", f"A row, a card or a nav item reacts across its full area, and nothing that can be clicked is smaller than {tok('--size-control-sm')}."),
           ("Keep a control's size on hover.", "A control that grows or shifts moves everything around it."),
           ("Make what can be clicked look clickable.", "A control has its own fill, border or underline at rest; plain text never hides an action."),
           ("Keep the behaviour of the native control.", "A styled button, field or check box still clicks, types and toggles the way its HTML element does, with a mouse, a trackpad, a pen or a keyboard; keyboard behaviour is set on " + link("accessibility") + "."),
           ("Mark only the targets that accept a drop.", "A target that lights up and then refuses the item tells the reader the wrong thing."))),
    sec("examples", "Do and don't",
        dd(("do", rowhit(), "The hover fills the whole row."),
           ("dont", rowhit(True), "Only the name reacts.")),
        dd(("do", f'<div class="c-row"><button class="c-btn secondary is-hover" {T}>Save draft</button><button class="c-btn secondary" {T}>Start fleet</button></div>', "Hover changes the fill; the size stays."),
           ("dont", f'<div class="c-row"><button class="c-btn secondary is-hover b-grow" {T}>Save draft</button><button class="c-btn secondary" {T}>Start fleet</button></div>', "The hovered button grows into its neighbour.")),
        dd(("do", '<div class="b-fill">' + navlist("is-focus") + "</div>", "Fleets has the ring; Notes, hovered, has the layer."),
           ("dont", '<div class="b-fill">' + navlist("is-hover") + "</div>", "Focus shown by a layer looks like hover.")),
        dd(("do", toggles(False), "Fill, edge and text colour mark the selection."),
           ("dont", toggles(True), "Only the text colour marks the selection."))),
    sec("specs", "Specs",
        specs([("Hover layer", "--state-hover"), ("Focus layer", "--state-focus"), ("Pressed layer", "--state-pressed"), ("Dragged layer", "--state-dragged"),
               ("Disabled button: text, fill", "--state-disabled, --state-disabled-fill"), ("Disabled field, check box, nav and menu item: text", "--text-faint"),
               ("Selected fill", "--accent-subtle"), ("Selected edge", "--accent"), ("Selected text", "--accent-strong"), ("Selected, region not focused", "--selected-inactive"),
               ("Focus ring: width, offset", "--ring, --ring-offset"), ("Focus ring colour", "--ring-color"),
               ("Focus ring inside a list, menu or nav bar: offset", "0 - --ring", tok("0 - --ring")),
               ("Smallest target", "--size-control-sm"), ("Drag starts after", "--drag-threshold"), ("Drop outline and landing line", "--line-2"),
               ("Canvas handle", "--s2"), ("State change", "--d-state, --ease-effects")])),
])

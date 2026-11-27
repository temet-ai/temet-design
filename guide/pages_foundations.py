from kit import *
import math, os, re

T = 'tabindex="-1"'  # drawings are pictures: not in the keyboard order

# ---------- Shared helpers ----------
_STI = {"info": "info", "success": "ok", "warning": "warn", "danger": "stop", "neutral": "wait"}


def st(kind, word, ic=None):
    """A status label: its icon, its word and its colour."""
    return f'<span class="c-status {kind}">{icon(ic or _STI[kind], "sm")}{word}</span>'


def running(word="Running"):
    return st("info", word, "running")


def ftag(name):
    """A token's name and value, as a small label on a drawing."""
    return f'<span class="f-tag">{name}: {tok(name)}</span>'


def code(t):
    return f"<code class='code'>{t}</code>"


def mark(n):
    """A numbered mark on a drawing, keyed to a list beside it."""
    return f'<span class="f-ord" aria-hidden="true">{n}</span>'


def keys(items):
    """The list a drawing's numbered marks refer to."""
    return '<ol class="f-keys">' + "".join(f"<li>{mark(i + 1)}<span>{t}</span></li>" for i, t in enumerate(items)) + "</ol>"


def csec(title, cnt, rows, open_=False, target=False):
    """One section of a section stack."""
    body = "".join(f'<div class="c-line">{a}<span class="end">{b}</span></div>' for a, b in rows)
    return (f'<div class="c-sec{" f-target-sec" if target else ""}"{" data-open" if open_ else ""}>'
            f'<button class="c-sec-head" {T} aria-expanded="{"true" if open_ else "false"}">{title}<span class="cnt">{cnt}</span></button>'
            f'<div class="c-sec-body"{"" if open_ else " style=height:0px"}><div>{body}</div></div></div>')


# Colour values for the contrast tables are read from tokens-components.css, so they follow the tokens.
_CSS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "tokens-components.css")).read()


def _hexes(block):
    return dict(re.findall(r"(--[\w-]+):\s*(#[0-9A-Fa-f]{6})\b", block))


_ROOT_TXT = re.search(r"^:root\s*\{(.*?)^\}", _CSS, re.S | re.M).group(1)
_ROOT = _hexes(_ROOT_TXT)
_MORE = _hexes(re.search(r"@media \(prefers-contrast: more\)\s*\{(.*?)^\}", _CSS, re.S | re.M).group(1))


def raw(name):
    """A token's value as written in the system's :root, such as '0.8125rem' or 'cubic-bezier(0, 0, 0, 1)'."""
    return re.search(re.escape(name) + r":\s*([^;]+);", _ROOT_TXT).group(1).strip()


def ms(name):
    return float(re.match(r"[\d.]+", raw(name)).group(0))


def _lum(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def contrast(fg, bg, vals=_ROOT):
    """The contrast ratio of two colour tokens, rounded down to one decimal."""
    a, b = _lum(vals.get(fg, _ROOT[fg])), _lum(vals.get(bg, _ROOT[bg]))
    r = (max(a, b) + 0.05) / (min(a, b) + 0.05)
    return f"{math.floor(r * 10) / 10:.1f}:1"


# ---------- Principles ----------
def principle(pid, name, definition, here, drawing, cls=""):
    return sec(pid, name, f'<div class="f-pr"><div class="f-pr-text"><p class="f-pr-def">{definition}</p><p>{here}</p></div>'
                          f'<div class="stage center f-pr-stage {cls}">{drawing}</div></div>')


def srow(name, team, status, sel=False):
    chk = f'<input type="checkbox" class="c-check" {T} aria-label="Select {name}"{" checked" if sel else ""}>'
    return f'<tr{" class=sel" if sel else ""}><td class="w0">{chk}</td><td>{name}</td><td>{team}</td><td>{status}</td></tr>'


# Neutral example data: a document library any product could have.
PR_DOCS = [("Launch plan", "Marketing", running("Syncing"), True), ("Price list", "Sales", st("warning", "Needs review"), True),
           ("Budget", "Finance", st("success", "Published"), False)]
PR_UNDO = (f'<div class="c-toast" role="status">{icon("ok")}<span>Meeting notes deleted.</span><button class="c-btn quiet sm" {T}>Undo</button>'
           f'<button class="c-btn quiet icon sm" {T} aria-label="Close the message">{icon("close", "sm")}</button></div>')
PR_FIT = 'style="grid-template-columns:minmax(0, 1fr)"'  # lets a toast in an f-col shrink to the stage


def pr_line(name, team, status):
    return f'<div class="c-line"><span class="f-w-name">{name}</span><span class="muted">{team}</span>{status}</div>'

pr_hero = ('<div class="f-scr">'
           f'<div class="c-top f-scr-top"><span class="c-brand"><span class="c-mark"></span>Documents</span>'
           '<span class="c-top-links"><a aria-current="page">Library</a><a>People</a><a>Settings</a></span>' + mark(1) + '</div>'
           '<div class="f-scr-body"><nav class="c-nav f-scr-nav">'
           f'<a aria-current="page" {T}>{icon("file")}All documents<span class="cnt">3</span></a><a {T}>{icon("user")}Shared<span class="cnt">1</span></a>'
           f'<a {T}>{icon("archive")}Archive</a></nav>'
           '<div class="f-scr-main"><div class="f-scr-head"><b class="c-text-subsection">All documents</b>'
           f'<span class="f-scr-tools">{mark(2)}<span class="muted">2 selected</span><button class="c-btn secondary sm" {T}>Archive</button>'
           f'<button class="c-btn quiet sm" {T}>Move to folder…</button></span></div>'
           '<table class="c-table"><thead><tr><th class="w0"></th><th>Document</th><th>Team</th><th>Status ' + mark(3) + '</th></tr></thead><tbody>'
           + "".join(srow(*r) for r in PR_DOCS) + '</tbody></table>'
           f'<div class="f-scr-toast">{mark(4)}{PR_UNDO}</div>'
           '</div></div></div>'
           + keys(["A stable frame: the top bar and nav bar keep their place on every page.",
                   "Select, then act: commands apply to the selected rows.",
                   "Answer every action: each row shows the state of its document.",
                   "Forgiveness: a deleted document comes back with Undo."]))

# The drawings beside each principle.
pr_know = ('<div class="c-cards f-fill">'
           f'<div class="c-card"><h4>Price list</h4>{st("warning", "Needs review")}</div>'
           f'<div class="c-card"><h4>Launch plan</h4>{running("Syncing")}</div></div>')

pr_menu = (f'<div class="f-menu-d"><button class="c-btn secondary sm is-pressed f-menu-btn" {T} aria-expanded="true">{icon("more", "sm")}Actions</button>'
           f'<div class="c-menu f-menu-pos"><button class="c-mi" {T}>{icon("edit")}Rename<kbd>F2</kbd></button>'
           f'<button class="c-mi" {T}>{icon("folder")}Move to folder…</button>'
           f'<button class="c-mi" {T}>{icon("duplicate")}Duplicate<kbd>Ctrl+D</kbd></button><div class="c-sep"></div>'
           f'<button class="c-mi danger" {T}>{icon("delete")}Delete<kbd>Delete</kbd></button></div></div>')

pr_select = ('<div class="f-col f-fill"><div class="f-tools"><span class="muted">2 selected</span>'
             f'<button class="c-btn secondary sm" {T}>Archive</button><button class="c-btn quiet sm" {T}>Move to folder…</button></div>'
             '<table class="c-table f-on-surface"><thead><tr><th class="w0"></th><th>Document</th><th>Team</th><th>Status</th></tr></thead><tbody>'
             + "".join(srow(*r) for r in PR_DOCS) + '</tbody></table></div>')

pr_consistent = ('<div class="f-pair f-fill"><div class="c-panel f-pad-x">'
                 f'<div class="c-line">Launch plan{running("Syncing")}</div>'
                 f'<div class="c-line">Price list{st("warning", "Needs review")}</div>'
                 f'<div class="c-line">Budget{st("success", "Published")}</div></div>'
                 f'<div class="c-card"><h4>Launch plan</h4><p>Marketing, 12 pages</p>{running("Syncing")}</div></div>')

pr_parts = ('<div class="f-build"><div class="f-build-row">'
            f'<div><span class="f-frame"></span><span class="lbl">Surface</span></div><span class="f-op">+</span>'
            '<div><span class="c-text-label em">Share</span><span class="lbl">Text style</span></div><span class="f-op">+</span>'
            f'<div>{icon("share")}<span class="lbl">Icon</span></div></div><div class="f-build-row"><span class="f-op">=</span>'
            f'<div><button class="c-btn primary" {T}>{icon("share")}Share</button><span class="lbl">Button</span></div></div></div>')

pr_control = ('<div class="c-panel f-fill f-pad"><div class="f-row-between"><b class="c-text-subsection">Photos for Launch plan</b>' + running("Uploading") + '</div>'
              '<div class="c-prog"><div class="c-prog-head"><b>Files</b><span class="val">3 of 5</span></div>'
              '<div class="c-progress"><div class="c-progress-fill" style="width:60%"></div></div></div>'
              f'<div class="f-row-end"><button class="c-btn secondary" {T}>{icon("stop")}Stop</button></div></div>')

pr_feedback = ('<div class="c-panel f-fill f-pad"><div class="c-prog"><div class="c-prog-head"><b>Importing price data</b><span class="val" role="status">2 of 3 files</span></div>'
               '<div class="c-progress"><div class="c-progress-fill" style="width:66.7%"></div></div></div><div>'
               f'<div class="c-line"><span class="f-w-name">clients.csv</span>{st("success", "Imported")}</div>'
               f'<div class="c-line"><span class="f-w-name">orders.csv</span>{st("warning", "2 warnings")}</div>'
               f'<div class="c-line"><span class="f-w-name">stock.csv</span>{running("Importing")}</div></div></div>')

pr_forgive = (f'<div class="f-col f-fill" {PR_FIT}><div class="c-panel f-pad-x">'
              + pr_line("Launch plan", "Marketing", running("Syncing")) + pr_line("Budget", "Finance", st("success", "Published"))
              + f'</div>{PR_UNDO}</div>')

pr_stable = ('<div class="f-shell f-fill"><div class="f-shell-top"><span class="c-brand"><span class="c-mark"></span>Documents</span><span class="f-tag">Stays</span></div>'
             f'<div class="f-shell-nav"><nav class="c-nav"><a {T}>{icon("clock")}Recent</a><a aria-current="page" {T}>{icon("user")}Shared</a><a {T}>{icon("archive")}Archive</a></nav><span class="f-tag">Stays</span></div>'
             '<div class="f-shell-main"><b class="c-text-subsection">Shared</b><span class="f-sk d f-w-40"></span><span class="f-sk f-w-90"></span>'
             '<span class="f-sk f-w-80"></span><span class="f-sk f-w-85"></span><span class="f-tag">Changes</span></div></div>')

pr_modeless = ('<div class="c-panel f-fill f-pad-x">'
               + pr_line("Launch plan", "Marketing", running("Syncing"))
               + f'<div class="c-line f-edit-line"><div class="c-field f-fill"><input class="c-input sm is-focus" {T} value="Spring price list" aria-label="Document name">'
               '<span class="c-help">Enter saves the name. Escape keeps the old one.</span></div></div>'
               + pr_line("Budget", "Finance", st("success", "Published")) + '</div>')

pr_command = ('<div class="f-col f-fill"><div class="c-panel f-pad-x">'
              + "".join(pr_line(n, t, s) for n, t, s, _ in PR_DOCS)
              + f'</div><div class="c-field"><label class="c-label">Command</label><input class="c-input" {T} placeholder="Type a command"></div></div>')

pr_first = ('<div class="c-panel f-fill">'
            '<div class="c-sec" data-open><button class="c-sec-head" ' + T + ' aria-expanded="true">General</button><div class="c-sec-body"><div class="f-sec-pad">'
            f'<div class="c-field"><label class="c-label">Workspace name</label><input class="c-input" {T} value="Marketing"></div></div></div></div>'
            + csec("Notifications", 3, []) + csec("Advanced", 6, []) + '</div>')

pr_quiet = ('<div class="c-cards f-fill">'
            f'<div class="c-card"><h4>Marketing</h4><div class="fig"><b>128</b><span>documents</span></div>{st("success", "All synced")}</div>'
            f'<div class="c-card"><h4>Sales</h4><div class="fig"><b>3</b><span>uploads waiting</span></div>{st("danger", "1 upload failed")}</div></div>')

page("principles", "start", "Principles",
     "Twelve design principles that every rule in the system follows. Where two of them pull in different directions, the task in front of the reader decides.",
     hero=pr_hero, hero_cls="left",
     thumb='<div class="f-th-pr">' + "".join(f'<div>{mark(n)}<span class="f-sk{" d" if n == 1 else ""}"></span></div>' for n in range(1, 5)) + "</div>",
     summary="The twelve principles behind every rule, each with what it means here.",
     sections=[
    principle("know", "Know the work",
              "The interface is built around the work people already do, in the words they already use for it.",
              "Screens show each thing by the name people give it, such as a document by its title and a team by its name. Ids, codes and internal states stay out of view until someone asks for them. The words themselves are set on " + link("writing") + ".",
              pr_know),
    principle("choices", "Show the choices",
              "People find a command by seeing it, so every command has a place on screen.",
              "Each action is a button or a menu item, and a menu item shows its keyboard shortcut beside it. Nothing depends on remembering a command or a hidden gesture.",
              pr_menu, "f-tall"),
    principle("select", "Select, then act",
              "People pick the thing first and the action second, so one set of actions works on whatever is selected.",
              "Selecting rows puts their actions above the table beside the selection count. The same actions work on one row or on many.",
              pr_select),
    principle("consistency", "Consistency",
              "The same thing looks and behaves the same way everywhere, so what people learn on one screen holds on the next.",
              "Every screen is drawn from the same components. A document that is syncing carries the same " + link("status-label") + " in a list, on a card and in the side pane, and an action keeps its name wherever it appears.",
              pr_consistent),
    principle("parts", "Build from the parts",
              "Every item is made from the items below it, and a new need is met by combining existing parts before a new part is drawn.",
              "A button is a " + link("surface") + " with a " + link("text-styles", "text style") + ", an icon and the " + link("interaction", "interaction states") + ". A new component names the parts it is built from. A new behaviour gets its own component, and an existing component never takes on a second behaviour.",
              pr_parts),
    principle("control", "The person is in charge",
              "People start and stop what the system does, and can see what it is doing while it runs.",
              "Work that runs for a while, such as an upload, keeps its Stop button in reach. Nothing starts, deletes or sends unless a person asked for it. Settings the operating system already has, such as text size and reduced motion, are followed and not repeated inside the app.",
              pr_control),
    principle("feedback", "Answer every action",
              "Every action gets an answer: the input arrived, the work is under way, and how it ended.",
              "A control changes the moment it is clicked. A wait shows its progress, as set on " + link("motion") + ", and the result arrives as a status the reader can tell apart without colour.",
              pr_feedback),
    principle("forgiveness", "Forgiveness",
              "Allow Undo for reversible actions. Confirm actions that cannot be undone.",
              "Deleting a document shows a toast with Undo. An alert dialog is kept for an action that cannot be undone. The rules for both are on " + link("messages") + " and " + link("popover-dialog") + ".",
              pr_forgive),
    principle("stability", "A stable frame",
              "Keep the frame in the same position on every screen.",
              "The top bar and nav bar keep their place on every page, and a page keeps its layout while its data changes. A control keeps its size and place in every state, as set on " + link("interaction") + ".",
              pr_stable),
    principle("modeless", "No traps",
              "People can leave any task the way they came in, and a mode that limits what they can do is short and plain to see.",
              "A name is edited where it is shown, and the edit ends with Enter or Escape. A dialog blocks the page only when the page cannot go on without an answer; how it opens and closes is on " + link("popover-dialog") + ".",
              pr_modeless),
    principle("first", "What matters first",
              "The choices most people need come first, and the rest are one click away.",
              "A form shows its common fields and keeps the others in closed sections, each opened by clicking its header. A screen leads with what the reader came to do or to check.",
              pr_first),
    principle("quiet", "Quiet surfaces",
              "Keep surfaces plain. Use lines and colour only where they carry meaning.",
              "Greys carry the frame, and the accent and the status colours mark the few things that need the eye, as set on " + link("colour") + ". Nothing is drawn for decoration alone.",
              pr_quiet),
    sec("examples", "Do and don't",
        dd(("do", '<div class="c-card f-w-card"><h4>Price list</h4>' + st("warning", "Needs review") + '</div>',
            "The card shows the document name and its status."),
           ("dont", '<div class="c-card f-w-card"><h4>doc_7f3a2c</h4><p>team=4, folder=e7f5</p><span class="muted">state=2</span></div>',
            "Ids and state codes make the reader look up what each one means.")),
        dd(("do", f'<div class="f-stack-tight f-fill" {PR_FIT}>' + '<div class="c-toast" role="status">' + icon("ok") + '<span>Meeting notes deleted.</span>'
            f'<button class="c-btn quiet sm" {T}>Undo</button></div></div>',
            "A delete that can be undone happens at once, and Undo brings the document back."),
           ("dont", f'<div class="c-dialog f-w-dialog"><h4>Delete Meeting notes?</h4><div class="acts"><button class="c-btn secondary" {T}>Cancel</button><button class="c-btn danger" {T}>Delete</button></div></div>',
            "A question before a delete that could be undone adds a step to every delete.")),
        dd(("do", pr_menu, "Every document action is in the menu, with its shortcut beside it."),
           ("dont", pr_command, "A command field on its own makes people remember what to type."))),
])


# ---------- Colour ----------
NEUTRALS = [("ground", "Ground"), ("surface", "Surface"), ("surface-raised", "Surface raised"), ("surface-overlay", "Surface overlay"), ("sunken", "Sunken"), ("rule", "Rule"), ("rule-strong", "Rule strong"),
            ("text-faint", "Text faint"), ("text-muted", "Text muted"), ("text", "Text")]
ACCENT = [("accent-subtle", "Accent subtle"), ("accent-line", "Accent line"), ("accent", "Accent"), ("accent-strong", "Accent strong")]
INVERSE = [("ink", "Ink"), ("on-ink", "On ink"), ("on-accent", "On accent")]
STATUS = [("info", "Info"), ("info-strong", "Info strong"), ("info-subtle", "Info subtle"), ("success", "Success"), ("success-strong", "Success strong"), ("success-subtle", "Success subtle"),
          ("warning", "Warning"), ("warning-subtle", "Warning subtle"), ("danger", "Danger"), ("danger-subtle", "Danger subtle"),
          ("danger-strong", "Danger strong"), ("neutral", "Neutral"), ("neutral-subtle", "Neutral subtle")]
CHART = [(f"chart-{i}", f"Chart {i}") for i in range(1, 7)]


def sw(t, name):
    return f'<div class="sw"><i style="background:var(--{t})"></i><b>{name}</b><span>--{t}</span><span>{tok("--" + t)}</span></div>'


def swrow(title, items, n=8):
    return f'<div class="f-swgroup"><span class="lbl">{title}</span><div class="sw-row" style="--n:{n}">' + "".join(sw(*x) for x in items) + "</div></div>"


colour_hero = (swrow("Neutrals", NEUTRALS[:5]) + swrow("Neutrals, continued", NEUTRALS[5:]) + swrow("Accent, ink and the colours on them", ACCENT + INVERSE)
               + swrow("Status", STATUS[:7]) + swrow("Status, continued", STATUS[7:]) + swrow("Charts, in order", CHART))

roles_drawing = ('<div class="f-roles-d" data-n="1" data-at="l"><div class="f-roles-card" data-n="2" data-at="t">'
                 '<b class="c-text-subsection" data-n="3" data-at="r">Fleet ds-guide</b><span class="muted" data-n="4" data-at="r">4 agents, started 14:05</span>'
                 '<div class="f-roles-rule" data-n="5" data-at="r"></div><code class="f-well" data-n="6" data-at="r">mike fleet start ds-guide</code>'
                 f'<input class="c-input" {T} placeholder="Add a note" aria-label="Note" data-n="7" data-at="r"></div></div>')

ACC_USES = [("Primary action", f'<button class="c-btn primary" {T}>Start</button>', "Accent fill, on-accent label."),
            ("Current place", f'<nav class="c-nav f-fill"><a aria-current="page" {T}>{icon("run")}Sessions</a><a {T}>{icon("layers")}Fleets</a></nav>', "Accent subtle fill, accent strong label."),
            ("Selection", '<table class="c-table f-on-surface"><tbody><tr class="sel"><td>planner</td></tr><tr><td>worker 1</td></tr></tbody></table>', "A grey fill and an accent line above and below the selected row."),
            ("Keyboard focus", f'<button class="c-btn secondary is-focus" {T}>Save draft</button>', "The focus ring is the accent."),
            ("Link line", '<span>Open the <a href="#colour" tabindex="-1">fleet log</a></span>', "Text in the text colour, an accent line under it.")]

STATUS_USE = (f'<div class="f-status-d"><div class="f-col">{st("info", "Queued")}{st("success", "Passed")}{st("warning", "2 warnings")}{st("danger", "3 failed")}{st("neutral", "Paused")}</div>'
              f'<div class="f-col"><div class="c-msg info">{icon("info")}<span>Session planner is queued behind 2 others.</span></div>'
              f'<div class="c-msg success">{icon("ok")}<span>All 6 checks passed on temet-work.</span></div>'
              f'<div class="c-msg warning">{icon("warn")}<span>Lint found 2 warnings in router.js.</span></div>'
              f'<div class="c-msg danger">{icon("stop")}<span>3 tests failed. Open the test log to see which.</span></div></div></div>')

CHART_DATA = [("planner", 31), ("worker 1", 24), ("worker 2", 18), ("reviewer", 12), ("worker 3", 9), ("the rest", 6)]
chart_bar = ('<div class="f-chart"><b class="lbl">Tokens by agent, fleet ds-guide</b><div class="f-chart-bar">'
             + "".join(f'<i style="flex:{v};background:var(--chart-{i + 1})"></i>' for i, (_, v) in enumerate(CHART_DATA))
             + '</div><div class="f-chart-lbls">' + "".join(f'<span style="flex:{v}"><b>{n}</b>{v}%</span>' for n, v in CHART_DATA) + "</div></div>")

PAIRS = [("--text", "--surface", "Body text, labels, headings"), ("--text", "--ground", "Text on the page background"),
         ("--text-muted", "--surface", "Captions, help text, table headers"), ("--text-muted", "--sunken", "Captions in a well"),
         ("--text-faint", "--surface", "Placeholders and disabled text"), ("--rule-strong", "--surface", "The edges of fields, checkboxes and secondary buttons"),
         ("--on-accent", "--accent", "The label of a primary button"), ("--accent-strong", "--accent-subtle", "The current nav item"),
         ("--on-ink", "--ink", "Tooltips and the mark"), ("--info", "--surface", "Info icon and word"), ("--success", "--surface", "Success icon and word"),
         ("--warning", "--surface", "Warning icon and word"), ("--danger", "--surface", "Danger icon and word"),
         ("--text", "--danger-subtle", "Text in a danger message"),
         ("--danger-strong", "--danger-subtle", "Danger text on a danger fill: an error summary's heading, a link in a danger message"),
         ("--success-strong", "--accent-subtle", "A success word in a selected row"), ("--info-strong", "--accent-subtle", "An info word in a selected row")]

page("colour", "foundations", "Colour",
     "Colour shows what can be acted on, where you are and what state things are in. Every colour is a token named for its role, and most of the screen is grey.",
     hero=colour_hero, hero_cls="left",
     thumb=''.join(f'<span class="sw-mini f-sw-th" style="background:var(--{t})"></span>' for t in ("text", "accent", "info", "chart-2", "rule")),
     summary="Hueless greys, one accent, status colours and chart colours, each named for its role.",
     sections=[
    sec("roles", "Roles",
        p("Code uses role names, such as " + code("var(--text-muted)") + ", so changing a token updates its uses."),
        p("The neutrals are greys with no hue. Three of them are surfaces, two are lines and three are text."),
        anat(roles_drawing, ["Ground: the page behind everything.", "Surface: cards, panels, fields and dialogs.", "Text: words, icons and headings.",
                             "Text muted: captions, help text and table headers.", "Rule: borders and dividers.", "Sunken: wells, code and the off track of a switch.",
                             "Rule strong: the edges of controls. Its placeholder is text faint."]),
        specs([("Page background", "--ground"), ("Surfaces: cards, panels, fields", "--surface"), ("Raised surfaces: menus and popovers drawn solid", "--surface-raised"), ("Dialogs", "--surface-overlay"),
               ("Wells, code, insets", "--sunken"), ("Borders and dividers", "--rule"),
               ("Edges of fields, checkboxes and secondary buttons; lines under table headers", "--rule-strong"),
               ("Placeholder and disabled text only", "--text-faint"), ("Secondary text: captions, help text, table headers", "--text-muted"),
               ("Text and icons", "--text")])),
    sec("pairs", "Text and its background",
        p("Each text colour goes on the backgrounds listed for it, and nowhere else. The contrast each kind of text needs is set on " + link("accessibility") + "; these pairs meet it."),
        table(["Use", "Text", "On", "Contrast"],
              [[use, code(fg), code(bg), contrast(fg, bg)] for fg, bg, use in PAIRS])),
    sec("accent", "Accent",
        p("The accent marks five things: the primary action, the current place, the selection, keyboard focus and the line under a link. With everything else in grey, those five stand out at a glance."),
        '<div class="f-eq">' + variants([(a, h, c) for a, h, c in ACC_USES], n=5) + "</div>",
        p("Text that cannot be acted on, headings, icons and chart series never take the accent.")),
    sec("status", "Status",
        p("Info, success, warning, danger and neutral are used only to mark the state of a thing. Each has a strong colour for its icon, word and edge, and a subtle token for the fill behind a message. The subtle fills are all the same grey: a status tint over a dark ground looks muddy, so the colour stays on the icon, the word and the edge. Danger also has a stronger colour for danger text on its fill."),
        p("Danger, warning and success differ in lightness as well as hue, so they stay apart for readers who see red and green alike. They are still close enough that a status always carries its icon and word, as set on " + link("status-label") + "."),
        stage(STATUS_USE)),
    sec("inverse", "Ink and the colours on it",
        p("Ink is the one light surface: tooltips, counts and the mark. Text and icons on ink take " + code("--on-ink") + ", and on the accent they take " + code("--on-accent") + ". White is never typed as a value."),
        variants([("Tooltip", f'<div class="f-tipd"><div class="c-tip">More actions for temet-work</div><button class="c-btn quiet icon is-hover" {T} aria-label="More actions for temet-work">{icon("more")}</button></div>', "On-ink text on ink."),
                  ("Mark", '<span class="c-brand"><span class="c-mark"></span>temet-work</span>', "Ink with an accent square."),
                  ("Primary label", f'<button class="c-btn primary" {T}>{icon("play")}Start</button>', "On-accent label and icon.")], n=3)),
    sec("charts", "Charts",
        p("Charts take six colours in a fixed order: chart 1 for the first series, chart 2 for the second, and so on. The order steps through blue and orange at different lightness, then greys, so neighbouring series stay apart for colour-blind readers. Neither the accent nor a status colour is in it."),
        p("A series keeps its colour in every chart on a page. Chart 6 is too dark for a small mark on the ground, so it is kept for the rest of the data and always carries a direct label. How charts are drawn and labelled is on " + link("chart") + "."),
        stage(chart_bar)),
    sec("more-contrast", "More contrast",
        p("When the reader's system asks for more contrast, the muted greys, the lines, the accent's text and line colours and the status colours lighten, and every material turns opaque. Fills, the accent fill and the ground stay as they are."),
        table(["Token", "Default", "More contrast"],
              [[code(t), tok(t), _MORE[t]] for t in _MORE if t in _ROOT])),
    sec("practices", "Best practices",
        bp(("Leave most of the screen grey.", "Text, lines and surfaces are greys with no hue, so colour appears only where it means something."),
           ("Design in greys first.", "Add the accent and the status colours last, to the items that need them."),
           ("Name the role in code.", "A role reaches every item that uses it, so a change to it is made once."),
           ("Keep the accent to its five uses.", "An accent heading or icon reads as something to click."),
           ("Use status colours for status only.", "A heading, a chart series or a decoration in the danger colour reads as an error."),
           ("Add a colour only when no role fits.", "A new token gets a role name and the backgrounds it may sit on, and meets the contrast on " + link("accessibility") + " before it is used."))),
    sec("examples", "Do and don't",
        dd(("do", f'<div class="row"><button class="c-btn secondary" {T}>Save draft</button><button class="c-btn primary" {T}>Start</button></div>', "One action carries the accent."),
           ("dont", f'<div class="row"><button class="c-btn primary" {T}>Save draft</button><button class="c-btn primary" {T}>Start</button></div>', "Two accent buttons compete, and neither reads as the main action.")),
        dd(("do", '<div class="f-col"><b class="c-text-label em">Checks</b>' + st("danger", "2 failed") + "</div>", "The danger colour marks the failed checks."),
           ("dont", '<div class="f-col"><b class="c-text-label em f-danger-text">Checks</b><span>2 failed</span></div>', "Danger on the heading reads as an error in the heading, and the failure itself is grey.")),
        dd(("do", '<div class="f-chart"><b class="lbl">Tokens by agent, fleet ds-guide</b><div class="f-chart-bar">'
            + "".join(f'<i style="flex:{v};background:var(--chart-{i + 1})"></i>' for i, (_, v) in enumerate(CHART_DATA[:4]))
            + '</div><div class="f-chart-lbls">' + "".join(f'<span style="flex:{v}"><b>{n}</b>{v}%</span>' for n, v in CHART_DATA[:4]) + "</div></div>",
            "The series follow the chart order and carry direct labels."),
           ("dont", '<div class="f-chart"><b class="lbl">Tokens by agent, fleet ds-guide</b><div class="f-chart-bar">'
            + "".join(f'<i style="flex:{v};background:var(--{c})"></i>' for (_, v), c in zip(CHART_DATA[:4], ("success", "warning", "danger", "accent")))
            + '</div><div class="f-chart-lbls">' + "".join(f'<span style="flex:{v}"><b>{n}</b>{v}%</span>' for n, v in CHART_DATA[:4]) + "</div></div>",
            "Status colours and the accent as series read as passed, warning, failed and clickable.")),
        dd(("do", '<div class="c-card f-w-card"><h4>temet-proxy</h4><p>3 sessions, last change 5 min ago</p></div>', "Secondary text in text muted."),
           ("dont", '<div class="c-card f-w-card"><h4>temet-proxy</h4><p class="f-faint">3 sessions, last change 5 min ago</p></div>', "Text faint is for placeholders and disabled text; as body text it is too dim to read."))),
    sec("tokens", "Tokens",
        specs([(n, "--" + t) for t, n in ACCENT + INVERSE + STATUS + CHART] + [("Focus ring", "--ring-color", "the accent")])),
])


# ---------- Typography ----------
SIZES = [("--type-caption", "Caption"), ("--type-label", "Label"), ("--type-body", "Body"), ("--type-reading", "Reading"),
         ("--type-subsection", "Subsection"), ("--type-section", "Section"), ("--type-title", "Page title"), ("--type-display", "Display"),
         ("--type-figure-sm", "Figure, small"), ("--type-figure", "Figure")]
WEIGHTS = [("--weight-text", "Text"), ("--weight-text-em", "Text, emphasised"), ("--weight-label", "Label"), ("--weight-label-em", "Label, emphasised"),
           ("--weight-heading", "Heading"), ("--weight-title", "Title"), ("--weight-figure", "Figure")]
LEADING = ["--leading-figure", "--leading-heading", "--leading-label", "--leading-caption", "--leading-body", "--leading-reading"]
TRACKING = ["--tracking-heading", "--tracking-text", "--tracking-caption"]


def size_row(t, name):
    fig = "figure" in t
    head = t in ("--type-subsection", "--type-section", "--type-title", "--type-display")
    face = "var(--face-figure)" if fig else "var(--face-text)"
    wt = "var(--weight-figure)" if fig else ("var(--weight-heading)" if head else "var(--weight-text)")
    lead = "var(--leading-figure)" if fig else ("var(--leading-heading)" if head else "var(--leading-body)")
    sample = "1,284 lines" if fig else "Start session"
    wd = ";font-variation-settings:&quot;wdth&quot; var(--wdth-heading)" if head else ""
    return (f'<div><span class="lbl">{name}</span><span class="code">{t}</span><span class="v">{tok(t)}, {raw(t).replace("rem", " rem")}</span>'
            f'<span class="s" style="font:{wt} var({t})/{lead} {face}{wd}">{sample}</span></div>')


typo_hero = ('<div class="f-faces">'
    '<div class="f-box f-face"><span class="f-name">Archivo</span>' + ftag("--face-text") +
    '<span class="big f-aa-text">Aa</span>'
    '<span class="c-text-reading">Start session for temet-work</span><p>Every word: labels, headings, body text and captions.</p></div>'
    '<div class="f-box f-face"><span class="f-name">Big Shoulders Display</span>' + ftag("--face-figure") +
    '<span class="big f-figface">128</span>'
    '<span class="c-text-figure sm">4 agents</span><p>Large numbers: the figures on cards and dashboards.</p></div>'
    '<div class="f-box f-face"><span class="f-name">IBM Plex Mono</span>' + ftag("--face-code") +
    '<span class="big f-codeface">Aa</span>'
    '<span class="c-text-code">ask --about code</span><p>Code, commands, paths and token names.</p></div>'
    '</div>')

typo_spec = ('<div class="f-specimen">'
             f'<div>{ftag("--leading-heading")}<span class="c-text-section">Recent sessions in fleet ds-guide</span></div>'
             f'<div>{ftag("--leading-body")}<span class="c-text-body">Four agents worked on the guide today. The planner split the pages into tasks, two workers wrote them and the reviewer checked each one against its notes before it was committed.</span></div>'
             f'<div>{ftag("--leading-reading")}<span class="c-text-reading">Reading text is larger and has more space between its lines, for pages people read from top to bottom.</span></div>'
             f'<div>{ftag("--tracking-caption")}<span class="c-text-caption">Updated 5 min ago by worker 1</span></div></div>')

typo_wrap = ('<div class="f-wrapd">'
             f'<div class="f-col"><span class="lbl">Wraps</span><label class="c-choice f-w-choice"><input type="checkbox" class="c-check" {T} checked>Stop every session in the fleet when its budget runs out</label></div>'
             f'<div class="f-col"><span class="lbl">Cut in the middle, full text in a tooltip</span><div class="f-tipd f-start"><div class="c-tip">design/guide/pages_foundations.py</div>'
             f'<span class="f-it c-text-code f-nowrap">{icon("file", "sm")}design/…/pages_foundations.py</span></div></div>'
             '<div class="f-col"><span class="lbl">Breaks anywhere: a string with no spaces</span><code class="f-well f-break">7f3a2c91e4b05d6a8c2f17e9b3d40a65c1f8e2d7</code></div></div>')

page("typography", "foundations", "Typography",
     "Three faces set all text: Archivo for words, Big Shoulders Display for large figures and IBM Plex Mono for code. Sizes, weights, widths, line heights and letter spacing all come from tokens.",
     hero=typo_hero, hero_cls="left",
     thumb='<div class="f-th-faces"><span class="f-th-a">Aa</span><span class="f-th-fig">40</span><span class="f-th-code">{}</span></div>',
     summary="Three faces, a size scale in rem, weights, the width axis, line height and figures.",
     sections=[
    sec("faces", "Faces",
        p("Each face has one job. Archivo sets every word. Big Shoulders Display sets only numbers at figure size. IBM Plex Mono sets code, commands, file paths and token names, so they read as something to type exactly."),
        p("Archivo is a variable font with a weight axis and a width axis, so every weight and width on this page is a setting of one file. Each face token ends in fallback faces for any letter the face does not have, and text shows in a fallback until the face has loaded."),
        specs([("Words: labels, headings, body, captions", "--face-text"),
               ("Large numbers at figure size", "--face-figure"),
               ("Code, commands, paths, token names", "--face-code")])),
    sec("scale", "Size scale",
        p("Ten size tokens cover every piece of text. Each named role on " + link("text-styles") + " picks one of them, and text never takes a size that is not on this list. Body text is " + tok("--type-body") + " and nothing is smaller than " + tok("--type-caption") + "."),
        p("Sizes are in rem, so all text follows the text size the reader has set in the browser. The px values are at the browser's default of 16 px to the rem. How far a page must hold up as text grows is set on " + link("accessibility") + "."),
        stage('<div class="f-scale">' + "".join(size_row(t, n) for t, n in SIZES) + "</div>")),
    sec("weights", "Weights",
        p("Seven tokens name a weight for each job, and they use four weights of Archivo: 400, 500, 600 and 700. Weight marks the level of a piece of text; size and colour do the rest. Emphasis inside body text or a label uses the emphasised weight, and colour is kept for meaning."),
        p("Nothing is lighter than 400. Bold is always a real weight of the font, never one the browser draws by thickening the letters."),
        stage('<div class="f-weights">' + "".join(
            f'<div><b class="f-wsample" style="font-weight:var({t})">Sessions</b><span class="lbl">{n}</span>{ftag(t)}</div>' for t, n in WEIGHTS) + "</div>")),
    sec("width", "Width",
        p("Archivo's width axis runs from narrow to wide. Running text sits at " + tok("--wdth-text") + ". Headings sit at " + tok("--wdth-heading") + ", a little wider, so they hold their line at a modest size."),
        stage('<div class="f-widths">'
              f'<div><b class="f-wd f-wd-text">Recent sessions</b><span class="lbl">Text</span>{ftag("--wdth-text")}</div>'
              f'<div><b class="f-wd f-wd-head">Recent sessions</b><span class="lbl">Headings</span>{ftag("--wdth-heading")}</div></div>')),
    sec("leading", "Line height and letter spacing",
        p("Line height is a token per role: tight for figures and headings, looser for body text and loosest for reading text. Headings close their letters up a little and captions open theirs, so both read evenly at their size. Every other piece of text keeps the face's own spacing."),
        p("Line height sets only the height of a line of text. Space above and below it comes from padding and gaps, as set on " + link("spacing") + "."),
        stage(typo_spec)),
    sec("figures", "Figures",
        p("Numbers that line up in a column use tabular figures, where every digit has the same width: table cells, counts, times and money. Running text keeps the default proportional figures."),
        p("The figure face is for numbers at " + code("--type-figure") + " or " + code("--type-figure-sm") + ", such as the total on a card, and each figure has a small label in Archivo next to it. A view uses one figure size. Numbers in tables and sentences stay in Archivo."),
        stage('<div class="f-figs-d">'
              '<div class="c-card f-w-card"><span class="c-text-caption">Lines changed today</span><div class="fig"><b>+340</b><span>in 4 sessions</span></div></div>'
              '<table class="c-table f-on-surface f-w-table"><thead><tr><th>Check</th><th class="n">Time</th></tr></thead><tbody>'
              '<tr><td>types</td><td class="n">1.2 s</td></tr><tr><td>lint</td><td class="n">3.4 s</td></tr><tr><td>tests</td><td class="n">21.6 s</td></tr></tbody></table></div>')),
    sec("wrapping", "Long text",
        p("Text wraps onto the next line by default, and the layout makes room for it. A label is cut short with an ellipsis only where its full text is one step away, in a tooltip or a detail view. A long name or path is cut in the middle, so its start and end both show. Words are never broken, except a string with no spaces in it, such as a hash or a path, which may break anywhere."),
        stage(typo_wrap)),
    sec("practices", "Best practices",
        bp(("Apply a text role.", "Text takes a role from " + link("text-styles") + ", and the role sets its size, weight, width and line height."),
           ("Use tabular figures in every column of numbers.", "Add " + code("font-variant-numeric: tabular-nums") + " so digits line up and a changing count does not shift."),
           ("Keep the figure face for large numbers.", "At body size its narrow letters read worse than Archivo."),
           ("Set code in the code face.", "Commands, paths and token names in Plex Mono read as something to copy exactly."),
           ("Emphasise with weight.", "Use the emphasised weight token; the accent and status colours mean something else."),
           ("Let text wrap.", "A fixed height that cuts text off fails as soon as the text, the language or the reader's text size changes."))),
    sec("examples", "Do and don't",
        dd(("do", '<div class="f-nums tab"><span>1,111</span><span>8,808</span><span>11,181</span><span>4,410</span></div>', "Tabular figures: units, tens and thousands line up."),
           ("dont", '<div class="f-nums prop"><span>1,111</span><span>8,808</span><span>11,181</span><span>4,410</span></div>', "Proportional figures: a 1 is narrower than an 8, so the column wobbles.")),
        dd(("do", '<div class="c-card f-w-card"><span class="c-text-caption">Lines changed today</span><div class="fig"><b>+340</b><span>in 4 sessions</span></div></div>', "The figure face sets the total, the one number the card is about."),
           ("dont", '<div class="c-card f-w-card"><b class="f-figface f-figface-sm">Lines changed today</b><span>+340 in 4 sessions</span></div>', "The figure face on a heading: narrow letters at a size made for numbers.")),
        dd(("do", '<p class="c-text-body f-w-para">Lint found <b class="f-em">2 warnings</b> in router.js. Fix them before the fleet merges.</p>', "The emphasised weight picks out the count."),
           ("dont", '<p class="c-text-body f-w-para">Lint found <span class="f-accent-text">2 warnings</span> in router.js. Fix them before the fleet merges.</p>', "Accent text reads as a link the reader can click.")),
        dd(("do", f'<div class="f-tipd f-start"><div class="c-tip">design/guide/pages_foundations.py</div><span class="f-it c-text-code f-nowrap">{icon("file", "sm")}design/…/pages_foundations.py</span></div>', "Cut in the middle, with the whole path in a tooltip."),
           ("dont", f'<span class="f-it c-text-code f-endcut">{icon("file", "sm")}design/guide/pages_fo…</span>', "Cut at the end with no way to read the rest: the file name is lost."))),
    sec("tokens", "Tokens",
        specs([("Text face", "--face-text"), ("Figure face", "--face-figure"), ("Code face", "--face-code")]
              + [("Size: " + n.lower(), t) for t, n in SIZES]
              + [("Weight: " + n.lower(), t) for t, n in WEIGHTS]
              + [("Width: text, headings", "--wdth-text, --wdth-heading")]
              + [("Line height: " + t[10:], t) for t in LEADING]
              + [("Letter spacing: " + t[11:], t) for t in TRACKING]
              + [("Figures in columns", "", "font-variant-numeric: tabular-nums")])),
])


# ---------- Spacing ----------
STEPS = ["--s1", "--s2", "--s3", "--s4", "--s5", "--s6", "--s7", "--s8"]
STEP_USE = {"--s1": "A label to its field", "--s2": "Between controls in a row; between toolbar items",
            "--s3": "Above and below a divider", "--s4": "Between fields in a group; a header to its first content",
            "--s5": "The indent of a control that depends on the one above it", "--s6": "Between groups of fields",
            "--s7": "Between the sections of a page", "--s8": "After the last section of a page"}

spacing_hero = '<div class="f-steps">' + "".join(
    f'<div><i style="width:var({t});height:var({t})"></i><b>{tok(t)}</b><span class="f-tag">{t}</span></div>' for t in STEPS) + "</div>"


def gap(t):
    return f'<div class="gap f-hatch" style="height:var({t})"></div><span class="gl f-tag">{t}: {tok(t)}</span>'


def fld(label, value):
    return f'<div class="c-field"><label class="c-label">{label}</label><input class="c-input" {T} value="{value}"></div>'


def form(inner, outer):
    return (f'<div class="f-form" style="--in:var({inner});--out:var({outer})"><div class="f-fgrp"><b class="c-text-label em">Session</b>'
            + fld("Name", "planner") + fld("Project", "temet-work") + '</div><div class="f-fgrp"><b class="c-text-label em">Budget</b>' + fld("Limit in dollars", "40") + "</div></div>")


pgm = ('<div class="f-pgm"><div class="c-card f-pgm-card"><span class="f-pgm-pad f-hatch"></span>'
       '<div class="f-pgm-in"><div class="f-pgm-item">planner</div><div class="f-pgm-gap f-hatch"></div><div class="f-pgm-item">worker 1</div><div class="f-pgm-gap f-hatch"></div><div class="f-pgm-item">reviewer</div></div></div>'
       '<div class="f-pgm-keys"><span>' + mark(1) + 'Padding: inside a frame, between its edge and its content. Set by the frame.</span>'
       '<span>' + mark(2) + 'Gap: between the items inside a container. Set by the container.</span>'
       '<span>' + mark(3) + 'Margin: outside a frame. Used only for the page margins.</span></div></div>')

page("spacing", "foundations", "Spacing",
     "Space comes from a scale of eight steps on a 4 px grid. Small steps hold the parts of a group together; large steps set groups and sections apart.",
     hero=spacing_hero, hero_cls="left",
     thumb='<div class="f-th-steps">' + "".join(f'<i style="width:var({t});height:var({t})"></i>' for t in STEPS[:7]) + "</div>",
     summary="Eight steps on a 4 px grid, and where each one goes.",
     sections=[
    sec("scale", "Scale",
        p("Every gap, padding and margin is one of these eight steps. Each step is a multiple of 4 px; increments increase toward the top of the scale."),
        specs([(STEP_USE[t], t) for t in STEPS])),
    sec("between", "Values between the steps",
        p("A gap that falls between two steps, such as 6, 10, 14 or 20 px, takes the nearer step. The only 2 px values are the thick line and the focus ring's offset, which are set on " + link("shape") + " and " + link("interaction") + "."),
        p("When a layout needs a value the scale lacks, the value goes into the system's tokens as a multiple of 4 px, with a name for its job, and every item that needs it uses the token.")),
    sec("terms", "Padding, gap and margin",
        p("Three kinds of space make every layout. A frame sets its own padding, and a container sets the gap between the items it holds, so an item never pushes its neighbours away with its own margin. How containers lay items out is on " + link("layout") + "; the padding of each surface is on " + link("surface") + "."),
        p("Space is named by side in reading order: inline start and end, block start and end. In right-to-left text the inline sides swap, and every layout follows."),
        stage(pgm)),
    sec("groups", "Inside and between groups",
        p("The gap inside a group is always smaller than the gap between groups. A label sits " + tok("--s1") + " above its field, fields in a group sit " + tok("--s4") + " apart, and the next group starts " + tok("--s6") + " below. The eye reads the groups from the space alone, so a line or a box is added only where space is not enough."),
        p("Where a divider separates two groups it has " + tok("--s3") + " above and below it. A control that depends on the one above it, such as a field that only applies when a box is ticked, is indented by " + tok("--s5") + "."),
        stage(f'<div class="f-gapd"><div class="it c-field"><label class="c-label">Name</label><input class="c-input" {T} value="planner"></div><span class="gl f-tag">label to field --s1: {tok("--s1")}</span>'
              f'{gap("--s4")}<div class="it c-field"><label class="c-label">Project</label><input class="c-input" {T} value="temet-work"></div><span></span>'
              f'{gap("--s6")}<label class="it c-choice"><input type="checkbox" class="c-check" {T} checked>Stop the session at a limit</label><span></span>'
              f'{gap("--s2")}<div class="it f-indent"><div class="c-field"><label class="c-label">Limit in dollars</label><input class="c-input" {T} value="40"></div></div><span class="gl f-tag">indent --s5: {tok("--s5")}</span></div>', "center")),
    sec("margins", "Page margins",
        p("The main area keeps " + tok("--margin-page") + " of margin on every side, and a side pane sits " + tok("--gap-pane") + " from it. The regions themselves and their widths are set on " + link("app-shell") + "."),
        stage('<div class="f-margins"><div class="top"></div><div class="nav"></div><div class="main">'
              '<div class="mk f-hatch f-mk-top"><span class="f-tag">--margin-page</span></div>'
              '<div class="mk f-hatch f-mk-left"></div><div class="mk f-hatch f-mk-right"></div><div class="mk f-hatch f-mk-bottom"></div>'
              '<div class="in"><span class="f-sk d f-w-40"></span><span class="f-sk f-w-90"></span><span class="f-sk f-w-80"></span><span class="f-sk f-w-85"></span></div></div>'
              '<div class="f-mgap f-hatch"></div><div class="pane"><span class="lbl">Side pane</span></div></div>'),
        cap("Hatched: " + code("--margin-page") + " on every side of the main area, and " + code("--gap-pane") + " between the main area and the side pane.")),
    sec("text-size", "When text grows",
        p("Spaces are in px and type is in rem. When the reader makes text larger, the text grows and the spaces stay as they are, so rows and controls grow taller around their text.")),
    sec("practices", "Best practices",
        bp(("Make the gap between groups larger than the gap inside them.", "At least one step larger, so each group reads as one thing."),
           ("Take every gap from the scale.", "A 10 px or 14 px gap is off the grid; use the nearer step."),
           ("Let the container set the gap.", "Space between items comes from the container they sit in, never from margins on the items."),
           ("Group with space before lines.", "Add a divider or a frame only where space alone does not show the groups."),
           ("Keep the side margins equal.", "The start and end margins of an area take the same token."))),
    sec("examples", "Do and don't",
        dd(("do", form("--s4", "--s6"), "Fields 16 px apart in a group and 32 px between groups: two groups."),
           ("dont", form("--s4", "--s4"), "16 px everywhere: the budget runs into the session fields.")),
        dd(("do", '<div class="c-panel f-w-card f-gap-list"><div class="c-line">planner<span class="end">temet-work</span></div><div class="c-line">worker 1<span class="end">ask-kit</span></div></div>', "The list sets the space between its rows."),
           ("dont", '<div class="c-panel f-w-card f-gap-list f-uneven"><div class="c-line">planner<span class="end">temet-work</span></div><div class="c-line">worker 1<span class="end">ask-kit</span></div></div>', "A margin on one row makes its gap differ from the rest.")),
        dd(("do", '<div class="c-card f-w-card"><h4>temet-proxy</h4><p>3 sessions, 2 checks failed</p></div>', "Padding from the scale on every side."),
           ("dont", '<div class="c-card f-w-card f-tight"><h4>temet-proxy</h4><p>3 sessions, 2 checks failed</p></div>', "A 4 px padding presses the text against the border."))),
    sec("tokens", "Tokens",
        specs([(f"Step {i + 1}", t) for i, t in enumerate(STEPS)]
              + [("Main area margin", "--margin-page"), ("Main area to side pane", "--gap-pane")])),
])


# ---------- Shape ----------
CUTS = [("--cut-s", "Controls: buttons, fields, checkboxes, nav items, menu items, tooltips, messages, wells"),
        ("--cut-m", "Containers: cards, panels, menus, popovers, toasts"),
        ("--cut-l", "Dialogs and large free-standing frames")]

shape_hero = ('<div class="f-cuts">'
              f'<div><button class="c-btn secondary lg" {T}>Start</button>{ftag("--cut-s")}<span class="lbl">Controls</span></div>'
              f'<div><div class="c-card f-w-card"><h4>ask-kit</h4><p>12 sessions this week</p></div>{ftag("--cut-m")}<span class="lbl">Containers</span></div>'
              f'<div><div class="c-dialog f-w-dialog"><h4>Delete the temet-proxy session?</h4><div class="acts"><button class="c-btn secondary sm" {T}>Cancel</button><button class="c-btn danger sm" {T}>Delete</button></div></div>{ftag("--cut-l")}<span class="lbl">Dialogs</span></div>'
              '</div>')

JOIN_IN = 'style="border-radius:var(--cut-s) 0 0 0"'
JOIN_BTN = 'style="border-radius:0 0 var(--cut-s) 0;margin-inline-start:calc(-1 * var(--line))"'


def join(project, notch=False):
    a = "" if notch else JOIN_IN
    b = "" if notch else JOIN_BTN
    return f'<div class="f-join"><input class="c-input" {T} value="{project}" aria-label="Project" {a}><button class="c-btn secondary" {T} {b}>Open project</button></div>'


page("shape", "foundations", "Shape",
     "Frames have a cut at the top-left and bottom-right corners and square corners elsewhere. Lines are 1 px, and nothing is rounded.",
     hero=shape_hero,
     thumb='<span class="f-box f-th-cut s"></span><span class="f-box f-th-cut m"></span><span class="f-box f-th-cut l"></span>',
     summary="Cut corners in three sizes, square joins and 1 px lines.",
     sections=[
    sec("cuts", "Cut corners",
        p("The cut is a 45° bevel at the top-left and bottom-right corners. Its size grows with the frame, in three steps on the 4 px grid, and every frame takes its cut from a token, so changing a token changes every frame of that size."),
        specs([(use, t, f"{tok(t)}, top left and bottom right") for t, use in CUTS]),
        stage('<div class="f-cutd"><div class="f-cutbig"></div><div class="f-col"><span class="lbl">A 12 px cut</span><span class="f-tag">--cut-l</span>'
              '<span class="muted">The two cut corners sit on one diagonal, and the other two are square.</span></div></div>')),
    sec("nested", "Frames inside frames",
        p("A frame inside another frame takes the next smaller cut: a card in a dialog takes the medium cut, a field in a card the small one."),
        p("Nothing inside a frame reaches into its cut. Text and icons stay inside the padding, which is set on " + link("surface") + ", and a fill that runs to the frame's edge, such as a section header in a panel, is clipped to the cut."),
        stage(f'<div class="c-dialog f-w-dialog-l"><h4>Move worker 1 to a fleet</h4><div class="c-card f-flat"><h4>ds-guide</h4><p>4 agents, 2 running</p></div>'
              f'<div class="c-field"><label class="c-label">Note for the fleet</label><input class="c-input" {T} value="Takes over the icon pages"></div>'
              f'<div class="acts"><button class="c-btn secondary" {T}>Cancel</button><button class="c-btn primary" {T}>Move session</button></div></div>', "center")),
    sec("joins", "Where frames meet",
        p("Where two frames touch, the touching corners are square. A field joined to its button keeps the cut at its own top left, and the button keeps the cut at its bottom right, so the pair reads as one frame. A group of joined buttons is cut only at the group's outer corners."),
        p("A frame that runs into the edge of its container or the window, such as a table row in a panel, the top bar or a page header, is square at both ends."),
        stage(join("temet-work"), "center")),
    sec("small", "Small shapes",
        p("Small marks keep the same shape language. A checkbox takes the small cut, a count or an avatar is a cut rectangle, and an image is cropped to the cut of its frame. The radio button is the one exception: it is cut at all four corners, an octagon, so it never reads as a checkbox."),
        stage(f'<div class="f-smalls"><div><input type="checkbox" class="c-check" {T} checked aria-label="Checked"><span class="lbl">Checkbox</span></div>'
              f'<div><input type="radio" class="c-radio" {T} checked aria-label="Chosen"><span class="lbl">Radio</span></div>'
              '<div><span class="c-avatar">DT</span><span class="lbl">Avatar</span></div>'
              f'<div><nav class="c-nav f-w-nav"><a {T}>{icon("run")}Sessions<span class="cnt">12</span></a></nav><span class="lbl">Count</span></div>'
              '<div><span class="c-mark f-mark-lg"></span><span class="lbl">Mark</span></div></div>')),
    sec("lines", "Lines",
        p("Borders and dividers are " + tok("--line") + ". A line gets its weight from its grey, which is set on " + link("colour") + ", not from its width. The " + tok("--line-2") + " line is kept for marks that must stand out from the borders around them: the line under the current tab and a link under the pointer. The focus ring is set on " + link("interaction") + "."),
        stage(f'<div class="f-lines"><div class="c-card f-w-card"><h4>gg</h4><p>No sessions this week</p></div>'
              f'<div class="c-tabs f-w-tabs" role="tablist"><button class="c-tab" role="tab" aria-selected="true" {T}>Sessions</button><button class="c-tab" role="tab" aria-selected="false" {T}>Fleets</button><span class="c-tab-ind f-ind"></span></div></div>', "center")),
    sec("rtl", "Right to left",
        p("In right-to-left text the layout mirrors, and so do the cuts: they move to the top-right and bottom-left corners, still on one diagonal."),
        stage('<div class="f-rtl" dir="rtl"><div class="c-card f-w-card"><h4>temet-work</h4><p>No sessions this week</p></div>'
              f'<button class="c-btn secondary" {T}>Start</button></div>', "center")),
    sec("practices", "Best practices",
        bp(("Cut only the top-left and bottom-right corners.", "Keep the same diagonal when the layout is mirrored."),
           ("Take the cut from the frame's size.", "Controls take " + code("--cut-s") + ", containers " + code("--cut-m") + ", dialogs " + code("--cut-l") + "; a nested frame takes the next smaller cut."),
           ("Square the corners where frames meet.", "A cut between two joined frames leaves a notch."),
           ("Draw every border at 1 px.", "Use the border colour to set its emphasis."),
           ("Let the cut mean only a frame.", "What a frame is for comes from what it holds."))),
    sec("examples", "Do and don't",
        dd(("do", '<div class="c-card f-w-card"><h4>riski</h4><p>2 sessions running</p></div>', "Cuts at the top left and bottom right."),
           ("dont", '<div class="c-card f-w-card" style="border-radius:var(--cut-m)"><h4>riski</h4><p>2 sessions running</p></div>', "Extra cuts at the top right and bottom left.")),
        dd(("do", join("herdr"), "Square where the field meets the button."),
           ("dont", join("herdr", notch=True), "Both keep their cuts, leaving a notch at the join.")),
        dd(("do", f'<div class="c-dialog f-w-dialog"><h4>Move worker 1</h4><div class="c-card f-flat"><h4>ds-guide</h4><p>4 agents</p></div></div>', "The card in the dialog takes the medium cut."),
           ("dont", f'<div class="c-dialog f-w-dialog"><h4>Move worker 1</h4><div class="c-card f-flat" style="border-radius:var(--cut-l) 0 var(--cut-l) 0"><h4>ds-guide</h4><p>4 agents</p></div></div>', "The card repeats the dialog's large cut and crowds its title.")),
        dd(("do", '<div class="c-card f-w-card"><h4>gg</h4><p>No sessions this week</p></div>', "A 1 px border."),
           ("dont", '<div class="c-card f-w-card" style="border-width:var(--line-2);border-color:var(--rule-strong)"><h4>gg</h4><p>No sessions this week</p></div>', "A 2 px border is heavier than everything around it."))),
    sec("tokens", "Tokens",
        specs([("Small cut", "--cut-s"), ("Medium cut", "--cut-m"), ("Large cut", "--cut-l"),
               ("Borders and dividers", "--line"), ("Current tab line, link under the pointer", "--line-2"),
               ("Corner shape", "", "corner-shape: bevel; square where frames meet")])),
])


# ---------- Elevation ----------
LEVELS = [("flat", "Flat", "--depth-flat", "Part of the page."), ("card", "Card", "--depth-card", "Lifted a little off the page."),
          ("raised", "Raised", "--depth-raised", "Floats over content for a moment."), ("overlay", "Overlay", "--depth-overlay", "Above everything, on a scrim that dims the page.")]

elev_hero = '<div class="f-levels">' + "".join(
    f'<div><div class="f-lv {c}">{name}</div><span class="f-tag">{t}</span><p>{d}</p></div>' for c, name, t, d in LEVELS) + "</div>"

MENU_ITEMS = (f'<button class="c-mi" {T}>{icon("edit")}Rename</button><button class="c-mi" {T}>{icon("layers")}Start fleet…</button>'
              f'<button class="c-mi" {T}>{icon("ext")}Open folder</button>')
PROJECT_CARD = '<div class="c-card"><h4>temet-work</h4><p>4 sessions, 1 waiting</p><p>Last change 5 min ago</p></div>'
OVER_CARD = PROJECT_CARD.replace('class="c-card"', 'class="c-card f-over-card"')

page("elevation", "foundations", "Elevation",
     "Four levels place items above the page: flat, card, raised and overlay. Each level has one shadow token, and every item sits on exactly one level.",
     hero=elev_hero, hero_cls="left",
     thumb='<span class="f-lv l1 f-th-lv"></span><span class="f-lv l2 f-th-lv"></span><span class="f-lv l3 f-th-lv"></span>',
     summary="Four levels, their shadows, the items on each, and the scrim.",
     sections=[
    sec("levels", "Levels and their items",
        p("An item's level says how it relates to the page. Flat items are part of the page. Cards hold a piece of content. Raised items float over content for a moment. An overlay stops the page until it is dealt with, and sits on a scrim that dims the page behind it."),
        table(["Level", "Shadow", "Items"], [
            ["Flat", code("--depth-flat"), "Page ground, top bar, nav bar, rail, side pane, panels, buttons, fields, tabs, data tables, banners, inline messages, status labels"],
            ["Card", code("--depth-card"), "Cards at rest, the thumb of a switch"],
            ["Raised", code("--depth-raised"), "Menus, popovers, select lists, suggestion lists, tooltips, toasts, a clickable card under the pointer, an item being dragged"],
            ["Overlay", code("--depth-overlay"), "Dialogs and alert dialogs, always over the scrim"]]),
        p("Every item takes its shadow from its level's token, and a component never sets a shadow of its own.")),
    sec("separation", "Tone and lines first",
        p("Items on the page are told apart by the tone of their surface and a 1 px line. A shadow is added only when an item sits above other items: a card above the ground, a menu above the page. A panel on the page has a border and no shadow."),
        stage('<div class="f-sep-d"><div class="c-panel f-pad"><b class="c-text-label em">Checks</b><div class="c-line">types<span class="end">1.2 s</span></div><div class="c-line">lint<span class="end">3.4 s</span></div></div>'
              '<div class="c-card"><h4>ask-kit</h4><p>3 sessions running</p></div></div>'
              '<div class="f-sep-keys"><span class="lbl">Panel: flat, a 1 px border</span><span class="lbl">Card: a border and the card shadow</span></div>')),
    sec("shadows", "Shadows",
        p("Shadows have no hue and fall from light above the screen. A near item casts a small, tight shadow; a far item casts a large, soft one. Text, icons and marks never cast a shadow. On the dark ground a shadow shows little, so each level above the card is also a lighter grey: raised items take <code class=code>--surface-raised</code> and dialogs <code class=code>--surface-overlay</code>."),
        stage('<div class="f-shadows">' + "".join(f'<div><div class="f-sh {c}" style="box-shadow:var({t})"></div><span class="lbl">{n}</span><span class="f-tag">{t}</span></div>'
                                                   for c, n, t, _ in LEVELS[1:]) + "</div>")),
    sec("materials", "Materials",
        p("The bars and the items that float over content are drawn on a material: a grey surface the content shows through, blurred. The top bar, the nav bar and the rail sit flat on a material. Menus, popovers and toasts sit raised on one. Cards, panels, fields and dialogs are solid. The materials and their thickness are set on " + link("surface") + "."),
        stage(f'<div class="f-over">{OVER_CARD}<div class="c-menu f-over-menu">{MENU_ITEMS}</div></div>', "center")),
    sec("scrim", "Scrim",
        p("A scrim is a dark, see-through layer laid between a dialog and the page. It covers, dims and slightly blurs the page. Clicks on the scrim cannot reach controls behind it."),
        p("Only an overlay has a scrim, and the dialog on it is solid. Menus, popovers and toasts have no scrim, and the page behind them stays usable. How each one opens and closes is on " + link("opening-closing") + "."),
        stage(f'<div class="f-scrimd"><div class="f-scrim-under"><div class="c-card"><h4>temet-proxy</h4><p>14 turns, 2 notes</p></div><div class="c-card"><h4>herdr</h4><p>3 sessions</p></div></div>'
              f'<div class="scrim-frame f-scrim-over"><div class="c-dialog f-w-dialog-l"><h4>Delete the temet-proxy session?</h4><p>Its 14 turns and 2 notes are deleted with it.</p>'
              f'<div class="acts"><button class="c-btn secondary" {T}>Cancel</button><button class="c-btn danger" {T}>Delete</button></div></div></div></div>')),
    sec("change", "Changing level",
        p("An item keeps its level, with two exceptions. A clickable card under the pointer rises from card to raised and drops back when the pointer leaves. An item being dragged rises to raised and drops back where it lands. Focus shows the ring and leaves the level as it is. The timing is on " + link("motion") + "."),
        stage('<div class="f-pair">' + PROJECT_CARD
              + PROJECT_CARD.replace('<div class="c-card">', '<div class="c-card" style="box-shadow:var(--depth-raised);border-color:var(--rule-strong)">') + "</div>"
              '<div class="f-sep-keys"><span class="lbl">At rest: card</span><span class="lbl">Under the pointer: raised</span></div>')),
    sec("practices", "Best practices",
        bp(("Put each item on its level from the table.", "A menu is always raised and a card always on card level, wherever they appear."),
           ("Separate with tone and lines first.", "A shadow is for an item above the page, never for a part of it."),
           ("Take every shadow from a level token.", "A shadow typed for one item makes it look like it sits on a level of its own."),
           ("Use the assigned elevation level.", "To make a card stand out, change its content or its place."))),
    sec("examples", "Do and don't",
        dd(("do", f'<div class="f-over">{OVER_CARD}<div class="c-menu f-over-menu">{MENU_ITEMS}</div></div>', "The menu is raised, so it reads as above the card."),
           ("dont", f'<div class="f-over">{OVER_CARD}<div class="c-menu f-over-menu" style="box-shadow:none;background:var(--surface)">{MENU_ITEMS}</div></div>', "A flat menu merges into the card under it.")),
        dd(("do", '<div class="c-cards f-fill"><div class="c-card"><h4>ask-kit</h4>' + st("danger", "3 failed checks") + '</div><div class="c-card"><h4>riski</h4>' + st("success", "Checks passed") + '</div></div>',
            "Both cards sit at card level; the status says which needs attention."),
           ("dont", '<div class="c-cards f-fill"><div class="c-card" style="box-shadow:var(--depth-overlay)"><h4>ask-kit</h4>' + st("danger", "3 failed checks") + '</div><div class="c-card"><h4>riski</h4>' + st("success", "Checks passed") + '</div></div>',
            "An overlay shadow on a card makes it look like a dialog.")),
        dd(("do", '<div class="c-panel f-pad f-w-card"><b class="c-text-label em">Checks</b><div class="c-line">types<span class="end">1.2 s</span></div><div class="c-line">lint<span class="end">3.4 s</span></div></div>', "A panel on the page is flat, with a border."),
           ("dont", '<div class="c-panel f-pad f-w-card" style="box-shadow:var(--depth-raised)"><b class="c-text-label em">Checks</b><div class="c-line">types<span class="end">1.2 s</span></div><div class="c-line">lint<span class="end">3.4 s</span></div></div>', "A raised shadow makes the panel look like a popover that can be dismissed."))),
    sec("tokens", "Tokens",
        specs([("Flat", "--depth-flat"), ("Card", "--depth-card"), ("Raised", "--depth-raised"), ("Overlay", "--depth-overlay"),
               ("Scrim under an overlay", "--scrim"), ("Scrim blur", "--scrim-blur")])),
])


# ---------- Motion ----------
def tl(rows, total, step):
    """A timeline: rows of (label, [(start ms, length ms, light)], value text) on an axis of total ms.
    When it plays, a line sweeps the axis in time and each bar fills over its own length."""
    out = f'<div class="f-tl" data-total="{total:g}" style="--ticks:{total // step}">'
    for name, bars, val in rows:
        out += f'<span>{name}</span><div class="tr">' + "".join(
            f'<i class="{"lt" if lt else ""}" data-s="{s:g}" data-d="{d:g}" style="left:{s / total * 100:.2f}%;width:{d / total * 100:.2f}%"></i>' for s, d, lt in bars) + f'</div><span class="v">{val}</span>'
    out += '<span></span><div class="ax">' + "".join(f"<span>{t}</span>" for t in range(0, total + 1, step)) + '</div><span class="v">ms</span></div>'
    return out


def curve(name, use):
    """A curve as a graph of progress over time. When it plays, a dot runs along the curve and a block below moves with it."""
    v = raw(name)
    m = re.match(r"cubic-bezier\(([^)]*)\)", v)
    x1, y1, x2, y2 = [float(x) for x in m.group(1).split(",")] if m else (0, 0, 1, 1)
    pth = f"M0,100 C{x1 * 100:g},{100 - y1 * 100:g} {x2 * 100:g},{100 - y2 * 100:g} 100,0"
    return (f'<div class="f-cv" data-ease="{name}"><div class="f-plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="100" x2="100" y2="100"/><line x1="0" y1="0" x2="0" y2="100"/>'
            f'<path d="{pth}"/></svg><span class="f-cx"><span class="f-cy"><i></i></span></span></div>'
            f'<div class="f-ctrack"><span class="f-cmove"><i></i></span></div><span class="code">{name}</span><span class="cap">{use}</span></div>')


# A pointer drawn into the demos that show a click or a hover. It is a drawing of the system pointer, not an icon.
PTR = '<svg class="f-ptr" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 1.5 V16 L5.8 12.4 L8.6 18.6 L11 17.5 L8.3 11.4 H13.5 Z"/></svg>'


def demo(name, title, inner, what=None, slow=False, pointer=False, cls=""):
    """A motion demo. It plays by itself while it is on screen and plays again after a pause, until the reader pauses it.
    Its head holds the speed (real or slow motion) and Pause. The box keeps the height of the finished state, so nothing below moves."""
    what = what or title.lower()
    sp = [("1", "Real speed", not slow), ("slow", "Slow motion", slow)]
    seg = "".join(f'<button class="c-btn secondary sm{" is-sel" if on else ""}" role="radio" aria-checked="{"true" if on else "false"}" tabindex="{0 if on else -1}" data-speed="{v}">{t}</button>' for v, t, on in sp)
    return (f'<div class="demo f-demo{" " + cls if cls else ""}" data-demo="{name}"{" data-slow" if slow else ""}><div class="demo-head">{f"<b>{title}</b>" if title else "<span></span>"}'
            f'<div class="f-ctl"><div class="c-btn-group connected" role="radiogroup" aria-label="Speed of the {what} demo">{seg}</div>'
            f'<button class="c-btn secondary sm f-pp" data-toggle data-what="{what}" aria-label="Pause the {what} demo">Pause</button></div></div>'
            f'<div class="demo-box">{inner}{PTR if pointer else ""}</div></div>')


D = {n: ms(n) for n in ("--d-state", "--d-small", "--d-panel", "--d-stage", "--d-stagger", "--d-tooltip-delay")}

BU_ROWS = [("planner", "temet-work", running()), ("worker 1", "ask-kit", st("warning", "Waiting")),
           ("worker 2", "riski", st("success", "Done")), ("reviewer", "herdr", st("danger", "Failed"))]


def bu(rows=BU_ROWS):
    """An area that builds up: a panel with a header and rows."""
    return ('<div class="c-panel f-bu"><div class="f-bu-head">Sessions in fleet ds-guide<span class="cnt">' + str(len(rows)) + '</span></div><div class="f-bu-body">'
            + "".join(f'<div class="c-line"><span class="who">{a}</span><span>{b}</span><span class="end">{c}</span></div>' for a, b, c in rows) + "</div></div>")


buildup = bu()

expand = ('<div class="c-panel f-demo-panel">'
          + csec("Checks", 3, [("types", st("success", "Passed")), ("lint", st("warning", "2 warnings")), ("tests", st("danger", "3 failed"))], True, True)
          + csec("Files changed", 2, [("router.js", "+40 −12"), ("site.css", "+8 −2")])
          + csec("Agents", 2, [("planner", st("success", "Done")), ("worker 1", running())]) + "</div>")

menu = (f'<div class="f-menu-d"><button class="c-btn quiet icon is-pressed f-menu-btn" {T} aria-label="More actions for temet-work" aria-expanded="true">{icon("more")}</button>'
        f'<div class="c-menu f-menu-pos"><button class="c-mi" {T}>{icon("edit")}Rename</button><button class="c-mi" {T}>{icon("layers")}Move to fleet…</button>'
        f'<button class="c-mi" {T}>{icon("book")}Open transcript</button><div class="c-sep"></div><button class="c-mi danger" {T}>{icon("stop")}Delete</button></div></div>')

tipdemo = (f'<div class="f-tipdemo"><div class="c-tip">More actions for temet-work</div>'
           f'<button class="c-btn quiet icon is-hover" {T} aria-label="More actions for temet-work">{icon("more")}</button></div>')

from pages_foundations_layout import (topbar as lay_top, navlist as lay_nav, stable as lay_table, pane_head as lay_pane_head,
                                      csec as lay_csec, st as lay_st, CHECKS as LAY_CHECKS, AGENTS as LAY_AGENTS)


def mo_window():
    """The window drawn on Layout, made of the system's own top bar, nav bar, table and panel. The page change and
    side pane demos move its parts; nothing in it is a stand-in."""
    main = ('<div class="f-lay-head"><div class="f-lay-head-row"><div class="c-text-title f-mo-title">All sessions</div></div>'
            '<span class="f-lay-meta">316 sessions, 4 running</span></div>'
            f'<div class="f-lay-body">{lay_table()}</div>')
    pane = (lay_pane_head() + lay_csec("Checks", "3", LAY_CHECKS, True, lay_st("danger", "1 failed"))
            + lay_csec("Agents", "4", LAY_AGENTS, False, "2 running"))
    return (f'<div class="f-lay-win f-mo-win"><div class="f-lay-r-top">{lay_top(cur="Sessions")}</div>'
            f'<div class="f-lay-r-nav">{lay_nav(cur="All sessions")}</div>'
            f'<div class="f-lay-r-main">{main}</div><div class="f-lay-r-pane">{pane}</div></div>')


pagechange = mo_window()
sidepane = mo_window()

CHECKS = [("types", "1.2 s"), ("lint", "3.4 s"), ("unit tests", "8.1 s"), ("e2e tests", "21.6 s"), ("build", "4.0 s"), ("bundle size", "0.3 s")]
CHECK_ST = {"lint": st("warning", "2 warnings")}
wait = ('<div class="f-wait"><div class="c-prog"><div class="c-prog-head"><b>Checking temet-work</b><span class="val" role="status">6 of 6 checks</span></div>'
        '<div class="c-progress"><div class="c-progress-fill" style="width:100%"></div></div></div><div class="f-wait-lines">'
        + "".join(f'<div class="c-line"><span class="f-w-name">{a}</span>{CHECK_ST.get(a, st("success", "Passed"))}<span class="t">{b}</span></div>' for a, b in CHECKS) + "</div></div>")

STREAM = ("Lint found 2 unused variables in router.js. 3 end-to-end tests "
          "timed out because the sign-in page took more than five seconds to load. Rerun the tests once the page "
          "loads faster, or raise their time limit.")
stream = ('<div class="f-stream"><b class="c-text-label em">Why did the checks fail?</b>'
          f'<p class="c-text-reading f-stream-a">{STREAM}</p></div>')

activity = ('<div class="f-act">'
            '<span class="lbl">The length is known</span><div class="c-progress"><div class="c-progress-fill f-act-fill" style="width:100%"></div></div>'
            '<span class="lbl">The length is not known yet</span><div class="c-progress indet"><div class="c-progress-fill"></div></div>'
            f'<span class="lbl">A button whose action is running</span><span><button class="c-btn secondary loading" {T}>Starting fleet</button></span>'
            f'<span class="lbl">Refreshing data</span><span class="f-it">{icon("refresh", "spin")}Refreshing</span>'
            "</div>")

handover = ('<div class="f-ho"><div class="c-prog f-ho-bar"><div class="c-prog-head"><b>Starting fleet ds-guide</b><span class="val" role="status">5 of 5 sessions</span></div>'
            '<div class="c-progress"><div class="c-progress-fill" style="width:100%"></div></div></div>'
            f'<div class="f-ho-done">{st("success", "5 sessions started")}</div></div>')

def neighbours(still):
    """Three changes beside text: a spinner that becomes a tick, a number that goes from 99 to 100, a count beside a button.
    still=True keeps every neighbour in place; still=False shows the stutter."""
    if still:
        rows = (f'<div class="f-st-row"><span class="f-slot">{icon("refresh", "spin f-busy")}{icon("check", "f-done")}</span><span>Refreshing</span></div>'
                '<div class="f-st-row"><span class="f-num">100</span><span>files uploaded</span></div>'
                f'<div class="f-steady"><div class="c-progress"><div class="c-progress-fill" style="width:100%"></div></div>'
                f'<span class="f-steady-n">48 of 48</span><button class="c-btn secondary sm" {T}>Cancel</button></div>')
    else:
        rows = (f'<div class="f-st-row f-loose">{icon("refresh", "spin f-busy")}<span>Refreshing</span>{icon("check", "f-done")}</div>'
                '<div class="f-st-row"><span class="f-num-loose">100</span><span>files uploaded</span></div>'
                f'<div class="f-jitter"><span class="f-jitter-t">48 of 48</span><button class="c-btn secondary sm" {T}>Cancel</button>'
                '<div class="c-progress"><div class="c-progress-fill" style="width:100%"></div></div></div>')
    return f'<div class="f-st">{rows}</div>'

SMALL_ROWS = BU_ROWS[:3]
reduced_pair = (f'<div class="f-rm"><div><span class="lbl">With motion</span>{bu(SMALL_ROWS)}</div>'
                f'<div data-reduced><span class="lbl">Reduced motion</span>{bu(SMALL_ROWS)}</div></div>')


def ddmenu(timing):
    return (f'<div class="f-menu-d f-ddm" {timing}><button class="c-btn quiet icon is-pressed f-menu-btn" {T} aria-label="More actions" aria-expanded="true">{icon("more")}</button>'
            f'<div class="c-menu f-menu-pos"><button class="c-mi" {T}>{icon("edit")}Rename</button><button class="c-mi" {T}>{icon("layers")}Move to fleet…</button>'
            f'<button class="c-mi" {T}>{icon("book")}Open transcript</button></div></div>')


def ez(ease):
    """A side pane, with its own head and a section, arriving over the edge of the main area."""
    return (f'<div class="f-ez" data-ease="{ease}"><div class="f-ez-main"><span class="f-sk d f-w-55"></span><span class="f-sk f-w-90"></span><span class="f-sk f-w-80"></span><span class="f-sk f-w-70"></span></div>'
            f'<div class="f-ez-pane">{lay_pane_head()}{lay_csec("Checks", "3", LAY_CHECKS[:2], True)}</div></div>')


ddwait = ('<div class="f-wait f-fill"><div class="c-prog"><div class="c-prog-head"><b>Checking temet-work</b><span class="val">4 of 4 checks</span></div><div class="c-progress"><div class="c-progress-fill" style="width:100%"></div></div></div>'
          '<div class="f-wait-lines f-short">' + "".join(f'<div class="c-line"><span class="f-w-name">{a}</span>{CHECK_ST.get(a, st("success", "Passed"))}</div>' for a, _ in CHECKS[:4]) + "</div></div>")
ddspin = f'<div class="f-wait f-fill"><b class="c-text-label em">Checking temet-work</b><span class="f-it muted">{icon("refresh", "spin")}Running checks</span></div>'

page("motion", "foundations", "Motion",
     "Motion shows where something came from and what changed. It is short, it settles at the end, and every duration and curve is a token.",
     hero=demo("buildup", "Build-up", buildup), hero_cls="left",
     thumb='<div class="f-th-mo"><span class="f-sk d f-w-100"></span><span class="f-sk f-w-85 f-o-85"></span><span class="f-sk f-w-70 f-o-60"></span><span class="f-sk f-w-55 f-o-35"></span></div>',
     summary="Durations, curves, build-up, sections, panes, menus, streaming text, waiting, activity, steady neighbours and reduced motion.",
     sections=[
    sec("tokens-table", "Durations and easing",
        p("Nine duration tokens and six curves cover every movement. A duration grows with the area that moves: a state change is quickest, a small item takes a little longer, and a whole area takes longest. Leaving takes the next shorter duration than arriving, so a section that opens in " + tok("--d-panel") + " closes in " + tok("--d-small") + "."),
        specs([("State change: hover, pressed, selected", "--d-state"),
               ("A small item appears or changes: menu, tooltip, switch, tab line", "--d-small"),
               ("A section or side pane opens", "--d-panel"),
               ("An area builds up: its border draws", "--d-stage"),
               ("Between items that arrive one after another", "--d-stagger"),
               ("The pointer rests before a tooltip shows", "--d-tooltip-delay"),
               ("A tooltip stays after the pointer leaves", "--d-tooltip-hide"),
               ("A toast stays on screen", "--d-toast"),
               ("One sweep of a loading bar", "--d-loop")]),
        specs([("Entering and opening: fast, then settling", "--ease-out"),
               ("Leaving for good and closing: slow, then away", "--ease-in"),
               ("Moving from one place on screen to another", "--ease-state"),
               ("Colour and opacity", "--ease-effects"),
               ("A small move: the tab line, the switch thumb", "--ease-spatial"),
               ("Continuous progress only", "--ease-linear")]),
        h3("Timing"),
        demo("timing", None, tl([("--d-state", [(0, D["--d-state"], False)], tok("--d-state")), ("--d-small", [(0, D["--d-small"], False)], tok("--d-small")),
                  ("--d-panel, opening", [(0, D["--d-panel"], False)], tok("--d-panel")), ("--d-small, closing", [(0, D["--d-small"], True)], tok("--d-small")),
                  ("--d-stage", [(0, D["--d-stage"], False)], tok("--d-stage")),
                  ("Tooltip delay, then --d-small", [(0, D["--d-tooltip-delay"], True), (D["--d-tooltip-delay"], D["--d-small"], False)], tok("--d-tooltip-delay + --d-small"))], 700, 100), what="timing"),
        cap("White bars are movement. Grey bars are waiting or closing. As it plays, a line runs along the axis and each bar fills over its own duration."),
        h3("Curves"),
        demo("curves", None, '<div class="f-curves">' + curve("--ease-out", "Entering and opening") + curve("--ease-in", "Leaving and closing")
             + curve("--ease-state", "From place to place") + curve("--ease-effects", "Colour and opacity")
             + curve("--ease-spatial", "A small move") + curve("--ease-linear", "Continuous progress") + "</div>", what="curves"),
        cap("Each graph is progress over time. The dot runs along the curve, and the block under it moves the way an item on that curve moves.")),
    sec("buildup", "Build-up",
        p("The order a screen and its areas build up in is set on " + link("layout") + ". These are its times: an area opens over " + tok("--d-panel") + ", its border starts to draw halfway through and takes " + tok("--d-stage") + ", and its rows arrive " + tok("--d-stagger") + " apart, each over " + tok("--d-small") + ". Every area that appears builds up this way: a panel, a side pane, a menu and a new page."),
        demo("buildup-tl", None, tl([("Area opens", [(0, D["--d-panel"], False)], "--d-panel"), ("Border draws", [(D["--d-panel"] / 2, D["--d-stage"], False)], "--d-stage"),
                  ("Header", [(D["--d-panel"], D["--d-small"], False)], "--d-small")]
                 + [(f"Row {i}", [(D["--d-panel"] + i * D["--d-stagger"], D["--d-small"], False)], "") for i in range(1, 5)], 800, 100), what="build-up timeline")),
    sec("expand", "Opening and closing a section",
        p("What opens and closes a section is set on " + link("opening-closing") + ". A section opens over " + tok("--d-panel") + ", easing out: the body grows to its height while its rows arrive " + tok("--d-stagger") + " apart. It closes over " + tok("--d-small") + ", easing in. The header does not move."),
        demo("expand", "Section", expand, pointer=True)),
    sec("panes", "Side panes",
        p("A side pane slides in from the edge of the window over " + tok("--d-panel") + ", easing out, and leaves the same way over " + tok("--d-small") + ", easing in. The main area narrows at once as the pane starts to arrive and widens at once after it has gone, so its content moves once and does not stretch with the pane. Once the pane is in place, its head and sections arrive " + tok("--d-stagger") + " apart, as any area builds up. What opens and closes the pane is set on " + link("opening-closing") + "."),
        demo("pane", "Side pane", sidepane, pointer=True)),
    sec("popouts", "Menus, popovers and tooltips",
        p("A menu unfolds from the control that opened it. Its surface opens downward from the control's edge over " + tok("--d-small") + ", easing out, and its items arrive one after another, " + tok("--d-stagger") + " apart, so the eye follows them down the list. A popover and a select list open the same way. A menu closes faster than it opens, fading out over " + tok("--d-state") + "; what closes it is set on " + link("opening-closing") + "."),
        p("A tooltip waits until the pointer has rested on its control for " + tok("--d-tooltip-delay") + ", so it does not flash up as the pointer passes, then fades in. It shows at once when its control gets keyboard focus. It stays " + tok("--d-tooltip-hide") + " after the pointer leaves, and goes at once on Escape or when focus moves on."),
        '<div class="f-demos one">' + demo("menu", "Menu", menu, pointer=True) + demo("tooltip", "Tooltip", tipdemo, pointer=True) + "</div>"),
    sec("direction", "Where things come from",
        p("An item that slides in from an edge leaves the way it came. When content changes in place, such as a new page in the main area, the old content fades out over " + tok("--d-small") + ", easing in, then the new page builds up from the top: its title, then its rows, " + tok("--d-stagger") + " apart. What stays still while the page changes is set on " + link("navigation") + "."),
        p("When a move says nothing useful, such as a list re-sorting after a refresh, items fade out and back in at their new places. A move the reader made, such as dragging a row, animates the row to where it lands."),
        demo("page", "Page change", pagechange, pointer=True)),
    sec("streaming", "Streaming text",
        p("Text that arrives while it is being written, such as a generated answer, appears in place a word at a time. Each word fades in over " + tok("--d-state") + " where it will stay, and a still mark after the last word shows that more is coming; the mark goes when the text is complete. Words already shown never move or change."),
        p("The text streams into an area that sits last on the page or keeps its height and scrolls inside, so nothing below it moves. The view follows the new words only while the reader is at the end, and stays where they scrolled to otherwise."),
        demo("stream", "Streaming answer", stream)),
    sec("waiting", "Waiting",
        p("Anything that takes longer than a second shows how far it has got: a bar that fills, a count that rises and a line for each finished step. Data already on screen stays in view while it refreshes. A wait of unknown length shows the moving bar of " + link("progress") + "."),
        demo("wait", "Waiting", wait)),
    sec("activity", "Activity indicators",
        p("Four indicators show that something is happening, and each has one use: the filling bar when the length of the work is known, the running bar when it is not known yet, the running line under a button whose action is working, and the spinning icon of an item that is refreshing. Each is set on " + link("progress") + ", " + link("button") + " and " + link("icons") + "."),
        p("All four repeat on one cycle, " + tok("--d-loop") + ". A filling bar jumps to each new value. Nothing else spins, pulses or blinks to say that work is going on."),
        demo("activity", "Activity", activity)),
    sec("handover", "From one indicator to the next",
        p("When work changes stage, the next indicator takes over in the same place and at the same size. A running bar turns into a filling bar the moment the total is known, starting from the work already done. A finished bar stays full for " + tok("--d-stage") + " so the reader sees it complete, then fades out over " + tok("--d-small") + " while the result fades in where it was."),
        demo("handover", "Starting a fleet", handover)),
    sec("steady", "Keeping neighbours still",
        p("An item that changes never moves the text or the items beside it. An icon that changes, such as a spinner that becomes a tick, changes inside the same square: the old icon fades out and the new one fades in over " + tok("--d-small") + ", and the words beside it stay where they are. A number uses figures of one width and keeps room for its longest value, so going from 99 to 100 moves nothing after it. A bar fills inside a track of fixed width. A status word that changes keeps the width of its longest word."),
        p("A changing item that needs more room than it kept gets it in one step, after the change is complete."),
        demo("steady", "A spinner that finishes and a number that grows", dd(("do", neighbours(True), "The tick takes the spinner's square and the number keeps room for three figures, so the words beside them never move."),
                                                                             ("dont", neighbours(False), "The text jumps when the spinner goes, when 99 becomes 100, and when the count pushes the Cancel button.")),
             what="neighbours", cls="f-bare")),
    sec("interrupt", "Interrupting",
        p("Every movement can be interrupted. A control takes clicks and keys while it animates, and a second click on a header reverses the section from wherever it is. Nothing queues up behind a running animation."),
        demo("interrupt", "A second click", expand, what="interrupting", slow=True, pointer=True)),
    sec("still", "What does not move",
        p("State changes alter colour only, as set on " + link("interaction") + ". Hover, focus, typing and switching tabs happen at once or within " + tok("--d-state") + ". Text and numbers that update change in place without a fade. Scrolling, the frame and the layout around a changed item stay still."),
        p("Nothing loops, bounces or plays for decoration. An animation moves and fades an item, and never changes its size or the layout around it.")),
    sec("reduced", "Reduced motion",
        p("When the system asks for reduced motion, every duration becomes 0 and items appear in their finished state at once. A loading bar stops and shows as a still, faint bar across its track. Progress bars and counts still update, because they carry information."),
        demo("reduced", "The same area, both ways", reduced_pair, what="reduced motion")),
    sec("practices", "Best practices",
        bp(("Take every duration and curve from a token.", "Use the duration and curve assigned to that kind of movement."),
           ("Ease out when arriving, ease in when leaving.", "Arrivals slow to a stop; departures accelerate."),
           ("Show progress while waiting.", "Show the completed amount when it is measurable; use an indeterminate bar otherwise."),
           ("Use one indicator for each kind of work.", "Choose the indicator by the task, as the Activity section sets out."),
           ("Keep neighbours still.", "An icon changes inside its own square and a number keeps room for its longest value, so the text beside them never moves."),
           ("Move only what changed.", "The rest of the screen stays still, so the eye goes to the change."),
           ("Keep frequent actions instant.", "Hover, focus and typing happen all the time, and an animation on them would slow each one down."))),
    sec("examples", "Do and don't",
        demo("dd-menu", "Opening a menu", dd(("do", ddmenu('data-tok="--d-small"'), "The menu unfolds in " + tok("--d-small") + ", before the pointer has moved on."),
                                             ("dont", ddmenu('data-ms="600"'), "A 600 ms menu makes every click wait.")), cls="f-bare"),
        demo("dd-build", "Building up an area", dd(("do", bu(SMALL_ROWS), "The area opens, its border draws, then its rows arrive from the top."),
                                                   ("dont", '<div data-order="wrong" class="f-fill">' + bu(SMALL_ROWS) + "</div>", "The rows arrive before the area that holds them, so they float with nothing around them.")), cls="f-bare"),
        demo("dd-ease", "A pane arriving", dd(("do", ez("--ease-out"), "Easing out, the pane arrives fast and settles at the end."),
                                              ("dont", ez("--ease-in"), "Easing in, the pane starts slowly and stops hard at the end.")), cls="f-bare", slow=True),
        demo("dd-wait", "Waiting for checks", dd(("do", ddwait, "The bar, the count and the finished lines show how far the checks have got."),
                                                 ("dont", ddspin, "A spinner moves, but says nothing about how far the checks have got or what they found.")), cls="f-bare")),
])


# ---------- Icons ----------
ICONS = [("search", "Search"), ("plus", "Add, new"), ("minus", "Take away one"), ("close", "Close, remove"), ("check", "Done, chosen"),
         ("more", "More actions"), ("sliders", "Settings"), ("user", "Account"), ("filter", "Filter"), ("sort", "Sort order"),
         ("edit", "Edit, rename"), ("play", "Start"), ("arrow", "Go to, next"), ("ext", "Opens elsewhere"), ("sidebar", "Show or hide the nav bar"),
         ("tri-right", "Opens a submenu"), ("tri-down", "Opens a menu"), ("info", "Info status"), ("ok", "Success status"), ("warn", "Warning status"),
         ("stop", "Danger status"), ("wait", "Neutral status"), ("running", "Running status"), ("run", "Sessions"), ("layers", "Fleets"),
         ("grid", "Overview"), ("file", "File"), ("book", "Something to read: the guide, a transcript"), ("clock", "Time, history"), ("help", "Help")]
DIR_ICONS = ("arrow", "ext", "sidebar", "tri-right")

icons_hero = '<div class="f-icons">' + "".join(f'<div>{icon(i, "dir" if i in DIR_ICONS else "")}{icon(i, "lg dir" if i in DIR_ICONS else "lg")}<b>{i}</b><span>{u}</span></div>' for i, u in ICONS) + "</div>"

page("icons", "foundations", "Icons",
     "One set of angular line icons, drawn on a 16 px grid with a square-ended line. Each icon has one meaning, and it takes the colour of the text beside it.",
     hero=icons_hero, hero_cls="left",
     thumb="".join(icon(i, "lg") for i in ("search", "run", "layers", "ok", "clock")),
     summary="The set and its meanings, sizes, line weights, direction, colour and labels.",
     sections=[
    sec("drawing", "How the set is drawn",
        p("Every icon is drawn on a 16 px grid with a line of 1.5 px, square ends, mitred joins and no fill. Corners are cut at 45°, the way frames are cut on " + link("shape") + ". All icons share one level of detail and one flat, front-on view, and keep a margin inside the grid so they look the same size."),
        p("The line stays 1.5 px at every size: each size has its own stroke token, so a 14 px icon draws a slightly thicker line in its own units and a 20 px icon a thinner one. A new icon starts from the nearest icon already in the set and is checked at all three sizes."),
        stage('<div class="f-grids">' + "".join(f'<div class="f-col f-center"><div class="f-grid16">{icon(i)}</div><span class="f-tag">{i}</span></div>' for i in ("ok", "run", "search", "running")) + "</div>", "center")),
    sec("meaning", "Meanings",
        p("Each icon has the one meaning listed under it above, and keeps it on every screen. An idea that has no icon gets a new one, and an icon is never borrowed for an idea close to its own. A status icon appears only in a status."),
        p("An icon shows the object or the result, in a form most readers already know. It holds no letters or words, and no picture of a real device, person or place. Where no icon would be clear at a glance, the word is used on its own.")),
    sec("sizes", "Sizes",
        p("An icon follows the size of the text beside it: " + tok("--size-icon") + " beside text of " + tok("--type-body") + " or more, " + tok("--size-icon-sm") + " beside " + tok("--type-caption") + " captions and in a status label, and " + tok("--size-icon-lg") + " in the top bar. Sizes are in rem, so icons grow with the reader's text size."),
        stage('<div class="f-isz">'
              f'<b>{tok("--size-icon-sm")}</b><span class="sm-t">beside a 12 px caption</span><span class="f-it c-text-caption">{icon("clock", "sm")}Updated 5 min ago</span>'
              f'<b>{tok("--size-icon-sm")}</b><span class="sm-t">in a status label</span><span>{st("danger", "3 failed")}</span>'
              f'<b>{tok("--size-icon")}</b><span class="sm-t">beside 13 px text</span><span><button class="c-btn secondary" {T}>{icon("plus")}Add agent</button></span>'
              f'<b>{tok("--size-icon")}</b><span class="sm-t">beside 16 px text</span><span class="f-it c-text-reading">{icon("file")}plan.md</span>'
              f'<b>{tok("--size-icon-lg")}</b><span class="sm-t">in the top bar</span><div class="c-top f-mini-top"><span class="c-brand"><span class="c-mark"></span>temet-work</span>'
              f'<span class="c-top-end"><button class="c-btn quiet icon" {T} aria-label="Search sessions">{icon("search", "lg")}</button><button class="c-btn quiet icon" {T} aria-label="Open the guide">{icon("help", "lg")}</button><button class="c-btn quiet icon" {T} aria-label="Account">{icon("user", "lg")}</button></span></div>'
              "</div>")),
    sec("weight", "Line weight",
        p("Icons are line drawings at one weight. The heavy line, " + code("--stroke-icon-heavy") + ", marks the current or selected item, next to a label in the emphasised weight, so the mark does not rely on colour. One group never mixes the two weights except to mark that item. Which items show it is set on " + link("nav-item") + "."),
        stage(f'<div class="f-pair f-fill"><nav class="c-nav"><a aria-current="page" {T}>{icon("run")}Sessions</a><a {T}>{icon("layers")}Fleets</a><a {T}>{icon("check")}Checks</a></nav>'
              f'<div class="f-col"><span class="f-it">{icon("run", "lg")}<span class="f-tag">--stroke-icon-lg</span></span><span class="f-it">{icon("run", "lg heavy")}<span class="f-tag">--stroke-icon-heavy</span></span></div></div>')),
    sec("marks", "Fixed marks",
        p("Two fixed triangles indicate menus and submenus. The right-pointing triangle marks a menu item that opens a submenu, and the down-pointing one marks a button that opens a menu; a select draws its own up and down mark. They never rotate, and nothing uses them to open or close a section: a section opens by clicking its header."),
        stage(f'<div class="f-marks"><div class="c-menu"><button class="c-mi" {T}>{icon("layers")}Move to fleet{icon("tri-right", "sm dir f-end")}</button><button class="c-mi" {T}>{icon("edit")}Rename</button></div>'
              f'<button class="c-btn secondary" {T}>Sort by status{icon("tri-down", "sm")}</button>'
              f'<select class="c-input c-select f-w-select" {T} aria-label="Project"><option>temet-work</option></select></div>', "center")),
    sec("direction", "Direction",
        p("Icons that point along the line of reading mirror in right-to-left text: " + ", ".join(code(i) for i in DIR_ICONS) + ". They carry the class " + code("ic dir") + ". Icons for things in the world, such as the clock, the tick and the play mark, never mirror."),
        stage('<div class="f-dirs">'
              f'<div class="f-col"><span class="lbl">Left to right</span><div class="f-dirrow">{"".join(icon(i, "lg dir") for i in DIR_ICONS)}{icon("clock", "lg")}{icon("check", "lg")}</div></div>'
              f'<div class="f-col" dir="rtl"><span class="lbl">Right to left</span><div class="f-dirrow">{"".join(icon(i, "lg dir") for i in DIR_ICONS)}{icon("clock", "lg")}{icon("check", "lg")}</div></div></div>', "center")),
    sec("spacing", "Spacing and alignment",
        p("An icon sits " + tok("--s2") + " before its text and is centred on the text's first line. The space comes from the row the two sit in. An icon comes before its text, except the icon that says a link opens elsewhere, which comes after it."),
        stage(f'<div class="f-spc"><button class="c-btn secondary" {T}>{icon("plus")}Add agent</button><span class="f-it">{icon("clock")}Updated 5 min ago</span>'
              f'<span><a href="#icons" tabindex="-1" class="f-it">Open the fleet log{icon("ext", "sm dir")}</a></span></div>', "center")),
    sec("colour", "Colour",
        p("An icon takes the colour of its text through " + code("currentColor") + ". A status icon takes its status colour together with its word, as set on " + link("status-label") + ". An icon is never coloured on its own for decoration.")),
    sec("acting", "Icons that act",
        p("An icon that does something has a name. An icon on its own is kept for actions whose icon is widely known: close, more, search, filter and help. Its button carries the name for screen readers and shows the same words in a tooltip. Every other action has a visible label beside its icon, and an icon beside a word is hidden from screen readers. Names themselves are set on " + link("accessibility") + "."),
        stage(f'<div class="f-tipd"><div class="c-tip">More actions for temet-work</div><button class="c-btn quiet icon is-hover" {T} aria-label="More actions for temet-work">{icon("more")}</button></div>', "center")),
    sec("practices", "Best practices",
        bp(("Use the set's icon for its meaning.", "The same idea always gets the same icon, and an icon is never borrowed for another idea."),
           ("Match the icon size to the text.", tok("--size-icon-sm") + " beside captions, " + tok("--size-icon") + " beside body text and labels, " + tok("--size-icon-lg") + " only in the top bar."),
           ("Keep the gap from the row.", "The " + tok("--s2") + " between icon and text comes from " + code("--s2") + " on the row they sit in."),
           ("Name every icon that acts.", "A visible label, or a name and a tooltip for the few well-known icons."),
           ("Draw a new icon on the grid.", "The 16 px grid, the 1.5 px line, square ends and 45° cuts, and one meaning."))),
    sec("examples", "Do and don't",
        dd(("do", f'<button class="c-btn secondary" {T}>{icon("plus")}Add agent</button>', "A 16 px icon beside 13 px text, 8 px apart."),
           ("dont", f'<button class="c-btn secondary sm" {T}><svg class="ic f-ic-big" aria-hidden="true"><use href="#i-plus"/></svg>Add agent</button>', "A 24 px icon beside 13 px text outweighs the label.")),
        dd(("do", f'<nav class="c-nav f-w-nav-l"><a aria-current="page" {T}>{icon("run")}Sessions</a><a {T}>{icon("layers")}Fleets</a></nav>', "Icons in the colour of their nav items."),
           ("dont", f'<nav class="c-nav f-w-nav-l"><a {T}><svg class="ic" style="color:var(--accent)" aria-hidden="true"><use href="#i-run"/></svg>Sessions</a><a {T}><svg class="ic" style="color:var(--accent)" aria-hidden="true"><use href="#i-layers"/></svg>Fleets</a></nav>', "Accent icons on every item: nothing says which is current.")),
        dd(("do", f'<div class="row"><button class="c-btn quiet icon" {T} aria-label="Search sessions">{icon("search")}</button><button class="c-btn quiet icon" {T} aria-label="Filter sessions">{icon("filter")}</button><button class="c-btn secondary sm" {T}>{icon("layers")}Move to fleet…</button></div>', "Well-known icons alone; the rest have a label."),
           ("dont", f'<div class="row"><button class="c-btn quiet icon" {T} aria-label="Search sessions">{icon("search")}</button><button class="c-btn quiet icon" {T} aria-label="Filter sessions">{icon("filter")}</button><button class="c-btn quiet icon" {T} aria-label="Move to fleet">{icon("layers")}</button><button class="c-btn quiet icon" {T} aria-label="Open transcript">{icon("book")}</button></div>', "Icons with no label leave the reader guessing what they do.")),
        dd(("do", f'<div class="f-col">{running("Running")}{st("info", "3 notes")}</div>', "Running has its own icon; the info icon stays with info."),
           ("dont", f'<div class="f-col">{st("info", "Running")}{st("info", "3 notes")}</div>', "One icon for two meanings: running reads as a note."))),
    sec("specs", "Specs",
        specs([("Grid", "", "a 16 × 16 viewBox"), ("Line at 16 px, in grid units", "--stroke-icon"), ("Line ends and joins", "", "square ends, mitred joins"),
               ("Line at 14 px, in grid units", "--stroke-icon-sm"), ("Line at 20 px, in grid units", "--stroke-icon-lg"),
               ("Heavy line: current and selected", "--stroke-icon-heavy"),
               ("Size beside captions and in status labels", "--size-icon-sm"), ("Size beside body text and labels", "--size-icon"),
               ("Size in the top bar", "--size-icon-lg"), ("Icon to text", "--s2"), ("Colour", "", "currentColor, the colour of its text")])),
])


# ---------- Writing ----------
writing_hero = (f'<div class="c-card f-w-hero"><h4>Start a fleet for temet-work</h4>'
                f'<div class="c-field"><label class="c-label">Agents</label><input class="c-input" {T} value="4"><span class="c-help">A planner, 2 workers and a reviewer.</span></div>'
                f'<div class="c-field"><label class="c-label">Budget</label><input class="c-input err" {T} value="forty"><span class="c-err">{icon("stop", "sm")}Enter a number in dollars, for example 40.</span></div>'
                f'<div class="f-row-end"><button class="c-btn quiet" {T}>Cancel</button><button class="c-btn primary" {T}>Start</button></div></div>')

EXAMPLES = [["Page title", "Sessions"], ["Section heading", "Recent sessions"], ["Field label", "Budget"], ["Optional field label", "Note (optional)"],
            ["Help text", "Enter it in dollars, for example 40."], ["Button", "Start session"], ["Button that asks for more", "Move to fleet…"],
            ["Menu item", "Rename"], ["Link", "Open the fleet log"], ["Icon button name", "More actions for temet-work"],
            ["Error", "Enter a number in dollars, for example 40."],
            ["Empty state", "No sessions yet."], ["Status", "3 failed"],
            ["Toast", "Session worker 2 deleted."], ["Dialog title", "Delete the temet-proxy session?"], ["Progress", "Checking temet-work: 3 of 6 checks"],
            ["Count", "4 agents"], ["Change", "+340 −85 lines"], ["Large number", "2.4M tokens"], ["Duration", "1.2 s"],
            ["Date", date_example("26 November 2026")], ["Date in a table column", date_example("26 Nov 2026")], ["Time", "14:05"], ["Recent time", "5 min ago"]]

page("writing", "foundations", "Writing",
     "Every string on screen is a label, a piece of data or an instruction. Text is short, specific and in sentence case, and it uses the reader's words.",
     hero=writing_hero,
     thumb=f'<div class="f-col f-th-w"><button class="c-btn primary sm" {T}>Start</button><span class="c-err">{icon("stop", "sm")}Enter the budget in dollars.</span></div>',
     summary="Labels, data and instructions; voice, actions, errors, numbers, dates, punctuation and case.",
     sections=[
    sec("kinds", "Labels, data and instructions",
        p("A label names something: a field, a column, a page, an action. Data is the value itself: a count, a name, a time. An instruction tells the reader what to do next. A string that is none of these, such as a welcome line or a slogan, does not go on screen."),
        anat(f'<div class="c-card f-w-anat"><div class="c-field"><label class="c-label" data-n="1" data-at="l">Budget</label><input class="c-input" {T} value="40" data-n="2" data-at="r"><span class="c-help" data-n="3" data-at="b">Enter it in dollars, for example 40.</span></div></div>',
             ["Label: names the field.", "Data: the value entered.", "Instruction: what to enter and in what form."])),
    sec("voice", "Voice",
        p("The interface talks to the reader as you, and never calls itself we or I. It says what happened in plain words, at the same level whether the news is good or bad. It does not praise, blame, apologise or joke, and it leaves out please, sorry and thank you."),
        p("Sentences are active and name who or what acted: “Lint found 2 warnings.”")),
    sec("words", "Words",
        p("Each thing has one name, used on every screen: session, fleet, agent, check. The name is the reader's word for the thing, never the name in the code. Abbreviations are spelled out unless every reader knows them, such as units and file types, and phrases like e.g. and etc. are written as for example and and so on."),
        p("Input is described with desktop words: click, double-click, drag, type, press a key, select. The noun is repeated where it or this would leave the reader unsure what is meant."),
        table(["Write", "Instead of"], [["click", "click on, tap, hit"], ["press Enter", "hit Enter"], ["for example", "e.g."], ["and so on", "etc."],
                                        ["session worker 2", "sess_7f3a2c"], ["Stop fleet", "Abort run"]])),
    sec("actions", "Actions",
        p("Use familiar action names: Copy, Paste, Rename, Duplicate, Delete. When a menu, row, selection or dialog already identifies the item, leave its name and type out of the action label."),
        p("Add an object only to distinguish targets or operations: Copy link and Copy path are different actions; Rerun failed checks affects a subset. A creation action can name what it creates when the surrounding area does not: Start session. Keep that wording wherever the same context applies."),
        p("Icon-only controls and repeated row actions need accessible names that identify their target. Add that context to the accessible name when needed, keeping the visible words at its start; see " + link("accessibility") + "."),
        p("A link names where it goes, in words that make sense on their own. Which button is primary and where it sits is set on " + link("button") + ".")),
    sec("repetition", "Avoid repetition",
        p("Read each label with its heading, neighbours and current selection. Leave out words those already make clear. Under Sessions, use a Start button. Beside “2 selected”, use Archive. A card titled “Price list” needs no subtitle explaining that it contains prices."),
        p("A subtitle, caption or help line must add information needed for the task. Leave it out if it repeats the title or describes an obvious control. An empty state with a Start button does not need another sentence telling the reader to start. Keep names, locations and counts when they distinguish items or explain the scope."),
        p("State each rule on its owning page and link to it elsewhere. Write the instruction directly. Leave out slogans, rhetorical contrasts, introductions to what the next sentence will say and closing sentences that repeat the point."),
        dd(("do", f'<div class="c-panel f-fill"><div class="f-bu-head">Meeting notes</div><div class="c-menu"><button class="c-mi" {T}>Rename</button><button class="c-mi" {T}>Duplicate</button><button class="c-mi danger" {T}>Delete</button></div></div>', "The heading identifies the item."),
           ("dont", f'<div class="c-panel f-fill"><div class="f-bu-head">Meeting notes</div><div class="c-menu"><button class="c-mi" {T}>Rename document</button><button class="c-mi" {T}>Duplicate document</button><button class="c-mi danger" {T}>Delete document</button></div></div>', "Each action repeats the item type."))),
    sec("ellipsis", "Ellipsis",
        p("A button or menu item that opens a dialog or a view asking for more input before it acts ends in an ellipsis, typed as one character: “Move to fleet…”, “Add agent…”. An item that acts at once has none, even when it opens a window. A label that shows work in progress never ends in one, so a button that is starting a session reads “Starting”.")),
    sec("errors", "Errors",
        p("An error says what happened and what to do about it, in that order, in plain words. Name the field or target when the surrounding context does not identify it. Include the reason when it is known. It never says only Error or Invalid input, never names the code that failed, and never blames the reader."),
        stage(f'<div class="f-pair f-fill"><div class="c-field"><label class="c-label">Budget</label><input class="c-input err" {T} value="forty"><span class="c-err">{icon("stop", "sm")}Enter a number in dollars, for example 40.</span></div>'
              f'<div class="c-msg danger">{icon("stop")}<span>The fleet ds-guide could not start: temet-work has no free seats. Stop a session or raise the seat limit.</span></div></div>')),
    sec("questions", "Questions and confirmations",
        p("A dialog that asks the reader to decide puts the question in its title and names the thing it is about: “Delete the temet-proxy session?” The body says what the answer will change. The buttons answer the question with actions, never Yes, No or OK. How the dialog behaves is set on " + link("popover-dialog") + "."),
        stage(f'<div class="c-dialog f-w-dialog-l"><h4>Delete the temet-proxy session?</h4><p>Its 14 turns and 2 notes are deleted with it.</p><div class="acts"><button class="c-btn secondary" {T}>Cancel</button><button class="c-btn danger" {T}>Delete</button></div></div>', "center")),
    sec("empty", "Empty states",
        p("An empty area states that it is empty and provides the action that adds an item. Use the heading for context. Add an explanation only when the next step needs one."),
        stage(f'<div class="c-panel f-fill"><div class="f-bu-head">Sessions<span class="cnt">0</span></div><div class="f-empty"><span>No sessions yet.</span><button class="c-btn secondary sm" {T}>{icon("plus", "sm")}Start…</button></div></div>', "center")),
    sec("messages", "Messages",
        p("A toast, banner or message puts the important part first and names what it is about: “Session worker 2 deleted.” It is one or two complete sentences, never cut short. A message read later names the day it refers to. Where each kind of message goes is set on " + link("messages") + "."),
        stage(f'<div class="f-pair f-fill"><div class="c-toast" role="status">{icon("ok")}<span>Session worker 2 deleted.</span><button class="c-btn quiet sm" {T}>Undo</button></div>'
              f'<div class="c-msg warning">{icon("warn")}<span>Fleet ds-guide stops at its $40 budget on Friday 27 November. Raise the budget to keep it running.</span></div></div>')),
    sec("numbers", "Numbers",
        p("Numbers are numerals with their unit after a space that does not break: 4 agents, 250 ms, 1.2 GB. Numbers from 1,000 up take a comma between thousands, except years, ids, ports and commit hashes. A change carries a sign and a real minus: +340 −85 lines. A range takes an en dash with no spaces: 2–4 agents."),
        p("A large number can be shortened, such as 2.4M tokens, where the exact value is one step away in a table or a tooltip. Columns of numbers use tabular figures, as set on " + link("typography") + ".")),
    sec("dates", "Dates and times",
        p("Dates and times follow the reader's locale. The defaults are the day, the month in full and the year, such as " + date_example("26 November 2026") + ", with the month shortened to three letters only in a table column: " + date_example("26 Nov 2026") + ". Times use the 24-hour clock: 14:05. Within the last hour a time can be relative: 5 min ago.")),
    sec("punctuation", "Punctuation",
        p("A label, a heading, a button or a one-sentence tooltip has no full stop. Help text, errors and messages are sentences and end with one. No colon follows a label or a heading."),
        p("Quotes and apostrophes are curly: ’ and “ ”. There are no exclamation marks and no dashes between clauses; a sentence that needs one is two sentences. An ampersand stands in for and only where space is short.")),
    sec("case", "Sentence case",
        p("Titles, headings, buttons, labels, tabs, menu items, status words and tooltips are in sentence case: only the first word and names take a capital. Names keep their own spelling, so temet-work and ask-kit stay lower case. Nothing is set in capitals to stand out.")),
    sec("length", "Length",
        p("Text is written as whole sentences and never built by joining pieces in code, so it reads right and can be translated. A layout leaves room for text half as long again, which is how much a translation can grow. How long text wraps and when it is cut short is set on " + link("typography") + ".")),
    sec("examples-table", "Examples",
        table(["Kind", "Example"], EXAMPLES)),
    sec("practices", "Best practices",
        bp(("Write a label, a value or an instruction.", "If a string is none of these, leave it out."),
           ("Use the action label set in " + link("writing:actions", "Actions") + ".", "Check it with the surrounding heading, selection and controls."),
           ("Say what happened and what to do.", "An error with no next step leaves the reader stuck."),
           ("Use the reader's names for things.", "Sessions, fleets, checks: the words on the rest of the screen."),
           ("Check nearby text for repetition.", "Apply " + link("writing:repetition", "Avoid repetition") + " to headings, labels, captions and help text."))),
    sec("examples", "Do and don't",
        dd(("do", f'<button class="c-btn secondary" {T}>Rerun failed checks</button>', "Failed checks specifies the subset to rerun."),
           ("dont", f'<button class="c-btn secondary" {T}>Click here to rerun</button>', "The label does not say which checks will rerun.")),
        dd(("do", f'<div class="c-field f-w-field"><label class="c-label">Budget</label><input class="c-input err" {T} value="forty"><span class="c-err">{icon("stop", "sm")}Enter a number in dollars, for example 40.</span></div>', "What is wrong and how to fix it."),
           ("dont", f'<div class="c-field f-w-field"><label class="c-label">Budget</label><input class="c-input err" {T} value="forty"><span class="c-err">{icon("stop", "sm")}Invalid input.</span></div>', "It does not say what is invalid or what to enter.")),
        dd(("do", f'<div class="c-menu"><button class="c-mi" {T}>{icon("edit")}Rename</button><button class="c-mi" {T}>{icon("layers")}Move to fleet…</button><button class="c-mi" {T}>{icon("book")}Open transcript</button></div>', "Only the item that asks for more input ends in an ellipsis."),
           ("dont", f'<div class="c-menu"><button class="c-mi" {T}>{icon("edit")}Rename...</button><button class="c-mi" {T}>{icon("layers")}Move to fleet...</button><button class="c-mi" {T}>{icon("book")}Open transcript...</button></div>', "Three full stops on every item, including the ones that act at once.")),
        dd(("do", f'<div class="c-dialog f-w-dialog"><h4>Delete the temet-proxy session?</h4><div class="acts"><button class="c-btn secondary" {T}>Cancel</button><button class="c-btn danger" {T}>Delete</button></div></div>', "The title asks the question and the buttons answer it."),
           ("dont", f'<div class="c-dialog f-w-dialog"><h4>Are you sure?</h4><div class="acts"><button class="c-btn secondary" {T}>No</button><button class="c-btn danger" {T}>Yes</button></div></div>', "The title names nothing, and Yes and No say nothing on their own.")),
        dd(("do", f'<div class="c-panel f-fill"><div class="f-bu-head">Sessions<span class="cnt">0</span></div><div class="f-empty"><span>No sessions yet.</span><button class="c-btn secondary sm" {T}>{icon("plus", "sm")}Start…</button></div></div>', "Names what is missing and gives the action that adds it."),
           ("dont", '<div class="c-panel f-fill"><div class="f-bu-head">Sessions<span class="cnt">0</span></div><div class="f-empty"><span>Nothing to see here yet!</span></div></div>', "Says nothing about what is missing or how to add it.")),
        dd(("do", '<b class="c-text-section">Recent sessions</b>', "Sentence case: one capital."),
           ("dont", '<b class="c-text-section">Recent Sessions</b>', "Title case makes every word look like a name."))),
    sec("specs", "Characters",
        specs([("Ellipsis, one character", "&amp;hellip;", "… (U+2026)"), ("Minus in a change", "&amp;minus;", "− (U+2212)"),
               ("Range, no spaces", "&amp;ndash;", "– (U+2013)"), ("Between a number and its unit", "&amp;nbsp;", "a space that does not break (U+00A0)"),
               ("Apostrophe and quotes", "&amp;rsquo; &amp;ldquo; &amp;rdquo;", "’ “ ” (U+2019, U+201C, U+201D)"), ("Dimensions, with spaces", "&amp;times;", "× (U+00D7)")])),
])


# ---------- Accessibility ----------
acc_hero = (f'<div class="f-app"><div class="top">{mark(1)}<a class="c-brand" href="#accessibility" tabindex="-1"><span class="c-mark"></span>temet-work</a><span class="f-push"></span>'
            f'{mark(2)}<input class="c-input sm f-w-search" {T} placeholder="Search sessions" aria-label="Search sessions">{mark(3)}<button class="c-btn quiet icon sm" {T} aria-label="Open the guide">{icon("help")}</button></div>'
            f'<div class="nav"><div class="c-nav"><div class="f-ordrow">{mark(4)}<a aria-current="page" {T}>{icon("run")}Sessions</a></div>'
            f'<div class="f-ordrow">{mark(5)}<a {T}>{icon("layers")}Fleets</a></div><div class="f-ordrow"><span class="f-ord f-ord-gap"></span><a {T}>{icon("check")}Checks</a></div></div></div>'
            f'<div class="main"><b class="c-text-section">New session</b><div class="f-ordrow f-fields"><div class="f-ordrow f-bottom">{mark(6)}<div class="c-field f-fill"><label class="c-label">Name</label><input class="c-input" {T} value="planner"></div></div>'
            f'<div class="f-ordrow f-bottom">{mark(7)}<div class="c-field f-fill"><label class="c-label">Project</label><input class="c-input" {T} value="temet-work"></div></div></div>'
            f'<div class="f-ordrow">{mark(8)}<button class="c-btn quiet" {T}>Cancel</button>{mark(9)}<button class="c-btn primary is-focus" {T}>Start</button></div></div></div>')

CONTRAST_CARD = (f'<div class="c-card f-fill"><h4>temet-proxy</h4><p>3 sessions, last change 5 min ago</p>{st("warning", "2 warnings")}'
                 f'<div class="f-row-end"><button class="c-btn secondary sm" {T}>Open log</button><button class="c-btn primary sm" {T}>Rerun checks</button></div></div>')

page("accessibility", "foundations", "Accessibility",
     "Everything works from the keyboard, focus is always visible, every control has a name, and colour never carries meaning alone. Changes that happen out of sight are announced.",
     hero=acc_hero, hero_cls="left",
     thumb=f'<button class="c-btn secondary is-focus" {T}>Start</button>',
     summary="Keyboard, focus, names, structure, contrast, colour, text size, settings and announcements.",
     sections=[
    sec("floor", "Who it is for",
        p("The system is built for people who use the keyboard instead of a mouse, who listen with a screen reader or zoom in, who see colour differently, who are sensitive to motion, and who are tired or new to the task. Every screen must meet the Web Content Accessibility Guidelines 2.2 at level AA, and the rules below go further where the system needs it."),
        p("The system follows the settings the reader has made in the operating system and the browser: text size, zoom, reduced motion, reduced transparency and more contrast. It offers no settings of its own that repeat them.")),
    sec("keyboard", "Keyboard",
        p("Every action can be done with the keyboard. Tab moves through the controls in reading order, which is also the order of the page's code: the top bar, then the nav bar, then the main area from top to bottom and start to end, as the numbers above show. The order of the regions is set on " + link("app-shell") + ". F6 moves focus from one region to the next."),
        p("Inside a group of related items, such as tabs, a menu, a radio group or a list, Tab enters and leaves the group and the arrow keys move within it. Tab is never trapped, except inside an open dialog, where it wraps from the last control to the first. Every drag has another way to do the same thing, such as a menu item, and no action needs the pointer to rest on something or to finish within a time limit."),
        table(["Key", "Does"], [
            ["Tab, Shift+Tab", "Moves to the next or previous control."],
            ["F6", "Moves to the next region: top bar, nav bar, main area, side pane."],
            ["Enter", "Presses a button, follows a link, submits a form from a single-line field."],
            ["Space", "Presses a button, ticks a checkbox, turns a switch."],
            ["Arrow keys", "Move within tabs, a menu, a radio group, a list or a table."],
            ["Home, End", "Move to the first or last item in a list or menu."],
            ["Page Up, Page Down", "Scroll by a screen without moving the selection."],
            ["Escape", "Closes a menu, popover or dialog; the rules are on " + link("opening-closing") + "."]]),
        p("Keys the operating system or the browser already uses, such as Ctrl+T, Ctrl+W and Ctrl+L, are never taken for something else. Common shortcuts keep their meaning: Ctrl+F finds, Ctrl+S saves, Ctrl+Z undoes.")),
    sec("focus", "Focus",
        p("The control that has keyboard focus always shows it, and only one control shows it at a time. The focus ring is never removed, and never hidden behind a bar that stays in place while the page scrolls. Focus moves only when the reader moves it, when a dialog opens or closes, or when a form is sent with errors. The look of the ring is set on " + link("interaction") + "."),
        variants([("Button", f'<button class="c-btn secondary is-focus" {T}>Save draft</button>', ""),
                  ("Field", f'<input class="c-input is-focus f-w-field-s" {T} value="temet-work" aria-label="Project">', ""),
                  ("Nav item", f'<nav class="c-nav f-fill"><a class="is-focus" {T}>{icon("layers")}Fleets</a></nav>', "")], n=3)),
    sec("names", "Names",
        p("Every control has a name a screen reader can say. A visible label is the name: a field's label, a button's text. A name read out by a screen reader starts with the words on screen, so a reader who controls the screen by voice can say what they see. A placeholder is never a name, because it goes as soon as typing starts."),
        p("An icon-only button has a name for its action. Add the target when needed to distinguish controls, such as “More actions for temet-work” on a row. A name never includes the kind of control, such as button or link, because the screen reader already says it. Links say where they go without the text around them. An image that shows something has a short text in its place; an image for decoration has an empty one, and so does an icon beside a word.")),
    sec("structure", "Structure",
        p("Each screen marks its regions so a screen reader can jump between them: a banner for the top bar, navigation for the nav bar, main for the main area, and complementary for the side pane. Where a kind of region appears twice, each has a short label of its own, such as Pages and On this page. Headings follow the order set on " + link("text-styles") + ", so they can be listed as an outline of the page."),
        p("Controls are the browser's own elements wherever one exists: a real button, link, checkbox or select. A custom control is built only where there is none, with the role and states the browser's own would have."),
        stage('<div class="f-land"><div class="f-land-top"><span class="lbl">banner</span><span class="muted">Top bar</span></div>'
              '<div class="f-land-nav"><span class="lbl">navigation</span><span class="muted">Nav bar, labelled Pages</span></div>'
              '<div class="f-land-main"><span class="lbl">main</span><span class="muted">Main area</span><span class="f-sk d f-w-40"></span><span class="f-sk f-w-90"></span><span class="f-sk f-w-80"></span></div>'
              '<div class="f-land-pane"><span class="lbl">complementary</span><span class="muted">Side pane</span></div></div>')),
    sec("contrast", "Contrast",
        p("Text, icons and the edges of controls stand out from what is behind them by at least these ratios. The pairs of colours that meet them are listed on " + link("colour") + "."),
        table(["What", "Minimum contrast"], [
            ["Text smaller than 24 px, or 19 px bold", "4.5:1"], ["Text at 24 px or larger, or 19 px bold or larger", "3:1"],
            ["Icons, the edges of fields and controls, the focus ring", "3:1"], ["Placeholder and disabled text", "none; it is never the only text in a control"]])),
    sec("colour", "Colour is never alone",
        p("Anything colour says is also said in a word, an icon, a shape or a position. A status is an icon, a word and a colour together, as set on " + link("status-label") + ". Links have a line under them. An error has its icon and its message. Chart series carry labels as well as colours. A sound is never the only signal either: anything it says also shows on screen."),
        variants([("Status", '<div class="f-col">' + st("danger", "3 failed") + st("success", "Passed") + "</div>", "Icon and word with the colour."),
                  ("Link", '<span>Open the <a href="#accessibility" tabindex="-1">fleet log</a></span>', "A line under it as well as colour."),
                  ("Current place", f'<nav class="c-nav f-fill"><a aria-current="page" {T}>{icon("run")}Sessions</a><a {T}>{icon("layers")}Fleets</a></nav>', "A fill, a heavier label and a heavier icon.")], n=3)),
    sec("text-size", "Larger text and zoom",
        p("Every screen works at 200 % browser zoom and at 200 % text size, with nothing cut off, overlapping or out of reach. Text sizes follow the reader's setting, as set on " + link("typography") + ". Rows and controls grow taller with their text, and text that wraps pushes what is below it down.")),
    sec("settings", "Display settings",
        p("When the reader asks for more contrast, greys, the accent's text and line colours and the status colours lighten and materials turn solid, as listed on " + link("colour") + ". When they ask for less transparency, materials turn solid. When they ask for reduced motion, movement stops, as set on " + link("motion") + ". Each setting works on its own and together with the others."),
        p("Nothing on screen flashes more than three times a second."),
        variants([("Default", CONTRAST_CARD, "The system's own values."),
                  ("More contrast", f'<div class="f-fill" style="{";".join(f"{k}:{v}" for k, v in _MORE.items())}">{CONTRAST_CARD}</div>', "Muted text, lines, the accent text and status colours lighten.")], n=2)),
    sec("announce", "Announcements",
        p("A change the reader cannot see from where focus is gets announced to screen readers. The announcement is short and comes once, when the change is complete. Success, info and warning messages are read politely, after what is being read now; danger interrupts. A message already on the page when it loads is not announced, and an announcement never moves focus."),
        table(["When", "How it is announced"], [
            ["A toast appears", "Its text is read once from a " + code("role=\"status\"") + " region."],
            ["A form is sent with errors", "Focus moves to the error summary, which is read with its list of errors."],
            ["An area is loading", "The area has " + code("aria-busy=\"true\"") + " until it is ready, then its count is read: 24 sessions."],
            ["A long task finishes", "The final count is read once: 6 of 6 checks done, 2 warnings. Steps on the way are not read."],
            ["A status changes in place", "The new status is read from a polite live region."],
            ["A dialog opens", "Focus moves into it and its title is read."],
            ["A row is deleted", "The toast that confirms it is read, and focus moves to the next row."]])),
    sec("practices", "Best practices",
        bp(("Try every screen with the keyboard alone.", "Each action reachable with Tab, Enter, Space, the arrow keys and Escape, in reading order."),
           ("Listen to every screen with a screen reader.", "Each control says its name, its role and its state, and each change is announced once."),
           ("Run an automated checker as well.", "It finds missing names and low contrast quickly; it cannot tell whether a name makes sense."),
           ("Never remove the focus ring.", "Adjust the control so its ring remains visible."),
           ("Give every control a name that makes sense alone.", "“More actions for temet-work” says what “More” leaves out."),
           ("Say everything colour says in another way too.", "Add a word, an icon or a shape."),
           ("Announce the final result once.", "Avoid repeated announcements while the task runs."))),
    sec("examples", "Do and don't",
        dd(("do", f'<div class="c-field f-w-field"><label class="c-label">Project</label><input class="c-input" {T} placeholder="For example, temet-work"></div>', "A visible label names the field; the placeholder only gives an example."),
           ("dont", f'<div class="c-field f-w-field"><input class="c-input" {T} placeholder="Project" aria-label="Project"></div>', "The placeholder is the only visible name, and it goes when typing starts.")),
        dd(("do", '<div class="row f-gap-l"><span>tests</span>' + st("danger", "3 failed") + "</div>", "An icon and a word say the tests failed."),
           ("dont", '<div class="row f-gap-l"><span class="f-danger-text c-text-label">tests</span><span>3</span></div>', "Only the red text says the tests failed.")),
        dd(("do", f'<div class="row"><button class="c-btn quiet" {T}>Cancel</button><button class="c-btn primary is-focus" {T}>Start</button></div>', "The focus ring shows where Enter will act."),
           ("dont", f'<div class="row"><button class="c-btn quiet" {T}>Cancel</button><button class="c-btn primary" {T} style="background-color:var(--accent-strong)">Start</button></div>', "With no ring, only a lighter fill hints at focus.")),
        dd(("do", f'<div class="row"><button class="c-btn secondary icon" {T} aria-label="More actions for temet-work">{icon("more")}</button><span class="f-tag">aria-label: More actions for temet-work</span></div>', "The name says the action and what it acts on."),
           ("dont", f'<div class="row"><button class="c-btn secondary icon" {T} aria-label="More button">{icon("more")}</button><span class="f-tag">aria-label: More button</span></div>', "The name repeats the kind of control and leaves out the object."))),
    sec("specs", "Specs",
        specs([("Focus ring: width", "--ring"), ("Focus ring: gap from the control", "--ring-offset"), ("Focus ring: colour", "--ring-color", "the accent"),
               ("Smallest click target, set on Interaction states", "--size-control-sm")])),
])

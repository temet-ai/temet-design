from kit import *

T = 'tabindex="-1"'  # specimens are pictures: not in the keyboard order

# Helpers shared by the component pages. Drawings use the system's c-* classes; components.extra.css holds
# only the x- frames around them. The drawings that work (menu, inline edit, nav, progress, tooltip) are wired
# in components.extra.js.

_STI = {"info": "info", "running": "running", "success": "ok", "warning": "warn", "danger": "stop", "neutral": "wait"}
_STC = {"running": "info"}  # running shares the info colour and has its own icon


def _st(kind, word):
    return f'<span class="c-status {_STC.get(kind, kind)}">{icon(_STI[kind], "sm")}{word}</span>'


def _mi(label, kbd="", ic="", cls="", attrs=T, end=""):
    k = f"<kbd>{kbd}</kbd>" if kbd else ""
    i = icon(ic) if ic else ""
    return f'<button class="c-mi {cls}" {attrs}>{i}<span>{label}</span>{k}{end}</button>'


_SEP = '<div class="c-sep" role="separator"></div>'


def _menu(*items, attrs="", cls=""):
    return f'<div class="c-menu {cls}" {attrs}>' + "".join(items) + "</div>"


def _field(label, control, help="", err="", opt=False, w="x-w1", note=""):
    o = f' <span class="opt">{note or "(optional)"}</span>' if (opt or note) else ""
    h = f'<span class="c-help">{help}</span>' if help else ""
    e = f'<span class="c-err">{icon("stop", "sm")}{err}</span>' if err else ""
    return f'<div class="c-field {w}"><span class="c-label">{label}{o}</span>{control}{h}{e}</div>'


def _inp(value="", ph="", cls="", extra=""):
    v = f' value="{value}"' if value else ""
    p_ = f' placeholder="{ph}"' if ph else ""
    return f'<input class="c-input {cls}" {T}{v}{p_} {extra}>'


def _sel(value, cls="", extra=""):
    return f'<select class="c-input c-select {cls}" {T} {extra}><option>{value}</option></select>'


def _chk(label, on=False, kind="check", cls="", extra="", box=""):
    t = "checkbox" if kind == "check" else "radio"
    c = " checked" if on else ""
    return f'<label class="c-choice {cls}"><input type="{t}" class="c-{kind} {box}" {T}{c} {extra}>{label}</label>'


def _sw(label="", on=False, extra="", after=True):
    c = " checked" if on else ""
    s = f'<input type="checkbox" role="switch" class="c-switch" {T}{c} {extra}>'
    return f'<label class="c-choice">{s}{label}</label>' if after else f'<label class="c-choice">{label}{s}</label>'


def _tabs_static(labels, sel=0):
    out = ""
    for i, (lab, cnt) in enumerate(labels):
        cn = f'<span class="cnt">{cnt}</span>' if cnt else ""
        ind = '<span class="x-ind-static"></span>' if i == sel else ""
        out += f'<button class="c-tab" {T} data-label="{lab}" aria-selected="{"true" if i == sel else "false"}">{lab}{cn}{ind}</button>'
    return f'<div class="c-tabs x-tabs-static">{out}</div>'


def _line(k, v):
    return f'<div class="c-line"><span class="x-k">{k}</span>{v}</div>'


def _b(label, cls="secondary", ic="", extra=""):
    i = icon(ic) if ic else ""
    return f'<button class="c-btn {cls}" {T} {extra}>{i}{label}</button>'


def _tog(label, on, cls="secondary"):
    return _b(label, cls, extra='aria-pressed="true"' if on else 'aria-pressed="false"')


def _row(*items, cls=""):
    return f'<div class="row {cls}">' + "".join(items) + "</div>"


def _anat(stage_html, parts, white=False):
    """anat() with each part wrapped, so inline code and links stay inside the part's text."""
    return anat(stage_html, [f"<span>{x}</span>" for x in parts], white)


def _code(t):
    return f"<code class='code'>{t}</code>"


# ---------- Button ----------
_split = (f'<div class="c-split-btn">{_b("Start session", "primary")}'
          f'<button class="c-btn primary icon" {T} aria-haspopup="menu" aria-expanded="false" aria-label="More ways to start a session">{icon("tri-down")}</button></div>')
_split_open = (f'<div class="x-menu-static x-al-end"><div class="c-split-btn">{_b("Start session", "primary")}'
               f'<button class="c-btn primary icon" {T} aria-haspopup="menu" aria-expanded="true" aria-label="More ways to start a session">{icon("tri-down")}</button></div>'
               + _menu(_mi("Start without reviewer"), _mi("Start from last checkpoint")) + "</div>")
_help_dlg = ('<div class="c-surface x-dlg"><b>Fleet settings</b>'
             + _field("Budget", _inp("40"), help="In dollars per day.", w="x-wf")
             + f'<div class="x-acts"><button class="c-btn quiet icon x-start" {T} aria-label="Help for fleet settings">{icon("help")}</button>'
             + _b("Cancel", "quiet") + _b("Save settings", "primary") + "</div></div>")

page("button", "components", "Button",
     "A button runs an action on the current page: saving, starting, deleting. To go to another page, use a link.",
     group="Actions", built_from=["surface", "text-styles", "interaction", "icons", "shape", "motion"],
     hero=_row(_b("Start session", "primary"), _b("Save draft"), _b("Cancel", "quiet"), _b("Delete", "danger")),
     thumb=_b("Start session", "primary sm") + _b("Save draft", "secondary sm"),
     summary="Runs an action on the current page.",
     sections=[
    sec("usage", "Usage",
        usage(["An action on this page: start, save, delete, send.", "Submitting a form.", "Opening a menu or a dialog that belongs to this page.",
               "Inside a tip or a message, opening the setting it names."],
              ["Going to another page: " + link("link") + ".", "Turning a setting on or off: " + link("switch") + ".", "Choosing one of several views: " + link("tabs") + ".", "Text that only names something: plain text."])),
    sec("anatomy", "Anatomy",
        _anat(f'<button class="c-btn secondary lg x-zoom" {T} data-n="1" data-at="l"><span data-n="2" style="display:inline-flex">{icon("plus")}</span><span data-n="3" data-at="b">Add agent</span></button>',
             [f"Container: holds the label and sets the height. Cut at {tok('--cut-s')}.", "Icon, optional: one, before the label.", "Label: the action, on one line; wording follows " + link("writing:actions", "Actions") + "."])),
    sec("variants", "Variants",
        variants([("Primary", _b("Start session", "primary"), "The main action of an area. One per area."),
                  ("Secondary", _b("Save draft"), "Any other action, next to a primary one or on its own."),
                  ("Quiet", _b("Cancel", "quiet"), "Cancel, and actions that leave data unchanged, such as Clear. With no edge at rest, it sits among other buttons or in a toolbar."),
                  ("Danger", _b("Delete", "danger"), "An action that destroys data: a danger edge and label on the surface.")], n=4),
        p("Each variant has a role, and the role decides which key presses it."),
        table(["Variant", "Role", "Key"], [
            ["Primary", "The action people most likely want: the default.", "Return, in a form or a dialog."],
            ["Secondary", "A normal action.", "None of its own."],
            ["Quiet", "Cancel, or an action that changes nothing that matters.", "Cancel answers Escape in a dialog: see " + link("popover-dialog") + "."],
            ["Danger", "An action that destroys data.", "None. Return stays on the safe choice."]]),
        h3("Icon buttons"),
        variants([("Quiet", f'<button class="c-btn quiet icon" {T} aria-label="More actions for temet-work">{icon("more")}</button>', "Toolbars, table rows and headers."),
                  ("Secondary", f'<button class="c-btn secondary icon" {T} aria-label="Filter sessions">{icon("filter")}</button>', "Beside other secondary buttons."),
                  ("Primary", f'<button class="c-btn primary icon" {T} aria-label="Add agent">{icon("plus")}</button>', "The main action of a small area, such as a list header.")], n=3),
        p("An icon button is square and shows one icon, for actions whose icon people already know: add, close, more, filter, help. It has a name for screen readers and a " + link("tooltip") + " with the same words."),
        h3("Toggle buttons"),
        variants([("Off", _tog("Wrap lines", False), "A secondary button."),
                  ("On", _tog("Wrap lines", True), "Grey fill, accent label and a doubled accent edge.")], n=2),
        p("A toggle button turns one option of a view on or off, such as wrapping the lines of a session log. Its label stays the same in both states. An on toggle takes hover, pressed and disabled over its fill. A toggle is never quiet, since a quiet button has no edge to show that it is on."),
        h3("Groups"),
        variants([("Row", '<div class="c-btn-group">' + _b("Run types", "secondary sm") + _b("Run lint", "secondary sm") + _b("Run tests", "secondary sm") + "</div>", f"Related actions, {tok('--s2')} apart, one size and one variant, on one line."),
                  ("Connected", '<div class="c-btn-group connected">' + _tog("24 hours", False, "secondary sm") + _tog("7 days", True, "secondary sm") + _tog("30 days", False, "secondary sm") + "</div>", "Toggle buttons that share their edges, also called a segmented control. Only the outer corners are cut.")], n=2),
        p("A group never wraps. When a panel is too narrow for it, the last buttons move into a " + link("menu") + " behind a More button. Quiet buttons stay out of groups: with no edge, nothing joins them."),
        p("A connected group chooses how one view is shown, such as the span of a cost chart, and switches no panel; " + link("tabs") + " do that. It holds two to five segments, all words or all icons, every one a choice or every one an action. Every segment takes the width of the widest one, and the words are of a similar length; the group is never stretched to fill its row. It takes the button heights below. An icon segment has a name and a " + link("tooltip") + "."),
        h3("Split button"),
        variants([("Closed", _split, "The left part runs the main action; the right part opens a menu of related ways to run it."),
                  ("Open", _split_open, "The right part shows the pressed layer while its menu is open; its down-pointing triangle never turns.")], n=2),
        h3("Help and image buttons"),
        variants([("Help", _help_dlg, "A quiet icon button with the help icon, at most one per window. It opens help for what is on screen and sits in the corner opposite the buttons that close the view. No text introduces it."),
                  ("Image", f'<div class="row"><button class="x-imgbtn" {T}><i class="x-pic"></i>Comfortable</button><button class="x-imgbtn" {T}><i class="x-pic x-dense"></i>Compact</button></div>', f"A picture that acts, such as a preview of a row density. It has {tok('--s3')} of padding round the picture, no edge at rest, and its label below.")], n=2)),
    sec("sizes", "Sizes",
        variants([(f"Small, {tok('--size-control-sm')}", _b("Start session", "primary sm"), "Toolbars, table rows, popovers."),
                  (f"Default, {tok('--size-control')}", _b("Start session", "primary"), "Everywhere else."),
                  (f"Large, {tok('--size-control-lg')}", _b("Start session", "primary lg"), "The single main action of a page, such as the end of a long form.")], n=3),
        p("Buttons side by side share one height. Large is for a button that stands alone. An icon button is as wide as it is high.")),
    sec("states", "States",
        p("A button takes rest, hover, focus, pressed and disabled from " + link("interaction") + ". Loading is its own: the label stays, the icon hides, a bar runs along the bottom edge, and further presses do nothing until the action ends."),
        variants([("Rest", _b("Start session", "primary"), ""),
                  ("Hover", _b("Start session", "primary is-hover"), ""),
                  ("Focus", _b("Start session", "primary is-focus"), ""),
                  ("Pressed", _b("Start session", "primary is-pressed"), ""),
                  ("Loading", _b("Start session", "primary loading x-frozen", extra='aria-busy="true"'), ""),
                  ("Disabled", _b("Start session", "primary is-off", extra='aria-disabled="true"'), "")], n=6)),
    sec("behaviour", "Behaviour",
        table(["Input", "What happens"], [
            ["Click, or Enter or Space when it has focus", "The action runs once, when the press is released over the button; sliding off before releasing cancels it."],
            ["Return in a form or a dialog", "The primary button is pressed."],
            ["A press while it is loading", "Further presses are ignored until the action finishes."],
            ["Click the right part of a split button", "Its menu opens below it: see " + link("menu") + "."]])),
    sec("practices", "Best practices",
        bp(("Take the label's words from " + link("writing") + ".", "Its Actions and Ellipsis sections set how a button names what it does."),
           ("Use one primary button per area.", "An area is a form, a dialog, a page header or a panel. Every other button in it is secondary or quiet."),
           ("Put the primary button last.", "In a row of buttons the primary one sits at the right end; in a form, after the last field."),
           ("Keep Return on the safe choice.", "When the action most people take next destroys data, the danger button stands beside a primary button for the safe choice, such as \"Cancel\"."),
           ("Show which button matters by its variant.", "Size never ranks buttons: two buttons in a row share one height, and the primary variant marks the main one."),
           ("Keep the label on one line.", "A label never wraps or is cut off. Content too long for a button belongs in a card or a row."),
           ("Fit the button to its label.", "A button is as wide as its label and padding. It fills its column only in a narrow one, such as a popover."),
           ("Put add and remove buttons next to what they change.", "Quiet icon buttons in a list's header or under a table, never in the top bar."),
           ("Gather many icon buttons into a toolbar.", "Three or four can stand alone; more belong in one toolbar, all of one variant."),
           ("Give a button over a picture a fill.", "A quiet or secondary button loses its edge on a busy picture; use a primary button there, or set the button on a surface."),
           ("Keep secondary buttons away from tokens.", "A small secondary button beside the tokens in a field reads as one more token; a quiet button does not."),
           ("Keep a button enabled when you can.", "If an action cannot run yet, say why next to it, or let it run and show the error. A disabled button gives no reason."))),
    sec("examples", "Do and don't",
        dd(("do", _row(_b("Cancel", "quiet"), _b("Start session", "primary")), "The label says what happens."),
           ("dont", _row(_b("No", "quiet"), _b("OK", "primary")), "\"OK\" does not say what will happen.")),
        dd(("do", _row(_b("Delete", "danger"), _b("Cancel", "primary")), "Return keeps the session; deleting takes a click on the danger button."),
           ("dont", _row(_b("Cancel", "quiet"), _b("Delete", "primary")), "The destructive action has the primary look, so Return deletes the session.")),
        dd(("do", _row(_b("Save draft"), _b("Start session", "primary")), "The variant marks the main action, and both buttons share one height."),
           ("dont", _row(_b("Save draft", "secondary sm"), _b("Start session", "primary lg")), "Mixed heights in one row read as a mistake.")),
        dd(("do", _b("Add agent", ic="plus"), "One icon, before the label."),
           ("dont", f'<button class="c-btn secondary" {T}>{icon("plus")}Add agent{icon("run")}</button>', "A second icon gives the button a second meaning.")),
        dd(("do", _row(_tog("Wrap lines", False), _tog("Wrap lines", True)), "The label stays the same; the accent edge and label show that it is on."),
           ("dont", _row(_tog("Wrap lines", False), _tog("Unwrap lines", True)), "When the label changes, people cannot tell whether it names the state or the action."))),
    sec("specs", "Specs",
        specs([("Height: small, default, large", "--size-control-sm, --size-control, --size-control-lg"),
               ("Icon button: small, default", "--size-control-sm, --size-control", f"{tok('--size-control-sm', '--size-control')}, square"),
               ("Side padding: small, default, large", "--s3, --s4, --s5"),
               ("Icon size", "--size-icon"), ("Icon to label", "--s2"),
               ("Between buttons in a row", "--s2"), ("Space to other content: with an edge, quiet", "--s3, --s5"), ("Split button: between its parts", "--line-2"),
               ("Connected group: shared edge", "--line"),
               ("Image button: padding round the picture", "--s3"),
               ("Corner", "--cut-s", f"{tok('--cut-s')} cut, top left and bottom right; a group or split button cuts only its outer corners"),
               ("Label: small, default, large", "--type-caption, --type-body, --type-reading"),
               ("Label weight: others; primary and danger", "--weight-label, --weight-label-em"),
               ("Primary: fill, label", "--accent, --on-accent"),
               ("Secondary: fill, edge, label", "--surface, --rule-strong, --text"),
               ("Quiet: label", "--text", f"{tok('--text')}; no fill or edge at rest"),
               ("Danger: fill, edge and label", "--surface, --line-2, --danger", f"{tok('--surface')}; a {tok('--line-2')} edge and the label in {tok('--danger')}"),
               ("Toggle on: fill, edge, label", "--accent-subtle, --line-2, --accent, --accent-strong", f"{tok('--accent-subtle')}; a {tok('--line-2')} {tok('--accent')} edge; {tok('--accent-strong')}"),
               ("Hover and pressed layers", "--state-hover, --state-pressed", f"the label colour at {tok('--state-hover')} and {tok('--state-pressed')}; a primary button darkens with black at {tok('--state-pressed')}"),
               ("Disabled: fill, label", "--disabled-fill, --disabled-text", f"the text colour at {tok('--state-disabled-fill')} and {tok('--state-disabled')}"),
               ("Elevation", "--depth-flat", "flat at rest and on hover"),
               ("Loading bar", "--line-2, --d-loop", f"{tok('--line-2')} high, in the label colour, one pass every {tok('--d-loop')}"),
               ("State change", "--d-state, --ease-effects", f"{tok('--d-state')}, effects curve")])),
    sec("access", "Accessibility",
        bp(("Make a button a <code class='code'>&lt;button&gt;</code> element.", "Tab reaches it, and Enter and Space press it. A styled link or div gets none of this."),
           ("Use the visible label as the name.", "Screen readers and voice control use the words people see. A name may add context after the label."),
           ("Give an icon-only button an <code class='code'>aria-label</code>.", "It follows the naming rule on " + link("accessibility") + "."),
           ("Set <code class='code'>aria-pressed</code> on a toggle.", "It is true or false, so the state is read out as well as seen."),
           ("Announce the wait and its end.", "A loading button has <code class='code'>aria-busy=\"true\"</code>, and a polite live region says what is happening, then the result: \"Starting session\", then \"Session 41 started\"."),
           ("Build a split button from two buttons.", "Tab reaches the main part, then the menu part. The menu part has <code class='code'>aria-haspopup=\"menu\"</code>, <code class='code'>aria-expanded</code> and a name: \"More ways to start a session\"."),
           ("Give a connected group a single tab stop.", "For one choice it is a <code class='code'>radiogroup</code> of <code class='code'>radio</code> buttons: Tab enters at the chosen segment and the arrow keys move and choose. For several, each segment keeps <code class='code'>aria-pressed</code> and the arrow keys move between them."))),
])

# ---------- Link ----------
_ext = f'<a class="x-sa x-ext" href="#link" {T}>ask-kit on GitHub{icon("ext")}<span class="vh"> (opens in a new tab)</span></a>'

page("link", "components", "Link",
     "A link goes to another page, or to another place on the same page. It is text with a line under it, inside a sentence or on a line of its own.",
     group="Actions", built_from=["text-styles", "interaction", "colour", "icons"],
     hero=('<div class="x-col">'
           '<p class="x-read">Fleet ds-guide finished 14 of 16 tasks. The other 2 are waiting for <a href="#link">reviewer</a>, and their notes are in the <a href="#link">review log</a>.</p>'
           f'<div class="row x-gap-l"><a class="x-sa" href="#link">View all 32 sessions</a><a class="x-sa x-ext" href="#link">ask-kit on GitHub{icon("ext")}<span class="vh"> (opens in a new tab)</span></a></div></div>'),
     thumb=f'<span class="x-read">Notes are in the <a {T}>review log</a>.</span>',
     summary="Goes to another page or another place on the page.",
     sections=[
    sec("usage", "Usage",
        usage(["Going to another page of the app.", "Going to a place on the same page, such as a section.", "Opening another site."],
              ["Running an action: " + link("button") + ".", "Moving between the main pages of the app: " + link("nav-item") + ".", "Switching between views of one thing: " + link("tabs") + "."])),
    sec("anatomy", "Anatomy",
        _anat(f'<div class="x-col x-gap-xl x-anat-link"><span class="x-pos"><a href="#link" {T}><span data-n="1" data-at="t">review log for ds-guide</span></a><i class="x-uline" data-n="2" data-at="r"></i></span>'
             f'<a class="x-ext" href="#link" {T}>ask-kit on GitHub<span class="x-ic" data-n="3" data-at="r">{icon("ext")}</span></a></div>',
             ["Text: names the place the link goes.", f"<span>Line: {tok('--line')} of <code class=code>--accent</code> under the text, {tok('--line-2')} on hover.</span>", "Icon, only on a link to another site: after the text."])),
    sec("variants", "Variants",
        variants([("Inline", f'<span class="x-read">Notes are in the <a href="#link" {T}>review log</a>.</span>', "Inside a sentence, at the size and weight of the sentence. It wraps with the sentence."),
                  ("Standalone", f'<a class="x-sa" href="#link" {T}>View all 32 sessions</a>', "On a line of its own after the content it leads on from. Its line and its weight tell it from a quiet button."),
                  ("External", _ext, "Opens another site in a new tab. The icon follows the text.")], n=3)),
    sec("states", "States",
        p("A link takes hover, focus and pressed from " + link("interaction") + ". On hover the text turns <code class=code>--accent-strong</code> and the line thickens; pressed adds the pressed layer behind the text. A visited link looks the same as one not yet visited."),
        variants([("Rest", f'<a class="x-sa" href="#link" {T}>View all 32 sessions</a>', ""),
                  ("Hover", f'<a class="x-sa x-hover" href="#link" {T}>View all 32 sessions</a>', ""),
                  ("Focus", f'<a class="x-sa x-focus" href="#link" {T}>View all 32 sessions</a>', ""),
                  ("Pressed", f'<a class="x-sa x-press" href="#link" {T}>View all 32 sessions</a>', "")], n=4)),
    sec("behaviour", "Behaviour",
        table(["Input", "What happens"], [
            ["Click, or Enter when it has focus", "The page it names opens in the same window. A link to a place on the page scrolls there and moves focus to it."],
            ["Click a link to another site", "The site opens in a new tab, and the app stays where it was."],
            ["Space when it has focus", "Nothing happens to the link; Space scrolls the page."]]),
        p("Another site is never shown inside a page of the app. The words of a link, and the text around it, can be selected and copied like any text.")),
    sec("practices", "Best practices",
        bp(("Name the place the link goes.", "\"Review log for ds-guide\" says what opens. The wording rules are on " + link("writing") + "."),
           ("Never let a link start, save or delete anything.", "People expect a link to move them and leave their data as it was; an action is a " + link("button") + "."),
           ("Keep the line under every link.", "The text keeps the colour of the words around it, so the line is what marks it as a link."),
           ("Underline the words that name the place.", "Two to five words, inside the sentence. A whole sentence under a line is hard to read and does not say where it goes."),
           ("Mark a link that opens another site.", "The external icon after the text tells people they are leaving the app."),
           ("Never disable a link.", "Leave it out, or show plain text that says when it will exist: \"The review log appears when reviewer finishes.\""),
           ("Over a picture, set the link on a surface.", "A line on a busy picture is lost; on a surface it reads as on any page."),
           ("Give a standalone link a line of its own.", "Beside tokens or status labels it reads as one more label."))),
    sec("examples", "Do and don't",
        dd(("do", f'<span class="x-read">Their notes are in the <a href="#link" {T}>review log</a>.</span>', "The linked words say where the link goes."),
           ("dont", f'<span class="x-read">Their notes are in the review log. <a href="#link" {T}>Click here</a>.</span>', "\"Click here\" says nothing about the place it opens.")),
        dd(("do", _row(f'<a class="x-sa" href="#link" {T}>Open log</a>', _b("Delete", "danger sm")), "The link opens a page; deleting is a button."),
           ("dont", _row(f'<a class="x-sa" href="#link" {T}>Open log</a>', f'<a class="x-sa" href="#link" {T}>Delete</a>'), "A link that deletes data looks as if it only opens a page.")),
        dd(("do", f'<span class="x-read">Reviewer found 2 problems. See the <a href="#link" {T}>review of merge request 812</a> before merging.</span>', "The linked words name the page."),
           ("dont", f'<span class="x-read"><a href="#link" {T}>Reviewer found 2 problems, so see the review before merging.</a></span>', "A whole sentence under a line is hard to read and hides where it goes.")),
        dd(("do", f'<span class="x-read">Notify me when a fleet needs an answer. <a href="#link" {T}>Settings</a></span>', "One link takes people straight to the setting."),
           ("dont", '<span class="x-read">Notify me when a fleet needs an answer. Go to Settings, then Notifications.</span>', "Directions in the text leave people to find the way themselves."))),
    sec("specs", "Specs",
        specs([("Text colour", "--text", f"inherits the text around it, normally {tok('--text')}"),
               ("Line: width, colour", "--line, --accent"),
               ("Line on hover", "--line-2"),
               ("Line below the text", "--link-offset", f"{tok('--link-offset')}, so it follows the text size"),
               ("Hover and pressed: text", "--accent-strong"),
               ("Pressed layer", "--state-pressed", f"the text colour at {tok('--state-pressed')}"),
               ("Standalone: weight", "--weight-label"),
               ("External icon", "--size-icon"),
               ("Text to icon", "--s2"),
               ("Space round a standalone link", "--s3"),
               ("Standalone link in a list: height", "--size-control-sm", f"{tok('--size-control-sm')} at least"),
               ("State change", "--d-state, --ease-effects", f"{tok('--d-state')}, effects curve")])),
    sec("access", "Accessibility",
        bp(("Make a link an <code class='code'>&lt;a href&gt;</code> element.", "Tab reaches it where it sits in the text, and Enter follows it."),
           ("Keep the link's words in its name.", "An <code class='code'>aria-label</code> may add words after them, so voice control still finds the link by what people see. The naming rules are on " + link("accessibility") + "."),
           ("Say in hidden text that a link opens a new tab.", "The external icon carries the words \"opens in a new tab\" for screen readers."))),
])

# ---------- Menu ----------
_MI = 'role="menuitem" tabindex="-1"'
_menu_hero = ('<div class="x-menu-stage"><div class="c-surface x-pad-list x-w3 x-menu-row">'
              f'<div class="c-line"><span class="x-k">Project</span><b>temet-work</b>{_st("running", "Running")}'
              '<span class="x-menu-anchor">'
              f'<button class="c-btn quiet icon sm" data-menu-trigger aria-haspopup="menu" aria-expanded="true" aria-controls="mn-hero" aria-label="More actions for temet-work">{icon("more")}</button>'
              + _menu(_mi("Start session", attrs=_MI), _mi("Rename…", "F2", attrs=_MI), _mi("Copy path", "Ctrl+Alt+C", attrs=_MI),
                      _mi("Archive", attrs=_MI), _SEP, _mi("Delete…", cls="danger", attrs=_MI),
                      attrs='role="menu" id="mn-hero" aria-label="Actions for temet-work"', cls="x-pop")
              + '</span></div>' + _line("Last session", "Today, 14:05") + _line("Sessions", "12") + '</div></div>')


def _ck(label, on, radio=False):
    i = icon("check", "on") if on else '<span class="x-sp"></span>'
    role = "menuitemradio" if radio else "menuitemcheckbox"
    return f'<button class="c-mi" {T} role="{role}" aria-checked="{"true" if on else "false"}">{i}<span>{label}</span></button>'


_sub = ('<div class="x-menu-sub">' + _menu(_mi("Rename…"), _mi("Sort sessions by", cls="is-focus", end=icon("tri-right", "x-end")), _mi("Archive"))
        + _menu(_ck("Name", False, True), _ck("Last active", True, True), _ck("Cost", False, True), cls="x-sub") + "</div>")
_menu_btn = (f'<div class="x-menu-static"><button class="c-btn secondary" {T} aria-haspopup="menu" aria-expanded="true">Add agent{icon("tri-down")}</button>'
             + _menu(_mi("Planner"), _mi("Worker"), _mi("Reviewer")) + "</div>")

page("menu", "components", "Menu",
     "A menu is a list of actions or choices that opens from a button, or from a right click on a row. It holds what is used less often than the buttons beside it.",
     group="Actions", built_from=["surface", "text-styles", "divider", "interaction", "elevation", "icons"],
     hero=_menu_hero,
     thumb=_menu(_mi("Rename…", "F2"), _mi("Copy path"), _SEP, _mi("Delete…", cls="danger")),
     summary="A list of actions or choices that opens from a button.",
     sections=[
    sec("usage", "Usage",
        usage(["Three or more actions on one thing, used less often than the buttons beside them.", "Row actions in a table, behind a More button.",
               "A button that lists what it can add: planner, worker or reviewer.", "Choosing how a list is sorted or what it shows."],
              ["One or two actions: show each as a " + link("button") + ".", "A value kept in a form: " + link("select") + ".",
               "The main pages of the app: " + link("nav-item") + ".", "Cut, copy and paste in a text field: the browser's own menu, never a copy of it."])),
    sec("anatomy", "Anatomy",
        _anat(f'<div class="x-menu-static"><button class="c-btn secondary" {T} data-n="1" data-at="t" aria-expanded="true">Add agent{icon("tri-down")}</button>'
              '<div class="c-menu" data-n="2" data-at="b">'
              f'<button class="c-mi" {T} data-n="3" data-at="l"><span>Planner</span></button>'
              f'<button class="c-mi" {T}><span>Worker</span><kbd data-n="4" data-at="t">Ctrl+Alt+W</kbd></button>'
              f'<button class="c-mi" {T}><span>Reviewer</span></button>'
              '<div class="c-sep" data-n="5" data-at="r"></div>'
              f'<button class="c-mi danger" {T} data-n="6" data-at="l"><span>Remove all agents…</span></button></div></div>',
              ["Trigger: a button named for what the menu holds, or an icon button named for whose actions they are.",
               f"Container: a raised surface of the menu material, cut at {tok('--cut-m')}.",
               "Item: worded like a button.", "Shortcut, optional, at the end of the item. Which keys are free is set on " + link("accessibility") + ".",
               "Divider: sets a group apart, such as the danger items.", "Danger item: last, after a divider."])),
    sec("variants", "Variants",
        variants([("Actions", _menu(_mi("Rename…", "F2"), _mi("Copy path"), _mi("Archive")), "Text items, with their shortcuts at the end."),
                  ("With icons", _menu(_mi("Start session", ic="play"), _mi("Open log", ic="file"), _mi("Edit settings…", ic="sliders")), "Every item has an icon, or none does. Icons only where they help people find an item."),
                  ("Context menu", _menu(_mi("Open log"), _mi("Copy ID"), _SEP, _mi("Stop", cls="danger")), "Opens on a right click on a row or another object: a few likely actions, the likeliest first, in at most three groups, each also found elsewhere, with no shortcuts.")], n=3),
        variants([("One choice", _menu(_ck("Name", False, True), _ck("Last active", True, True), _ck("Cost", False, True)), "One item carries a check. Choosing another moves the check and closes the menu."),
                  ("Several choices", _menu(_ck("Show types", True), _ck("Show lint", True), _ck("Show tests", False), _SEP, _mi("Show all checks")), "Each item turns on and off, and the menu stays open so people can change several. The last item turns them all back on.")], n=2),
        variants([("Submenu", _sub, "An item with the right-pointing triangle opens a second menu beside it. One level only."),
                  ("Menu button", _menu_btn, "A text button with the down-pointing triangle after its label; neither triangle ever turns.")], n=2)),
    sec("states", "States",
        p("Items take hover, focus, pressed and disabled from " + link("interaction") + ", with one exception: an unavailable item still takes focus, so the arrow keys stop on it and people learn it exists. While its menu is open, the trigger shows the pressed layer."),
        variants([("Trigger, open", f'<div class="x-menu-static"><button class="c-btn quiet icon" {T} aria-expanded="true" aria-label="More actions for temet-work">{icon("more")}</button>' + _menu(_mi("Rename…"), _mi("Copy path")) + "</div>", ""),
                  ("Item with focus", _menu(_mi("Rename…"), _mi("Copy path", cls="is-focus"), _mi("Archive")), ""),
                  ("Unavailable item", _menu(_mi("Rename…"), _mi("Copy path"), _mi("Archive", cls="is-off", attrs=f'{T} aria-disabled="true"')), "")], n=3)),
    sec("behaviour", "Behaviour",
        p("The menu opens below its trigger, lined up with the trigger's start edge; from the end part of a split button it lines up with the split button's end. It moves above the trigger when there is no room below, and sideways when it would be cut off. A context menu that opens above its row lists its items in reverse, so the first stays next to the pointer. The menu sits on the raised level of " + link("elevation") + " and closes the way every popout does: see " + link("opening-closing") + "."),
        table(["Input", "What happens"], [
            ["Click the trigger, or Enter, Space or Down arrow on it", "The menu opens and focus moves to the first item."],
            ["Up arrow on the trigger", "The menu opens and focus moves to the last item."],
            ["Up and Down arrows", "Focus moves to the item above or below, and wraps at the ends."],
            ["Home and End", "Focus moves to the first or last item."],
            ["A letter", "Focus moves to the next item that starts with it."],
            ["Right arrow on an item with a submenu", "The submenu opens and focus moves into it. Left arrow closes it."],
            ["Click an item, or Enter or Space on it", "The action runs, the menu closes and focus returns to the trigger."],
            ["Click an item in a several-choice menu", "Its check turns on or off, and the menu stays open."],
            ["Tab", "The menu closes without running anything, and focus moves on."],
            ["Right click, Shift+F10 or the Menu key on a row", "The row's context menu opens."]])),
    sec("practices", "Best practices",
        bp(("Word items as you would word buttons.", "An item keeps its words when it moves out of the menu to a button, and standard commands keep their usual words: Undo, Cut, Copy, Paste, Delete, Select all. The rules are on " + link("writing") + "."),
           ("Keep the main actions out of the menu.", "The actions people use most stay in view as buttons. A menu holds the rest."),
           ("Put danger items last, after a divider.", "The pointer and the arrow keys reach the safe items first, and the divider marks where the danger starts."),
           ("Group related items, and put the most used first.", "Copy path stays beside Rename… even when it is used less. Actions and settings go in separate groups."),
           ("Keep the order fixed.", "Items never move because they were used recently; people find them by position."),
           ("Keep a menu short.", "Split a long one with dividers or a submenu. Only a list of things people made, such as projects, may run long: it scrolls inside the menu with its scroll bar in view, and never runs past the window."),
           ("Use submenus sparingly, one level deep.", "A submenu holds three to five items, and the item that opens it is never unavailable; a longer list gets a menu button of its own. Three or more items that share a word, such as Sort by, become a submenu; items are never indented to look like one."),
           ("Show a setting as an item with a check.", "Its label stays the same whether it is on or off."),
           ("Show unavailable items, and keep the trigger available.", "The item stays in place, dimmed, and the trigger still opens, so people can see what the menu holds. A context menu leaves such items out."),
           ("Run a menu command at once.", "Only an item that destroys data asks first: see " + link("popover-dialog") + "."),
           ("Leave a menu without a title.", "Its trigger names it. Add a title only when the scope is otherwise unclear."),
           ("Give shortcuts only to frequent commands.", "A shortcut is Ctrl, or Ctrl and Shift, with a letter from the command's name, shown at the end of its item. Items in a submenu and items whose words change have none; which keys are free is set on " + link("accessibility") + "."),
           ("Offer a modifier-key variant only as a second route.", "Holding Shift may turn Archive into Archive all projects, which also has an item of its own."))),
    sec("examples", "Do and don't",
        dd(("do", _menu(_mi("Rename…"), _mi("Copy path"), _mi("Archive"), _SEP, _mi("Delete…", cls="danger")), "The danger item is last, after a divider."),
           ("dont", _menu(_mi("Rename…"), _mi("Delete…", cls="danger"), _mi("Copy path"), _mi("Archive")), "Delete sits between safe items, one arrow press from Rename.")),
        dd(("do", _row(_b("Rename…", "secondary sm"), _b("Copy path", "secondary sm")), "Two actions stay in view as two buttons."),
           ("dont", f'<div class="x-menu-static"><button class="c-btn quiet icon sm" {T} aria-expanded="true" aria-label="More actions for temet-work">{icon("more")}</button>' + _menu(_mi("Rename…"), _mi("Copy path")) + '</div>', "A menu hides two actions behind an extra click.")),
        dd(("do", _menu(_ck("Show idle sessions", True), _mi("Refresh sessions")), "A setting in a menu is an item with a check."),
           ("dont", _menu(f'<div class="c-mi">{_sw("Show idle sessions", True)}</div>', _mi("Refresh sessions")), "A switch inside an item puts a control in a control, with two places to click."))),
    sec("specs", "Specs",
        specs([("Width: minimum, maximum", "--size-menu-min, --size-popover"), ("Item height", "--size-menu-item"),
               ("Container padding", "--s1"), ("Item side padding", "--s2"),
               ("Icon and gap", "--size-icon, --s2"),
               ("Gap below the trigger", "--s1"),
               ("Container: fill, edge, corner", "--material-menu, --rule-strong, --cut-m", f"the thick menu material, {tok('--line')} {tok('--rule-strong')}, {tok('--cut-m')} cut"),
               ("Container shadow", "--depth-raised", "raised level"),
               ("Item: hover, focus, pressed", "--state-hover, --state-focus, --state-pressed", f"text colour at {tok('--state-hover')}; {tok('--state-focus')} with the focus ring inside the item; {tok('--state-pressed')}"),
               ("Item corner", "--cut-s"),
               ("Item text", "--type-body, --weight-text"),
               ("Shortcut", "--type-caption, --face-code, --text-muted"),
               ("Danger item", "--danger"),
               ("Unavailable item", "--disabled-text", f"the text colour at {tok('--state-disabled')}"),
               ("Divider", "--line, --rule", f"{tok('--line')} {tok('--rule')}, {tok('--s1')} above and below"),
               ("Check", "--accent"),
               ("Submenu and menu button triangles", "--size-icon"),
               ("Opening", "--d-small, --ease-out", f"a {tok('--d-small')} fade on the entering curve; none with reduced motion")])),
    sec("access", "Accessibility",
        bp(("Tell people the trigger opens a menu.", "It has <code class='code'>aria-haspopup=\"menu\"</code> and <code class='code'>aria-expanded</code>, which changes as the menu opens and closes."),
           ("Give the menu and its items their roles.", "<code class='code'>role=\"menu\"</code> on the container, <code class='code'>menuitem</code> on each item and <code class='code'>separator</code> on each divider, which focus skips. Items stay out of the tab order; the arrow keys move between them."),
           ("Say whether a choice item is chosen.", "<code class='code'>menuitemradio</code> for one choice and <code class='code'>menuitemcheckbox</code> for several, with <code class='code'>aria-checked</code>; a set that is partly on is <code class='code'>mixed</code> and shows a dash."),
           ("Give an unavailable item <code class='code'>aria-disabled=\"true\"</code>.", "It stays in the arrow-key order and does nothing when chosen."),
           ("Hide item icons from screen readers.", "The item's text is its name."))),
])

# ---------- Text field ----------
_BUDGET_ERR = "Enter a number in dollars, for example 40."
_tf_hero = ('<div class="x-fields">'
            '<div class="c-field"><label class="c-label" for="tf-h1">Project name</label><input class="c-input" id="tf-h1" value="temet-work" aria-describedby="tf-h1h"><span class="c-help" id="tf-h1h">Lower case, with hyphens between words.</span></div>'
            f'<div class="c-field"><label class="c-label" for="tf-h2">Budget</label><input class="c-input err" id="tf-h2" value="forty" data-check="usd" aria-invalid="true" aria-describedby="tf-h2h tf-h2e">'
            f'<span class="c-help" id="tf-h2h" hidden>In dollars per day.</span><span class="c-err" id="tf-h2e" role="alert">{icon("stop", "sm")}{_BUDGET_ERR}</span></div>'
            '</div>')


def _ie(name, raw, shown, kind=""):
    k = f' data-ie-kind="{kind}"' if kind else ""
    return (f'<dt>{name}</dt><dd><button class="c-inline-edit x-ie-val" data-ie data-ie-name="{name}" data-ie-raw="{raw}"{k} aria-label="Edit {name.lower()}, {shown}">'
            f'<span class="x-ie-text">{shown}</span>{icon("edit", "sm")}</button></dd>')


_ie_demo = ('<div class="c-surface x-pad-list x-w3"><dl class="x-rec">'
            + _ie("Session name", "Review the ask-kit router", "Review the ask-kit router")
            + _ie("Budget", "40", "$40 per day", "usd")
            + _ie("Branch", "feature/ask-router", "feature/ask-router")
            + '</dl></div>')


def _search(ph="Search sessions", value="", cls="", clear=False, w="x-w0"):
    v = f' value="{value}"' if value else ""
    c = (f'<button class="c-btn quiet icon sm x-clear" {T} aria-label="Clear search">{icon("close", "sm")}</button>') if clear else ""
    return (f'<label class="c-search {w}">{icon("search")}<input class="c-input {cls}{" x-has-clear" if clear else ""}" type="search" {T}{v} placeholder="{ph}" aria-label="{ph}">{c}</label>')


def _tok(label):
    return f'<span class="c-token">{label}<button class="c-btn quiet icon" {T} aria-label="Remove {label}">{icon("close", "sm")}</button></span>'


_affix = ('<span class="x-affix"><span class="x-pre">$</span>'
          f'<input class="c-input x-has-pre x-has-suf" {T} value="40" inputmode="decimal" aria-label="Budget, dollars per day"><span class="x-suf">per day</span></span>')
_pw = (f'<span class="x-affix x-wf"><input class="c-input x-has-clear" type="password" {T} value="ask-kit-token" autocomplete="current-password" aria-label="Access token">'
       f'<button class="c-btn quiet sm x-clear" {T} aria-label="Show access token">Show</button></span>')
_steps = ('<span class="row x-tight">' + f'<input class="c-input x-w-num" {T} value="4" inputmode="numeric" aria-label="Workers">'
          f'<button class="c-btn secondary icon" {T} aria-label="One worker fewer">{icon("minus")}</button><button class="c-btn secondary icon" {T} aria-label="One worker more">{icon("plus")}</button></span>')
_tokens = (f'<div class="c-input tokens">{_tok("planner")}{_tok("worker 1")}{_tok("reviewer")}'
           f'<input class="x-tok-in" {T} aria-label="Add an agent"></div>')

page("text-field", "components", "Text field",
     "A text field takes a short piece of text from the keyboard: a name, a path, an amount. It has a label above it and, when needed, help text or an error below it.",
     group="Input", built_from=["surface", "text-styles", "interaction", "icons"],
     hero=_tf_hero,
     thumb=_field("Project name", _inp("temet-work"), w="x-w0"),
     summary="Takes a short piece of text, with a label above it.",
     sections=[
    sec("usage", "Usage",
        usage(["Names, paths, amounts and other short free text.", "Searching or filtering a list.", "A list of names, such as the agents of a fleet, as tokens.", "Changing one value on a record's page, in place."],
              ["Picking from a fixed list: " + link("select") + ".", "Yes or no: " + link("checkbox-radio") + ".", "A setting that applies at once: " + link("switch") + "."])),
    sec("anatomy", "Anatomy",
        _anat(f'<div class="c-field x-w1"><span class="c-label"><span data-n="1" data-at="l">Branch</span> <span class="opt" data-n="2" data-at="t">(optional)</span></span>'
              f'<input class="c-input" {T} value="feature/ask-router" data-n="3" data-at="r"><span class="c-help"><span data-n="4" data-at="l">Leave empty to use main.</span></span></div>',
              ["Label, above the field: names what to enter, on one line.", "Optional marker, after the label.",
               f"Container: a surface with a {tok('--line')} edge, cut at {tok('--cut-s')}, holding the value.", "Help text, optional: the format or the limits. An error takes its place."])),
    sec("variants", "Variants",
        p("There is one container, the field with an edge. A field with a list of options that also takes typed text is a combo box, on the " + link("select") + " page."),
        variants([("Single line", _field("Project name", _inp("temet-work"), w="x-wf"), "Most fields. Text longer than the field scrolls inside it."),
                  ("Search", _search(value="ask-router", clear=True, w="x-wf"), "A search icon at the start, which does nothing, and a clear button once there is text; at most two buttons sit at the end. The placeholder names what is searched."),
                  ("Multi-line", _field("Notes for reviewer", f'<textarea class="c-input" {T}>Check the router changes against the ask-kit tests.</textarea>', w="x-wf"), "Text longer than a line. It wraps, scrolls inside itself, and grows when people drag its corner.")], n=3),
        variants([("Amount with a unit", _field("Budget", _affix, w="x-wf"), "The unit sits inside the field, before or after the value. The field takes only numbers and shows them formatted, such as 1,200, once focus leaves."),
                  ("With a limit", f'<div class="c-field x-wf"><span class="c-label">Name</span>{_inp("Ask router review")}<div class="x-count"><span class="c-help"></span><span class="c-help num">17/40</span></div></div>', "A count of characters at the end of the help text, for a value with a hard limit."),
                  ("Secret", _field("Access token", _pw, w="x-wf"), "Dots in place of the text, and a Show button that turns them into text. It takes any characters, with no short limit on length, and with Caps Lock on the help text says so.")], n=3),
        variants([("Tokens", _field("Agents", _tokens, w="x-wf"), "Each name becomes a token with a remove button; tokens wrap onto new lines as the field fills."),
                  ("With steps", _field("Workers", _steps, help="From 1 to 8.", w="x-wf"), "A whole number with buttons that step it by one; Up and Down arrows do the same."),
                  ("With suggestions", '<div class="x-list-wrap x-wf">' + _search("Search temet-work", w="x-wf", cls="is-focus") + _menu(_mi("riski"), _mi("herdr"), _SEP, _mi("Clear recent searches")) + "</div>", "Recent searches below an empty search field; results replace them as people type.")], n=3)),
    sec("sizes", "Sizes",
        p("A field is as wide as the values it takes: a budget is narrow, a path is wide. Fields in a form line up on their start edge; the space between them is the " + link("form") + "'s."),
        variants([(f"Small, {tok('--size-control-sm')}", _search("Filter rows", cls="sm"), "Toolbars and table filters, beside small buttons."),
                  (f"Default, {tok('--size-control')}", _field("Project name", _inp("temet-work"), w="x-w0"), "Forms and everywhere else.")], n=2)),
    sec("states", "States",
        p("Hover, focus and disabled come from " + link("interaction") + ". The field adds its own: empty, filled, error and read only. An error has a <code class=code>--danger</code> edge and a message in place of the help text, worded by " + link("writing") + ". A read-only field has no fill and a fainter edge, and stays selectable and in the tab order."),
        variants([("Empty", _field("Budget", _inp("", ph="for example, 40"), w="x-wf"), ""),
                  ("Filled", _field("Budget", _inp("40"), w="x-wf"), ""),
                  ("Focus", _field("Budget", _inp("40", cls="is-focus"), w="x-wf"), "")], n=3),
        variants([("Error", _field("Budget", _inp("forty", cls="err"), err=_BUDGET_ERR, w="x-wf"), ""),
                  ("Read only", _field("Project", _inp("temet-work", cls="is-readonly", extra="readonly"), note="(read only)", w="x-wf"), ""),
                  ("Disabled", _field("Budget", _inp("40", extra="disabled"), w="x-wf"), "")], n=3)),
    sec("behaviour", "Behaviour",
        table(["Input", "What happens"], [
            ["Typing past the end of a single-line field", "The text scrolls sideways; the field keeps its width."],
            ["Typing in a multi-line field", "The text wraps and the field scrolls inside itself. It never grows on its own."],
            ["Focus leaves the field", "The value is checked, and an error shows under the field if it fails."],
            ["Typing a new name, such as a fleet's", "The value is checked as people type, against the rules in the help text."],
            ["Enter in a single-line field", "The form it belongs to is sent: see " + link("form") + "."],
            ["Comma, or Enter, in a token field", "The typed name becomes a token. Suggestions for it appear once typing pauses."],
            ["Backspace after the last token", "The token is selected; a second Backspace removes it."],
            ["Left and Right arrows in a token field", "Focus moves from token to token; Delete removes the one with focus."],
            ["Right click on a token", "A context " + link("menu") + " offers Edit and Remove."],
            ["Up and Down arrows in a field with steps", "The number goes up or down by one; holding a step button repeats it."],
            ["Enter in a search field", "The search runs and the text is selected, so the next search can be typed over it."],
            ["Escape in a search field", "The suggestions close and focus stays in the field."]]),
        p("Help text stays in view whether or not the field has focus. Search results update as people type when the list is already loaded, and on Enter when the search runs on a server; the closest matches come first. On a page that is for searching, the field has focus when the page opens. When a form is sent, every field is checked and focus goes to the first field in error."),
        h3("Inline edit"),
        p("On a record's own page, a value people change now and then is shown as text, with a faint edit icon after it. On hover it takes the hover layer. A click turns it into a field with the value selected and the text in the same place. Enter saves, Escape puts the old value back, and moving focus away saves. A value that fails its check keeps the field open with its error."),
        stage(_ie_demo, "center x-mt3"),
        cap("Session 41: its name, budget and branch, each edited in place.")),
    sec("practices", "Best practices",
        bp(("Put a label above every field but a search field.", "A placeholder disappears as soon as someone types. A search field is named by its placeholder and an <code class='code'>aria-label</code>."),
           ("Keep a label to one short line.", "A label that wraps pushes its field out of line with the fields beside it."),
           ("Mark the optional fields.", "Most fields in a form are needed, so only the few that are not carry \"(optional)\" after the label."),
           ("Give the format before the error.", "Help text such as \"In dollars per day\" saves a round trip through an error."),
           ("Check a value when focus leaves the field.", "Checking on every key press shows an error before the person has finished typing."),
           ("Size the field to its value.", "The width hints at the length expected; no field spans a wide window."),
           ("Fill in what the app already knows.", "The project comes from the open workspace and the branch from the repository."),
           ("Let people paste.", "Paste works in every field, secret fields too: password managers rely on it."))),
    sec("examples", "Do and don't",
        dd(("do", _field("Project name", _inp("temet-work"), w="x-w1"), "The label above still names the field once it holds a value."),
           ("dont", f'<div class="x-w1">{_inp("temet-work")}</div>', "With the placeholder gone, nothing says what the field holds.")),
        dd(("do", _field("Budget", _inp("forty", cls="err"), err=_BUDGET_ERR, w="x-w1"), "The error says what is wrong and how to fix it."),
           ("dont", _field("Budget", _inp("forty", cls="err"), err="Invalid input.", w="x-w1"), "\"Invalid input\" leaves the person to guess what is wanted.")),
        dd(("do", _field("Budget", _affix, w="x-w-sm"), "The field is as narrow as the amount it takes."),
           ("dont", _field("Budget", _affix, w="x-wf"), "A field as wide as the panel suggests a long answer."))),
    sec("specs", "Specs",
        specs([("Height: small, default", "--size-control-sm, --size-control"),
               ("Multi-line: minimum height", "--size-textarea"),
               ("Side padding", "--s3"),
               ("Edge: rest, hover", "--rule-strong, --text-muted", f"{tok('--line')}, {tok('--rule-strong')}, {tok('--text-muted')}"),
               ("Fill", "--surface"),
               ("Corner", "--cut-s", f"{tok('--cut-s')} cut, top left and bottom right"),
               ("Value: default, small", "--type-body, --type-label"),
               ("Placeholder", "--text-faint"),
               ("Label", "--type-label, --weight-label"),
               ("Label to field, field to help", "--s1"),
               ("Help and error text", "--type-caption"),
               ("Error: edge, text, weight", "--danger, --danger, --weight-label"),
               ("Read only: fill, edge", "--rule", f"no fill; {tok('--line')} {tok('--rule')}"),
               ("Disabled: fill, text, edge", "--disabled-fill, --disabled-text, --rule", f"the text colour at {tok('--state-disabled-fill')} and {tok('--state-disabled')}; {tok('--line')} {tok('--rule')}"),
               ("Icon inside the field: size, inset", "--size-icon, --s2", f"{tok('--size-icon')}, nothing larger; {tok('--s2')} from the start"),
               ("Unit and count", "--text-muted"),
               ("Token: height, side padding", "--size-control-sm - --s2, --s2", f"{tok('--size-control-sm - --s2')}, {tok('--s2')}"),
               ("Token: edge, corner, gap", "--rule-strong, --cut-s, --s1"),
               ("Inline edit: hover, icon", "--state-hover, --text-faint", f"text colour at {tok('--state-hover')}, {tok('--text-faint')}")])),
    sec("access", "Accessibility",
        bp(("Give every field a label element.", "The <code class='code'>&lt;label for&gt;</code> names the field. A unit is part of the name: \"Budget, dollars per day\"."),
           ("Tie help and error text to the field.", "<code class='code'>aria-describedby</code> points at the help text, then the error. A field in error has <code class='code'>aria-invalid=\"true\"</code>, and an error that appears after someone leaves the field is announced: see " + link("accessibility") + "."),
           ("Set <code class='code'>required</code> on a field that must be filled.", "Screen readers say so, though on screen only the optional fields are marked."),
           ("Set <code class='code'>type</code>, <code class='code'>inputmode</code> and <code class='code'>autocomplete</code> to match the value.", "Number, url, email, password or search, so the right keys and saved values are offered."),
           ("Keep read-only fields in the tab order.", "Tab skips disabled fields and stops on read-only ones, whose value can still be selected and copied."),
           ("Put a search field in a search landmark.", "<code class='code'>role=\"search\"</code> wraps it. Its suggestions are a listbox that the field points at with <code class='code'>aria-expanded</code> and <code class='code'>aria-activedescendant</code>, and the number of results is announced."),
           ("Name each token's remove button for its token.", "\"Remove planner\". The arrow keys move between tokens."),
           ("Announce a character count near the limit.", "It sits in a polite live region and speaks only then: \"3 characters left\"."),
           ("Make an inline-edit value a button.", "Its name says what it edits and its value: \"Edit daily budget, $40 per day\". Enter opens the field."))),
])

# ---------- Checkbox and radio ----------
_cr_hero = ('<div class="x-pair">'
            '<fieldset class="x-group"><legend>Checks to run</legend>'
            '<label class="c-choice"><input type="checkbox" class="c-check" checked>Types</label>'
            '<label class="c-choice"><input type="checkbox" class="c-check" checked>Lint</label>'
            '<label class="c-choice"><input type="checkbox" class="c-check">Tests</label></fieldset>'
            '<fieldset class="x-group"><legend>Model for worker 1</legend>'
            '<label class="c-choice"><input type="radio" class="c-radio" name="cr-hero">haiku</label>'
            '<label class="c-choice"><input type="radio" class="c-radio" name="cr-hero" checked>sonnet</label>'
            '<label class="c-choice"><input type="radio" class="c-radio" name="cr-hero">opus</label></fieldset></div>')


def _rowbox(n, on):
    return _chk("", on, extra=f'aria-label="Select session {n}"')


def _grp(legend, *items, err=""):
    e = f'<span class="c-err x-grp-err">{icon("stop", "sm")}{err}</span>' if err else ""
    return f'<div class="x-group"><span class="x-legend">{legend}</span>' + "".join(items) + e + "</div>"


page("checkbox-radio", "components", "Checkbox and radio",
     "A checkbox turns one option on or off, and a set of them picks any number from a list. Radios pick exactly one option from a short list.",
     group="Input", built_from=["surface", "text-styles", "interaction", "motion"],
     hero=_cr_hero,
     thumb=_grp("Checks to run", _chk("Types", True), _chk("Tests")) + _grp("Model", _chk("sonnet", True, "radio"), _chk("haiku", False, "radio")),
     summary="Picks options from a list: any number, or exactly one.",
     sections=[
    sec("usage", "Usage",
        usage(["Checkbox: one option that is on or off, saved with the form.", "Checkboxes: any number of options from a list.", "Radios: exactly one option from two to five.",
               "Radios: a two-way choice one checkbox cannot name, such as comfortable or compact rows."],
              ["A setting that applies the moment it changes: " + link("switch") + ".", "One option from six or more: " + link("select") + ".", "More than ten options to tick: a list with a filter, see " + link("data-table") + ".", "Running an action: " + link("button") + ".", "Toolbars: a toggle " + link("button") + "."])),
    sec("anatomy", "Anatomy",
        _anat(f'<div class="x-pair"><div class="x-group"><span class="x-legend" data-n="1" data-at="t">Checks to run</span>'
              f'<label class="c-choice"><input type="checkbox" class="c-check" {T} checked data-n="2" data-at="l"><span data-n="3" data-at="r">Types</span></label>'
              + _chk("Lint", True) + _chk("Tests") + "</div>"
              f'<div class="x-group"><span class="x-legend">Model for worker 1</span>{_chk("haiku", False, "radio")}'
              f'<label class="c-choice"><input type="radio" class="c-radio" {T} checked data-n="4" data-at="l">sonnet</label>{_chk("opus", False, "radio")}</div></div>',
              ["Group label: the question the options answer.",
               f"Checkbox: a {tok('--size-check')} box cut at {tok('--cut-s')}, filled <code class=code>--accent</code> when on.",
               "Label: the option, in <code class=code>--text</code> whether on or off. It is clickable along with the box.",
               f"Radio: the same box cut at all four corners; when chosen, a {tok('--s1 - --line')} ring of <code class=code>--surface</code> inside its edge."])),
    sec("variants", "Variants",
        variants([("Checkboxes", _grp("Checks to run", _chk("Types", True), _chk("Lint", True), _chk("Tests")), "Any number of options, including none."),
                  ("Radios", _grp("Model for worker 1", _chk("haiku", False, "radio"), _chk("sonnet", True, "radio"), _chk("opus", False, "radio")), "Exactly one option. One is chosen from the start."),
                  ("Select all", _grp("Agents to stop", _chk("All", False, box="is-mixed", extra="data-mixed"), _chk("planner", True, cls="x-ind"), _chk("worker 1", False, cls="x-ind"), _chk("reviewer", True, cls="x-ind")), "A parent checkbox shows a dash while only some of the options under it are on. Each option still turns on and off by itself.")], n=3),
        variants([("Across", _grp("Rows", '<div class="row x-gap-l">' + _chk("Comfortable", True, "radio") + _chk("Compact", False, "radio") + "</div>"), "Two or three options of a word or two may sit in one row; each takes the width of the longest label."),
                  ("In a table row", '<div class="x-w2"><table class="c-table"><thead><tr><th class="w0">' + _chk("", False, box="is-mixed", extra='aria-label="Select all sessions"') + '</th><th>Session</th><th>Status</th></tr></thead><tbody>'
                   + '<tr><td>' + _rowbox(41, True) + '</td><td>Session 41</td><td>' + _st("running", "Running") + '</td></tr>'
                   + '<tr><td>' + _rowbox(42, False) + '</td><td>Session 42</td><td>' + _st("success", "Done") + '</td></tr></tbody></table></div>', "A box with no visible label, named for its row: see " + link("data-table") + ".")], n=2)),
    sec("states", "States",
        p("Hover, focus and disabled come from " + link("interaction") + ". The box adds on, off and mixed; mixed is for a parent checkbox only. A group adds an error under its last option."),
        variants([("Off", _row(_chk("Run tests")), ""),
                  ("On", _row(_chk("Run tests", True)), ""),
                  ("Mixed", _row(_chk("All agents", box="is-mixed", extra="data-mixed")), ""),
                  ("Disabled", f'<div class="x-group">{_chk("Run tests", False, cls="is-disabled", extra="disabled")}{_chk("Run lint", True, cls="is-disabled", extra="disabled")}</div>', ""),
                  ("Radio off and on", f'<div class="x-group">{_chk("haiku", False, "radio")}{_chk("sonnet", True, "radio")}</div>', "")], n=5),
        variants([("Group error", _grp("Checks to run", _chk("Types", box="err"), _chk("Lint", box="err"), _chk("Tests", box="err"), err="Choose at least one check."), "The boxes take the danger edge, and the error goes as soon as one box is on.")], n=1)),
    sec("behaviour", "Behaviour",
        table(["Input", "What happens"], [
            ["Click the box or its label", "A checkbox turns on or off. A radio is chosen and the one before it is cleared."],
            ["Space on a checkbox", "It turns on or off."],
            ["Tab or Shift+Tab into a radio group", "Focus goes to the chosen radio. Tab reaches the group once."],
            ["Down or Right arrow in a radio group", "Focus moves to the next radio and chooses it; from the last, it wraps to the first."],
            ["Up or Left arrow in a radio group", "Focus moves to the radio before and chooses it; from the first, it wraps to the last."],
            ["Space on a radio", "It is chosen; on a radio already chosen, nothing happens."],
            ["Click a select-all checkbox", "When it is off or mixed, all the options under it turn on; when it is on, they all turn off."]]),
        p("Checkboxes and radios take effect when the form is saved. A form never mixes them with " + link("switch") + "es, which take effect at once.")),
    sec("practices", "Best practices",
        bp(("Read option labels with their group heading.", "Under Checks to run, use Types, Lint and Tests. A standalone checkbox can say Run tests."),
           ("Stack options in a column.", "Each label sits next to its own box, and the eye reads straight down the list."),
           ("Choose the option most people need from the start.", "When choosing nothing is a real answer, add an option for it, such as \"None\"."),
           ("Turn on the usual choices.", "Types and lint are on from the start, so people change only what differs."),
           ("Keep each label to one line.", "Explain an option in help text under the group, so the boxes stay lined up."),
           ("Keep the options fixed.", "A group's options and their labels stay the same from one visit to the next; options that come and go belong in a " + link("select") + "."),
           ("Keep radios to one level.", "A radio never has radios under it; a choice that depends on another goes in its own group."),
           ("Keep related groups together.", "Filters for one list sit in one " + link("panel") + ", each group under its own label."))),
    sec("examples", "Do and don't",
        dd(("do", _grp("Model for worker 1", _chk("haiku", False, "radio"), _chk("sonnet", True, "radio"), _chk("opus", False, "radio")), "Radios let worker 1 have exactly one model."),
           ("dont", _grp("Model for worker 1", _chk("haiku"), _chk("sonnet", True), _chk("opus", True)), "Checkboxes let someone give one agent two models.")),
        dd(("do", _grp("Before merging", _chk("Run tests", True)), "When the box is on, the tests run."),
           ("dont", _grp("Before merging", _chk("Do not skip tests", True)), "A double negative makes the reader stop and work out what on means.")),
        dd(("do", _grp("Reviewer", _chk("Every merge request", True, "radio"), _chk("Failed checks only", False, "radio"), _chk("None", False, "radio")), "One group of radios holds every answer, including none."),
           ("dont", _grp("Reviewer", _chk("Use a reviewer", True, "radio"), _chk("Every merge request", True, "radio", cls="x-ind"), _chk("Only failed checks", False, "radio", cls="x-ind"), _chk("None", False, "radio")), "Radios nested under a radio make two choices look like one."))),
    sec("specs", "Specs",
        specs([("Box size", "--size-check"),
               ("Box corner", "--cut-s", f"{tok('--cut-s')} cut; on a radio, all four corners"),
               ("Box edge", "--line, --rule-strong"),
               ("On: fill and edge", "--accent"),
               ("Check and dash", "--on-accent", f"{tok('--on-accent')}, drawn as a mask"),
               ("Radio: ring inside the edge", "--s1 - --line, --surface", f"{tok('--s1 - --line')}, {tok('--surface')}"),
               ("Box to label", "--s2"),
               ("Row height, one option", "--size-control-sm", f"{tok('--size-control-sm')} at least"),
               ("Label", "--type-body, --weight-text"),
               ("Group label", "--type-label, --weight-label"),
               ("Error: box edge, message", "--danger, --type-caption"),
               ("Disabled: box, on fill, label", "--disabled-fill, --disabled-text, --disabled-text", f"the text colour at {tok('--state-disabled-fill')} with a {tok('--rule')} edge; at {tok('--state-disabled')} when on; label at {tok('--state-disabled')}"),
               ("Turning on", "--d-small, --ease-state", f"{tok('--d-small')}, standard curve"),
               ("Hover layer", "--d-state, --ease-effects", f"{tok('--d-state')}, effects curve")])),
    sec("access", "Accessibility",
        bp(("Use the native inputs.", "<code class='code'>&lt;input type=\"checkbox\"&gt;</code> and <code class='code'>type=\"radio\"</code> inside a <code class='code'>&lt;label&gt;</code>, so the label is the name and is clickable."),
           ("Wrap a group in a fieldset.", "The <code class='code'>&lt;legend&gt;</code> names the group, so focus entering it is heard as \"Model for worker 1, sonnet\"."),
           ("Set mixed in code.", "A select-all box has <code class='code'>indeterminate = true</code> while some options are on; screen readers read it as mixed."),
           ("Name a box that has no visible label.", "A checkbox in a table row has an <code class='code'>aria-label</code> that names its row: \"Select session 41\"."),
           ("Tie a group's error to the group.", "The fieldset has <code class='code'>aria-describedby</code> pointing at the error, so it is read when focus enters the group."))),
])

# ---------- Select ----------
def _opt(lab, on=False, hi=False, oid=""):
    i = icon("check", "on") if on else '<span class="x-sp"></span>'
    idattr = f' id="{oid}"' if oid else ""
    return f'<div class="c-mi{" is-focus" if hi else ""}" role="option"{idattr} aria-selected="{"true" if on else "false"}">{i}<span>{lab}</span></div>'


def _sel_list(*opts, label="Model for reviewer", attrs=""):
    return f'<div class="c-menu" role="listbox" aria-label="{label}" {attrs}>' + "".join(opts) + "</div>"


# A drawn select that works: the face opens the list, the arrow keys move the highlight, Enter or a click chooses.
_sel_live = ('<div class="c-field x-w1"><span class="c-label" id="se-l2">Model for reviewer</span><div class="x-list-wrap" data-listbox>'
             '<button class="c-input c-select x-sel-face" aria-haspopup="listbox" aria-expanded="true" aria-labelledby="se-l2 se-f2" aria-controls="se-lb2" aria-activedescendant="se-o2b" id="se-f2">sonnet</button>'
             + _sel_list(_opt("haiku", oid="se-o2a"), _opt("sonnet", True, True, oid="se-o2b"), _opt("opus", oid="se-o2c"), attrs='id="se-lb2" tabindex="-1"') + "</div></div>")

page("select", "components", "Select",
     "A select picks one value from a fixed list of options. It looks like a text field with a small up and down mark at its end, and opens its list below it.",
     group="Input", built_from=["surface", "text-styles", "interaction", "elevation"],
     hero=('<div class="row x-top x-gap-xl">'
           '<div class="c-field x-w1"><label class="c-label" for="se-h1">Model for worker 1</label><select class="c-input c-select" id="se-h1"><option>haiku</option><option selected>sonnet</option><option>opus</option></select></div>'
           + _sel_live + "</div>"),
     thumb=_field("Model", _sel("sonnet"), w="x-w0"),
     summary="Picks one value from a fixed list.",
     sections=[
    sec("usage", "Usage",
        usage(["One value from six or more fixed options.", "One value from a list that changes with the data, such as projects.", "A short choice in a toolbar, such as sort order, where space is short."],
              ["Two to five options that should stay in view: radios, see " + link("checkbox-radio") + ".", "Several values: checkboxes, or a " + link("menu") + " with checks.",
               "Free text: " + link("text-field") + ".", "Actions: " + link("menu") + ".", "Dates and times: a date control, with a calendar to pick from."]),
        table(["Options", "Control"], [["Two to five", "Radios"], ["Six to fifteen", "Select"], ["Sixteen to a hundred", "Select with a search field at the top of its list"], ["More than a hundred", "A " + link("data-table") + " with a filter"]])),
    sec("anatomy", "Anatomy",
        _anat(f'<div class="c-field x-w1"><span class="c-label" data-n="1" data-at="l">Model for reviewer</span><div class="x-list-wrap">'
              f'<div class="c-input c-select x-sel-face" data-n="2" data-at="l"><span>sonnet</span><i class="x-tri-mark" data-n="3" data-at="t"></i></div>'
              '<div class="c-menu" data-n="4" data-at="r">' + _opt("haiku") + _opt("sonnet", True).replace('<svg', '<svg data-n="5" data-at="l"', 1) + _opt("opus") + "</div></div></div>",
              ["Label, above the field, on one line.", "Field: the text field's container, holding the chosen option.", "Mark: a small triangle pointing up over one pointing down. It never turns.",
               "List: a raised surface under the field, one row per option, in the field's type and with no shortcuts.", "Check on the chosen option."])),
    sec("variants", "Variants",
        p("An option at the end of a fixed list, such as \"Other model…\", can open a field for a value the list does not hold."),
        variants([("Default", _field("Model for worker 1", _sel("sonnet"), w="x-wf"), "A label above, the chosen value in the field."),
                  ("Toolbar", f'<label class="x-inline-field"><span class="c-label">Sort by</span>{_sel("Last active", "sm x-w-sel")}</label>', "Small, with its label beside it at the start."),
                  ("No default", _field("Project", _sel("Choose…", "is-placeholder"), w="x-wf"), "A placeholder in <code class=code>--text-faint</code>, only when no option is safe to choose for people.")], n=3),
        variants([("With search", '<div class="x-list-wrap x-wf">' + '<div class="c-input c-select x-sel-face" aria-expanded="true">temet-work</div>'
                   + '<div class="c-menu">' + f'<label class="c-search">{icon("search", "sm")}<input class="c-input sm is-focus" {T} value="te" aria-label="Filter projects"></label>'
                   + _opt("temet-proxy") + _opt("temet-work", True) + "</div></div>", "A field at the top of the list filters it as people type. Only a listed option can be chosen."),
                  ("Combo box", '<div class="x-list-wrap x-wf">' + _field("Branch", f'<input class="c-input c-select is-focus" {T} value="feature/ask-" aria-expanded="true">', w="x-wf")
                   + _sel_list(_opt("feature/ask-router"), _opt("feature/ask-cache"), label="Branches") + "</div>", "A text field with a list: people type a value or pick one. A typed value is used without being added to the list.")], n=2)),
    sec("sizes", "Sizes",
        variants([(f"Small, {tok('--size-control-sm')}", f'<label class="x-inline-field"><span class="c-label">Sort by</span>{_sel("Last active", "sm x-w-sel")}</label>', "Toolbars and table filters, beside small buttons."),
                  (f"Default, {tok('--size-control')}", _field("Model for worker 1", _sel("sonnet"), w="x-w0"), "Forms and everywhere else.")], n=2)),
    sec("states", "States",
        p("Hover, focus and disabled come from " + link("interaction") + ". Open shows the list; error and read only look as they do on a " + link("text-field") + ". A field that shows several records whose values differ says \"Mixed\" in its placeholder until a value is chosen."),
        variants([("Rest", _field("Model", _sel("sonnet"), w="x-wf"), ""),
                  ("Focus", _field("Model", _sel("sonnet", "is-focus"), w="x-wf"), ""),
                  ("Error", _field("Project", _sel("Choose…", "err is-placeholder"), err="Choose one to continue.", w="x-wf"), "")], n=3),
        variants([("Read only", _field("Model", _inp("sonnet", cls="is-readonly", extra="readonly"), note="(read only)", w="x-w0"), ""),
                  ("Disabled", _field("Model", _sel("sonnet", extra="disabled"), w="x-w0"), "")], n=2)),
    sec("behaviour", "Behaviour",
        table(["Input", "What happens"], [
            ["Click the field, or Enter, Space, Up or Down arrow on it", "The list opens below the field, with the chosen option highlighted and in view."],
            ["Up and Down arrows", "The highlight moves to the option above or below."],
            ["Home and End", "The highlight moves to the first or last option."],
            ["Typing a letter", "The highlight moves to the next option starting with that letter."],
            ["Click an option, or Enter", "The option is chosen, the list closes and focus returns to the field."],
            ["Escape, or a click outside", "The list closes and the value stays as it was: see " + link("opening-closing") + "."]]),
        p("The list is at least as wide as the field and opens above it when there is no room below. A long list shows eight rows and scrolls inside itself. Dividers can set groups of options apart; focus skips them.")),
    sec("practices", "Best practices",
        bp(("Choose a sensible default.", "Pick the option most people need. A placeholder such as \"Choose…\" is for lists with no safe default."),
           ("Make the field as wide as its longest option.", "The chosen value is shown in full; a cut-off value leaves people guessing which option they have."),
           ("Order the options in a way people can predict.", "Alphabetical for names, small to large for sizes, newest first for sessions."),
           ("Keep option labels short and parallel.", "\"haiku\", \"sonnet\", \"opus\"; or \"Newest first\", \"Oldest first\". The wording rules are on " + link("writing") + "."),
           ("Line up the selects of one form.", "They share one container and come in a few fixed widths, never stretched across the form."))),
    sec("examples", "Do and don't",
        dd(("do", _grp("Rows", _chk("Comfortable", True, "radio"), _chk("Compact", False, "radio")), "Both options stay in view as radios."),
           ("dont", _field("Rows", _sel("Comfortable"), w="x-w1"), "A select hides the only other option behind a click.")),
        dd(("do", f'<label class="x-inline-field"><span class="c-label">Sort by</span>{_sel("Last active, newest first", "sm x-w1")}</label>', "The whole option shows in the field."),
           ("dont", f'<label class="x-inline-field"><span class="c-label">Sort by</span><div class="c-input c-select sm x-sel-face x-w-xs"><span class="x-cut">Last active, newest first</span></div></label>', "The field cuts the value off, so newest and oldest look the same."))),
    sec("specs", "Specs",
        specs([("Height: small, default", "--size-control-sm, --size-control"),
               ("Field: edge, fill, corner, side padding", "--rule-strong, --surface, --cut-s, --s3"),
               ("End padding", "--s3 + --s2 + --s3", tok("--s3 + --s2 + --s3")),
               ("Mark: each triangle, inset, colour", "--s2, --s1, --s3, --text-muted", f"{tok('--s2')} by {tok('--s1')}, {tok('--s3')} from the end, {tok('--text-muted')}"),
               ("List: gap below the field", "--s1"),
               ("List: fill, edge, corner", "--material-menu, --rule-strong, --cut-m", f"the thick menu material, {tok('--line')} {tok('--rule-strong')}, {tok('--cut-m')} cut"),
               ("List shadow", "--depth-raised", "raised level"),
               ("List: maximum height", "--size-menu-item * 8", f"{tok('--size-menu-item * 8')}, eight rows"),
               ("Option row: height, side padding, text", "--size-menu-item, --s2, --type-body", f"{tok('--size-menu-item')}, {tok('--s2')}, {tok('--type-body')} like the field"),
               ("Highlighted option", "--state-focus", f"text colour at {tok('--state-focus')}, with the focus ring inside the row"),
               ("Check on the chosen option", "--size-icon, --accent")])),
    sec("access", "Accessibility",
        bp(("Use the native select unless the list needs search, checks or groups.", "<code class='code'>&lt;select&gt;</code> with a <code class='code'>&lt;label for&gt;</code> brings the keyboard behaviour above and is read with its value."),
           ("Give a drawn list the listbox roles.", "The field has <code class='code'>aria-haspopup=\"listbox\"</code> and <code class='code'>aria-expanded</code>; the list has <code class='code'>role=\"listbox\"</code> with <code class='code'>role=\"option\"</code> rows, <code class='code'>aria-selected</code> on the chosen one, and <code class='code'>aria-activedescendant</code> following the highlight. Icons in options are <code class='code'>aria-hidden</code>."),
           ("Tie an error to the field.", "<code class='code'>aria-invalid</code> and <code class='code'>aria-describedby</code>, as on a text field; the error is announced when it appears."),
           ("Label the toolbar select.", "\"Sort by\" is a real label element, placed beside the field."))),
])

# ---------- Switch ----------
def _set_row(title, help_, on, sid, live=True, wait=""):
    c = " checked" if on else ""
    t = "" if live else f" {T}"
    w = f'<span class="x-wait">{wait}</span>' if wait else ""
    return (f'<label class="x-set-row" for="{sid}"><span><b>{title}</b><span class="c-help">{help_}</span>{w}</span>'
            f'<input type="checkbox" role="switch" class="c-switch" id="{sid}"{c}{t}></label>')


def _set(*rows, cls=""):
    return f'<div class="c-surface x-pad0 x-set {cls}">' + "".join(rows) + "</div>"


page("switch", "components", "Switch",
     "A switch turns a setting on or off, and the change takes effect at once.",
     group="Input", built_from=["surface", "text-styles", "interaction", "motion", "elevation"],
     hero=_set(_set_row("Record every session", "Requests and responses.", True, "sw-h1"),
               _set_row("Desktop notifications", "When a fleet needs an answer.", True, "sw-h2"),
               _set_row("Compact rows", f"{tok('--size-row-compact')} rows in tables and lists.", False, "sw-h3")),
     thumb=f'<div class="x-group">{_sw("Compact rows", True)}{_sw("Record every session")}</div>',
     summary="Turns a setting on or off, at once.",
     sections=[
    sec("usage", "Usage",
        usage(["A setting that takes effect the moment it changes.", "Showing or hiding something in the current view, such as idle sessions.", "Turning a whole group of settings on or off, above the group."],
              ["An option saved with a form: " + link("checkbox-radio") + ".", "One or several options from a list: " + link("checkbox-radio") + ".",
               "Choosing between two views: " + link("tabs") + ".", "Starting or stopping something: " + link("button") + ".", "Toolbars: a toggle " + link("button") + "."])),
    sec("anatomy", "Anatomy",
        _anat(f'<label class="c-choice x-zoom"><span class="x-sw-anat"><input type="checkbox" role="switch" class="c-switch" {T} checked data-n="1" data-at="b"><i class="x-thumb-mark" data-n="2" data-at="t"></i></span><span data-n="3" data-at="r">Compact rows</span></label>',
             ["<span>Track: <code class=code>--accent</code> when on; <code class=code>--sunken</code> with a <code class=code>--rule-strong</code> edge when off.</span>",
              f"<span>Thumb: a square cut at {tok('--cut-s')}, on the card level: <code class=code>--ink</code> at the end when on, <code class=code>--text-muted</code> at the start when off.</span>", "Label: names the setting."])),
    sec("variants", "Variants",
        variants([("In a settings list", _set(_set_row("Compact rows", f"{tok('--size-row-compact')} rows in tables and lists.", True, "sw-v1", live=False), cls="x-wf"), "The label and help at the start, the switch at the end of the row."),
                  ("Inline", _row(_sw("Show idle sessions", True)), "The switch first, then its label, above a list or in a panel header.")], n=2)),
    sec("states", "States",
        p("Hover, focus and disabled come from " + link("interaction") + ". A switch's own states are off and on."),
        variants([("Off", _sw("Compact rows"), ""), ("On", _sw("Compact rows", True), ""),
                  ("Disabled off", f'<label class="c-choice is-disabled"><input type="checkbox" role="switch" class="c-switch" {T} disabled>Compact rows</label>', ""),
                  ("Disabled on", f'<label class="c-choice is-disabled"><input type="checkbox" role="switch" class="c-switch" {T} disabled checked>Compact rows</label>', "")], n=4)),
    sec("behaviour", "Behaviour",
        p("A click on the switch or its label, or Space when it has focus, flips it. The thumb slides across in <code class=code>--d-small</code> on <code class=code>--ease-spatial</code>, and the setting applies at the same moment. When the change takes time to apply, the row shows " + link("progress") + " until it has; when it fails, the switch goes back and an " + link("inline-message") + " under the row says why."),
        stage(_set(_set_row("Record every session", "Requests and responses.", True, "sw-b1", live=False, wait='<span class="c-progress sm indet x-w-xs"><span class="c-progress-fill"></span></span>Applying to 12 sessions'), cls="x-w4"), "center x-mt3"),
        cap("The setting is on and still applying; the row says so until it is done.")),
    sec("practices", "Best practices",
        bp(("Use a switch only when the change applies at once.", "A setting that waits for a Save button is a checkbox, so people know it has not happened yet."),
           ("Name the setting in the label.", "\"Compact rows\" reads the same whether the switch is on or off. The thumb shows the state, so the label never says On or Off."),
           ("Put the switch at the end of its row in a settings list.", "The labels line up at the start and the switches at the end, so each column reads straight down."),
           ("Keep one setting per switch.", "Two settings that always change together are one setting with one name."),
           ("Leave existing checkboxes as checkboxes.", "Changing a checkbox into a switch changes when the setting applies, and people lose track of what they saved."))),
    sec("examples", "Do and don't",
        dd(("do", f'<div class="x-group">{_sw("Compact rows", True)}{_sw("Record every session")}</div>', "With no Save button, each switch applies its setting as it moves."),
           ("dont", f'<div class="x-group">{_sw("Compact rows", True)}{_sw("Record every session")}<div class="row x-mt3">{_b("Save settings", "primary sm")}</div></div>', "With a Save button after them, people cannot tell whether the switches have done anything yet.")),
        dd(("do", _row(_sw("Compact rows", True)), "The label names the setting."),
           ("dont", _row(_sw("Turn on compact rows", True)), "Once the switch is on, \"Turn on\" is wrong.")),
        dd(("do", _set(_set_row("Compact rows", "Tables and lists.", True, "sw-d3", live=False), _set_row("Record every session", "Requests and responses.", False, "sw-d4", live=False), cls="x-wf"), "The switches line up at the end of their rows."),
           ("dont", f'<div class="x-group">{_sw("Compact rows", True, after=False)}{_sw("Record every session", False, after=False)}</div>', "Right after labels of different lengths, the switches start at a different place on each row."))),
    sec("specs", "Specs",
        specs([("Track: width, height", "--size-switch-w, --size-switch-h"),
               ("Thumb", "--size-switch-thumb"),
               ("Thumb inset", "(--size-switch-h - --size-switch-thumb) / 2", tok("(--size-switch-h - --size-switch-thumb) / 2")),
               ("Thumb travel", "--size-switch-w - --size-switch-h", tok("--size-switch-w - --size-switch-h")),
               ("Track: off, on", "--sunken, --rule-strong, --accent", f"{tok('--sunken')} with a {tok('--line')} {tok('--rule-strong')} edge; {tok('--accent')}"),
               ("Track: disabled off, disabled on", "--rule, --accent-line", f"{tok('--sunken')} with a {tok('--rule')} edge; {tok('--accent-line')}"),
               ("Thumb: off, on, shadow", "--text-muted, --ink, --depth-card", f"{tok('--text-muted')}; {tok('--ink')}; card level. Disabled: the text colour at {tok('--state-disabled')}"),
               ("Corners: track, thumb", "--cut-s", f"{tok('--cut-s')} cut, both"),
               ("Switch to label, inline", "--s2"),
               ("Settings row: padding, label to switch", "--s3 --pad-surface, --s4", f"{tok('--s3')} above and below, {tok('--pad-surface')} at the sides; {tok('--s4')}"),
               ("Slide", "--d-small, --ease-spatial", f"{tok('--d-small')}, spatial curve; none with reduced motion")])),
    sec("access", "Accessibility",
        bp(("Use a checkbox with the switch role.", "<code class='code'>&lt;input type=\"checkbox\" role=\"switch\"&gt;</code> is read as \"Compact rows, switch, on\"."),
           ("Give each switch its own tab stop.", "Space flips it. Enter does nothing, so pressing Enter in a settings list never changes a setting."),
           ("Use the label as the name.", "The label element wraps the row or points at the input with <code class='code'>for</code>, so the whole row is clickable. When the label is unclear, the label gets longer; an <code class='code'>aria-label</code> is the last resort."),
           ("Announce a change that fails.", "The message that says why goes in a live region: see " + link("accessibility") + "."))),
])

# ---------- Tabs ----------
def _tab(i, label, cnt="", on=False):
    c = f'<span class="cnt">{cnt}</span>' if cnt else ""
    return (f'<button class="c-tab" role="tab" data-label="{label}" id="tb-t{i}" aria-controls="tb-p{i}" aria-selected="{"true" if on else "false"}" tabindex="{0 if on else -1}">{label}{c}</button>')


def _panel(i, body, on=False):
    return f'<div class="x-tabpanel" role="tabpanel" id="tb-p{i}" aria-labelledby="tb-t{i}" tabindex="0"{"" if on else " hidden"}>{body}</div>'


_tabs_hero = ('<div class="c-surface x-pad-list x-w4"><div class="c-tabs" role="tablist" aria-label="Session 41">'
              + _tab(1, "Overview", on=True) + _tab(2, "Agents", "4") + _tab(3, "Checks", "3") + _tab(4, "Log")
              + '<span class="c-tab-ind"></span></div>'
              + _panel(1, _line("Project", "temet-work") + _line("Started", "26 Nov, 14:05") + _line("Agents", "4") + _line("Cost", "$3.40 of $40"), True)
              + _panel(2, _line("planner", _st("success", "Done")) + _line("worker 1", _st("running", "Running")) + _line("worker 2", _st("running", "Running")) + _line("reviewer", _st("neutral", "Idle")))
              + _panel(3, _line("types", _st("success", "Passed")) + _line("lint", _st("success", "Passed")) + _line("tests", _st("danger", "Failed")))
              + _panel(4, '<div class="c-line code"><span class="x-k muted">14:05</span>planner started</div><div class="c-line code"><span class="x-k muted">14:09</span>worker 1 started</div>'
                          '<div class="c-line code"><span class="x-k muted">14:09</span>worker 2 started</div><div class="c-line code"><span class="x-k muted">14:31</span>tests failed on worker 2</div>')
              + "</div>")

page("tabs", "components", "Tabs",
     "Tabs switch between views of the same thing, such as the parts of one session, without leaving the page. Each tab shows its own panel below the row.",
     group="Navigation", built_from=["text-styles", "divider", "interaction", "motion"],
     hero=_tabs_hero,
     thumb=_tabs_static([("Overview", ""), ("Agents", "4"), ("Log", "")]),
     summary="Switch between views of the same thing.",
     sections=[
    sec("usage", "Usage",
        usage(["Two to six views of one session, fleet or project.", "Splitting a long record page into parts people visit one at a time."],
              ["The main pages of the app: " + link("nav-item") + " in the " + link("nav-bar") + ".", "Steps that must be done in order: a " + link("form") + " with Back and Next buttons.", "Choosing how one view is shown, such as the span of a chart: a connected group of " + link("button", "toggle buttons") + ".",
               "Starting an action, such as running the checks: " + link("button") + ".", "Turning one setting on or off: " + link("switch") + "."])),
    sec("anatomy", "Anatomy",
        _anat('<div class="x-w3"><div class="c-tabs x-tabs-static">'
             f'<button class="c-tab" {T} data-label="Overview" aria-selected="true"><span data-n="1" data-at="t">Overview</span><span class="x-ind-static" data-n="3" data-at="b"></span></button>'
             f'<button class="c-tab" {T} data-label="Agents">Agents <span class="cnt" data-n="2" data-at="t">4</span></button>'
             f'<button class="c-tab" {T} data-label="Checks">Checks <span class="cnt">3</span></button><button class="c-tab" {T} data-label="Log">Log</button>'
             '<i class="x-rule-mark" data-n="4" data-at="r"></i></div>'
             '<div class="x-tabpanel x-anat-panel" data-n="5" data-at="l">' + _line("Project", "temet-work") + _line("Started", "26 Nov, 14:05") + "</div></div>",
             ["Tab: a short noun naming its panel, as wide as its label. The whole tab, the full height of the row, is clickable.", "Count, optional: how many items the panel lists, up to four characters, such as 99+.",
              f"Indicator: a {tok('--line-2')} <code class=code>--accent</code> line under the chosen tab, lying over the divider.", f"Divider: a {tok('--line')} line under the whole row.",
              "Panel: the view the chosen tab shows, with no box of its own."])),
    sec("variants", "Variants",
        variants([("Labels only", _tabs_static([("Overview", ""), ("Settings", ""), ("Log", "")]), "Views that hold no countable items."),
                  ("With counts", _tabs_static([("Agents", "4"), ("Checks", "3"), ("Lessons", "12")]), "Only on panels that list items. The count changes as the panel does.")], n=2)),
    sec("states", "States",
        p("Hover, focus and pressed come from " + link("interaction") + ". A tab at rest is <code class=code>--text-muted</code>; hover turns it <code class=code>--text</code>; the chosen tab is <code class=code>--text</code> with the indicator under it. Every tab keeps one weight. The indicator marks the current place: see " + link("colour") + "."),
        variants([("Rest", f'<div class="c-tabs x-tabs-static"><button class="c-tab" {T} data-label="Agents">Agents</button></div>', ""),
                  ("Hover", f'<div class="c-tabs x-tabs-static"><button class="c-tab is-hover" {T} data-label="Agents">Agents</button></div>', ""),
                  ("Focus", f'<div class="c-tabs x-tabs-static"><button class="c-tab is-focus" {T} data-label="Agents">Agents</button></div>', ""),
                  ("Pressed", f'<div class="c-tabs x-tabs-static"><button class="c-tab is-pressed" {T} data-label="Agents">Agents</button></div>', ""),
                  ("Chosen", _tabs_static([("Agents", "")]), "")], n=5)),
    sec("behaviour", "Behaviour",
        table(["Input", "What happens"], [
            ["Click a tab", "It is chosen and its panel replaces the one shown."],
            ["Left and Right arrows on a tab", "The next tab is chosen and takes focus; at the ends it wraps."],
            ["Home and End", "The first or last tab is chosen."],
            ["Arrows where a panel is slow to fill", "Focus moves along the row, and Enter or Space chooses the tab that has it."],
            ["Tab key", "Focus leaves the row and goes into the panel."]]),
        p("The indicator slides to the chosen tab in <code class=code>--d-small</code> on <code class=code>--ease-spatial</code>, and jumps there with reduced motion: see " + link("motion") + ". The panel changes at once. Each panel keeps its scroll, filters and open items when people leave it and come back, and the page opens again on the tab chosen last. The tab row scrolls with the page.")),
    sec("practices", "Best practices",
        bp(("Use tabs for views of one thing.", "Every panel shows part of the same session, fleet or project. Different things belong on different pages."),
           ("Name each tab with a short noun.", "Overview, Agents, Checks, Log: each names its panel and stays on one line; see " + link("writing") + "."),
           ("Keep tabs to words.", f"A tab may add a {tok('--size-icon')} icon before its label when every tab has one; a tab is never an icon alone."),
           ("Keep all tabs in one row.", "If they do not fit, merge panels until they do; a second row, a scrolling row or an overflow tab hides tabs."),
           ("Put the row directly above its panel.", "Nothing sits between the tabs and what they switch."),
           ("Keep each panel's controls to that panel.", "A filter in Agents filters the agents and leaves Checks and Log as they were."),
           ("Keep the row and every tab, even when a panel is empty.", "An empty Checks panel says why: \"No checks have run.\" A tab never disappears or turns grey."),
           ("Switch panels by click and key.", "A panel never slides sideways under a swipe, and holds nothing that scrolls sideways."),
           ("Keep the order fixed.", "A tab never moves because it was chosen or because its count changed."))),
    sec("examples", "Do and don't",
        dd(("do", _tabs_static([("Overview", ""), ("Agents", "4"), ("Checks", "3"), ("Log", "")]), "Each tab is a short noun that names a part of the session."),
           ("dont", _tabs_static([("View agents", ""), ("See checks", ""), ("Read log", "")]), "Verbs make each tab read like an action button.")),
        dd(("do", _row(_b("Back", "quiet"), _b("Next: choose agents", "primary")), "Steps in order move forward with buttons."),
           ("dont", _tabs_static([("1. Details", ""), ("2. Agents", ""), ("3. Review", "")]), "Tabs let people jump to step 3 before step 1 is done.")),
        dd(("do", _tabs_static([("Overview", ""), ("Agents", "4"), ("Checks", "3"), ("Log", "")], sel=1), "Every view is in sight and one click away."),
           ("dont", _field("Show", _sel("Agents"), w="x-w0"), "A select hides the other views behind a click."))),
    sec("specs", "Specs",
        specs([("Tab height", "--size-control-lg"),
               ("Gap between tabs", "--s5"),
               ("Label: size, weight", "--type-label, --weight-label"),
               ("Label colour: rest; hover and chosen", "--text-muted, --text"),
               ("Count", "--type-caption, --text-muted", f"{tok('--type-caption')}, {tok('--text-muted')}, tabular figures"),
               ("Label to count", "--s2"),
               ("Indicator", "--line-2, --accent"),
               ("Divider under the row", "--line, --rule"),
               ("Row to panel", "--s3"),
               ("Indicator slide", "--d-small, --ease-spatial", f"{tok('--d-small')}, spatial curve; a jump with reduced motion")])),
    sec("access", "Accessibility",
        bp(("Use the tab roles.", "<code class='code'>role=\"tablist\"</code> on the row, <code class='code'>role=\"tab\"</code> with <code class='code'>aria-selected</code> and <code class='code'>aria-controls</code> on each tab, <code class='code'>role=\"tabpanel\"</code> with <code class='code'>aria-labelledby</code> on each panel."),
           ("Keep only the chosen tab in the tab order.", "The others have <code class='code'>tabindex=\"-1\"</code> and are reached with the arrow keys. The panel has <code class='code'>tabindex=\"0\"</code>, so Tab goes straight into it."),
           ("Name the row.", "The tablist's <code class='code'>aria-label</code> names what the tabs belong to: \"Session 41\"."),
           ("Use the label as the tab's name.", "The count is read with it, as \"Agents, 4\". Add words only when the label alone is unclear: <code class='code'>aria-label=\"Checks for worker 2\"</code>."))),
])

# ---------- Navigation item ----------
_nav_hero = ('<nav class="c-nav c-surface x-navcol js-nav" aria-label="temet-work">'
             '<div class="c-nav-group">Work</div>'
             f'<a href="#nav-item" aria-current="page">{icon("run")}Sessions<span class="cnt">12</span></a>'
             f'<a href="#nav-item">{icon("layers")}Fleets</a>'
             f'<a href="#nav-item">{icon("grid")}Projects</a>'
             '<div class="c-nav-group">Knowledge</div>'
             f'<a href="#nav-item">{icon("book")}Lessons</a>'
             f'<a href="#nav-item">{icon("clock")}History</a>'
             f'<div class="c-nav-group">Settings</div><a href="#nav-item">{icon("sliders")}Preferences</a></nav>')


def _nav(*items, cls=""):
    out = ""
    for it in items:
        if isinstance(it, str):
            out += f'<div class="c-nav-group">{it}</div>'
            continue
        lab, ic, cnt, cur = (list(it) + ["", "", False])[:4]
        c = f'<span class="cnt">{cnt}</span>' if cnt else ""
        a = ' aria-current="page"' if cur else ""
        i = icon(ic) if ic else ""
        out += f'<a {T}{a}>{i}{lab}{c}</a>'
    return f'<nav class="c-nav c-surface x-navcol {cls}">{out}</nav>'


def _nav1(cls, cur=False):
    a = ' aria-current="page"' if cur else ""
    return f'<nav class="c-nav c-surface x-navcol x-narrow"><a {T} class="{cls}"{a}>{icon("layers")}Fleets</a></nav>'


page("nav-item", "components", "Navigation item",
     "A navigation item is one entry in the app's nav bar. It goes to one page of the app and shows when that page is the current one.",
     group="Navigation", built_from=["surface", "text-styles", "interaction", "icons"],
     hero=_nav_hero,
     thumb=_nav(("Sessions", "run", "12", True), ("Fleets", "layers"), ("Projects", "grid"), cls="x-w-sm"),
     summary="One entry in the nav bar, going to one page.",
     sections=[
    sec("usage", "Usage",
        usage(["The main pages of an app, in the " + link("nav-bar") + ".", "Group headings over sets of pages."],
              ["A link inside text or under a section: " + link("link") + ".", "Views of one thing on the same page: " + link("tabs") + ".",
               "Actions: " + link("button") + " or " + link("menu") + ".", "A hierarchy with columns of data: " + link("data-table") + "."])),
    sec("anatomy", "Anatomy",
        _anat('<nav class="c-nav c-surface x-navcol x-roomy">'
              '<div class="c-nav-group"><span data-n="1" data-at="t">Work</span></div>'
              f'<a {T} aria-current="page" data-n="5" data-at="r">{icon("run")}Sessions<span class="cnt" data-n="4" data-at="t">12</span></a>'
              f'<a {T}><span class="x-ic" data-n="2" data-at="l">{icon("layers")}</span>Fleets</a>'
              f'<a {T}>{icon("grid")}<span data-n="3" data-at="b">Projects</span></a></nav>',
             ["Group label, optional: a caption in sentence case that names a set of items. It is not a link.", "Icon: from the same set as everything else, see " + link("icons") + ".",
              "Label: the title of the page it goes to.", "Count, optional: a number people act on, such as running sessions, in plain text at the end of the row, up to four characters (99+). With nothing to count it is left out, never shown as 0.",
              "Current item: <code class=code>--accent-subtle</code> fill across the whole row, which is the click target, <code class=code>--accent-strong</code> label at the emphasised weight, and the heavy icon stroke."])),
    sec("variants", "Variants",
        variants([("Icon and label", _nav(("Sessions", "run", "", True), ("Fleets", "layers"), ("Projects", "grid")), "The default in a nav bar."),
                  ("Label only", _nav(("Overview", "", "", True), ("Releases",), ("Settings",)), "When the pages have no fitting icons, none of them get one."),
                  ("Icon only", f'<nav class="c-rail"><a {T} aria-current="page" aria-label="Sessions, 12 running">{icon("run")}</a><a {T} aria-label="Fleets">{icon("layers")}</a><a {T} aria-label="Projects">{icon("grid")}</a></nav>', "In a narrow rail. The page title, and any count, show in a " + link("tooltip") + ".")], n=3)),
    sec("states", "States",
        p("Hover, focus and pressed come from " + link("interaction") + ". Current is the item's own: the page it goes to is the one on screen. It marks the current place: see " + link("colour") + "."),
        variants([("Rest", _nav1(""), ""), ("Hover", _nav1("is-hover"), ""), ("Focus", _nav1("is-focus"), ""),
                  ("Pressed", _nav1("is-pressed"), ""), ("Current", _nav1("", True), "")], n=5)),
    sec("behaviour", "Behaviour",
        p("A click, or Enter when it has focus, goes to the item's page, and that item becomes current. Exactly one item is current; on a page below an item's page, such as one session, the parent item stays current. Update counts in place. A group label does nothing when clicked."),
        p("A label too long for the bar is cut in the middle and shown whole in a " + link("tooltip") + ". How items are grouped, ordered and scrolled, and whether a group can close, is the " + link("nav-bar") + "'s, and how the bar folds into a rail is the " + link("app-shell") + "'s.")),
    sec("practices", "Best practices",
        bp(("Use the page's title as the label.", "Sessions opens the page titled Sessions, so people know they arrived. One or two words; see " + link("writing") + "."),
           ("Mark exactly one item as current.", "With two items marked, people cannot tell which page is on screen."),
           ("Show a count only where the number tells people something.", "Running sessions are worth counting; a count on every item makes none of them stand out."),
           ("Give every item an icon, or none.", "A column where only some items have icons does not line up."),
           ("Keep each item to one action.", "An item goes to its page. Checkboxes, switches and buttons stay out of it."))),
    sec("examples", "Do and don't",
        dd(("do", _nav(("Sessions", "run", "", True), ("Fleets", "layers"), ("Projects", "grid")), "One item is current."),
           ("dont", _nav(("Sessions", "run", "", True), ("Fleets", "layers", "", True), ("Projects", "grid")), "Two current items, and the page can only be one of them.")),
        dd(("do", _nav(("Sessions", "run", "12", True), ("Fleets", "layers"), ("Projects", "grid"), ("Lessons", "book")), "Only Sessions has a count, so the number stands out."),
           ("dont", _nav(("Sessions", "run", "12", True), ("Fleets", "layers", "3"), ("Projects", "grid", "6"), ("Lessons", "book", "48")), "A count on every item, and none of them stands out.")),
        dd(("do", _nav(("Sessions", "run", "", True), ("Fleets", "layers"), ("Lessons", "book")), "Every item has an icon, so the labels line up."),
           ("dont", _nav(("Sessions", "run", "", True), ("Fleets",), ("Lessons", "book")), "One item without an icon breaks the column."))),
    sec("specs", "Specs",
        specs([("Item height", "--size-nav-item", f"{tok('--size-nav-item')} at least; it grows with the text size"),
               ("Side padding", "--s2"),
               ("Icon and gap", "--size-icon, --s2"),
               ("Corner", "--cut-s"),
               ("Label: size, weight, current weight", "--type-body, --weight-label, --weight-label-em"),
               ("Icon colour: rest, current", "--text-muted, --accent"),
               ("Current icon stroke", "--stroke-icon-heavy"),
               ("Hover and pressed layers", "--state-hover, --state-pressed", f"text colour at {tok('--state-hover')} and {tok('--state-pressed')}"),
               ("Current: fill, label", "--accent-subtle, --accent-strong"),
               ("Count", "--type-caption, --text-muted", f"{tok('--type-caption')}, {tok('--text-muted')}, tabular figures, at the end"),
               ("Group label: size, weight, colour", "--type-caption, --weight-label, --text-muted"),
               ("Group label padding: above, sides, below", "--s3, --s2, --s1", f"{tok('--s3')} above, {tok('--s2')} at the sides, {tok('--s1')} below"),
               ("Rail item height", "--size-control-lg"),
               ("State change", "--d-state, --ease-effects", f"{tok('--d-state')}, effects curve")])),
    sec("access", "Accessibility",
        bp(("Make items links in a named nav.", "A <code class='code'>&lt;nav aria-label&gt;</code> holds <code class='code'>&lt;a href&gt;</code> items, so they can be listed and followed like any link. Tab moves from item to item and Enter follows one."),
           ("Mark the current item with <code class='code'>aria-current=\"page\"</code>.", "It is read out. On screen the fill, the weight and the heavier icon mark it together, so colour is never the only sign."),
           ("Give an icon-only item an <code class='code'>aria-label</code>.", "It gives the page title and any count; the tooltip shows the same words. A label item adds words to its name only when the label alone is unclear."),
           ("Let items grow with the text.", "Rows have a minimum height, so larger text makes them taller and never clips a label."))),
])

# ---------- Status label ----------
_STATUS = [("info", "Info", "info", "--info", "Scheduled, Updated", "A fact worth knowing; nothing to do."),
           ("running", "Running", "running", "--info", "Running, Queued, Starting", "Work under way."),
           ("success", "Success", "ok", "--success", "Done, Passed, Merged", "Finished well."),
           ("warning", "Warning", "warn", "--warning", "Needs you, Over budget, Offline", "Needs a person soon."),
           ("danger", "Danger", "stop", "--danger", "Failed, Stopped, Not saved", "Failed, and needs fixing."),
           ("neutral", "Neutral", "wait", "--neutral", "Idle, Draft, Archived", "Nothing is happening.")]

page("status-label", "components", "Status label",
     "A status label shows an item's state with an icon, a word and a colour.",
     group="Status", built_from=["text-styles", "icons", "colour"],
     hero=('<div class="x-status-row">' + _st("info", "Scheduled") + _st("running", "Running") + _st("success", "Done") + _st("warning", "Needs you") + _st("danger", "Failed") + _st("neutral", "Idle") + "</div>"
           '<div class="c-surface x-pad-list x-w3">' + _line("planner", _st("success", "Done")) + _line("worker 1", _st("running", "Running")) + _line("worker 2", _st("danger", "2 checks failed"))
           + _line("reviewer", _st("warning", "Needs you")) + _line("ask-kit fleet", _st("neutral", "Idle")) + "</div>"),
     thumb='<div class="x-group">' + _st("success", "Passed") + _st("warning", "Needs you") + _st("danger", "2 failed") + "</div>",
     summary="Says what state something is in, with an icon, a word and a colour.",
     sections=[
    sec("usage", "Usage",
        usage(["The state of a session, fleet, agent or check.", "A count of things in one state, such as 2 failed.",
               "Cells of a " + link("data-table") + ", corners of a " + link("card") + " and the " + link("page-header") + ".", "A problem nobody needs to act on yet, beside the data it touches: Offline."],
              ["A sentence about a problem and what to do: " + link("inline-message") + ".", "Work under way with a known amount left: " + link("progress") + ".",
               "A count beside a nav item or tab: " + link("nav-item") + ".", "An action or a filter: " + link("button") + "."])),
    sec("rule", "Icon, word and colour",
        p("The icon and word identify the status when colours are hard to distinguish or cannot be seen. The rule holds wherever a status appears: in labels, messages, table rows and charts. The colours themselves are set on " + link("colour") + "."),
        p("Each status has one icon, and the icon means that status only. The word can change with the thing it describes, and the icon and colour stay with the status.")),
    sec("anatomy", "Anatomy",
        _anat(f'<span class="c-status danger x-zoom"><span class="x-ic" data-n="1" data-at="l">{icon("stop", "sm")}</span><span class="x-pad-end" data-n="2" data-at="r">2 failed</span></span>',
             [f"Icon: the status's one icon, {tok('--size-icon-sm')}, in the status colour.", "Word: the state in one or two words, in the status colour. It can start with a count."])),
    sec("statuses", "The six statuses",
        table(["Status", "Label", "Icon", "Colour", "Means", "Example words"],
              [[n, _st(k, w.split(", ")[0]), f'{icon(ic, "sm")} <span class="code">{ic}</span>', f'<span class="code">{c}</span>', m, w] for k, n, ic, c, w, m in _STATUS]),
        p("Running and info share a colour and differ in icon and word, so each still reads on its own.")),
    sec("sizes", "Sizes",
        p(f"One size: a {tok('--size-icon-sm')} icon and a {tok('--type-label')} word. A label keeps that size inside a heading, a cell or a card.")),
    sec("behaviour", "Behaviour",
        p("A status label has no hover, focus or pressed look, takes no tab stop and holds no verb. When the state changes, the label changes in place."),
        p("A row of labels wraps onto the next line. It never scrolls sideways and never hides labels behind a \"Show all\". When a status should open something, such as the log of a failed check, the label goes inside a " + link("button") + " or a " + link("link") + " named for what it opens, such as \"Test log for worker 2\". That control brings its own states and target."),
        stage('<div class="c-surface x-pad-list x-w3">' + _line("worker 1", _st("running", "Running")) + _line("worker 2", f'<button class="c-btn quiet sm is-hover x-end" {T} aria-label="Test log for worker 2">{_st("danger", "2 checks failed")}</button>') + "</div>", "center x-mt3"),
        cap("The label of worker 2 sits inside a quiet button, shown here under the pointer, which opens its test log.")),
    sec("practices", "Best practices",
        bp(("Pick the status from what the person should do next.", "The table above gives each status's meaning. When two could fit, take the one that asks more of the person: Needs you over Running."),
           ("Say the state in one or two words.", "\"Failed\", \"Needs you\", at most 20 characters with any number, and no articles. A longer explanation is an " + link("inline-message") + ". Wording: " + link("writing") + "."),
           ("Put the count in the word.", "\"2 failed\" is one label. A number alone beside an icon does not say what was counted."),
           ("Keep a status label as text.", "It sits on the background of the row or card it is in; it has no fill, edge or box of its own."))),
    sec("examples", "Do and don't",
        dd(("do", '<div class="x-checks">' + f'<span>types</span>{_st("success", "Passed")}<span>lint</span>{_st("success", "Passed")}<span>tests</span>{_st("danger", "Failed")}' + "</div>", "Each check has its icon, its word and its colour."),
           ("dont", '<div class="x-checks">' + '<span>types</span><i class="x-sq x-ok"></i><span>lint</span><i class="x-sq x-ok"></i><span>tests</span><i class="x-sq x-bad"></i>' + "</div>", "Colour alone: to a red-green colour-blind reader, passed and failed look alike.")),
        dd(("do", _row(_st("danger", "2 failed")), "The word says what the icon means."),
           ("dont", f'<div class="row"><span class="c-status danger">{icon("stop", "sm")}</span></div>', "With no word, nobody can tell that 2 checks failed.")),
        dd(("do", f'<div class="x-group">{_st("danger", "Failed")}{_st("danger", "Stopped")}</div>', "Two danger words, one danger icon."),
           ("dont", f'<div class="x-group">{_st("danger", "Failed")}<span class="c-status danger">{icon("warn", "sm")}Stopped</span></div>', "The warning icon in the danger colour gives two answers.")),
        dd(("do", _line("worker 1", _st("running", "Running")), "The running icon says the work is under way."),
           ("dont", _line("worker 1", f'<span class="c-status info">{icon("info", "sm")}Running</span>'), "With the info icon, a running agent reads as a note."))),
    sec("specs", "Specs",
        specs([("Word: size, weight", "--type-label, --weight-label"),
               ("Icon", "--size-icon-sm"),
               ("Icon to word", "--s2", f"{tok('--s2')}, the gap " + link("icons") + " sets"),
               ("Info and running", "--info"), ("Success", "--success"), ("Warning", "--warning"),
               ("Danger", "--danger"), ("Neutral", "--neutral")])),
    sec("access", "Accessibility",
        bp(("Make the word the text.", "The icon is <code class='code'>aria-hidden</code>; screen readers read the word, so the word must say the state. It is real text that people can select and copy."),
           ("Give each status its own icon.", "Warning and danger have their own outlines, and the other four differ in the mark inside, so a status can be told from its icon without its colour."),
           ("Announce a status that changes.", "A label that changes while the page is open sits in a polite live region: see " + link("accessibility") + "."),
           ("Keep every colour at 4.5:1 on its background.", "The status colours pass on <code class=code>--surface</code> and <code class=code>--ground</code>, and on each status's own subtle fill.")))
])

# ---------- Inline message ----------
def _msg(kind, text, act="", close=False, cls=""):
    ic = {"info": "info", "success": "ok", "warning": "warn", "danger": "stop"}[kind]
    a = f'<a href="#inline-message" {T}>{act}</a>' if act else ""
    c = f'<button class="c-btn quiet icon sm" {T} aria-label="Dismiss message">{icon("close", "sm")}</button>' if close else ""
    end = a + c if (a or c) else "<span></span>"
    if a and c:
        end = f'<span class="row x-tight">{a}{c}</span>'
    return f'<div class="c-msg {kind} {cls}">{icon(ic)}<span>{text}</span>{end}</div>'


_errsum = ('<div class="c-errsum">' + f'<b>{icon("stop")}Fix 2 fields</b><ul>'
           f'<li><a href="#inline-message" {T}>Budget: enter an amount in dollars, for example 40.</a></li>'
           f'<li><a href="#inline-message" {T}>Project: choose temet-work, ask-kit or riski.</a></li></ul></div>')

page("inline-message", "components", "Inline message",
     "An inline message sits next to the thing it is about and says one thing about it: a problem to fix, a risk, a fact, or a result.",
     group="Status", built_from=["surface", "text-styles", "icons", "colour"],
     hero=('<div class="x-msgs">'
           + _msg("danger", "Tests failed on worker 2. Fix the failures and rerun.", "Test log")
           + _msg("warning", "Fleet ds-guide has used $36 of its $40 budget. Raise the budget or stop a worker.", "Budget settings")
           + _msg("info", "Reviewer starts when all 4 workers are done.")
           + _msg("success", "All 4 checks passed on temet-proxy.", "Merge request 812") + "</div>"),
     thumb='<div class="x-w-sm">' + _msg("danger", "The tests check failed on worker 2.") + "</div>",
     summary="Says one thing about the item it sits next to.",
     sections=[
    sec("usage", "Usage",
        usage(["A problem with one panel, table or group of fields, and what to do about it.", "The result of an action, shown where the action happened.",
               "A fact people need before they use the item below it.", "Anything that needs no answer now, at the top of the panel it is about."],
              ["A message about the whole app or page, or one that comes and goes: " + link("messages") + ".", "An error on one field: under the field, see " + link("text-field") + ".",
               "A one-word state: " + link("status-label") + ".", "A decision people must make before going on: " + link("popover-dialog") + "."])),
    sec("anatomy", "Anatomy",
        _anat('<div class="c-msg danger x-w3" data-n="4" data-at="b">' + f'<span class="x-ic" data-n="1" data-at="l">{icon("stop")}</span><span data-n="2" data-at="t">Tests failed on worker 2. Fix the failures and rerun.</span><a href="#inline-message" {T} data-n="3" data-at="r">Test log</a></div>',
             ["Icon: the status's icon, in its colour.", "Text: what happened, then what to do.", "Link, optional: the one place to go next, at the end of the first line; on danger and warning, where the fix is made.",
              f"Fill and edge: the status's subtle grey and a {tok('--line')} edge in the status colour, cut at {tok('--cut-s')}."])),
    sec("variants", "Variants",
        variants([("Danger", _msg("danger", "The tests check failed on worker 2."), "Something failed and needs fixing."),
                  ("Warning", _msg("warning", "Fleet ds-guide has used 90% of its budget."), "Something will need a person soon."),
                  ("Info", _msg("info", "Reviewer starts when the workers are done."), "A fact to know before going on."),
                  ("Success", _msg("success", "All 4 checks passed."), "An action here finished well.")], n=2),
        variants([("Result with a close button", _msg("success", "Fleet ds-guide finished all 16 tasks.", close=True), "A result people may want out of the way. A message about a condition that still holds has no close button."),
                  ("Error summary", _errsum, "At the top of a form that failed to send: one line per field in error, each a link to its field.")], n=2)),
    sec("behaviour", "Behaviour",
        p("The message appears in the place it is about: at the top of the panel, above the table or under the group of fields. It sits in the page's flow and never floats over the controls near it. It stays as long as what it says is true, goes when the cause is fixed, and never closes on a timer. When the same cause changes, the text changes in place."),
        p("When a form fails to send, focus moves to its error summary. Each line links to its field; a line disappears once its field is fixed, and the summary disappears with the last line. A message that appears after the page has loaded is announced: see " + link("accessibility") + ".")),
    sec("practices", "Best practices",
        bp(("Put the message next to what it is about.", "A message at the top of the page about one panel near the bottom is read late, or about the wrong thing. Messages about different causes each sit beside their own subject."),
           ("Word the message by the rule for errors on " + link("writing") + ".", "On danger and warning, the link goes to where the fix is made."),
           ("Give it one link at most.", "A second link makes people choose before they know which one fixes the problem. The text itself holds no other links or styling."),
           ("Show one message per cause.", "Two messages about the same failure read as two failures."),
           ("Say when data is old.", "When the server cannot be reached, a warning over the list says when the data was fetched; the list stays usable."),
           ("Confirm results that took more than one step.", "A merge or a fleet run ends with a success message; a single save gets none."))),
    sec("examples", "Do and don't",
        dd(("do", '<div class="x-wf">' + _msg("danger", "Tests failed on worker 2. Fix the failures and rerun.", "Test log") + "</div>", "It says what failed and what to do next."),
           ("dont", '<div class="x-wf">' + _msg("danger", "Error: exit code 1.") + "</div>", "An exit code says something failed but nothing about what or how to fix it.")),
        dd(("do", '<div class="x-wf">' + _msg("success", "All 4 checks passed on temet-proxy.") + "</div>", "The icon and colour say success along with the words."),
           ("dont", '<div class="x-wf"><div class="c-msg success x-noicon"><span></span><span>All 4 checks passed on temet-proxy.</span><span></span></div></div>', "An edge colour alone does not say which status it is: see " + link("status-label") + ".")),
        dd(("do", '<div class="c-surface x-pad-list x-wf">' + _msg("warning", "Sessions shown are from 10:05. The server is not reachable; the list updates when it is back.") + _line("session 41", _st("running", "Running")) + _line("session 40", _st("success", "Done")) + "</div>", "The list stays in view, and the message says how old it is."),
           ("dont", '<div class="c-surface x-pad-list x-wf">' + _msg("warning", "The server is not reachable.") + "</div>", "The list is gone, and nothing says what was there or when it was fetched."))),
    sec("specs", "Specs",
        specs([("Padding: top and bottom, sides", "--s2, --s3"),
               ("Icon", "--size-icon", f"{tok('--size-icon')} beside {tok('--type-body')} text, as " + link("icons") + " sets; lined up with the first line"),
               ("Icon to text, text to link", "--s2"),
               ("Text", "--type-body, --text"),
               ("Text measure", "--measure"),
               ("Link weight", "--weight-label", f"{tok('--weight-label')}; its line and colours are a " + link("link") + "'s"),
               ("Corner", "--cut-s"),
               ("Fill: danger, warning, info, success", "--danger-subtle, --warning-subtle, --info-subtle, --success-subtle"),
               ("Icon and edge colour", "--danger, --warning, --info, --success", "the status colour on the icon and a " + tok("--line") + " edge; the fill stays grey"),
               ("Close button", "--size-control-sm", f"a small quiet icon button, {tok('--size-control-sm')}"),
               ("Elevation", "--depth-flat", "flat: it is part of the page"),
               ("Size", "", "as wide as the item it is about; as tall as its text")])),
    sec("access", "Accessibility",
        bp(("Announce a message that appears later.", "<code class='code'>role=\"alert\"</code> for danger, <code class='code'>role=\"status\"</code> for the others. A message present when the page loads has no role."),
           ("Hide the icon from screen readers.", "The text says the status in words, so the icon is <code class='code'>aria-hidden</code>. The fill is decoration, so it needs no contrast against the page."),
           ("Name the link for where it goes.", "\"Test log\" makes sense when read out on its own."),
           ("Put the link, then the close button, in the tab order.", "Escape leaves the message alone; it is part of the page."),
           ("Let an error summary take focus.", "It has <code class='code'>tabindex=\"-1\"</code>, so focus can move to it when the form fails, and its heading is read first."))),
])

# ---------- Progress ----------
def _bar(label, val="", pct=None, lid="", act=""):
    v = f'<span class="val">{val}</span>' if val else ""
    if pct is None:
        bar = f'<div class="c-progress indet" role="progressbar" aria-labelledby="{lid}"><span class="c-progress-fill"></span></div>' if lid else '<div class="c-progress indet"><span class="c-progress-fill"></span></div>'
    else:
        bar = f'<div class="c-progress"><span class="c-progress-fill" style="width:{pct}%"></span></div>'
    return f'<div class="c-prog"><div class="c-prog-head"><b>{label}</b>{v}{act}</div>{bar}</div>'


def _count(label, val, step=""):
    s = f'<span class="x-hint">{step}</span>' if step else ""
    return f'<div class="c-prog"><div class="c-prog-head"><b>{label}</b><span class="val">{val}</span></div>{s}</div>'


# The indexing bar works: Cancel stops it and says so; Run again starts it over; at the end the result replaces it.
_prog_hero = ('<div class="demo x-prog-demo">'
              '<div class="c-prog" data-index-demo><div class="c-prog-head"><b id="pg-h1">Indexing sessions</b><span class="row x-tight"><span class="val">1,240 of 2,000</span>'
              '<button class="c-btn quiet sm" data-prog-act>Cancel</button></span></div>'
              '<div class="c-progress" role="progressbar" aria-labelledby="pg-h1" aria-valuemin="0" aria-valuemax="2000" aria-valuenow="1240" aria-valuetext="1,240 of 2,000 sessions"><span class="c-progress-fill" style="width:62%"></span></div>'
              '<div class="x-prog-out" role="status"></div></div>'
              '<div class="c-prog"><div class="c-prog-head"><b id="pg-h2">Starting fleet ds-guide</b></div><div class="c-progress indet" role="progressbar" aria-labelledby="pg-h2"><span class="c-progress-fill"></span></div></div>'
              + _count("Running checks on worker 2", "3 of 4", "Tests") + "</div>")

page("progress", "components", "Progress",
     "Progress shows that work is under way and, when it can, how much is done: a bar for one long task, or a count for a set of steps.",
     group="Status", built_from=["surface", "text-styles", "motion"],
     hero=_prog_hero,
     thumb='<div class="x-w-sm">' + _bar("Indexing sessions", "62%", 62) + "</div>",
     summary="Shows that work is under way and how much is done.",
     sections=[
    sec("usage", "Usage",
        usage(["A wait long enough to need progress, as set on " + link("motion") + ", with a known total: a bar with a value.", "A wait with no known total yet: a running bar.",
               "A set of separate steps, such as checks: a count.", "A wait beside one control, where a label does not fit: a small running line.", "A level within a range, such as budget used: a meter."],
              ["A button whose own action is running: the button's loading state, see " + link("button") + ".", "The final state of the work: " + link("status-label") + "."])),
    sec("anatomy", "Anatomy",
        _anat('<div class="c-prog x-w2"><div class="c-prog-head"><b data-n="1" data-at="l">Indexing sessions</b><span class="val" data-n="2" data-at="r">1,240 of 2,000</span></div>'
              '<div class="c-progress"><span class="c-progress-fill" style="width:62%" data-n="4" data-at="b"></span><i class="x-track-mark" data-n="3" data-at="b"></i><i class="x-stop-mark" data-n="5" data-at="r"></i></div></div>',
              ["Label: what is running, in words.", "Value: count completed out of the total; the label supplies the unit.",
               f"Track: the whole amount, {tok('--size-progress')} of <code class=code>--rule</code>.", "Fill: the part that is done, in <code class=code>--text</code>.",
               "Stop mark: a square of <code class=code>--text</code> at the end of the track, so its end is seen."])),
    sec("variants", "Variants",
        variants([("Bar", '<div class="x-wf">' + _bar("Indexing sessions", "1,240 of 2,000", 62) + "</div>", "The total is known. The fill grows and never goes back."),
                  ("Running bar", '<div class="x-wf">' + _bar("Starting fleet ds-guide") + "</div>", "No total yet. A segment runs along the track until the work ends or a total is known.")], n=2),
        variants([("Count", '<div class="x-wf">' + _count("Running checks on worker 2", "3 of 4", "Tests") + "</div>", "A few separate steps. The count says how many are done out of how many, and the line under it names the current step."),
                  ("Meter", '<div class="x-wf"><div class="c-prog"><div class="c-prog-head"><b id="pg-m1">Fleet ds-guide budget</b><span class="val">$36 of $40</span></div><div class="c-progress" role="meter" aria-labelledby="pg-m1" aria-valuemin="0" aria-valuemax="40" aria-valuenow="36" aria-valuetext="$36 of $40"><span class="c-progress-fill" style="width:90%"></span></div><div class="x-count"><span class="x-hint">$0</span><span class="x-hint">$40</span></div></div></div>', "The same bar for a level within a range; its limit sits at the end that matters, the top of the budget. A few separate units, such as 4 workers, use a count instead. When the level passes a limit, a " + link("status-label") + " says so.")], n=2)),
    sec("sizes", "Sizes",
        variants([(f"Bar, {tok('--size-progress')}", '<div class="x-wf">' + _bar("Indexing sessions", "1,240 of 2,000", 62) + "</div>", "With a label and a value, everywhere there is room."),
                  (f"Small line, {tok('--line-2')}", '<div class="x-wf x-list-wrap">' + _search("Search sessions in temet-work", value="ask router", w="x-wf") + '<div class="c-progress sm indet"><span class="c-progress-fill"></span></div></div>', "No label and no stop mark, under the control it belongs to.")], n=2)),
    sec("states", "States",
        p("Progress has no hover or focus of its own. It adds four states: stalled, done, loading content and reduced motion."),
        variants([("Stalled", '<div class="x-wf x-list-wrap">' + _bar("Indexing sessions", "1,240 of 2,000", 62) + _msg("warning", "Indexing stopped: the disk is full. Free 2 GB, then run indexing again.") + "</div>", "The bar holds still, and an " + link("inline-message") + " says what happened and what to do."),
                  ("Done", '<div class="c-surface x-pad-list x-wf">' + _line("Search index", _st("success", "2,000 sessions indexed")) + "</div>", "The result replaces the bar.")], n=2),
        variants([("Loading content", '<div class="c-surface x-pad-list x-wf">' + "".join(f'<div class="c-line"><i class="x-ph x-ph-k"></i><i class="x-ph"></i></div>' for _ in range(3)) + "</div>", "Blocks of <code class=code>--sunken</code> the size of the rows to come hold their place, with no shimmer, until the rows arrive."),
                  ("Reduced motion", '<div class="x-wf"><div class="c-prog"><div class="c-prog-head"><b>Starting fleet ds-guide</b></div><div class="c-progress x-still"><span class="c-progress-fill"></span></div></div></div>', "The running bar becomes a still, faint bar across the whole track; the label says what is happening.")], n=2)),
    sec("behaviour", "Behaviour",
        table(["Event", "What happens"], [
            ["The total becomes known", "The running bar becomes a bar with a value."],
            ["A new value arrives", "The fill moves forward to it; it never moves back. A time left, when shown, updates at most once a second."],
            ["Cancel is clicked", "The work stops and a message says where it stopped. When stopping would lose work, Cancel asks first: see " + link("popover-dialog") + "."],
            ["The work stalls", "The bar holds still and an " + link("inline-message") + " says what happened and what to do."],
            ["The estimate was too short", "The bar waits at its end and the value says \"Almost done\"."],
            ["The estimate was too long", "The fill jumps ahead to the true value."],
            ["The work ends", "The result replaces the bar, as a " + link("status-label") + " or an " + link("inline-message") + ". No timer removes the bar before then."]]),
        p("The same kind of work shows its progress in the same place every time. A wait for a whole page is one bar at the top of the content; a card or panel that is loading shows a running bar along its top edge; in a toolbar or the top bar, progress keeps one place; more rows loading show below the last row, where they will appear. One row's action shows its progress in that row only. Work goes on while people visit other pages, and its progress is still there when they come back. Content that changes while people watch updates in place, with no Refresh button, and large data is fetched before it is needed when the next step is clear.")),
    sec("practices", "Best practices",
        bp(("Say what is running.", "\"Indexing sessions\" tells people what they are waiting for; \"Loading\" does not. Wording: " + link("writing") + "."),
           ("Show a count out of the total.", "When the label names the unit, the value can be 1,240 of 2,000. Use a percentage when there is no countable unit."),
           ("Use a count for a few separate steps.", "\"3 of 4 checks\" says how many are done out of how many; a bar for four steps jumps in quarters."),
           ("Show one progress for a batch.", "Stopping 12 sessions shows one bar and \"4 of 12 sessions\"."),
           ("Report at an even, true pace.", "Update the fill from completed work."),
           ("Keep the fill moving forward.", "A fill that shrinks reads as lost work. If the total grows, the value text says so and the fill holds."),
           ("Give the time left in words.", "\"About 2 minutes left\" beside the value, once a tenth of the work is done."),
           ("Give long work a Cancel button.", "\"Cancel\" sits at the end of the row; the progress label identifies the task."))),
    sec("examples", "Do and don't",
        dd(("do", '<div class="x-w2">' + _bar("Indexing sessions", "1,240 of 2,000", 62) + "</div>", "The label and the count say what is running and how far it has got."),
           ("dont", '<div class="x-w2">' + _bar("Loading...", "", 62) + "</div>", "A bar and \"Loading\" say nothing about what or how much.")),
        dd(("do", '<div class="x-w2">' + _count("Running checks on worker 2", "3 of 4", "Tests") + "</div>", "The count says how many checks are done, and the line under it names the current one."),
           ("dont", '<div class="x-w2">' + _bar("Running checks on worker 2", "75%", 75) + "</div>", "75% hides that one check is left.")),
        dd(("do", '<div class="x-w2">' + _bar("Stopping sessions", "4 of 12", 33) + "</div>", "One bar for the batch, counted in sessions."),
           ("dont", '<div class="x-w2 x-list-wrap">' + _bar("Stopping session 41", "", 80) + _bar("Stopping session 42", "", 55) + _bar("Stopping session 43", "", 20) + "</div>", "Separate bars obscure the batch total."))),
    sec("specs", "Specs",
        specs([("Track height: bar, small line", "--size-progress, --line-2"),
               ("Track", "--rule"),
               ("Fill", "--text"),
               ("Smallest fill", "--size-progress", f"a {tok('--size-progress')} square, never thinner"),
               ("Stop mark", "--size-progress, --text", f"{tok('--size-progress')} square, {tok('--text')}"),
               ("Corner", "--size-progress", f"square: a {tok('--size-progress')} bar has no cut"),
               ("Label", "--type-label, --weight-label"),
               ("Value", "--type-label, --text-muted", f"{tok('--type-label')}, {tok('--text-muted')}, tabular figures, at the end of the label row"),
               ("Label row to track", "--s2"),
               ("Running segment", "--d-loop", f"about a third of the track long, one pass every {tok('--d-loop')}"),
               ("Placeholder blocks", "--sunken"),
               ("Width", "", "fills the width of its container; the fill grows from the start edge")])),
    sec("access", "Accessibility",
        bp(("Give a bar <code class='code'>role=\"progressbar\"</code>.", "With <code class='code'>aria-valuemin</code>, <code class='code'>aria-valuemax</code>, <code class='code'>aria-valuenow</code> and <code class='code'>aria-valuetext</code> set to the count and unit: \"1,240 of 2,000 sessions\"."),
           ("Name the bar by its label.", "<code class='code'>aria-labelledby</code> points at the label, so the bar is read as \"Indexing sessions\"."),
           ("Leave the value off a running bar.", "Without <code class='code'>aria-valuenow</code>, screen readers announce it without an amount."),
           ("Give a meter <code class='code'>role=\"meter\"</code>.", "A level such as budget used has the same value attributes as a bar."),
           ("Announce completion once.", "The result that replaces the bar goes in a live region: see " + link("accessibility") + ". The value is read when someone asks for it, never at each new number."),
           ("Put Cancel after the label in the tab order.", "It is the only part of the progress that takes focus."))),
])

# ---------- Tooltip ----------
def _tipped(trigger, text, start=False):
    return f'<span class="x-tipwrap">{trigger}<span class="c-tip x-tip-below{" x-tip-start" if start else ""}">{text}</span></span>'


def _ib(ic, name="", live=False, cls="quiet", extra=""):
    if live:
        return f'<button class="c-btn {cls} icon" aria-label="{name}" data-xtip="{name}" {extra}>{icon(ic)}</button>'
    return f'<button class="c-btn {cls} icon" {T} aria-label="{name}">{icon(ic)}</button>'


_PATH = "/mnt/data/projects/temet/temet-work/.claude/plans/ask-router.md"
_rich = ('<div class="x-tipwrap x-rich-wrap"><span class="row x-tight"><span class="c-label">Fleet budget</span>' + _ib("info", "About fleet budget", cls="quiet sm") + '</span>'
         '<div class="c-surface raised x-rich x-tip-below x-tip-start"><span>No new agent starts once the fleet has spent its daily limit.</span>'
         f'<div>{_b("Settings", "quiet sm", extra='aria-label="Settings for fleet budget"')}</div></div></div>')

# Every trigger in the hero is live; the first opens its tooltip when the page is shown, and the next hover replaces it.
_tip_hero = ('<div class="x-tip-hero">'
             '<div class="row x-tight">'
             + _ib("filter", "Filter sessions", live=True, extra="data-xtip-open") + _ib("sort", "Sort sessions", live=True) + _ib("more", "More actions for temet-work", live=True) + "</div>"
             '<div class="c-surface x-pad-list x-w3">'
             '<div class="c-line"><span class="x-k">reviewer</span><span class="x-trunc" tabindex="0" data-xtip data-xtip-trunc>/mnt/data/projects/temet/temet-work/.claude/reviews/ask-router-review.md</span></div>'
             f'<div class="c-line"><span class="x-k">planner</span><span class="x-trunc" tabindex="0" data-xtip data-xtip-trunc>{_PATH}</span></div>'
             '</div></div>')

page("tooltip", "components", "Tooltip",
     "A tooltip shows a short piece of text next to the thing it belongs to: the name of an icon button, or the whole of a value that is cut off. It appears on hover and on keyboard focus.",
     group="Status", built_from=["surface", "text-styles", "elevation", "motion"],
     hero=_tip_hero,
     thumb=_tipped(_ib("filter", "Filter sessions"), "Filter sessions"),
     summary="Names an icon button, or shows a cut-off value in full.",
     sections=[
    sec("usage", "Usage",
        usage(["The name of an icon button, or of an icon that stands for a kind of thing.", "The whole text of a value cut off with an ellipsis, such as a long path.", "A keyboard shortcut for a control, after its name.",
               "A short definition with one way to act on it: a rich tooltip."],
              ["Anything people must read to do their work: put it on the page.", "Help for a task: a line on the page for a short task, a guide people can close for a long one.", "Help that stays open, or opens on a click: " + link("popover-dialog") + ".",
               "Errors and warnings: " + link("inline-message") + "."])),
    sec("anatomy", "Anatomy",
        _anat(_tipped(f'<button class="c-btn quiet icon" {T} data-n="1" data-at="l">{icon("filter")}</button>', '<span data-n="3" data-at="b">Filter</span>').replace('class="c-tip x-tip-below"', 'class="c-tip x-tip-below" data-n="2" data-at="r"', 1).replace('class="x-tipwrap"', 'class="x-tipwrap x-zoom"', 1),
              ["Trigger: the icon button or the cut-off value.", f"Container: an inverse surface cut at {tok('--cut-s')}, on the raised level of " + link("elevation") + ".", "Text: the name or the full value, on one line where it fits."])),
    sec("variants", "Variants",
        variants([("Name of an icon button", _tipped(_ib("sort", "Sort sessions"), "Sort sessions"), "The same words as the button's accessible name."),
                  ("Full value", _tipped(f'<span class="x-trunc">{_PATH}</span>', _PATH, start=True), "Shown only while the value is cut off; it starts at the value's start edge.")], n=2),
        variants([("With a shortcut", _tipped(_ib("search", "Search sessions"), 'Search sessions <span class="x-key">/</span>'), "The shortcut follows the name."),
                  ("Rich", _rich, "A heading, a sentence and at most one button, on a surface below its trigger. It stays open while the pointer or focus is inside it.")], n=2)),
    sec("behaviour", "Behaviour",
        table(["Input", "What happens"], [
            ["The pointer rests on the trigger", "The tooltip appears below it after <code class=code>--d-tooltip-delay</code>."],
            ["Keyboard focus reaches the trigger", "The tooltip appears after the same delay."],
            ["The pointer leaves", "The tooltip goes after <code class=code>--d-tooltip-hide</code>; it stays while the pointer is on it."],
            ["Focus moves to another control", "The tooltip goes at once. Focus moving into a rich tooltip keeps it open."],
            ["Escape", "The tooltip goes and focus stays where it was."],
            ["The pointer moves to another trigger while a tooltip shows", "The next tooltip replaces it at once, with no delay: only one shows at a time."]]),
        p("The tooltip moves above its trigger when there is no room below, stays inside the window and never covers its trigger. It fades in and out without moving: see " + link("motion") + ". Tooltips work inside a dialog as anywhere else. The words can follow the state of their control: a session's run button says \"Start session\" while the session is stopped and \"Stop\" while it runs."),
        stage('<div class="row x-tight">'
              + _ib("filter", "Filter sessions", live=True) + _ib("sort", "Sort sessions", live=True) + _ib("plus", "Add agent", live=True) + _ib("more", "More actions for temet-work", live=True) + "</div>"
              '<div class="c-line"><span class="x-k">worker 1</span><span class="x-trunc" tabindex="0" data-xtip data-xtip-trunc>/mnt/data/projects/temet/temet-work/.claude/worktrees/worker-1/src/router.rs</span></div>', "center x-mt3 x-room-below"),
        cap("Hover or focus a control to see its name; focus the path to read it in full.")),
    sec("practices", "Best practices",
        bp(("Use the button's accessible name as the tooltip.", "The two never differ; their words follow " + link("writing") + "."),
           ("Describe only the control under the pointer.", "Its neighbours have their own tooltips, and the task as a whole belongs on the page."),
           ("Say what the control does here.", "A tooltip never explains how a kind of control works; on a switch it names the setting."),
           ("Leave a button with a visible label without a tooltip.", "A tooltip that repeats \"Start session\" under a button that says it adds nothing."),
           ("Keep it to one line of plain text.", f"About 40 characters fit in {tok('--size-tooltip-max')}. No links or formatting; only a rich tooltip holds a button."),
           ("Never put the only copy of something in a tooltip.", "People see it only while they point at the control or focus it, and many never do."),
           ("Give a disabled control a tooltip only to say why.", "\"Choose a project to start a session\" on a disabled Start session button, and the page says so as well."))),
    sec("examples", "Do and don't",
        dd(("do", _tipped(_ib("filter", "Filter sessions"), "Filter sessions"), "The tooltip names an icon that has no label."),
           ("dont", _tipped(_b("Start session", "primary"), "Start session"), "The tooltip repeats the label already on the button.")),
        dd(("do", _tipped(_ib("more", "More actions for temet-work"), "More actions for temet-work"), "A short name, read at a glance."),
           ("dont", _tipped(_ib("more", "More actions for temet-work"), "Opens a list of actions you can take on this project. Some of them cannot be undone, so read each one first."), "Instructions in a tooltip vanish while people read them.")),
        dd(("do", _tipped(_ib("play", "Start session"), "Start session"), "The session has stopped, so the words say what a click does now."),
           ("dont", _tipped(_ib("play", "Start or stop session"), "Start or stop session"), "Naming both states leaves people to work out which one a click gives."))),
    sec("specs", "Specs",
        specs([("Fill", "--ink", f"{tok('--ink')}, an inverse surface"),
               ("Text: size, line height, colour", "--type-caption, --leading-caption, --on-ink"),
               ("Padding", "--s1 --s2", f"{tok('--s1')} above and below, {tok('--s2')} at the sides"),
               ("Maximum width", "--size-tooltip-max", f"{tok('--size-tooltip-max')}, then the text wraps, a long path anywhere"),
               ("Corner", "--cut-s"),
               ("Shadow", "--depth-raised", "raised level"),
               ("Gap from the trigger: control, plain text", "--s1, --s2"),
               ("Delay before showing", "--d-tooltip-delay"),
               ("Delay before hiding", "--d-tooltip-hide"),
               ("Shortcut key", "--face-code", f"{tok('--face-code')}, after the name"),
               ("Rich: fill, edge, width", "--surface, --rule, --size-popover", f"{tok('--surface')}, {tok('--line')} {tok('--rule')}, {tok('--size-popover')}"),
               ("Rich: padding", "--pad-surface", f"{tok('--pad-surface')} on every side")])),
    sec("access", "Accessibility",
        bp(("Put the tooltip's words in the accessible name.", "An icon button has <code class='code'>aria-label</code> with the same words, so screen readers do not depend on the tooltip."),
           ("Link a tooltip that adds to the name.", "It has <code class='code'>role=\"tooltip\"</code> and an id, and the trigger points at it with <code class='code'>aria-describedby</code>. A tooltip that only repeats the name is not linked, so it is not read twice."),
           ("Show it on focus too.", "Keyboard users see the name when they tab to an icon button."),
           ("Hide it on Escape.", "The tooltip goes without moving focus, so people can see what was under it."),
           ("Let Tab reach the button in a rich tooltip.", "Focus moves into it in reading order and back out to the next control; it never stays trapped there."))),
])


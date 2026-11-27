from kit import *
from ia import IA
from pages_templates import focus, key, tool

T = 'tabindex="-1"'  # drawings are pictures: not in the keyboard order


def layer(n, sid, name, show, made, wide=False):
    return (f'<div class="t-layer{" wide" if wide else ""}"><header><b class="tpl-n">{n}</b>{link(sid, name)}</header>'
            f'<div class="t-show">{show}</div><footer><p>{made}</p>{pages_in(sid)}</footer></div>')


def spec(drawing, name, value=""):
    """A specimen: a token with its value, or a building block by name."""
    label = f'<span class="code">{name}</span><span>{value}</span>' if value else f'<span class="t-name">{name}</span>'
    return f'<div>{drawing}{label}</div>'


# One chain from values to a page: the button is in the page header, and the page header is region 3 of the tool page.
page_header = (f'<div class="t-phead"><span class="c-text-caption">temet-work</span>'
               f'<div class="t-phead-row"><span class="c-text-title">Sessions</span><span class="t-count">12</span>'
               f'<button class="c-btn quiet icon t-push" aria-label="More actions for sessions" {T}>{icon("more")}</button>'
               f'<button class="c-btn primary" {T}>Start</button></div>'
               f'<div class="t-phead-meta"><span class="c-status info">{icon("running", "sm")}3 running</span>'
               f'<span class="c-status neutral">{icon("wait", "sm")}2 waiting</span></div>'
               f'<div class="t-tabs"><div class="c-tabs" role="tablist"><button class="c-tab" role="tab" aria-selected="true" {T}>All <span class="cnt">12</span></button>'
               f'<button class="c-tab" role="tab" aria-selected="false" {T}>Mine <span class="cnt">5</span></button>'
               f'<button class="c-tab" role="tab" aria-selected="false" {T}>Starred <span class="cnt">2</span></button><span class="c-tab-ind"></span></div></div></div>')

BLOCK = ('<div class="t-specs">'
         + spec('<span class="t-bb-surface"><span class="sk"></span><span class="sk"></span><span class="sk"></span></span>', "Surface")
         + spec('<span class="t-bb-type"><span class="c-text-subsection">Heading</span><span class="c-text-body">Body text</span>'
                '<span class="c-text-caption muted">Caption</span></span>', "Text styles")
         + spec('<span class="t-bb-div"><span class="c-text-label">planner</span><span class="c-divider"></span><span class="c-text-label">worker 1</span></span>', "Divider")
         + spec(f'<span class="t-bb-states"><span>{icon("plus", "sm")}</span><span class="hov">{icon("plus", "sm")}</span><span class="prs">{icon("plus", "sm")}</span></span>',
                "Interaction states") + "</div>")



def pages_in(section):
    return '<span class="t-pages">' + " ".join(link(pid) for pid, s, _, _ in IA if s == section) + "</span>"


layers_fig = '<div class="t-layers">' + "".join([
    layer(1, "foundations", "Foundations",
          '<div class="t-specs">'
          + spec('<i style="background:var(--accent)"></i>', "--accent", tok("--accent"))
          + spec('<span class="t-aa">Aa</span>', "--face-text", "Archivo")
          + spec('<i class="t-space"></i>', "--s4", tok("--s4"))
          + spec('<i class="t-cutbox"></i>', "--cut-m", tok("--cut-m")) + "</div>",
          "The values every item uses, each a token, and the principles behind them."),
    layer(2, "blocks", "Building blocks", BLOCK,
          "Made from foundations: the parts every component shares."),
    layer(3, "components", "Components",
          '<div class="t-specs">'
          + spec(f'<button class="c-btn primary" {T}>Start</button>', "Button")
          + spec(f'<input class="c-input t-bb-field" {T} value="temet-work" aria-label="Project">', "Text field")
          + spec(f'<input type="checkbox" role="switch" class="c-switch" {T} checked aria-label="Compact rows">', "Switch")
          + spec(f'<span class="c-status info">{icon("running", "sm")}Running</span>', "Status label") + "</div>",
          "Made from building blocks: single controls and labels."),
    layer(4, "patterns", "Patterns", '<div class="t-win">' + page_header + "</div>",
          "Made from components: parts of a screen. This page header holds the Start button.", wide=True),
    layer(5, "templates", "Templates", focus(tool(), "t-ph"),
          "Made from patterns: whole pages, drawn as regions. The page header is the region framed in white.", wide=True),
]) + "</div>"


def pp(n, body):
    return f'<div class="t-pp" data-n="{n}" data-at="l">{body}</div>'


def sk(w, cls=""):
    return f'<i class="sk {cls}" style="width:{w}"></i>'


page_parts = ('<div class="t-page">'
              + pp(1, sk("44%", "t") + sk("92%") + sk("70%"))
              + pp(2, sk("56%", "a"))
              + pp(3, '<i class="t-box tall"></i>')
              + pp(4, '<div class="t-2"><div>' + sk("80%") + sk("64%") + '</div><div>' + sk("72%") + sk("58%") + "</div></div>")
              + pp(5, '<div class="t-2"><i class="t-box"></i><div>' + sk("70%") + sk("84%") + sk("60%") + "</div></div>")
              + pp(6, '<div class="t-3"><i class="t-box"></i><i class="t-box"></i><i class="t-box"></i></div>')
              + pp(7, sk("96%") + sk("74%"))
              + pp(8, sk("88%") + sk("82%") + sk("66%"))
              + pp(9, '<div class="t-2"><i class="t-box"></i><i class="t-box"></i></div>')
              + pp(10, sk("100%") + sk("100%") + sk("100%"))
              + pp(11, sk("86%") + sk("62%"))
              + "</div>")

top_bar = (f'<div class="c-top" style="width:100%"><a class="c-brand" data-n="1" data-at="b" {T}><span class="c-mark"></span>Quarry</a>'
           f'<nav class="c-top-links" aria-label="Sections"><a aria-current="page" data-n="2" data-at="b" {T}>Runs</a><a {T}>Checks</a><a {T}>Costs</a></nav>'
           f'<div class="c-top-end"><button class="c-btn primary sm" {T}>Start run</button></div></div>')

page("overview", "start", "Design system",
     "The colours, type, components and page layouts for desktop apps and sites, and the rules for putting them together. Every page is drawn for a window " + tok("--size-window") + " wide. Every item belongs to one of five layers, and its page lists the lower-layer items it is built from, as set on " + link("principles") + ".",
     hero=layers_fig, hero_cls="left",
     sections=[
    sec("rules", "Build rules",
        bp(("Define every item on its own page before a product uses it.", "A product uses only the items this guide defines, each built from the items its page lists."),
           ("Use a variant for a change of look and a composition for a change of structure.", "A danger button is a variant of the button. A button that opens a menu is a button and a menu."),
           ("Take every value from a token.", "No item holds a raw colour, size, face or duration."),
           ("State each rule once.", "A rule lives on the page that owns it, and every other page links there."),
           ("Build the order first, then the emphasis.", "Size, weight and place set what matters first; the accent and the status colours go on only where those are not enough."),
           ("Mark what an agent wrote.", "Text an agent wrote carries the agent's name, such as planner, so readers can tell it from the product's own text."),
           ("Try every item on real work before its page is done.", "Use it in a product, on real sessions and fleets, with people who use a keyboard or a screen reader and people who see colour differently, as " + link("accessibility") + " sets out. Watch how quickly someone new learns it, how quickly people finish, where they make mistakes, whether they find the way again next time and whether they like using it, and try it again with someone new once it is built."))),
    sec("reading", "Reading a page",
        p("A component or pattern page has these parts, in this order, where they apply."),
        anat(page_parts, [
            "Lede: what the item is and what it is for.",
            "Built from: the items from lower layers it is made of, each linked.",
            "Drawing: the item drawn large, working where it can be.",
            "Usage: when to use it, for which people and tasks, and what to use instead.",
            "Anatomy: its parts, numbered on a drawing and named in a list.",
            "Variants, sizes and states: the forms it takes. States appear only where they differ from the interaction states.",
            "Behaviour: what it does when people use it.",
            "Best practices: what the tokens leave to the author, each a bold instruction followed by the reason for it.",
            "Do and don't: pairs of drawings, each with a caption naming the difference. Caution marks a choice that is allowed where a better one exists.",
            "Specs: what the tokens already set: every measurement, colour and duration, as a token and its value.",
            "Accessibility: its keys, focus, names and announcements."]),
        '<p class="t-after">A template has Regions and Choices after What it is for, in place of Anatomy, Variants, Specs and Accessibility; its keyboard order comes from ' + link("app-shell") + ". Foundation and building-block pages have topic sections, best practices, do and don't, and a table of their tokens or specs; Principles has its principles and do and don't.</p>"),
    sec("projects", "Projects",
        p("The system has one theme, dark. A project is built for one kind of work; it sets its own name and accent and keeps everything else as it is here."),
        anat(top_bar, [
            "Name: the project's own, beside the system's mark, whose small square takes the project's accent.",
            "Accent: the system's magenta until the project sets its own."]),
        '<p class="t-after">The mark, its sizes and its grounds are on ' + link("images") + "; apart from the sign-in and empty pages described there, the mark appears only in the top bar. A project sets the accent tokens together: <code class='code'>--accent-subtle</code>, <code class='code'>--accent-line</code>, <code class='code'>--accent</code>, <code class='code'>--accent-strong</code> and <code class='code'>--on-accent</code>, with their more-contrast values; " + link("colour") + " shows them and the accent's uses. A project's accent stays as far from the info, success, warning and danger colours, for a red-green colour-blind reader, as the magenta does, and meets the contrast " + link("accessibility") + " sets.</p>"),
    sec("tokens", "Tokens",
        p("A token is a named value, written as a CSS custom property. Its name says what the value is for, such as <code class='code'>--text-muted</code> or <code class='code'>--size-control</code>, so the name and its uses stay the same when the value changes. Names run from the family to the role: <code class='code'>--size-row</code>, <code class='code'>--size-row-compact</code>."),
        p("Tokens are defined in <code class='code'>:root</code> blocks: the system's in <a href='tokens-components.css'><code class='code'>tokens-components.css</code></a>, and a few pattern sizes in <a href='patterns.extra.css'><code class='code'>patterns.extra.css</code></a>. Under more contrast, a second block gives some colour tokens values with more contrast. Changing a value in its block changes every item that uses it. The specs tables read their values from the same blocks."),
        '<div class="t-toktable">' + table(["Family", "Tokens", "Values", "Page"], [
            ["Colour", "<code class='code'>--ground</code>, <code class='code'>--surface</code>, <code class='code'>--text</code>, <code class='code'>--accent</code>, <code class='code'>--info</code>", "Hueless greys, one accent, status and chart colours", link("colour")],
            ["Type", "<code class='code'>--face-text</code>, <code class='code'>--type-body</code>, <code class='code'>--weight-label</code>", "Faces, sizes from " + tok("--type-caption") + " to " + tok("--type-figure") + ", weights", link("typography")],
            ["Space", "<code class='code'>--s1</code> to <code class='code'>--s8</code>", tok("--s1") + " to " + tok("--s8"), link("spacing")],
            ["Shape", "<code class='code'>--cut-s</code>, <code class='code'>--cut-m</code>, <code class='code'>--cut-l</code>, <code class='code'>--line</code>", tok("--cut-s", "--cut-m", "--cut-l") + " cuts", link("shape")],
            ["Depth", "<code class='code'>--depth-card</code>, <code class='code'>--depth-raised</code>, <code class='code'>--material-bar</code>", "Four levels and the materials", link("elevation") + ", " + link("surface")],
            ["Motion", "<code class='code'>--d-state</code>, <code class='code'>--ease-out</code>", "Movement from " + tok("--d-state") + " to " + tok("--d-stage") + ", the loading bar's sweep, delays and display times, easing curves", link("motion")],
            ["Size", "<code class='code'>--size-control</code>, <code class='code'>--size-row</code>, <code class='code'>--size-nav</code>", "Heights of controls and rows, widths of regions", link("layout") + ", " + link("app-shell")]]) + "</div>"),
])

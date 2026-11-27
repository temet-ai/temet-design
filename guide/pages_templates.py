import re

from kit import *

# Templates are drawn as region diagrams: the window at --k of its size, each region framed, numbered and labelled
# with a link to the pattern that fills it, its content shown as lines. Styles in templates.extra.css.


def sk(w, cls=""):
    """A line standing for text, w wide."""
    return f'<i class="sk {cls}" style="width:{w}"></i>'


def L(on, n, pid, text=None):
    """The number and label of a region, linking to the pattern that fills it. Off in small drawings."""
    return f'<span class="tpl-lbl"><b class="tpl-n">{n}</b>{link(pid, text)}</span>' if on else ""


def G(on):
    """An invisible label, so a region without one lines up with its labelled neighbour."""
    return '<span class="tpl-lbl t-ghost" aria-hidden="true"><b class="tpl-n"></b></span>' if on else ""


def focus(html, *marks):
    """Outline the regions a do or don't caption talks about: each mark is a class in the drawing."""
    for m in marks:
        html = re.sub(r'class="([^"]*\b' + re.escape(m) + r'\b[^"]*)"', r'class="\1 t-focus"', html)
    return html


def key(n, name):
    """A region's number and name, for the Regions table."""
    return f'<span class="tpl-key"><b class="tpl-n">{n}</b>{name}</span>'


def win(main, pane="", cls="", over=""):
    """The window: top bar, nav bar, main area and, when given, the side pane."""
    on = cls in ("", "compact")
    return (f'<div class="tpl {cls}{" pane" if pane else ""}">{top_bar(on)}{nav_bar(on)}<div class="tpl-main">{main}</div>'
            + (f'<div class="tpl-pane">{pane}</div>' if pane else "") + over + "</div>")


def top_bar(on):
    return (f'<div class="tpl-top">{L(on, 1, "top-bar")}<i class="t-mark"></i>' + sk("5%", "a") + sk("5%") + sk("5%") + sk("5%")
            + '<i class="t-fld w2 t-push"></i></div>')


def nav_bar(on):
    return (f'<div class="tpl-nav">{L(on, 2, "nav-bar")}<div class="t-cur">' + sk("58%", "d") + "</div>"
            + "".join(f'<div class="t-item">{sk(w)}</div>' for w in ("70%", "48%", "62%", "54%")) + '<div class="t-fill nav"></div></div>')




def choices(items):
    """The options a template picks: (choice, why, owning page)."""
    return '<div class="tpl-choices">' + "".join(f"<div><b>{a}</b><span>{b}</span></div>" for a, b in items) + "</div>"


def regions(rows, note):
    return ('<div class="tpl-regions">' + table(["Region", "Pattern", "Holds"], [[key(n, name), pat, holds] for n, name, pat, holds in rows])
            + "</div>" + p(note))


def beh(*items):
    """Behaviour: (subheading, paragraph) pairs."""
    return "".join(h3(a) + p(b) for a, b in items)


# ---------- Tool page ----------
W = ["30%", "22%", "34%", "26%", "38%", "24%", "32%", "28%", "20%", "36%"]
W2 = ["15%", "11%", "17%", "13%", "19%", "12%", "16%", "14%", "10%", "18%"]


def tool_header(on, buttons=True):
    acts = '<i class="t-btn sq t-push"></i><i class="t-btn p"></i>' if buttons else ""
    return f'<div class="tpl-r open t-ph">{L(on, 3, "page-header")}<div class="t-row">{sk("22%", "t")}{sk("6%", "d")}{acts}</div></div>'


def tool_table(on, sel=3, n=22, bar=True, tall=False, grow=True):
    head = (f'<div class="t-row t-bar"><i class="t-fld"></i>' + ('<i class="t-btn t-push"></i><i class="t-btn"></i>' if bar else "") + "</div>")
    th = '<div class="t-tr t-th">' + sk("16%", "d") + sk("9%", "d") + sk("7%", "d") + sk("9%", "d") + "</div>"
    rows = ""
    for i in range(n):
        c = " sel" if i == sel else ""
        if tall:
            rows += (f'<div class="t-tr tall{c}"><div>{sk(W[i % 10])}{sk("88%")}{sk("92%")}{sk("60%")}</div>'
                     + sk("9%") + sk("7%") + "</div>")
        else:
            rows += f'<div class="t-tr{c}">' + sk(W2[i % 10]) + sk("9%") + sk("6%") + sk(("8%", "10%", "7%")[i % 3]) + "</div>"
    return f'<div class="tpl-r t-table{" grow" if grow else ""}">{L(on, 4, "data-table")}{head}<div class="t-tb">{th}{rows}</div></div>'


def tool_pane(on):
    return (f'{L(on, 5, "panel", "Side pane")}<div class="t-row">{sk("46%", "t")}<i class="t-btn sq t-push"></i></div>' + sk("30%")
            + '<div class="t-sec">' + sk("38%", "d") + '</div><div class="t-para">' + sk("92%") + sk("78%") + sk("86%") + sk("64%") + sk("80%") + "</div>"
            + "".join(f'<div class="t-sec">{sk(w, "d")}</div>' for w in ("34%", "44%", "30%")) + '<div class="t-fill short"></div>')


def tool_toast(on):
    return (f'<div class="tpl-r over" style="right:calc(var(--s5) * var(--k));bottom:calc(var(--s5) * var(--k));width:calc(var(--size-toast) * var(--k))">'
            f'{L(on, 6, "messages", "Toast")}<div class="t-row">{sk("62%")}<i class="t-btn sq t-push"></i></div></div>')


def tool(main=None, pane=True, cls="mini compact", over=""):
    on = cls == "compact"
    return win(main if main is not None else tool_header(on) + tool_table(on), tool_pane(on) if pane else "", cls, over)


cards_above = ('<div class="tpl-row t-cards" style="--n:3">' + "".join(f'<div class="tpl-r">{sk("50%")}{sk("34%", "fig")}</div>' for _ in range(3)) + "</div>")
bottom_strip = '<div class="tpl-r t-strip"><div class="t-row"><i class="t-btn"></i><i class="t-btn"></i><i class="t-btn"></i></div></div>'

page("tool-page", "templates", "Tool page",
     "A tool page is for working through a list of one kind of thing: finding an item, selecting it and acting on it. A data table fills the main area, and the side pane shows the selected row.",
     built_from=["app-shell", "top-bar", "nav-bar", "page-header", "data-table", "panel", "popover-dialog", "messages", "menu"],
     hero=tool(cls="compact", over=tool_toast(True)),
     thumb=tool(tool_header(False) + tool_table(False, n=12), cls="thumb compact"),
     summary="A data table to work through, with the selected row in the side pane.",
     sections=[
    sec("purpose", "What it is for",
        p("Lists people work in for a long time, item by item: sessions, checks, filter rules. They narrow the list with a filter, select a row, read it in the side pane, act on it and move to the next row."),
        usage(["A list people come back to through the day.", "A queue of items dealt with one at a time, such as checks to review."],
              ["Text read from top to bottom: " + link("reading-page") + ".", "The state of many things at a glance: " + link("dashboard") + ".", "Filling in the many fields of one item: " + link("form") + "."])),
    sec("regions", "Regions",
        regions([(1, "Top bar", link("top-bar"), "The product's sections, the current one marked, and search across the product."),
                 (2, "Nav bar", link("nav-bar"), "Views of the list: running, waiting and all, then the saved filters people add."),
                 (3, "Page header", link("page-header"), "The list's name and count, a More actions menu, and the primary action, such as Start session."),
                 (4, "Data table", link("data-table"), "The list. Its bar holds the filter field at the start and the actions for the selected rows at the end."),
                 (5, "Side pane", link("panel"), "The selected row: its name, a close button and its details in a section stack."),
                 (6, "Toast", link("messages"), "The result of an action, with Undo where the action can be undone.")],
                "Popovers and dialogs open over the page from the control that asks for them: the filter popover from the table's bar, and an alert dialog for what cannot be undone; see " + link("popover-dialog") + ". Region widths, the lines where regions meet, what scrolls and the keyboard order come from " + link("app-shell") + ".")),
    sec("choices", "Choices",
        choices([("Density: compact", "People scan the rows for a long time; compact rows fit more of them on screen. See " + link("layout") + "."),
                 ("Text style: body", "In the table and the side pane. See " + link("text-styles") + "."),
                 ("Side pane: on", "Closed until a row is selected, then open beside the table. See " + link("app-shell") + ".")])),
    sec("behaviour", "Behaviour",
        beh(("Selecting", "Clicking a row selects it, with the selected look from " + link("interaction") + ", and shows it in the side pane. How the pane behaves, including edits made in it, is on " + link("panel") + ". Up and Down move the selection, and the pane follows. Selecting a row keeps focus on the row; F6 moves to the side pane. The name in a row links to the item's own page, and the row's menu offers Open in new tab."),
            ("Filtering", "The page opens with focus in the filter field, and Ctrl+F returns to it. Typing narrows the rows as each character arrives; Enter searches past the rows already loaded. The filter popover stays open while the rows update behind it."),
            ("Acting", "Actions for the selected rows run on all of them at once. Asking first, Undo and the toasts that report results follow " + link("messages") + "."),
            ("Dragging", "Where the list has an order, rows can be dragged to reorder it; Move up and Move down in the row's menu do the same from the keyboard. Add to filter… in the row's menu adds the selected rows to a saved filter. The table scrolls when a drag nears its top or bottom, and the rows stay selected after the drop. How a drag starts and looks is on " + link("interaction") + "."),
            ("Files", "When the rows are files, the name column shows each name without its extension, and the side pane shows the full name, the type and a preview. Rename… and Move to folder… sit in the row's menu."),
            ("Editing", "Edits in the side pane apply as Panel sets out. A form there that needs a Save marks its unsaved changes and asks before the pane closes."),
            ("Coming back", "The page reopens on the view people left, with the same row selected. Sorting and column widths are kept for the page and never mark an item as changed. A refresh follows the waiting rule on " + link("motion") + "."),
            ("A narrower window", "The page shows less, as " + link("layout") + " sets out, and keeps every action: with the side pane closed, the row's menu holds what the pane's header held. Widening the window again reopens the pane on the same row."))),
    sec("practices", "Best practices",
        bp(("Let the table fill the main area.", "A tool page holds one list. Cards or charts above it push the rows down; figures at a glance belong on a " + link("dashboard") + "."),
           ("Keep each action beside what it acts on.", "Actions on the list go in the page header, actions on the selected rows in the table's bar, and actions on one item in the side pane's header."),
           ("Keep rows to short values.", "A row stays one line high. A long description goes in the side pane, where it has room."),
           ("Use the page title to establish the filter scope.", "Use Filter when the page already names the list. Active filters appear in the table's bar."),
           ("Keep the regions the same on every tool page.", "A product's tool pages differ in their rows and actions, and the regions stay where they are."))),
    sec("examples", "Do and don't",
        dd(("do", focus(tool(), "t-table"), "The table starts under the page header and fills the main area."),
           ("dont", focus(tool(tool_header(False) + cards_above + tool_table(False, sel=1)), "t-cards"), "A row of cards above the table pushes the rows down the page.")),
        dd(("do", focus(tool(), "sel"), "The selected row stays marked while the side pane shows it."),
           ("dont", focus(tool(tool_header(False) + tool_table(False, sel=-1)), "t-table"), "No row is marked, so nothing says which row the side pane shows.")),
        dd(("do", focus(tool(), "t-bar"), "Actions for the selected rows sit in the table's bar, above the rows."),
           ("dont", focus(tool(tool_header(False) + tool_table(False, bar=False) + bottom_strip), "t-strip"), "Actions in a strip at the bottom of the window are far from the rows they act on.")),
        dd(("do", focus(tool(), "t-table", "tpl-pane"), "Each row is one line; the description is in the side pane."),
           ("dont", focus(tool(tool_header(False) + tool_table(False, sel=1, n=8, tall=True)), "t-table"), "Descriptions wrapped inside the rows make each row several lines high, so few fit on screen."))),
])


# ---------- Reading page ----------
def para(*ws):
    return '<div class="t-para">' + "".join(sk(w) for w in ws) + "</div>"


def read_header(on):
    return f'<div class="tpl-r open">{L(on, 3, "page-header")}{sk("12%")}{sk("30%", "t")}</div>'


def figure(on):
    return f'<div class="tpl-r t-fig">{L(on, 6, "images", "Figure")}<div class="t-img"></div>{sk("56%")}</div>'


def callout(on):
    return f'<div class="tpl-r t-call">{L(on, 5, "messages", "Callout")}<i class="t-ic"></i>{sk("70%", "d")}</div>'


def toc(on):
    return (f'<div class="tpl-r open t-toc" style="flex:0 0 calc(var(--size-nav) * var(--k))">{L(on, 7, "nav-item", "On this page")}'
            f'<div class="t-cur">{sk("62%", "d")}</div>' + "".join(f'<div class="t-item">{sk(w)}</div>' for w in ("74%", "52%", "66%", "58%")) + "</div>")


P1, P2, P3 = ("100%", "96%", "98%", "62%"), ("100%", "94%", "97%", "99%", "48%"), ("98%", "100%", "95%", "70%")


def column(on, body, wide=False):
    return f'<div class="t-col tpl-r open{" wide" if wide else ""}">{L(on, 4, "text-styles", "Reading text")}{body}</div>'


def flow(on):
    return para(*P1) + callout(on) + para(*P2) + figure(on) + para(*P3) + sk("44%", "t") + para(*P1) + para(*P2)


def reading(body=None, side=True, cls="mini", extra=""):
    on = cls == ""
    col = column(on, flow(on)) if body is None else body
    main = read_header(on) + extra + '<div class="t-split">' + col + (toc(on) if side else "") + "</div>"
    return win(f'<div class="t-read{"" if side else " t-wide"}">{main}</div>', cls=cls)


bar_over = '<div class="tpl-r t-strip"><div class="t-row"><i class="t-btn"></i><i class="t-btn"></i><i class="t-btn p t-push"></i></div></div>'

page("reading-page", "templates", "Reading page",
     "A reading page holds text people read from top to bottom, such as a guide, a lesson or a session's write-up. It is one column of reading text, with figures and callouts in the flow.",
     built_from=["app-shell", "top-bar", "nav-bar", "page-header", "images", "chart", "messages", "panel", "text-styles", "nav-item", "link"],
     hero=reading(cls=""),
     thumb=reading(cls="thumb"),
     summary="One column of reading text, with figures and callouts in its flow.",
     sections=[
    sec("purpose", "What it is for",
        p("People read it through, or jump to a heading and read from there. They rarely act on it. A guide opens from the place its task happens, such as a Help link beside a control, and ends with links to the pages it relates to."),
        usage(["A guide or a lesson.", "Notes, and write-ups of what a session or a fleet did.", "Help with a task too large for a tooltip or a callout."],
              ["A list to work through: " + link("tool-page") + ".", "Figures and trends at a glance: " + link("dashboard") + ".", "A short hint beside one control: " + link("tooltip") + "."])),
    sec("regions", "Regions",
        regions([(1, "Top bar", link("top-bar"), "The product's sections, the current one marked."),
                 (2, "Nav bar", link("nav-bar"), "The pages of the guide or the lessons in reading order, the current one marked. Each entry reads as its page's title."),
                 (3, "Page header", link("page-header"), "The page's path and title. No tabs and no actions."),
                 (4, "Reading text", link("text-styles"), "One column at the reading measure: paragraphs, headings by level, lists and code, all of it selectable text."),
                 (5, "Callout", link("messages"), "An inline message for something the reader must not miss, such as a step that cannot be undone."),
                 (6, "Figure", link("images") + ", " + link("chart"), "An image, diagram or chart at the column's width, with its caption under it."),
                 (7, "On this page", link("nav-item"), "The page's section headings, the one in view marked. It stays in view as the text scrolls.")],
                "The column starts at the main area's start edge, under the page title, with On this page beside it. Region widths, what scrolls and the keyboard order come from " + link("app-shell") + ". The text's faces, sizes and colours come from " + link("typography") + ", " + link("text-styles") + " and " + link("colour") + ", and the gaps in its flow from " + link("spacing") + ".")),
    sec("choices", "Choices",
        choices([("Density: comfortable", "Tables in the text are read rather than scanned. See " + link("layout") + "."),
                 ("Text style: reading", "The page is paragraphs read from start to end. See " + link("text-styles") + "."),
                 ("Side pane: off", "No item is selected, so the pane has nothing to show. See " + link("app-shell") + ".")])),
    sec("behaviour", "Behaviour",
        beh(("Scrolling", "The reading column scrolls as a whole. Keep its contents in the document flow."),
            ("Moving around", "Every section heading is a link target. Clicking a heading in On this page scrolls it to just below the top bar. Previous and next links at the end lead to the neighbouring pages; a text is never split across pages. Going back to a reading page returns to where the reader left it. Links to other sites follow " + link("link") + "."),
            ("Keys", "Scroll keys work as " + link("accessibility") + " sets out. The page opens with focus on its title, and the browser's find searches the text."),
            ("Zoom and window width", "Figures and tables stay in the column at any zoom; see " + link("accessibility") + ". A narrower window shows less, as " + link("layout") + " sets out: On this page goes first, and the column narrows below the measure only when nothing else is left to close."),
            ("Printing", "A printed reading page keeps the title, the text, the figures and the callouts, and leaves out the top bar, the nav bar and On this page."),
            ("Optional detail", "Detail most readers can skip sits in a closed section of a section stack; see " + link("panel") + "."))),
    sec("practices", "Best practices",
        bp(("Keep the text in one column.", "With two columns side by side, the reader has to jump from the foot of one to the top of the next."),
           ("Put a figure after the paragraph that mentions it.", "Figures collected at the end are read without the text that explains them."),
           ("Use a callout only for what the reader must not miss.", "One or two on a page."),
           ("Leave actions out of the reading column.", "A page whose readers need buttons to do their work is a " + link("tool-page") + "."),
           ("Show an unfamiliar control with a figure.", "Readers match the drawing to the control on their screen; see " + link("images") + "."),
           ("Open with the point.", "The first paragraph says what the page covers or what happened, and each section opens with its own point; the wording follows " + link("writing") + "."),
           ("Keep the text selectable.", "Readers copy commands, paths and values from it, so nothing in the column blocks selection."))),
    sec("examples", "Do and don't",
        dd(("do", focus(reading(), "t-col", "t-toc"), "The text ends at the reading measure, with On this page beside it."),
           ("dont", focus(reading(column(False, para(*P1) + para(*P2) + sk("30%", "t") + para(*P3) + para(*P1) + para(*P2) + para(*P3), wide=True), side=False), "t-col"),
            "Text runs across the whole main area, so each line is too long to follow back to its start.")),
        dd(("do", focus(reading(), "t-fig"), "The figure follows the paragraph that mentions it."),
           ("dont", focus(reading(column(False, para(*P1[:3]) + sk("44%", "t") + para(*P3[:2]) + figure(False) + figure(False))), "t-fig"),
            "Figures collected at the end sit far from the text that explains them.")),
        dd(("do", focus(reading(), "t-call"), "One callout, before the paragraph it applies to."),
           ("dont", focus(reading(column(False, para(*P1[:2]) + callout(False) + para(*P2[:3]) + callout(False) + para(*P3[:2]) + callout(False) + para(*P1[:3]) + callout(False) + para(*P2) + para(*P3))), "t-call"),
            "A callout after every paragraph; none of them stands out.")),
        dd(("do", focus(reading(), "t-col"), "The column holds only text, figures and callouts."),
           ("dont", focus(reading(extra=bar_over), "t-strip"), "A bar of buttons over the text puts actions on a page people only read."))),
])


# ---------- Dashboard ----------
def dash_header(on, period=True):
    pd = f'{sk("10%")}<i class="t-btn"></i>' if period else sk("10%")
    return f'<div class="tpl-r open t-head">{L(on, 3, "page-header")}<div class="t-row">{sk("20%", "t")}<span class="t-push"></span>{pd}</div></div>'


def card(on, n=0, period=False):
    pk = '<i class="t-btn t-push" style="width:calc(var(--s7) * var(--k))"></i>' if period else ""
    return f'<div class="tpl-r">{L(on, 4, "card", "Cards") if n == 0 else G(on)}<div class="t-row">{sk("50%")}{pk}</div>{sk("36%", "fig")}{sk("70%")}</div>'


def cards(on, period=False):
    return '<div class="tpl-row t-cards" style="--n:4">' + "".join(card(on, i, period) for i in range(4)) + "</div>"


def chart(on, n=0, bars=(60, 40, 80, 55, 70, 90, 45)):
    # grouped bars, one per series, with a legend: the series are the cards, in their order
    b = "".join(f'<span>' + "".join(f'<i class="s{s}" style="height:{max(12, (h * (6 - s)) // 6)}%"></i>' for s in range(1, 5)) + "</span>" for h in bars)
    key = '<div class="t-key">' + "".join(f'<i class="s{s}"></i>{sk("8%")}' for s in range(1, 5)) + "</div>"
    return f'<div class="tpl-r">{L(on, 5, "chart", "Charts") if n == 0 else G(on)}{sk("44%", "t")}{key}<div class="t-bars">{b}</div></div>'


def charts(on, fixed=False):
    return f'<div class="tpl-row {"fixed" if fixed else "grow"}" style="--n:2">' + chart(on) + chart(on, 1, (30, 50, 45, 70, 65, 40, 85)) + "</div>"


def latest(on, n=4, grow=False):
    rows = "".join(f'<div class="t-tr">{sk(("22%", "16%", "26%", "18%", "24%", "20%")[i % 6])}{sk("9%")}{sk("7%")}{sk("8%")}</div>' for i in range(n))
    return (f'<div class="tpl-r t-latest{" grow" if grow else ""}">{L(on, 6, "data-table", "Latest items")}<div class="t-row">{sk("18%", "t")}{sk("8%", "a t-push")}</div>'
            '<div class="t-tb"><div class="t-tr t-th">' + sk("12%", "d") + sk("7%", "d") + sk("6%", "d") + sk("6%", "d") + f"</div>{rows}</div></div>")


def dash(main=None, cls="mini"):
    on = cls == ""
    return win(main if main is not None else dash_header(on) + cards(on) + charts(on) + latest(on, n=2), cls=cls)


card_list = "".join(f'<div class="tpl-r">{sk("30%", "d")}{sk("60%")}</div>' for _ in range(5))

page("dashboard", "templates", "Dashboard",
     "A dashboard shows the state of many things at once: a row of cards with their figures, charts of the trends behind them and a table of the latest items.",
     built_from=["app-shell", "top-bar", "nav-bar", "page-header", "card", "chart", "data-table", "select", "progress", "status-label"],
     hero=dash(cls=""),
     thumb=dash(cls="thumb"),
     summary="Cards with figures, charts of their trends and the latest items.",
     sections=[
    sec("purpose", "What it is for",
        p("A start page that answers what is running, what is waiting, what it has cost and how the week is going, in one look. People check it, then go to the page where they act."),
        usage(["The first page of a product or of one of its sections.", "A check on many things people do not work on directly."],
              ["Working through a list: " + link("tool-page") + ".", "Reading: " + link("reading-page") + ".", "Data people need to search and sort: a " + link("data-table") + " on a tool page."])),
    sec("regions", "Regions",
        regions([(1, "Top bar", link("top-bar"), "The product's sections, the current one marked."),
                 (2, "Nav bar", link("nav-bar"), "The section's pages, the dashboard first."),
                 (3, "Page header", link("page-header"), "The title, when the data was last updated, and the period, picked with a " + link("select") + "."),
                 (4, "Cards", link("card"), "One card per thing watched, such as a project or a fleet, each with the same figures: running and waiting sessions, failed checks and the cost in the period against its budget. A status on a card is a " + link("status-label") + ", and the budget is a meter from " + link("progress") + "."),
                 (5, "Charts", link("chart"), "Sessions started and cost per day, one series per card, each with its legend."),
                 (6, "Latest items", link("data-table"), "The few most recent rows, and a link to the full list on its tool page.")],
                "Region widths come from " + link("app-shell") + ". The rows are laid out with the Grid on " + link("layout") + ", with gaps from " + link("spacing") + " and headings from " + link("writing") + ". Every figure and heading is text, and keyboard order and names come from " + link("accessibility") + " and from each pattern's page.")),
    sec("choices", "Choices",
        choices([("Density: compact", "People scan and compare the figures and the latest rows; more fits in one look. See " + link("layout") + "."),
                 ("Text style: figure on cards", "Card figures take the figure style; the rest is body. See " + link("text-styles") + "."),
                 ("Side pane: off", "Cards and rows open their own pages. See " + link("app-shell") + ".")])),
    sec("behaviour", "Behaviour",
        beh(("Opening the detail", "Every card links to the page with its detail, already filtered: a project's card opens the sessions tool page for that project. A chart's title links to the same chart on its page, larger and over a longer period, and the plot keeps its keys from " + link("chart") + ". Cards and charts hold no actions of their own."),
            ("The period", "Changing the period in the page header reloads the cards, the charts and the latest items together."),
            ("Refreshing", "A refresh follows the waiting rule on " + link("motion") + ". A figure that changes is announced to screen readers; see " + link("accessibility") + ". The header's update time counts on from when the data arrived."),
            ("First load and empty cards", "Before any data arrives, each card holds placeholder blocks, as " + link("progress") + " sets out for loading content. A card with nothing to show holds the empty state from " + link("writing") + "."),
            ("Choosing cards", "People can pin up to five projects or fleets as cards. Their cards and their order are kept for each person, and cards move only when the window is resized or the person moves them."),
            ("A narrower window", "The rows keep their order and show fewer cards across, as " + link("layout") + " sets out."))),
    sec("practices", "Best practices",
        bp(("Order the rows from summary to detail.", "The top of the page answers the question people came with."),
           ("Draw the charts' series in the cards' order.", "A card and its trend are then read together."),
           ("Give the page one period.", "No two rows can then disagree about the time they cover."),
           ("Show the latest items as table rows.", "Rows of short values are quick to compare; a card around each item makes the list longer."),
           ("Put every figure people come for on its card.", "A figure behind a hover or a click is missed by people who look once."),
           ("Leave the mark in the top bar.", "Cards and charts carry no logos or pictures."),
           ("Leave out what nobody checks.", "Each card answers something people come to the page for. A card nobody reads pushes the ones they need out of view."))),
    sec("examples", "Do and don't",
        dd(("do", focus(dash(), "t-cards"), "Cards first, then charts, then the latest items."),
           ("dont", focus(dash(dash_header(False) + latest(False, n=9, grow=True) + cards(False)), "t-latest"), "The table first pushes the cards to the bottom and the charts out of view.")),
        dd(("do", focus(dash(), "t-latest"), "The latest items are rows of a table under the charts."),
           ("dont", focus(dash(dash_header(False) + cards(False) + charts(False, fixed=True) + '<div class="t-stack-cards">' + card_list + "</div>"), "t-stack-cards"),
            "A card for each item makes the list long and hard to compare.")),
        dd(("do", focus(dash(), "t-head"), "One period in the page header applies to every row."),
           ("dont", focus(dash(dash_header(False, period=False) + cards(False, period=True) + charts(False) + latest(False)), "t-cards"),
            "A period on each card lets one card show the week and the next show today."))),
])

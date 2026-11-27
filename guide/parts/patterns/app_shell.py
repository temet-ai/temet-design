"""App shell: the window and its four regions, and the mike window drawn on Layout, Navigation and Motion."""
from .._html import at, cls as _cls
from ..blocks.text_styles import text
from ..components.button import button
from ..components.link import anchor
from ..components.nav_item import nav, nav_group, nav_item
from ..components.section import section
from ..components.status_label import status, running
from .data_table import table
from .top_bar import top_bar

__all__ = ["RUN", "AGENTS", "CHECKS", "SESSIONS", "NAV", "window", "session_nav", "session_table", "pane_head", "app_window"]

# The example data the shared drawings show.
RUN = running()
AGENTS = [("planner", RUN), ("worker 1", RUN), ("reviewer", status("neutral", "Queued")), ("worker 2", status("success", "Done"))]
CHECKS = [("types", status("success", "Passed")), ("lint", status("warning", "2 warnings")), ("tests", status("danger", "3 failed"))]
SESSIONS = [("Fix the session sort order", RUN, True), ("Route links by profile", status("danger", "Checks failed"), False),
            ("Add the docker kit", status("warning", "Waiting for you"), False)]
NAV = [("Live", [("run", "Running", "4"), ("clock", "Waiting for you", "2")]),
       ("History", [("file", "Today", "12"), ("layers", "All sessions", "316")])]


def window(top, nav_html, main, pane="", cls="", attrs=""):
    """The window (f-lay-win): top bar, nav bar, main area and, when given, the side pane, each holding what it is given."""
    p = f'<div class="f-lay-r-pane">{pane}</div>' if pane else ""
    return (f'<div class="{_cls("f-lay-win", cls)}"{at(attrs)}><div class="f-lay-r-top">{top}</div>'
            f'<div class="f-lay-r-nav">{nav_html}</div><div class="f-lay-r-main">{main}</div>{p}</div>')


def session_nav(current="Running", groups=NAV, counts=True, after="", label="Sessions", picture=True):
    """The nav list of sessions, built from nav, nav group and nav item. groups: (name, [(icon, label, count)]);
    after: HTML put inside the current item, at its end."""
    body = "".join(nav_group(g, "".join(nav_item(l, ic, n if counts else "", l == current, after=after if l == current else "",
                                                 picture=picture) for ic, l, n in items)) for g, items in groups)
    return nav(body, label=label)


def session_table(rows=SESSIONS, sel=True, head=True, picture=True):
    """The table of sessions in its box (f-lay-box), built from table, link and status. rows: (name, status, selected)."""
    t = table(["Session", "Status"] if head else None, [[anchor(a, picture=picture), b] for a, b, _ in rows],
              sel={i for i, r in enumerate(rows) if r[2] and sel})
    return f'<div class="f-lay-box">{t}</div>'


def pane_head(name="temet-work", status_html=RUN, close=True, picture=True):
    """The head of the side pane (f-lay-pane-head), built from status and button: the item, its status and close."""
    c = button(f"Close details of {name}", "quiet", "sm", icon="close", icon_only=True, picture=picture, cls="f-lay-push") if close else ""
    return f'<div class="f-lay-pane-head"><b>{name}</b>{status_html}{c}</div>'


def app_window(action="Start", title_cls="", cls="", picture=True):
    """The mike window, built from window, top bar, session nav, session table, pane head and sections.
    action: the label of the primary button by the title ("" leaves it out); title_cls and cls add the page's classes."""
    act = button(action, "primary", "sm", icon="plus", picture=picture, cls="f-lay-push") if action else ""
    main = (f'<div class="f-lay-head"><div class="f-lay-head-row">{text("title", "All sessions", "div", cls=title_cls)}{act}</div>'
            '<span class="f-lay-meta">316 sessions, 4 running</span></div>'
            f'<div class="f-lay-body">{session_table(picture=picture)}</div>')
    pane = (pane_head(picture=picture) + section("Checks", CHECKS, "3", status("danger", "1 failed"), True, picture=picture)
            + section("Agents", AGENTS, "4", "2 running", False, picture=picture))
    return window(top_bar(current="Sessions", picture=picture), session_nav(current="All sessions", picture=picture), main, pane, cls)

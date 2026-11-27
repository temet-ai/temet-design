"""Navigation item, nav group and the nav list they make."""
from .._html import at, cls as _cls, pic, tf
from ..foundations.icons import icon as _icon

__all__ = ["nav_item", "nav_group", "nav"]


def nav_item(label, icon=None, count="", current=False, state=None, href=None, icon_only=False, after="", picture=True, attrs=""):
    """Nav item (an a in c-nav or c-rail), built from icon: icon, label and count. current marks the page; state
    is-hover, is-focus, is-pressed or is-off; icon_only (a rail item) puts the label in aria-label; after: HTML put
    inside the item, at its end."""
    c = f' class="{state}"' if state else ""
    h = f' href="{href}"' if href is not None else ""
    a = c + h + pic(picture) + (' aria-current="page"' if current else "") + (f' aria-label="{label}"' if icon_only else "")
    if state and "is-off" in state.split():
        a += ' aria-disabled="true"'
    n = f'<span class="cnt">{count}</span>' if count not in ("", None) else ""
    return f"<a{a}{at(attrs)}>" + (_icon(icon) if icon else "") + ("" if icon_only else label) + n + after + "</a>"


def nav_group(name, items="", collapsible=False, expanded=True, gid=None, picture=True, attrs=""):
    """Nav group (c-nav-group): the heading over a group of nav items, then the items. collapsible makes the heading a
    button that opens and closes the group, whose items sit in c-nav-items with the id gid."""
    if not collapsible:
        return f'<div class="c-nav-group"{at(attrs)}>{name}</div>{items}'
    ctl = f' aria-controls="{gid}"' if gid else ""
    i = f' id="{gid}"' if gid else ""
    return (f'<button class="c-nav-group"{pic(picture)}{tf("aria-expanded", expanded)}{ctl}{at(attrs)}>{name}</button>'
            f'<div class="c-nav-items"{i}>{items}</div>')


def nav(*content, label=None, tag="nav", cls="", attrs=""):
    """Nav list (c-nav), built from nav groups and nav items."""
    lab = f' aria-label="{label}"' if label else ""
    return f'<{tag} class="{_cls("c-nav", cls)}"{lab}{at(attrs)}>' + "".join(content) + f"</{tag}>"

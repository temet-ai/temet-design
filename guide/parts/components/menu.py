"""Menu: menu items and separators on a raised surface."""
from .._html import at, cls as _cls, pic, tf
from ..foundations.icons import icon as _icon

__all__ = ["menu_item", "separator", "menu"]


def menu_item(label, icon=None, kbd="", danger=False, state=None, role=None, checked=None, icon_cls="", end_icon=None,
              end_icon_cls="", picture=True, cls="", attrs=""):
    """Menu item (c-mi), built from icon: an icon, the label and its shortcut (kbd). danger for a destructive item;
    state is-focus or is-off; role menuitem, menuitemcheckbox or menuitemradio; checked draws the check mark, or its
    empty place when False; end_icon follows the label (a submenu)."""
    c = _cls("c-mi", "danger" if danger else "", state, cls)
    a = pic(picture) + (f' role="{role}"' if role else "")
    if checked is not None:
        a += tf("aria-checked", checked)
    if state and "is-off" in state.split():
        a += ' aria-disabled="true"'
    lead = ((_icon("check", "on") if checked else '<span class="x-sp"></span>') if checked is not None
            else (_icon(icon, icon_cls) if icon else ""))
    k = f"<kbd>{kbd}</kbd>" if kbd else ""
    e = _icon(end_icon, end_icon_cls) if end_icon else ""
    return f'<button class="{c}"{a}{at(attrs)}>{lead}{label}{k}{e}</button>'


def separator(cls="", attrs=""):
    """Separator (c-sep): the line between groups of menu items."""
    return f'<div class="{_cls("c-sep", cls)}"{at(attrs)}></div>'


def menu(*items, role=None, label=None, cls="", attrs=""):
    """Menu (c-menu), built from menu items and separators."""
    r = f' role="{role}"' if role else ""
    lab = f' aria-label="{label}"' if label else ""
    return f'<div class="{_cls("c-menu", cls)}"{r}{lab}{at(attrs)}>' + "".join(items) + "</div>"

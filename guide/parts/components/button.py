"""Button, button group and split button."""
from .._html import at, cls as _cls, pic, tf
from ..foundations.icons import icon as _icon

__all__ = ["button", "button_group", "split_button"]


def button(label="", kind="secondary", size=None, icon=None, icon_cls="", end_icon=None, end_icon_cls="", icon_only=False,
           state=None, loading=False, pressed=None, popup=None, expanded=None, disabled=False, picture=True, cls="", attrs=""):
    """Button (c-btn), built from icon. kind primary, secondary, quiet or danger; size sm or lg; icon_only puts the label
    in aria-label; state is-hover, is-focus, is-pressed, is-sel or is-off; loading runs the line along its foot;
    pressed sets aria-pressed (a toggle); popup sets aria-haspopup ("menu", "dialog"); expanded sets aria-expanded;
    disabled sets the disabled attribute; end_icon follows the label."""
    c = _cls("c-btn", kind, "icon" if icon_only else "", size, state, "loading" if loading else "", cls)
    a = pic(picture) + (f' aria-label="{label}"' if icon_only else "")
    if pressed is not None:
        a += tf("aria-pressed", pressed)
    if popup:
        a += f' aria-haspopup="{popup}"'
    if expanded is not None:
        a += tf("aria-expanded", expanded)
    if disabled:
        a += " disabled"
    inner = ((_icon(icon, icon_cls) if icon else "") + ("" if icon_only else label)
             + (_icon(end_icon, end_icon_cls) if end_icon else ""))
    return f'<button class="{c}"{a}{at(attrs)}>{inner}</button>'


def button_group(*buttons, connected=False, label=None, role=None, cls="", attrs=""):
    """Button group (c-btn-group), built from buttons: one size, one line; connected shares their edges."""
    r = f' role="{role}"' if role else ""
    lab = f' aria-label="{label}"' if label else ""
    return (f'<div class="{_cls("c-btn-group", "connected" if connected else "", cls)}"{r}{lab}{at(attrs)}>'
            + "".join(buttons) + "</div>")


def split_button(label, menu_label, kind="primary", size=None, expanded=False, picture=True, cls="", attrs=""):
    """Split button (c-split-btn), built from two buttons: the main action and a menu button of the same kind and size."""
    return (f'<div class="{_cls("c-split-btn", cls)}"{at(attrs)}>' + button(label, kind, size, picture=picture)
            + button(menu_label, kind, size, icon="more", icon_only=True, popup="menu", expanded=expanded, picture=picture) + "</div>")

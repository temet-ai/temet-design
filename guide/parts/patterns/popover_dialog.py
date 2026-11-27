"""Popover and dialog: surfaces that open above the page for a short task."""
from .._html import at, cls as _cls, is_html
from ..components.button import button

__all__ = ["popover", "dialog", "scrim"]


def popover(body, label, title=None, acts="", pid=None, cls="", attrs=""):
    """Popover (c-pop): its title (lbl), content and actions, beside the control that opened it; label names it."""
    i = f' id="{pid}"' if pid else ""
    t = f'<span class="lbl">{title}</span>' if title else ""
    a = f'<div class="acts">{acts}</div>' if acts else ""
    return f'<div class="{_cls("c-pop", cls)}"{i} role="dialog" aria-label="{label}"{at(attrs)}>{t}{body}{a}</div>'


def dialog(title, body="", acts="", close=None, role="dialog", label=None, picture=True, cls="", attrs=""):
    """Dialog (c-dialog), built from button: the title, the content and the actions, over a scrim. role dialog or
    alertdialog (None for a bare picture, with no role); close: the close button's label, or HTML. The title sits in
    the head row when the dialog has a role or a close button."""
    r = f' role="{role}" aria-modal="true" aria-label="{label or title}"' if role else ""
    cl = "" if not close else (close if is_html(close) else button(close, "quiet", "sm", icon="close", icon_only=True, picture=picture))
    head = f'<div class="head"><h4>{title}</h4>{cl}</div>' if (role or cl) else f"<h4>{title}</h4>"
    a = f'<div class="acts">{acts}</div>' if acts else ""
    return f'<div class="{_cls("c-dialog", cls)}"{r}{at(attrs)}>{head}{body}{a}</div>'


def scrim(content, cls="", attrs=""):
    """The scrim a dialog sits on (scrim-frame)."""
    return f'<div class="{_cls("scrim-frame", cls)}"{at(attrs)}>{content}</div>'

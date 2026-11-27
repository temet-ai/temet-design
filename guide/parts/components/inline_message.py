"""Inline message and error summary: one thing about what they sit next to."""
from .._html import at, cls as _cls, pic, is_html
from ..foundations.icons import icon as _icon
from .link import anchor

__all__ = ["MSG_ICON", "message", "error_summary"]

MSG_ICON = {"info": "info", "success": "ok", "warning": "warn", "danger": "stop"}


def message(text, kind="info", act="", picture=True, cls="", attrs=""):
    """Inline message (c-msg), built from icon and link: kind info, success, warning or danger. act: a label (drawn
    as a link) or HTML. The callout on Toast, banner and callout is this part."""
    a = act if (not act or is_html(act)) else anchor(act, picture=picture)
    return f'<div class="{_cls("c-msg", kind, cls)}"{at(attrs)}>{_icon(MSG_ICON[kind])}<span>{text}</span>{a}</div>'


def error_summary(title, items, picture=True, attrs=""):
    """Error summary (c-errsum), built from icon and link: what to fix, each item a link to its field.
    items: (text, href) pairs."""
    li = "".join(f"<li>{anchor(t, h, picture)}</li>" for t, h in items)
    return f'<div class="c-errsum"{at(attrs)}><b>{_icon("stop")}{title}</b><ul>{li}</ul></div>'

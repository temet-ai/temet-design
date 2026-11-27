"""Toast and banner. The callout is the inline message (components.inline_message.message)."""
from .._html import at, cls as _cls, is_html
from ..foundations.icons import icon as _icon
from ..components.button import button
from ..components.link import anchor
from ..components.inline_message import MSG_ICON

__all__ = ["toast", "banner"]


def toast(text, kind=None, act="", close=None, role=None, picture=True, cls="", attrs=""):
    """Toast (c-toast), built from icon, link and button: the result of an action, for a moment. kind success or
    danger (no kind looks like success); act: HTML for the action (anchor or button); close: the close button's
    label, or HTML. role defaults to alert for danger, status otherwise."""
    r = role or ("alert" if kind == "danger" else "status")
    cl = "" if not close else (close if is_html(close) else button(close, "quiet", "sm", icon="close", icon_only=True, picture=picture))
    a = act or ("<span></span>" if cl else "")
    return (f'<div class="{_cls("c-toast", kind, cls)}" role="{r}"{at(attrs)}>{_icon(MSG_ICON[kind or "success"])}'
            f"<span>{text}</span>{a}{cl}</div>")


def banner(text, kind="info", act="", picture=True, cls="", attrs=""):
    """Banner (c-banner), built from icon and link: a message across the top of the page about the whole app. act: a
    label (drawn as a link) or HTML."""
    a = act if (not act or is_html(act)) else anchor(act, picture=picture)
    return f'<div class="{_cls("c-banner", kind, cls)}" role="status"{at(attrs)}>{_icon(MSG_ICON[kind])}<span>{text}</span>{a}</div>'

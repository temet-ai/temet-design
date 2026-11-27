"""Panel and section stack: a surface that groups the parts of one thing, split into sections."""
from .._html import at, cls as _cls, is_html
from ..components.button import button

__all__ = ["panel", "section_stack", "panel_head", "panel_acts"]


def panel(*content, cls="", attrs=""):
    """Panel (c-panel)."""
    return f'<div class="{_cls("c-panel", cls)}"{at(attrs)}>' + "".join(content) + "</div>"


def section_stack(*sections, cls="", attrs=""):
    """Section stack, built from panel and sections (components.section)."""
    return panel(*sections, cls=cls, attrs=attrs)


def panel_head(title, status_html="", close=None, tid=None, picture=True, attrs=""):
    """The head of a panel (p-panel-head), built from status and button: the item's name, its status and the close
    button. close: the close button's label, or HTML; tid: the title's id, for aria-labelledby."""
    i = f' id="{tid}"' if tid else ""
    cl = "" if not close else (close if is_html(close) else button(close, "quiet", "sm", icon="close", icon_only=True, picture=picture))
    return f'<div class="p-panel-head"{at(attrs)}><h3 class="p-panel-title"{i}>{title}</h3>{status_html}{cl}</div>'


def panel_acts(*buttons, attrs=""):
    """The actions at the foot of a panel (p-panel-acts), built from buttons."""
    return f'<div class="p-panel-acts"{at(attrs)}>' + "".join(buttons) + "</div>"

"""Section: one section of a section stack, its header opening and closing its lines."""
from .._html import at, cls as _cls, pic, tf
from .line import lines

__all__ = ["section"]


def section(title, body="", count=None, end="", open_=False, sid=None, body_cls="", head_attrs="", picture=True, cls="", attrs=""):
    """Section (c-sec, c-sec-head, c-sec-body), built from line. body: HTML, or (label, end) pairs drawn as lines;
    count: the number after the title; end: a summary at the end of the header; sid ties the header to its body
    (aria-controls and id) where the section works; body_cls: a class for the div that holds the lines."""
    rows = body if isinstance(body, str) else lines(body)
    n = f'<span class="cnt">{count}</span>' if count is not None else ""
    e = f'<span class="end">{end}</span>' if end else ""
    ctl = f' aria-controls="{sid}"' if sid else ""
    i = f' id="{sid}"' if sid else ""
    bc = f' class="{body_cls}"' if body_cls else ""
    return (f'<div class="{_cls("c-sec", cls)}"' + (" data-open" if open_ else "") + f"{at(attrs)}>"
            f'<button class="c-sec-head"{pic(picture)}{tf("aria-expanded", open_)}{ctl}{at(head_attrs)}>{title}{n}{e}</button>'
            f'<div class="c-sec-body"{i}' + ("" if open_ else " style=height:0px") + f"><div{bc}>{rows}</div></div></div>")

"""Line: one row of a list inside a panel, section or card."""
from .._html import at, cls as _cls

__all__ = ["line", "lines"]


def line(label, end="", label_cls="", end_cls="end", cls="", attrs=""):
    """Line (c-line): a label and the value at its end. label_cls wraps the label in a span of that class; end_cls wraps
    the value: "end" (default), "n" for a number, None or "" to write it bare (a status aligns itself)."""
    lab = f'<span class="{label_cls}">{label}</span>' if label_cls else label
    e = (f'<span class="{end_cls}">{end}</span>' if end_cls else end) if end else ""
    return f'<div class="{_cls("c-line", cls)}"{at(attrs)}>{lab}{e}</div>'


def lines(rows, **kw):
    """Lines from (label, end) pairs, built from line; kw goes to each line."""
    return "".join(line(a, b, **kw) for a, b in rows)

"""Images and logos: the mark and the brand (the mark with the product name)."""
from .._html import at, cls as _cls, pic

__all__ = ["mark", "brand"]


def mark(on_ink=False, cls="", attrs=""):
    """Mark (c-mark): the product's square mark."""
    return f'<span class="{_cls("c-mark", "on-ink" if on_ink else "", cls)}"{at(attrs)}></span>'


def brand(name="mike", href=None, label=None, on_ink=False, picture=True, cls="", attrs=""):
    """Brand (c-brand), built from mark: the mark and the product name; a link to the start page when href is given,
    named by label."""
    c = _cls("c-brand", "on-ink" if on_ink else "", cls)
    if href is None:
        return f'<span class="{c}"{at(attrs)}>{mark()}{name}</span>'
    lab = f' aria-label="{label}"' if label else ""
    return f'<a class="{c}" href="{href}"{lab}{pic(picture)}{at(attrs)}>{mark()}{name}</a>'

"""Divider: a 1 px rule."""
from .._html import at, cls as _cls

__all__ = ["divider"]


def divider(vertical=False, strong=False, cls="", attrs=""):
    """Divider (c-divider): an hr across; a span when vertical; strong under table headers."""
    c = _cls("c-divider", "vertical" if vertical else "", "strong" if strong else "", cls)
    return f'<span class="{c}"{at(attrs)}></span>' if vertical else f'<hr class="{c}"{at(attrs)}>'

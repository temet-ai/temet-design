"""Tooltip: a short name or hint on ink, over everything."""
from .._html import at, cls as _cls

__all__ = ["tooltip"]


def tooltip(text, tag="div", cls="", attrs=""):
    """Tooltip (c-tip)."""
    return f'<{tag} class="{_cls("c-tip", cls)}"{at(attrs)}>{text}</{tag}>'

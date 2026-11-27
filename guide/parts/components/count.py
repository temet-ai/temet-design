"""Count badge: a number that must stand out, such as the number of items being dragged."""
from .._html import at

__all__ = ["count"]


def count(n, attrs=""):
    """Count badge (c-count)."""
    return f'<span class="c-count"{at(attrs)}>{n}</span>'

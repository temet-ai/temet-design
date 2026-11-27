"""Avatar: a person's initials on a small square."""
from .._html import at

__all__ = ["avatar"]


def avatar(initials, attrs=""):
    """Avatar (c-avatar)."""
    return f'<span class="c-avatar"{at(attrs)}>{initials}</span>'

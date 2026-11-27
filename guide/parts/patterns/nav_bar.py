"""Nav bar and rail: the window's left region, holding the nav list."""
from .._html import at, cls as _cls

__all__ = ["nav_bar", "rail"]


def nav_bar(*content, label="Sessions", cls="", attrs=""):
    """Nav bar (c-navbar c-nav), built from nav groups and nav items, on sidebar material."""
    lab = f' aria-label="{label}"' if label else ""
    return f'<nav class="{_cls("c-navbar c-nav", cls)}"{lab}{at(attrs)}>' + "".join(content) + "</nav>"


def rail(*items, label=None, cls="", attrs=""):
    """Rail (c-rail), built from icon-only nav items: the nav bar narrowed to its icons."""
    lab = f' aria-label="{label}"' if label else ""
    return f'<nav class="{_cls("c-rail", cls)}"{lab}{at(attrs)}>' + "".join(items) + "</nav>"

"""Skeleton bar: a grey bar standing for a line of text in a small drawing."""

__all__ = ["skeleton"]


def skeleton(w, cls=""):
    """A bar w wide (any CSS width); cls d, t, a or fig where the page's CSS gives them a look."""
    return f'<i class="sk {cls}" style="width:{w}"></i>'

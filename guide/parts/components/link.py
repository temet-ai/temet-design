"""Link: a plain a, the piece a top bar link, an action in a message and a table cell are made of."""
from .._html import at, pic

__all__ = ["anchor"]


def anchor(text, href=None, picture=True, cls="", attrs=""):
    """A link. Without href it is a picture of a link; picture=False keeps it in the keyboard order."""
    c = f' class="{cls}"' if cls else ""
    h = f' href="{href}"' if href is not None else ""
    return f"<a{c}{h}{pic(picture)}{at(attrs)}>{text}</a>"

"""Layout items: Stack, Row, Grid and Split, the only items that set the space between things, and the handle where
two regions meet."""
from .._html import at, cls as _cls, pic

__all__ = ["stack", "row", "grid", "handle", "split"]


def stack(*items, cls="", attrs=""):
    """Stack (c-stack): items one under another."""
    return f'<div class="{_cls("c-stack", cls)}"{at(attrs)}>' + "".join(items) + "</div>"


def row(*items, cls="", attrs=""):
    """Row (c-row): items side by side on one line that wraps."""
    return f'<div class="{_cls("c-row", cls)}"{at(attrs)}>' + "".join(items) + "</div>"


def grid(*items, fill=False, cls="", attrs=""):
    """Grid (c-grid): columns of equal width; fill=True fits as many columns as --col-min allows."""
    return f'<div class="{_cls("c-grid", "fill" if fill else "", cls)}"{at(attrs)}>' + "".join(items) + "</div>"


def handle(label=None, tag="span", picture=True, cls="", attrs=""):
    """Handle (c-handle): the 1 px line between two regions and its hit zone; a separator button when it resizes."""
    if tag == "button":
        return (f'<button class="{_cls("c-handle", cls)}" role="separator" aria-orientation="vertical"'
                + (f' aria-label="{label}"' if label else "") + f"{pic(picture)}{at(attrs)}></button>")
    return f'<span class="{_cls("c-handle", cls)}"{at(attrs)}></span>'


def split(main, side, apart=False, handle_html=None, cls="", attrs=""):
    """Split (c-split), built from handle: a main region and a side region meeting at one line; apart draws two
    surfaces on the ground instead."""
    h = "" if apart else (handle() if handle_html is None else handle_html)
    return f'<div class="{_cls("c-split", "apart" if apart else "", cls)}"{at(attrs)}>{main}{h}{side}</div>'

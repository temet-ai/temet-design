"""Card: one record as a unit that opens it, and the grid of cards."""
from .._html import at, cls as _cls
from ..components.link import anchor

__all__ = ["fig", "figs", "card", "cards"]


def fig(value, label):
    """Figure: a number and what it counts."""
    return f'<div class="fig"><b>{value}</b><span>{label}</span></div>'


def figs(pairs, attrs=""):
    """A card's row of figures, built from fig. pairs: (value, label)."""
    return f'<div class="figs"{at(attrs)}>' + "".join(fig(v, l) for v, l in pairs) + "</div>"


def card(title, body="", href=None, title_cls="", picture=True, cls="", attrs=""):
    """Card (c-card), built from link: a title, then what the caller builds from parts (text, status, figs, buttons).
    With href the title is a link and the whole card opens the record; title=None leaves the title out."""
    tc = f' class="{title_cls}"' if title_cls else ""
    t = "" if title is None else f"<h4{tc}>" + (anchor(title, href, picture) if href is not None else title) + "</h4>"
    return f'<div class="{_cls("c-card", cls)}"{at(attrs)}>{t}{body}</div>'


def cards(*items, cls="", attrs=""):
    """Card grid (c-cards), built from cards."""
    return f'<div class="{_cls("c-cards", cls)}"{at(attrs)}>' + "".join(items) + "</div>"

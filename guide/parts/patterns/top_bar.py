"""Top bar: the bar across the top of every screen, its links and its end."""
from .._html import at, cls as _cls, pic
from ..components.button import button
from .images import brand

__all__ = ["top_link", "top_links", "top_end", "top_buttons", "top_bar"]


def top_link(label, current=False, picture=True, attrs=""):
    """Top bar link (an a in c-top-links): one main section; current marks the section the page is in."""
    return f"<a{pic(picture)}" + (' aria-current="page"' if current else "") + f"{at(attrs)}>{label}</a>"


def top_links(*links, label="Main", tag="nav", attrs=""):
    """Top bar links (c-top-links), built from top links."""
    lab = f' aria-label="{label}"' if label else ""
    return f'<{tag} class="c-top-links"{lab}{at(attrs)}>' + "".join(links) + f"</{tag}>"


def top_end(*items, attrs=""):
    """Top bar end (c-top-end): what sits at the end of the top bar: search, help and the account."""
    return f'<div class="c-top-end"{at(attrs)}>' + "".join(items) + "</div>"


def top_buttons(picture=True):
    """Help and Account, the top bar's icon buttons, built from button."""
    return (button("Help", "quiet", icon="help", icon_cls="lg", icon_only=True, picture=picture)
            + button("Account", "quiet", icon="user", icon_cls="lg", icon_only=True, picture=picture))


def top_bar(links=("Sessions", "Fleets", "Knowledge"), current="Sessions", logo=None, end=None, mid="", tag="header",
            picture=True, cls="", attrs=""):
    """Top bar (c-top), built from brand, top links and top end. links: labels, or HTML made with top_links;
    logo: HTML made with brand (default: the mike brand); end: HTML for the end (default: Help and Account, "" for
    none); mid: HTML between the links and the end."""
    ls = links if isinstance(links, str) else top_links(*(top_link(l, l == current, picture) for l in links))
    e = top_end(top_buttons(picture)) if end is None else end
    return f'<{tag} class="{_cls("c-top", cls)}"{at(attrs)}>{brand() if logo is None else logo}{ls}{mid}{e}</{tag}>'

"""Text styles: the named roles every piece of text takes."""
from .._html import at, cls as _cls

__all__ = ["text"]


def text(role, content, tag="span", em=False, cls="", attrs=""):
    """Text in a role (c-text-<role>): figure, display, title, section, subsection, body, reading, label, caption, code.
    em gives the role's heavier weight."""
    return f'<{tag} class="{_cls("c-text-" + role, "em" if em else "", cls)}"{at(attrs)}>{content}</{tag}>'

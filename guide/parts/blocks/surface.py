"""Surface and material: the one source of background, border, cut, level and padding."""
from .._html import at, cls as _cls

__all__ = ["surface", "material"]


def surface(content, variant=None, level=None, tag="div", cls="", attrs=""):
    """Surface (c-surface). variant sunken or inverse; level card, raised or overlay."""
    return f'<{tag} class="{_cls("c-surface", variant, level, cls)}"{at(attrs)}>{content}</{tag}>'


def material(content, thickness=None, tag="div", cls="", attrs=""):
    """Material (c-material): a surface that lets what is beneath show through. thickness ultrathin, thin, thick or clear."""
    return f'<{tag} class="{_cls("c-material", thickness, cls)}"{at(attrs)}>{content}</{tag}>'

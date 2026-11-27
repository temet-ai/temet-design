"""Markup helpers every part uses: class lists, extra attributes, true or false attributes and the picture tabindex.
Not a part: nothing here writes an element."""

T = 'tabindex="-1"'  # drawings are pictures: not in the keyboard order


def cls(*names):
    """A class list from the names given, leaving out empty ones."""
    return " ".join(n for n in names if n)


def at(attrs):
    """More attributes, with the one space before them."""
    a = (attrs or "").strip()
    return f" {a}" if a else ""


def pic(picture):
    """tabindex="-1" for a control in a drawing; nothing for one that works."""
    return f" {T}" if picture else ""


def tf(name, value):
    """An attribute that is "true" or "false"."""
    return f' {name}="{"true" if value else "false"}"'


def is_html(x):
    """True for a slot given as HTML rather than as a label."""
    return isinstance(x, str) and x.lstrip().startswith("<")

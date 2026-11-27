"""Checkbox and radio button, and the choice (label) that holds one."""
from .._html import at, cls as _cls, pic

__all__ = ["check", "radio", "choice"]


def check(on=False, mixed=False, state=None, disabled=False, picture=True, cls="", attrs=""):
    """Checkbox (c-check). on checks it; mixed draws the dash; state err or is-focus."""
    c = _cls("c-check", "is-mixed" if mixed else "", state, cls)
    return (f'<input type="checkbox" class="{c}"{pic(picture)}' + (" checked" if on else "") + (" disabled" if disabled else "")
            + (" data-mixed" if mixed else "") + f"{at(attrs)}>")


def radio(on=False, name=None, state=None, disabled=False, picture=True, cls="", attrs=""):
    """Radio button (c-radio); name groups it with the others of its set."""
    nm = f' name="{name}"' if name else ""
    return (f'<input type="radio" class="{_cls("c-radio", state, cls)}"{nm}{pic(picture)}' + (" checked" if on else "")
            + (" disabled" if disabled else "") + f"{at(attrs)}>")


def choice(control, label="", control_last=False, state=None, cls="", attrs=""):
    """Choice (c-choice), built from a checkbox, radio button or switch and its label: the whole label is the target.
    control_last puts the control after the label (a setting with its switch at the end)."""
    inner = f"{label}{control}" if control_last else f"{control}{label}"
    return f'<label class="{_cls("c-choice", state, cls)}"{at(attrs)}>{inner}</label>'

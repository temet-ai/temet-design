"""Switch: a setting that is on or off and takes effect at once."""
from .._html import at, cls as _cls, pic

__all__ = ["switch"]


def switch(on=False, sid=None, state=None, disabled=False, picture=True, cls="", attrs=""):
    """Switch (c-switch): a checkbox with the switch role. Put it in a choice (checkbox_radio) to give it its label."""
    i = f' id="{sid}"' if sid else ""
    return (f'<input type="checkbox" role="switch" class="{_cls("c-switch", state, cls)}"{i}{pic(picture)}'
            + (" disabled" if disabled else "") + (" checked" if on else "") + f"{at(attrs)}>")

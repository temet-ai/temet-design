"""Select: a field that opens a list of options."""
from .._html import at, cls as _cls, pic

__all__ = ["select"]


def select(value, options=None, size=None, state=None, sid=None, picture=True, cls="", attrs=""):
    """Select (c-input c-select): the chosen value with the fixed up and down mark. options: every option, with value
    among them selected; without them only the value is drawn."""
    opts = (f"<option>{value}</option>" if options is None
            else "".join(f"<option{' selected' if o == value else ''}>{o}</option>" for o in options))
    i = f' id="{sid}"' if sid else ""
    return f'<select class="{_cls("c-input c-select", size, state, cls)}"{i}{pic(picture)}{at(attrs)}>{opts}</select>'

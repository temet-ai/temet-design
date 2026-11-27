"""Text field: label, input, helper text and error, the field they make, the search field and tokens."""
from .._html import at, cls as _cls, pic
from ..foundations.icons import icon as _icon
from .button import button

__all__ = ["label", "input", "help", "error", "field", "search", "token"]


def label(text, opt=None, for_=None, tag="label", cls="", attrs=""):
    """Field label (c-label). opt=True adds "(optional)"; a string adds that note instead; for_ names the control."""
    o = f' <span class="opt">{"(optional)" if opt is True else opt}</span>' if opt else ""
    f = f' for="{for_}"' if for_ else ""
    return f'<{tag} class="{_cls("c-label", cls)}"{f}{at(attrs)}>{text}{o}</{tag}>'


def input(value="", placeholder="", size=None, state=None, type=None, iid=None, disabled=False, readonly=False, picture=True,
          cls="", attrs=""):
    """Text input (c-input). size sm; state is-hover, is-focus, err or is-readonly; type such as search or email;
    iid its id."""
    a = (f' type="{type}"' if type else "") + (f' id="{iid}"' if iid else "") + pic(picture)
    a += (f' value="{value}"' if value else "") + (f' placeholder="{placeholder}"' if placeholder else "")
    a += (" disabled" if disabled else "") + (" readonly" if readonly else "")
    return f'<input class="{_cls("c-input", size, state, cls)}"{a}{at(attrs)}>'


def help(text, hid=None, cls="", attrs=""):
    """Helper text (c-help): what a field wants, under it."""
    i = f' id="{hid}"' if hid else ""
    return f'<span class="{_cls("c-help", cls)}"{i}{at(attrs)}>{text}</span>'


def error(text, eid=None, cls="", attrs=""):
    """Field error (c-err), built from icon: what is wrong and what to do."""
    i = f' id="{eid}"' if eid else ""
    return f'<span class="{_cls("c-err", cls)}"{i}{at(attrs)}>{_icon("stop", "sm")}{text}</span>'


def field(label_text, control, help_text=None, error_text=None, opt=None, for_=None, label_tag="label", cls="", attrs=""):
    """Field (c-field), built from label, a control (input, select, search), helper text and error. label_text=None
    leaves the label out (the control then needs its own aria-label)."""
    lab = label(label_text, opt, for_, label_tag) if label_text else ""
    h = help(help_text) if help_text else ""
    e = error(error_text) if error_text else ""
    return f'<div class="{_cls("c-field", cls)}"{at(attrs)}>{lab}{control}{h}{e}</div>'


def search(placeholder="Search sessions", value="", size=None, state=None, clear=False, icon_cls="", picture=True, cls="", attrs=""):
    """Search field (c-search), built from icon, input and, with clear, a clear button."""
    c = button("Clear search", "quiet", "sm", icon="close", icon_cls="sm", icon_only=True, picture=picture, cls="x-clear") if clear else ""
    inp = input(value, placeholder, size, _cls(state, "x-has-clear" if clear else ""), "search", picture=picture,
                attrs=f'aria-label="{placeholder}"')
    return f'<label class="{_cls("c-search", cls)}"{at(attrs)}>{_icon("search", icon_cls)}{inp}{c}</label>'


def token(text, sel=False, picture=True, attrs=""):
    """Token (c-token), built from button: a short label in a token field with its remove button."""
    return (f'<span class="{_cls("c-token", "is-sel" if sel else "")}"{at(attrs)}>{text}'
            + button(f"Remove {text}", "quiet", icon="close", icon_cls="sm", icon_only=True, picture=picture) + "</span>")

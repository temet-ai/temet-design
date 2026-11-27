"""Status label: an icon, a word and a colour."""
from .._html import at, cls as _cls
from ..foundations.icons import icon as _icon

__all__ = ["STATUS_ICON", "status", "running"]

# One icon per status. "running" takes the info colour with its own icon.
STATUS_ICON = {"info": "info", "running": "running", "success": "ok", "warning": "warn", "danger": "stop", "neutral": "wait"}
_COLOUR = {"running": "info"}


def status(kind, word, icon=None, cls="", attrs=""):
    """Status label (c-status), built from icon. kind info, running, success, warning, danger or neutral; icon replaces
    the kind's icon."""
    return (f'<span class="{_cls("c-status", _COLOUR.get(kind, kind), cls)}"{at(attrs)}>'
            f'{_icon(icon or STATUS_ICON[kind], "sm")}{word}</span>')


def running(word="Running"):
    """The running status, built from status."""
    return status("running", word)

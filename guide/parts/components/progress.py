"""Progress: a bar that shows how far a task has gone, with its label and value."""
from .._html import at, cls as _cls

__all__ = ["progress", "progress_block"]


def progress(pct=None, small=False, role=None, label_id=None, tag="div", cls="", attrs=""):
    """Progress bar (c-progress, c-progress-fill): the track and its fill. pct=None runs with no end (indet); small is
    the running line beside a control; role progressbar or meter, labelled by label_id."""
    c = _cls("c-progress", "sm" if small else "", "indet" if pct is None else "", cls)
    r = (f' role="{role}"' if role else "") + (f' aria-labelledby="{label_id}"' if label_id else "")
    fill = '<span class="c-progress-fill"></span>' if pct is None else f'<span class="c-progress-fill" style="width:{pct}%"></span>'
    return f'<{tag} class="{c}"{r}{at(attrs)}>{fill}</{tag}>'


def progress_block(label, value="", pct=None, act="", bar=None, cls="", attrs=""):
    """Progress with its head (c-prog, c-prog-head), built from progress: label, value and an action over the bar.
    bar: HTML for the bar, by default progress(pct)."""
    v = f'<span class="val">{value}</span>' if value else ""
    b = progress(pct) if bar is None else bar
    return f'<div class="{_cls("c-prog", cls)}"{at(attrs)}><div class="c-prog-head"><b>{label}</b>{v}{act}</div>{b}</div>'

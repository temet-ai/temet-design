"""Tabs: the views of one page, with the indicator under the selected one."""
from .._html import at, cls as _cls, pic, tf, is_html

__all__ = ["tab", "tabs"]


def tab(label, count="", selected=False, picture=True, attrs=""):
    """Tab (c-tab): a view's label and its count."""
    n = f' <span class="cnt">{count}</span>' if count not in ("", None) else ""
    return f'<button class="c-tab" role="tab"{tf("aria-selected", selected)}{pic(picture)}{at(attrs)}>{label}{n}</button>'


def tabs(items, sel=0, label=None, after="", picture=True, cls="", attrs=""):
    """Tabs (c-tabs), built from tab and the indicator (c-tab-ind). items: labels, (label, count) pairs or HTML made
    with tab; sel: the index of the selected one; after: HTML placed before the indicator."""
    def one(i, it):
        if is_html(it):
            return it
        lab, cnt = (it, "") if isinstance(it, str) else it
        return tab(lab, cnt, i == sel, picture)
    lab = f' aria-label="{label}"' if label else ""
    return (f'<div class="{_cls("c-tabs", cls)}" role="tablist"{lab}{at(attrs)}>' + "".join(one(i, it) for i, it in enumerate(items))
            + after + '<span class="c-tab-ind"></span></div>')

"""Data table: rows of records in columns."""
from .._html import at, cls as _cls

__all__ = ["table"]


def table(head, rows, n=(), sel=(), col_cls=None, cls="", attrs=""):
    """Data table (c-table). head: the header cells (None for no header); rows: lists of cell HTML; n: indexes of the
    number columns (class n, end-aligned, tabular); sel: indexes of the selected rows; col_cls: {index: class} for
    other column classes, such as w0 for the checkbox column."""
    def cc(i):
        k = _cls("n" if i in n else "", (col_cls or {}).get(i, ""))
        return f' class="{k}"' if k else ""
    h = ("<thead><tr>" + "".join(f"<th{cc(i)}>{x}</th>" for i, x in enumerate(head)) + "</tr></thead>") if head is not None else ""
    body = "".join(('<tr class="sel">' if r in sel else "<tr>") + "".join(f"<td{cc(i)}>{x}</td>" for i, x in enumerate(cells)) + "</tr>"
                   for r, cells in enumerate(rows))
    return f'<table class="{_cls("c-table", cls)}"{at(attrs)}>{h}<tbody>{body}</tbody></table>'

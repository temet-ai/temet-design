"use client";
// Data table (Data table page): rows of one kind of item, one column per field, to compare, sort, select and act on.
// A real table with real headers. Built from the checkbox, the button, the menu and the progress line.
import { useMemo, useState, type Key, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Icon } from "../../foundations/Icon";
import { Button } from "../../components/button/Button";
import { Checkbox } from "../../components/checkbox-radio/CheckboxRadio";
import { MenuButton } from "../../components/menu/Menu";
import { Progress } from "../../components/progress/Progress";
import "../../blocks/interaction/style.css";
import "./style.css";

export type Column<T> = {
  key: string;
  header: ReactNode;
  /** The column's name in words, when the header is not text. */
  label?: string;
  /** The header is a button that sorts by this column. */
  sortable?: boolean;
  /** Right-aligned, tabular figures. */
  numeric?: boolean;
  /** The cell: the row's field of this key when left out. */
  render?: (row: T) => ReactNode;
  /** What the sort compares: the row's field of this key when left out. */
  sortValue?: (row: T) => string | number;
  className?: string;
};
export type SortState = { key: string; direction: "ascending" | "descending" };

export type DataTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => Key;
  /** Names the table. */
  label: string;
  /** Names a row, for its checkbox and its actions: "temet-work". */
  rowLabel: (row: T) => string;
  /** Sorting: uncontrolled with defaultSort, or controlled with sort and onSortChange. The first click on a number column sorts high to low. */
  sort?: SortState;
  defaultSort?: SortState;
  onSortChange?: (sort: SortState) => void;
  /** The rows arrive already sorted: the table only draws the header. */
  manualSort?: boolean;
  /** Each row gets a checkbox, and the header one selects all. */
  selectable?: boolean;
  selected?: readonly Key[];
  defaultSelected?: readonly Key[];
  onSelectedChange?: (keys: Key[]) => void;
  selectAllLabel?: string;
  /** A row's actions: MenuItem parts. The row gets one quiet icon button that opens them. */
  rowActions?: (row: T) => ReactNode;
  actionsLabel?: string;
  /** The bar above the table: what the table holds (summary) and its controls (toolbar); with rows selected, the count and selectionActions. */
  summary?: ReactNode;
  toolbar?: ReactNode;
  selectionActions?: ReactNode;
  /** Shown instead of rows when there are none. */
  empty?: ReactNode;
  /** The rows are on their way: a running line and the rows already there stay. */
  loading?: boolean;
  /** The header stays at the top of its scrolling region. */
  stickyHeader?: boolean;
  /** A height beyond which the table scrolls inside itself (a CSS length); the header stays put. */
  maxHeight?: string;
  className?: string;
};

const WORDS = { num: ["high to low", "low to high"], text: ["Z to A", "A to Z"] } as const;

export function DataTable<T extends Record<string, unknown>>({
  columns, rows, rowKey, label, rowLabel, sort: sortProp, defaultSort, onSortChange, manualSort, selectable, selected: selProp, defaultSelected = [],
  onSelectedChange, selectAllLabel = "Select all rows", rowActions, actionsLabel = "Actions", summary, toolbar, selectionActions, empty, loading, stickyHeader, maxHeight, className,
}: DataTableProps<T>) {
  const [ownSort, setOwnSort] = useState(defaultSort), sort = sortProp ?? ownSort;
  const [ownSel, setOwnSel] = useState<readonly Key[]>(defaultSelected), sel = selProp ?? ownSel;
  const setSort = (s: SortState) => { if (sortProp === undefined) setOwnSort(s); onSortChange?.(s); };
  const setSel = (keys: Key[]) => { if (selProp === undefined) setOwnSel(keys); onSelectedChange?.(keys); };

  const shown = useMemo(() => {
    const col = sort && columns.find((c) => c.key === sort.key);
    if (!sort || !col || manualSort) return rows;
    const val = (r: T) => (col.sortValue ? col.sortValue(r) : (r[col.key] as string | number));
    const dir = sort.direction === "ascending" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = val(a), y = val(b);
      return dir * (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y)));
    });
  }, [rows, columns, sort, manualSort]);

  const keys = rows.map(rowKey), chosen = keys.filter((k) => sel.includes(k));
  const all = rows.length > 0 && chosen.length === rows.length, some = chosen.length > 0 && !all;
  const toggle = (k: Key, on: boolean) => setSel(on ? [...chosen, k] : chosen.filter((x) => x !== k));
  const width = columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0);
  const bar = selectable || summary !== undefined || toolbar || selectionActions;

  // Index 0 is descending (high to low, Z to A), 1 is ascending.
  const sortLabel = (c: Column<T>) => {
    const name = typeof c.header === "string" ? c.header : c.label ?? c.key, w = WORDS[c.numeric ? "num" : "text"];
    if (sort?.key !== c.key) return `Sort ${name}, ${w[c.numeric ? 0 : 1]}`;
    const now = sort.direction === "descending" ? 0 : 1;
    return `${name}, sorted ${w[now]}. Sort ${w[1 - now]}`;
  };
  const click = (c: Column<T>) => {
    if (sort?.key === c.key) setSort({ key: c.key, direction: sort.direction === "descending" ? "ascending" : "descending" });
    else setSort({ key: c.key, direction: c.numeric ? "descending" : "ascending" });
  };

  const table = (
    <table className={cx("c-table", stickyHeader && "sticky", className)} aria-label={label}>
      <thead>
        <tr>
          {selectable && <th className="w0"><Checkbox aria-label={selectAllLabel} checked={all} indeterminate={some} onChange={(e) => setSel(e.target.checked ? keys : [])} /></th>}
          {columns.map((c) => {
            const sorted = sort?.key === c.key;
            return (
              <th key={c.key} className={cx(c.numeric && "n", sorted && "sorted", c.className)} aria-sort={sorted ? sort.direction : undefined}>
                {c.sortable
                  ? <button type="button" className={cx("sort", c.numeric && "end")} aria-label={sortLabel(c)} onClick={() => click(c)}>{c.header}{sorted && <Icon name="sort" size="sm" />}</button>
                  : c.header}
              </th>
            );
          })}
          {rowActions && <th><span className="vh">{actionsLabel}</span></th>}
        </tr>
      </thead>
      <tbody>
        {shown.map((row) => {
          const k = rowKey(row), on = chosen.includes(k), name = rowLabel(row);
          return (
            <tr key={k} className={on ? "sel" : undefined}>
              {selectable && <td className="w0"><Checkbox aria-label={`Select ${name}`} checked={on} onChange={(e) => toggle(k, e.target.checked)} /></td>}
              {columns.map((c) => <td key={c.key} className={cx(c.numeric && "n", c.className)}>{c.render ? c.render(row) : (row[c.key] as ReactNode)}</td>)}
              {rowActions && (
                <td className="acts">
                  <MenuButton kind="quiet" size="sm" icon="more" iconOnly alignEnd menuLabel={`Actions for ${name}`} menu={rowActions(row)}>{`More actions for ${name}`}</MenuButton>
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );

  return (
    <div className="c-table-wrap" aria-busy={loading || undefined}>
      {bar && (
        <div className="c-table-bar" role="status">
          {chosen.length > 0 ? (
            <>
              <span className="lbl">{chosen.length} selected</span>
              <Button kind="quiet" size="sm" aria-label="Clear selection" onClick={() => setSel([])}>Clear</Button>
              {selectionActions}
            </>
          ) : (
            <>
              <span className="lbl">{summary ?? `${rows.length} ${rows.length === 1 ? "row" : "rows"}`}</span>
              {toolbar}
            </>
          )}
        </div>
      )}
      {loading && <Progress sm label={`Loading ${label}`} />}
      <div className={cx("c-table-scroll", maxHeight && "bounded")} style={maxHeight ? { maxHeight } : undefined}>{table}</div>
      {!rows.length && (loading ? <div className="c-table-empty"><b>Loading</b></div> : <div className="c-table-empty">{empty ?? <b>No rows</b>}</div>)}
    </div>
  );
}

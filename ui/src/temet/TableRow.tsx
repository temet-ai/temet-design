import type { HTMLAttributes } from "react";

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  /** Draws the row as the selected one: an accent wash with a line above and below. */
  selected?: boolean;
}

/**
 * A row of a Blueprint HTMLTable that can be the selected one, which HTMLTable has no style for.
 * Pair it with `interactive` on the table and an onClick that selects the row.
 */
export function TableRow({ selected, ...rest }: TableRowProps) {
  return <tr aria-selected={selected ?? undefined} {...rest} />;
}

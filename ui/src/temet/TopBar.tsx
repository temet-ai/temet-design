import type { HTMLAttributes, ReactNode } from "react";

export interface TopBarProps extends HTMLAttributes<HTMLDivElement> {
  /** The product's name, over the left column, such as a NavbarHeading. */
  start?: ReactNode;
  /** The search field, over the main column: an InputGroup with the Search icon, `fill` and an `aria-label`. */
  search?: ReactNode;
  /** Global items at the right end, such as help and the account. A page's own actions go in PageHeader. */
  end?: ReactNode;
}

/**
 * The bar across the top of temet-work, for AppShell's `top`: the product's name, a search over
 * every project and the global items such as help and the account. Its first part is as wide as the
 * left column, so the search starts on the same line as the main column's content. AppShell draws
 * the bar's fill and rule.
 */
export function TopBar({ start, search, end, className, ...rest }: TopBarProps) {
  return (
    <div {...rest} className={["tm-topbar", className].filter(Boolean).join(" ")}>
      <div>{start}</div>
      <div>{search}</div>
      <div className="tm-topbar-end">{end}</div>
    </div>
  );
}

import type { HTMLAttributes, ReactNode } from "react";
import { NavbarHeading } from "@blueprintjs/core";
import { Search } from "@blueprintjs/icons";
import { InputGroup } from "./InputGroup";

export interface TopBarSearch {
  /** The field's accessible name, saying what it searches, such as "Search issues in every project". */
  label: string;
  /** The text in the field, when the app holds it. */
  value?: string;
  /** The text in the field at first, when the field holds it itself. */
  defaultValue?: string;
  /** Called with the text after each change. */
  onChange?: (value: string) => void;
}

export interface TopBarProps extends HTMLAttributes<HTMLDivElement> {
  /** The product's name, over the left column. */
  product?: ReactNode;
  /** The search field, over the main column. Leave it out for a bar with no search. */
  search?: TopBarSearch;
  /** Global items at the right end, such as help and the account. A page's own actions go in PageHeader. */
  end?: ReactNode;
}

/**
 * The bar across the top of temet-work, for AppShell's `top`: the product's name, a search over
 * every project and the global items such as help and the account. The search is temet's InputGroup
 * with the Search icon, named by its `label`. The first part is as wide as the left column, so the
 * search starts on the same line as the main column's content. AppShell draws the bar's fill and rule.
 */
export function TopBar({ product, search, end, className, ...rest }: TopBarProps) {
  return (
    <div {...rest} className={["tm-topbar", className].filter(Boolean).join(" ")}>
      <div>{product != null && <NavbarHeading>{product}</NavbarHeading>}</div>
      <div>
        {search && (
          <InputGroup
            type="search"
            size="small"
            fill
            leftIcon={<Search />}
            aria-label={search.label}
            value={search.value}
            defaultValue={search.defaultValue}
            onValueChange={search.onChange}
          />
        )}
      </div>
      <div className="tm-topbar-end">{end}</div>
    </div>
  );
}

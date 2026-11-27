// Page header (Page header page): at the top of the main area. The path back to the parent pages, the title (the
// page's h1), its state, details, the actions and, along the lower edge, the tabs that switch the whole page.
import { Fragment, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Text } from "../../blocks/text-styles/Text";
import { Link } from "../../components/link/Link";
import "./style.css";

export type PathItem = { label: string; href?: string };

export type PageHeaderProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  /** The pages above this one, nearest the top first. The current page is the title, so it is not listed. */
  path?: PathItem[];
  /** The path's last item: the thing the page is about, as text. */
  pathCurrent?: string;
  /** Names the thing: "Fix the session sort order". */
  title: ReactNode;
  /** A status label after the title. Announced when it changes. */
  status?: ReactNode;
  /** Label and value pairs under the title: ["Started", "13:25"] or free content. */
  meta?: ReactNode;
  /** Buttons: secondary first, the one primary at the right end. */
  actions?: ReactNode;
  /** A Tabs row (Tab children only) that switches the whole page; the page draws no lower line of its own then. */
  tabs?: ReactNode;
};

export function PageHeader({ path, pathCurrent, title, status, meta, actions, tabs, className, ...rest }: PageHeaderProps) {
  return (
    <header className={cx("c-pagehead", !!tabs && "tabs", className)} {...rest}>
      {path && path.length > 0 && (
        <nav className="c-pagehead-path" aria-label="Path">
          {path.map((p) => <Fragment key={p.label}><Link href={p.href ?? "#"}>{p.label}</Link><span aria-hidden="true">/</span></Fragment>)}
          {pathCurrent && <span aria-current="page">{pathCurrent}</span>}
        </nav>
      )}
      <div className="c-pagehead-row">
        <div className="c-pagehead-title">
          <div>
            <Text role="title" as="h1">{title}</Text>
            {status && <span className="c-pagehead-status" role="status">{status}</span>}
          </div>
          {meta && <div className="c-pagehead-meta">{meta}</div>}
        </div>
        {actions && <div className="c-pagehead-acts">{actions}</div>}
      </div>
      {tabs && <div className="c-pagehead-tabs">{tabs}</div>}
    </header>
  );
}

/** One label and value pair of the details line. */
export function Meta({ label, children }: { label: string; children: ReactNode }) {
  return <span>{label} <b>{children}</b></span>;
}

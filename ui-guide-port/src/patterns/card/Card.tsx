// Card (Card page): one thing as a unit that opens it. Built from a Surface at the card level and the Link; the
// title link's area covers the whole card, so the card rises to the raised level under the pointer.
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Surface } from "../../blocks/surface/Surface";
import { Link } from "../../components/link/Link";
import "./style.css";

export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  /** The thing's name. A link when href is given: its area covers the whole card. */
  title?: ReactNode;
  href?: string;
  /** Heading level: one below the section that holds the grid. */
  level?: 2 | 3 | 4 | 5 | 6;
  /** A StatusLabel. */
  status?: ReactNode;
  /** One or two sentences, muted. */
  children?: ReactNode;
  /** A number and what it counts, side by side under the body. */
  figures?: { value: ReactNode; label: ReactNode }[];
  /** A state drawn on purpose, for a picture of the card. */
  state?: "hover" | "pressed" | "focus";
};

export function Card({ title, href, level = 4, status, children, figures, state, className, ...rest }: CardProps) {
  const H = `h${level}` as "h4";
  return (
    <Surface level="card" className={cx("c-card", state && `is-${state}`, className)} {...rest}>
      {title !== undefined && <H>{href !== undefined ? <Link href={href}>{title}</Link> : title}</H>}
      {status}
      {typeof children === "string" ? <p>{children}</p> : children}
      {figures && (
        <div className="figs">{figures.map((f, i) => <div className="fig" key={i}><b>{f.value}</b><span>{f.label}</span></div>)}</div>
      )}
    </Surface>
  );
}

/** The grid of cards: every card in a row as tall as the tallest. */
export function Cards({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("c-cards", className)} {...rest} />;
}

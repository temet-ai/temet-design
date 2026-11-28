import { Children, cloneElement, Fragment, isValidElement, useId, useLayoutEffect, useRef, type HTMLAttributes, type ReactElement, type ReactNode } from "react";
import { grow } from "../motion/motion";
import { stay, useStay, useTravel } from "../motion/react";
import { Heading, type HeadingProps } from "./Heading";

export interface PageFact {
  /** What the value is, such as Issues or Code. Shown muted. */
  label: ReactNode;
  /** The value, such as "GitHub temet-ai/radar". */
  value: ReactNode;
  /** An icon element from @blueprintjs/icons, before the label. */
  icon?: ReactNode;
}

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** The screen's title, such as the project name. */
  title: ReactNode;
  /** The heading element's level. */
  level?: HeadingProps["level"];
  /** Short labelled facts in a wrapping line under the title, such as where issues and code live. */
  facts?: PageFact[];
  /** Controls for the whole screen, at the right, such as a SegmentedControl. Give each control a `key` (an array, or a fragment of keyed elements) when some come and go, so each one joins or leaves on its own. */
  actions?: ReactNode;
  /** Muted text before the controls, such as "Group by", which also names them as a group. */
  actionsLabel?: string;
}

/**
 * The head of a screen's main column: the page title, a line of facts about what is shown and the
 * controls that act on the whole screen. Use one per screen. The controls move under the title when
 * the column is too narrow for both.
 *
 * A control added to `actions` draws in from its left edge and one taken away leaves back to it
 * (join), while the controls beside it move to their new places (travel).
 */
export function PageHeader({ title, level, facts, actions, actionsLabel, className, ...rest }: PageHeaderProps) {
  const labelId = useId();
  const head = useRef<HTMLElement>(null);
  const controls = useStay(flatten(actions), (c) => String(c.key), stay.join());
  const line = controls.map((c) => c.key).join("|");
  useTravel(head, line, { select: ".tm-pagehead-actions > [data-key]:not([data-leaving])" });
  // When the controls wrap under the title, or come back beside it, the head's height eases, so
  // what is below it moves with its edge.
  const drawn = useRef(line);
  const tall = useRef<number | null>(null);
  if (line !== drawn.current && tall.current == null && head.current) tall.current = head.current.getBoundingClientRect().height;
  useLayoutEffect(() => {
    if (line === drawn.current) return;
    drawn.current = line;
    const el = head.current;
    const from = tall.current;
    tall.current = null;
    if (el && from != null && Math.abs(el.getBoundingClientRect().height - from) >= 1) grow(el, true, { from });
  }, [line]);
  return (
    <header {...rest} ref={head} className={["tm-pagehead", className].filter(Boolean).join(" ")}>
      <div className="tm-pagehead-main">
        <Heading size="page" level={level}>
          {title}
        </Heading>
        {facts && facts.length > 0 && (
          <div className="tm-pagehead-facts">
            {facts.map((fact, i) => (
              <span className="tm-pagehead-fact" key={i}>
                {fact.icon != null && <span className="tm-pagehead-icon">{fact.icon}</span>}
                <span className="tm-pagehead-muted">{fact.label}</span>
                <span>{fact.value}</span>
              </span>
            ))}
          </div>
        )}
      </div>
      {actions != null && (
        <div className="tm-pagehead-actions" role={actionsLabel ? "group" : undefined} aria-labelledby={actionsLabel ? labelId : undefined}>
          {actionsLabel && (
            <span className="tm-pagehead-muted" id={labelId} data-key="label">
              {actionsLabel}
            </span>
          )}
          {controls.map(({ key, item, ref, leaving }) => (
            <span key={key} ref={ref} data-key={key} data-leaving={leaving || undefined} className="tm-pagehead-action" inert={leaving || undefined}>
              {item}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}

/** The controls in `actions` as keyed elements, with fragments opened. */
function flatten(nodes: ReactNode): ReactElement[] {
  return Children.toArray(nodes).flatMap((n): ReactElement[] => {
    if (!isValidElement(n)) return n == null || n === "" ? [] : [<Fragment key={`text:${String(n)}`}>{n}</Fragment>];
    if (n.type !== Fragment) return [n];
    return flatten((n.props as { children?: ReactNode }).children).map((c) => cloneElement(c, { key: `${String(n.key)}/${String(c.key)}` }));
  });
}

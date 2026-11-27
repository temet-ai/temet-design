import { useId, type HTMLAttributes, type ReactNode } from "react";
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
  /** Controls for the whole screen, at the right, such as a SegmentedControl. */
  actions?: ReactNode;
  /** Muted text before the controls, such as "Group by", which also names them as a group. */
  actionsLabel?: string;
}

/**
 * The head of a screen's main column: the page title, a line of facts about what is shown and the
 * controls that act on the whole screen. Use one per screen. The controls move under the title when
 * the column is too narrow for both.
 */
export function PageHeader({ title, level, facts, actions, actionsLabel, className, ...rest }: PageHeaderProps) {
  const labelId = useId();
  return (
    <header {...rest} className={["tm-pagehead", className].filter(Boolean).join(" ")}>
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
            <span className="tm-pagehead-muted" id={labelId}>
              {actionsLabel}
            </span>
          )}
          {actions}
        </div>
      )}
    </header>
  );
}

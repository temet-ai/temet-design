import { useId, useState, type JSX, type ReactNode } from "react";
import { Button } from "@blueprintjs/core";
import { Collapse } from "../blueprint-wrapped";
import { Minus, Plus } from "@blueprintjs/icons";

export interface DisclosureProps {
  /** The heading of the part that opens and closes. */
  title: ReactNode;
  /** Whether it is open, when the app holds that state. */
  open?: boolean;
  /** Whether it is open at first, when the disclosure holds the state itself. */
  defaultOpen?: boolean;
  /** Called with the new state after a click. */
  onOpenChange?: (open: boolean) => void;
  /** Shown at the right end of the heading, such as a count Tag. */
  rightElement?: JSX.Element;
  children?: ReactNode;
  className?: string;
}

/**
 * A heading that opens and closes the part below it, marked with plus and minus. Use it in place of
 * Blueprint's collapsible Section, whose chevron temet does not use.
 */
export function Disclosure({ title, open, defaultOpen = false, onOpenChange, rightElement, children, className }: DisclosureProps) {
  const [own, setOwn] = useState(defaultOpen);
  const isOpen = open ?? own;
  const id = useId();
  const toggle = () => {
    if (open === undefined) setOwn(!isOpen);
    onOpenChange?.(!isOpen);
  };
  return (
    <div className={className}>
      <Button
        className="tm-disclosure-head"
        variant="minimal"
        fill
        alignText="start"
        icon={isOpen ? <Minus /> : <Plus />}
        endIcon={rightElement}
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={toggle}
        text={title}
      />
      <Collapse isOpen={isOpen}>
        <div id={id}>{children}</div>
      </Collapse>
    </div>
  );
}

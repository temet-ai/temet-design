import { InputGroup as BpInputGroup, type InputGroupProps as BpInputGroupProps } from "@blueprintjs/core";

export interface InputGroupProps extends Omit<BpInputGroupProps, "round" | "disabled" | "readOnly"> {
  /** Whether the input is non-interactive, such as while an agent holds the issue. */
  disabled?: boolean;
  /** Whether the input is read-only: the value can be selected and copied but not changed. */
  readOnly?: boolean;
}

/**
 * Blueprint's InputGroup without `round`: temet has no pills, and every input has the theme's
 * square corners. A search field takes the Search icon as `leftIcon`; a field's label comes from
 * FormGroup or `aria-label`, never from its placeholder.
 */
export function InputGroup(props: InputGroupProps) {
  const { round: _round, ...rest } = props as BpInputGroupProps;
  return <BpInputGroup {...rest} />;
}

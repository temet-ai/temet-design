import { Button } from "@blueprintjs/core";
import { SendMessage } from "@blueprintjs/icons";
import { Tooltip } from "../blueprint-wrapped";

export interface SendButtonProps {
  /** Opens SendToSession for the item. */
  onClick: () => void;
  /** What the item is, for the button's accessible name, such as "decision 2". */
  item?: string;
}

/** The small Send to session button at the end of a row: an icon, its name in a tooltip and for screen readers. Every item the screen shows sends the same way. */
export function SendButton({ onClick, item }: SendButtonProps) {
  return (
    <Tooltip content="Send to session" compact placement="top">
      <Button size="small" variant="minimal" icon={<SendMessage />} aria-label={item ? `Send ${item} to a session` : "Send to session"} onClick={onClick} />
    </Tooltip>
  );
}

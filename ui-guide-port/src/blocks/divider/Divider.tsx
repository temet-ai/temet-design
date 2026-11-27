// Divider: a 1 px rule; strong under table headers; vertical between items in a row.
import { cx } from "../../foundations/cx";
import "./style.css";

export function Divider({ vertical, strong, className }: { vertical?: boolean; strong?: boolean; className?: string }) {
  const c = cx("c-divider", vertical && "vertical", strong && "strong", className);
  return vertical ? <span className={c} role="separator" aria-orientation="vertical" /> : <hr className={c} />;
}

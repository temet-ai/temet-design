// Interaction states: the hover, pressed, focus and dragged layers every interactive part shares (Interaction states
// page). Each interactive part imports this, so the layers are defined once.
import "./style.css";
export const STATES = ["hover", "focus", "pressed", "dragged", "selected", "disabled"] as const;
export type State = (typeof STATES)[number];

---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Switch

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| switch-01: Switch for a setting that applies at once, no Save | reference/components/switch.md | yes | Usage: "A setting that takes effect the moment it changes"; Best practices: "Use a switch only when the change applies at once" |
| switch-02: One binary option, not a choice between two opposing options | reference/components/switch.md | yes | Usage, use something else: "Choosing between two views: Tabs" |
| switch-03: An option saved with a form is a checkbox | reference/components/switch.md | yes | Usage, use something else: "An option saved with a form: Checkbox and radio" |
| switch-04: Several options are checkboxes, one of a list radios; never switches | reference/components/switch.md | yes | Usage, use something else: "One or several options from a list: Checkbox and radio" |
| switch-05: A switch is never a call to action | reference/components/switch.md | yes | Usage, use something else: "Starting or stopping something: Button" |
| switch-06: Prefer a switch to emphasise a setting or turn a group on or off | reference/components/switch.md | yes | Usage: "Turning a whole group of settings on or off, above the group"; the hero list |
| switch-07: Do not swap an existing checkbox for a switch | reference/components/switch.md | yes | Best practices: "Leave existing checkboxes as checkboxes" |
| switch-08: A hierarchy of settings uses checkboxes, not nested switches | reference/components/switch.md | yes | Owned by checkbox-radio; linked from Usage, use something else |
| switch-09: Primary and subordinate settings may use two switch sizes | reference/components/switch.md | yes | Specs: Track: width, height row (one size only, now 36 by 20 px) |
| switch-10: Switches go in the window body, never a toolbar or status bar | reference/components/switch.md | yes | Usage, use something else: "Toolbars: a toggle Button" |
| switch-11: Label is a short name of the setting, the same in both states | reference/components/switch.md | yes | Best practices: "Name the setting in the label" |
| switch-12: Never put On or Off inside the switch | reference/components/switch.md | yes | Best practices: "Name the setting in the label" ("the label never says On or Off"); Do and don't second pair |
| switch-13: Label beside the switch: end of a row in a list, switch first inline | reference/components/switch.md | yes | Variants: In a settings list; Variants: Inline; Do and don't third pair (switches line up at the end of their rows) |
| switch-14: Settings row: title and help left, switch at the end, whole row clickable | reference/components/switch.md | yes | Variants: In a settings list; Accessibility: "Use the label as the name" (the whole row is clickable) |
| switch-15: In a list row the row's own text can be the label | reference/components/switch.md | yes | Variants: In a settings list (hero rows have one label each) |
| switch-16: Label text colour in both states; supporting text muted | reference/components/switch.md | yes | Owned by colour; the help text in the hero and Variants rows |
| switch-17: Stack switches in a column; one setting per switch | reference/components/switch.md | yes | Best practices: "Keep one setting per switch"; the hero list and Variants: In a settings list |
| switch-18: State obvious without colour: thumb position as well as track fill | reference/components/switch.md | yes | Anatomy: Thumb "sits at the end when on"; Specs: Track: off, on row and Thumb travel row |
| switch-19: Cut-cornered track and square thumb, inset | reference/components/switch.md | yes | Anatomy: Thumb "cut at 4 px"; Specs: Track, Thumb, Thumb inset, Thumb travel and Corners rows (now 36 by 20 track, 16 thumb, 4 px cut) |
| switch-20: No pill track and round handle | reference/components/switch.md | no | Dawid's rule: no pills or fully rounded shapes |
| switch-21: Off track rule-strong, on track accent, thumb surface | reference/components/switch.md | yes | Specs: Track: off, on row; Thumb: fill, shadow row (off grey is now #8C8C8C) |
| switch-22: On and off differ by more than hue | reference/components/switch.md | yes | Specs: Track: off, on row (accent against grey) and Thumb travel row |
| switch-23: The thumb does not grow on hover, press or when on | reference/components/switch.md | yes | Specs: Thumb row (one size in every state) |
| switch-24: No icon in the thumb | reference/components/switch.md | yes | Anatomy: Thumb is a plain surface square |
| switch-25: Thumb slides in the small duration on the ease curve; setting applies at once | reference/components/switch.md | yes | Behaviour: first paragraph; Specs: Slide row (200 ms, spatial curve) |
| switch-26: A slow change shows progress; a failure reverts with an inline message | reference/components/switch.md | yes | Behaviour: first paragraph (links Progress and Inline message) and the Applying demo |
| switch-27: Hover, focus and pressed follow the interaction page; no 40 px circle | reference/components/switch.md | no | Dawid's rule: no pills or fully rounded shapes |
| switch-28: Pointer cursor on hover; a click on switch or label flips it | reference/components/switch.md | yes | Behaviour: "A click on the switch or its label ... flips it" (controls now use the arrow cursor) |
| switch-29: Focus shows the system focus ring around the track | reference/components/switch.md | yes | States: "Hover, focus and disabled come from Interaction states" |
| switch-30: Disabled off and on tracks, not-allowed cursor, faint label | reference/components/switch.md | yes | States: Disabled off and Disabled on; Specs: Track: disabled off, disabled on row |
| switch-31: Label and switch together are the click target, at least 28 px high | reference/components/switch.md | yes | Accessibility: "Use the label as the name" (the label wraps the row, so the whole row is clickable); minimum target owned by interaction |
| switch-32: No denser switch by default; give a density setting | reference/components/switch.md | yes | Owned by layout; the demo setting "Compact rows" is that density setting |
| switch-33: 8 px switch-to-label gap; row padding 12 by 16, 16 between | reference/components/switch.md | yes | Specs: Switch to label, inline row; Settings row: padding, label to switch row |
| switch-34: Space toggles a focused switch | reference/components/switch.md | yes | Behaviour: "or Space when it has focus"; Accessibility: "Give each switch its own tab stop. Space flips it." |
| switch-35: Enter does not toggle a native-checkbox switch | reference/components/switch.md | yes | Accessibility: "Give each switch its own tab stop" ("Enter does nothing") |
| switch-36: Tab puts focus on the switch, one stop each | reference/components/switch.md | yes | Accessibility: "Give each switch its own tab stop" |
| switch-37: An input checkbox with role switch inside or tied to a label | reference/components/switch.md | yes | Accessibility: "Use a checkbox with the switch role" |
| switch-38: The label is the accessible name; lengthen it before using aria-label | reference/components/switch.md | yes | Accessibility: "Use the label as the name" |
| switch-39: A failed change is announced in a live region | reference/components/switch.md | yes | Accessibility: "Announce a change that fails" |
| switch-40: On or off is announced by the role, not by the label changing | reference/components/switch.md | yes | Best practices: "Name the setting in the label" ("reads the same whether the switch is on or off") |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| gnc-04-33: An unavailable feature gets an insensitive switch | reference/desktop-guides/gnome-current-patterns-controls.md | yes | States: Disabled off and Disabled on (a disabled switch stays in place, dimmed) |
| nx93-02-17: A dial or switch is immediately recognisable and used for what real dials and switches do | reference/desktop-guides/nextstep-1993-ch02-design-philosophy.md | yes | Intro line: "A switch turns a setting on or off" (a switch does what a real switch does) |

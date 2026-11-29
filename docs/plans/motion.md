---
session_id:
  - d2637ebb-86bb-4303-8b49-35c6f87c3471
---

# Motion on temet-work's Project screen

What moves on the Project screen (`Pages/temet-work radar`, `ui/src/pages/radar/`), which movement
each moment uses, and what each movement must do. temet-work's GPUI window builds from these
stories and reads the movements as data from `dist/tokens.json`, so a movement is only done when
`MOVEMENTS` in `ui/src/motion/movements.ts` describes it well enough to rebuild it without the web
code: which element, which property, from where to where, which duration and curve token, which
delay and stagger, and what happens under reduced motion.

## How Dawid wants motion

From `~/.claude/taste/dawid.md` (Motion and video) and the motion session's brief:

- Show what happened to the thing itself, building up in steps: a card that moves to another stage
  is seen going there; a row that leaves closes and the rows below move up into its place.
- No fade or brightness change offered as the animation. A fade may finish or start a step that
  moves; it is never the whole movement. "A reveal means a reveal."
- Numbers change without moving the text beside them.
- No layout jerk. Of the pane: "clicking on a new one should not create a new expand for the new
  one but change the insides rather. so that you do not have a jerk." The frame stays; its
  insides change, and a frame whose height follows its content eases to its new height.
- Quick and quiet: a tool used all day. Nothing waits on a movement; a click during one takes
  effect at once and the movement goes on from where things are.
- Reduced motion respected: nothing moves; what appears or leaves fades over `--tm-d-state`; a
  change of size or place happens at once.
- Desktop widths only: 1214, 1440, 1755.

## Movements

Existing, unchanged: `arrive`, `buildUp`, `unfold`, `fold`, `show`, `hide`, `edge`, `swap`, `fill`,
`stream`, and the Blueprint overlays (`popover`, `tooltip`, `dialog`, `drawer`, `toast`,
`collapseBlueprint`, `panelStack`, `meter`).

Changed or new (commit 1549730 started most of them; each is reviewed, kept or fixed, documented
on the Motion page with a demo, and in `MOVEMENTS`):

| Movement | What it does | Used for |
|---|---|---|
| `travel` (new) | Items that change place in a layout move from where they were drawn to where they are now. The item the person moved goes over the others on `--tm-d-panel`; the rest on `--tm-d-small`. An item new to the layout arrives once the others have made room. A move that starts while one is under way goes on from where the item is drawn. | a card moved to another stage; everything a lane, "Show N more" or a taller card pushes down or lets up; columns that widen or narrow; Needs-you rows that change order; issue rows regrouped |
| `leave` (new) | Items close upward to their top edge, all at once, before the layout changes; then `travel` moves what is left. | a closing lane's cards; "Show fewer" |
| `join` (new) | A small item draws in from its left edge into the place it takes in a line; it leaves back to its left edge. | an agent's tag on a card; "Stopped by you"; the Needs-you bell on a card; the Group by control in the page head |
| `collapse` (changed) | An item leaves a list: it closes upward to its top edge, then its space closes and what follows moves up. It comes back the other way: its space opens, then it arrives. Works for blocks and for table rows. | a Needs-you row whose last decision is overturned; an agent row stopped or started; an error note under a row |
| `grow` (changed: `from`, `then`) | A body grows to its height or closes, from the height it has now. `from` starts it from a height measured before React changed the content; `then` runs when it ends. | a plan check opened or clamped; the overturn confirm; Needs-you "Show N more" |
| `pane` (changed: `frame`, `then`) | The side pane slides in from its edge; with `frame` its grid column opens with it, so the main column's edge follows the pane's edge. It leaves the same way, faster. | the issue pane opening and closing, in the list (it takes a column) and on the board (it lies over) |
| `change` (changed: `frame`) | A region's content changes in place: the old leaves, the new rows arrive; with `frame`, a frame whose height follows its content eases to the new height. | another issue picked into the open pane; another tab of the pane; Send to session's form becoming its result |
| `tick` (broadened) | A number, or a short value such as a status word, changes in place: the old rises out of its box, the new rises in. The box is as wide as its longest value, so nothing beside it moves. | every count on the screen; Running/Held; Hold/Resume; an agent's status and where it works; a card's "updated" |

React needs help with three of these, since React removes an element at once and owns the text it
renders. `ui/src/motion/` gets internal helpers (not exported, so no story is needed) that parts
use:

- a component that shows a number or short value and ticks when it changes, owning its own text
  node so `tick` never fights React;
- a hook that measures where keyed items (`data-key`) are drawn before React commits a change and
  runs `travel` after it, with the moved keys as `lead`;
- a hook or component that keeps an item mounted while it leaves (`collapse`, `leave`, `join`,
  the pane), then drops it.

## The moments

### Board

- **A card dropped on another stage**: it settles from where it was let go into its new place
  (`travel`, lead; `before` set to the drop point). By its menu: it travels from its old cell
  to its new one, over the others. The cards below it in the old cell move up and those in the
  new cell move down (`travel`). The left column's stage counts tick (the column heads carry no
  count since dfa6c1f). A column that gains its first card or loses its last widens or narrows, and every card
  beside it travels sideways. The moved card is never hidden behind "Show N more" by the move.
- **A lane opening (plus)**: the lanes below move down (`travel`), the closed lane's per-stage
  counts leave, and its cards arrive cell by cell from the top. **Closing (minus)**: its cards
  leave (`leave`), then the lanes below move up (`travel`) and its counts tick in.
- **"Show N more" / "Show fewer"**: the extra cards arrive below the shown ones while what is below
  moves down; "Show fewer": they leave, then what is below moves up.
- **An agent dropped on a card**: its tag joins the card's foot (`join`); if the card grows, the
  cards below travel down. An agent moved off another card leaves it the same way. The agent's
  row in the left column ticks its "where" (free → clacks#212) and status.

### View and grouping

- **Board / List**: the new view builds up in place of the old one at once: the list's panels with
  `buildUp` (as today); the board with its column heads, then each lane's head and cards, one lane
  after another. The Group by control joins the page head for the list and leaves it for the board.
- **Group by**: between Stage and Group, the "All issues" panel stays: its rows travel to their new
  groups and the group heads arrive. To and from Milestone, where the number of panels changes,
  the new panels build up.

### Issue pane

- **Opening** (a card or row clicked with no pane): `pane`; in the list it takes its column as it
  slides, so the main column's edge follows it; on the board it lies over. Its parts arrive once it
  is in place. **Closing** (✕ or q): it slides out, faster; the column shuts with it.
- **Another issue picked**: the pane stays; its insides change (`change`), and its height eases to
  the new content's.
- **Another tab**: the same, for the tab's panel.

### Needs you

Parked: the temet-design session (d4763a46) is redesigning NeedsYou for Dawid (three sketches on
branch needs-you). Leave NeedsYou and its lines in Radar.tsx alone until it says he has picked one;
then:

- A row whose issue's last decision is overturned closes and the rows below move up (`collapse`).
- A row whose counts change ticks them; a row that changes order travels.
- "Show 2 more": the table grows and the rows arrive; "Show fewer": they close.
- The heading's count line ticks.
- When its last row goes, the whole panel collapses.

### Overturn

- The confirm opens with `grow` and closes with it (Cancel, Escape) — as today.
- Sent: the confirm closes (`grow`), then "Switched to" and "Reason" open into the row
  (`collapse`, opening) and "Overturned just now" ticks in where Overturn was. The Decisions tab's
  count ticks.

### Shown on hover and focus

- `.tm-reveal` (Overturn, Send, Stop, Show all, a card's menu): a change of state, not a movement:
  opacity over `--tm-d-state`, and nothing moves, so the row stays where it is.
- Not sent: the error note opens in the confirm (`grow` from its height).

### Plan check

- Plus: the check grows from its clamped height to its full height, then unclamps. Minus: it
  closes to its clamped height, then clamps.

### Left column

- Hold / Resume: the state and the button tick; "for 38 min" grows in under it.
- An agent stopped: its row collapses. Start again: the new agent's row opens in. An error note
  under a row opens and closes with `collapse`.
- Stage counts tick when a card moves; the project's waiting count ticks when a decision is
  overturned.

### Problems and dialogs

- Problems: rows collapse when they go; its count ticks.
- Send to session: Blueprint's dialog movement; sending → sent changes the body in place with the
  dialog's height easing (`change`, `frame`); the error note opens with `collapse`.
- Refine: Blueprint's dialog movement; a check added opens in, one removed collapses.

### The screen opening

The screen builds up from its parts, quickly: the left column's sections arrive, the middle
column's panels build up top to bottom, each starting a stagger after the one before, and the
pane slides in. All of it is over within about 700 ms.

## Checks before a push

- `npm run typecheck`; `npm run build` (dist/tokens.json carries every movement); the manifest has
  0 errors.
- Each moment above watched in headless Chrome at a tenth of its speed, at 1440 px, and the board
  and pane moments at 1214 and 1755 px; under reduced motion each moment fades or happens at once.
- A second click during a movement goes on from where things are.
- `src/motion/check/browser.mjs` passes.
- frontend-reviewer passes and stamps the commit; components re-measured.

# Review of the first draft: findings that still apply

These come from the visual review of the guide's first single-page version, which used the same tokens and
component classes. Each one still applies to the multi-page guide unless the task that owns it fixes it.
Dawid is red-green colour blind.

## Colour (T1)
- In a deuteranopia simulation, chart colours 3 (#00775A green), 4 (magenta #B0135F) and 5 (#BF360C red) turn
  into nearly the same olive. Remove the red-against-green pairing from the chart order: build it on differences
  of lightness and the blue/orange axis, and label series directly.
- Warning #9A5B00 and danger #BF360C look the same to him, and so do their subtle fills. Make the two statuses
  differ clearly in lightness as well as hue.
- To him the danger button reads like the primary (magenta) button. Make danger and primary differ in more than hue.
- The accent is used outside its five jobs: the spacing scale's bars, the main region in the template diagrams, and
  the waiting progress bar. Use greys there.
- The top bar marks the current link with the sunken grey, which is also the hover fill, so current and hover look
  alike. Mark the current link the way the nav bar does. The nav rail marks its current item by colour alone; add
  a mark that isn't colour (weight, or the cut corner on the current item only). No coloured left border.

## Likeness (T1)
- The grey page, white spec panels and IBM Plex Mono together read close to IBM's Carbon. The magenta and the cut
  corners help. Taking from Apple's materials, type and depth should move it away from that; consider the code face.

## Icons (T1)
- "Running" uses the info icon, so a running thing reads as a note. Draw a running icon and use it for that status.
- Every icon used anywhere in the guide is on the Icons board; the play icon was missing from it.
- `--danger-strong` and `--ink` are used, so they appear on the Colour board.

## Tokens (T1, and every writer in their own extra CSS)
- Every font size is on the type scale. The draft used 11, 15, 28 and 30 px.
- Every space is on the 4 px scale. The draft used 14, 10, 6, 5 and 2 px.
- Every duration is a token. The draft used 500 ms and 1.2 s.
- White is a token (--on-accent or a new --on-ink), never #fff.
- The checkbox cut matches the controls' cut.

## Section stack (T6)
- A header's open or closed state was shown only by a faint fill. Choose a signal that isn't a chevron, for example
  600 weight with a rule under the open header, and state it in the spec.

## Writers (T3 to T7)
- A status is always a status label (icon and word), including inside example panels and demos. The draft wrote
  "passed", "2 failed", "done" and "running" as plain grey text.
- Keep example data consistent: a tab that says "Agents 4" shows four agents in its panel.
- Don't invent a logo for a real product. In examples use the system's own mark with a made-up product name, or
  the product's real image.
- A data table row that "opens its record" is a link and shows it, the same way a card does.
- A chart series named "Failed" in a non-danger colour gives a status word a different colour; keep series names
  free of status words, or use the status colour.
- Example panels that show a small item fill their panel with real variants, or use the full-width layout. Nothing
  floats in an empty stage.
- Avoid the "X, not Y" sentence shape. Say the thing directly.
- The guide's side nav scrolls the current item to the centre (router, T2).

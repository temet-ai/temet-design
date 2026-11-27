---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Status label

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| status-label-01: A status label is static text | reference/components/status-label.md | yes | Behaviour: "has no hover, focus or pressed look, takes no tab stop and holds no verb" |
| status-label-02: A status that opens something goes inside a button or link | reference/components/status-label.md | yes | Behaviour: "the label goes inside a Button or a Link named for what it opens" (drawing: worker 2 in a quiet button) |
| status-label-03: No interactive-chip look | reference/components/status-label.md | yes | Behaviour: "holds no verb"; Best practices: "Keep a status label as text" |
| status-label-04: Every status: icon, word and colour, all three | reference/components/status-label.md | yes | Icon, word and colour: "all three, every time" |
| status-label-05: One icon per status; five statuses, now six | reference/components/status-label.md | yes | Icon, word and colour; The six statuses table (running is its own status, running icon, --info); Do and don't: "Two danger words, one danger icon" |
| status-label-06: Icons differ in outline, not only colour | reference/components/status-label.md | yes | Accessibility: "Give each status its own icon" |
| status-label-07: Status as a dot or square with no word | reference/components/status-label.md | no | Dawid's rule: status always icon plus word plus colour |
| status-label-08: A status colour means status only | reference/components/status-label.md | yes | Owned by colour; linked from Icon, word and colour: "The colours themselves are set on Colour" |
| status-label-09: Status colours through tokens | reference/components/status-label.md | yes | Specs: Info and running, Success, Warning, Danger and Neutral rows (--info, --success, --warning, --danger, --neutral) |
| status-label-10: Icon uses the same colour as its word | reference/components/status-label.md | yes | Anatomy: Icon and Word, both "in the status colour" |
| status-label-11: Pick the status from what the person should do | reference/components/status-label.md | yes | Best practices: "Pick the status from what the person should do next" |
| status-label-12: Word names a state in one or two words, not an action | reference/components/status-label.md | yes | Best practices: "Say the state in one or two words"; Anatomy: Word; The six statuses: Example words |
| status-label-13: 20 characters or fewer, counting any number | reference/components/status-label.md | yes | Best practices: "at most 20 characters with any number" |
| status-label-14: Drop articles and grammar | reference/components/status-label.md | yes | Best practices: "no articles" |
| status-label-15: Count goes inside the word | reference/components/status-label.md | yes | Best practices: "Put the count in the word"; Do and don't: "2 failed" |
| status-label-16: Sentence case, no all-caps, no tracking, no full stop | reference/components/status-label.md | yes | Owned by writing; linked from Best practices: "Wording: Writing"; Specs: Word row (--type-label, --weight-label) |
| status-label-17: Label is 13 px, weight 500 | reference/components/status-label.md | yes | Specs: "Word: size, weight" (--type-label, --weight-label, 13 px, 500); Sizes |
| status-label-18: No container: no fill, border or radius | reference/components/status-label.md | yes | Best practices: "Keep a status label as text" (no fill, edge or box of its own) |
| status-label-19: No pill or fully rounded container | reference/components/status-label.md | no | Dawid's rule: no pills or fully rounded shapes |
| status-label-20: Do not elevate a status label | reference/components/status-label.md | yes | Best practices: "Keep a status label as text" (no fill, edge or box; it sits on the row or card background) |
| status-label-21: Contrast 4.5:1 on surface, ground and sunken | reference/components/status-label.md | yes | Accessibility: "Keep every colour at 4.5:1 on its background" (on --surface and --ground) |
| status-label-22: Check contrast again on a tinted fill | reference/components/status-label.md | yes | Accessibility: "Keep every colour at 4.5:1 on its background" (on each status's own subtle fill) |
| status-label-23: A status colour never carries the status alone | reference/components/status-label.md | yes | Icon, word and colour: "The rule holds wherever a status appears: in labels, messages, table rows and charts"; Do and don't: "Colour alone" |
| status-label-24: The word carries the meaning, not the colour | reference/components/status-label.md | yes | Icon, word and colour: "the icon's shape and the word carry the meaning"; Accessibility: "the word must say the state" |
| status-label-25: Status label, not an alert, for a passive problem | reference/components/status-label.md | yes | Usage: "A problem nobody needs to act on yet, beside the data it touches: Offline"; "Use something else for: Inline message" |
| status-label-26: Show a status near its subject, passively | reference/components/status-label.md | yes | Usage: "Cells of a Data table, corners of a Card and the Page header" |
| status-label-27: Feedback in more than one channel | reference/components/status-label.md | yes | Icon, word and colour: "all three, every time" |
| status-label-28: Status text is plain, selectable text | reference/components/status-label.md | yes | Accessibility: "real text that people can select and copy" |
| status-label-29: Word is the accessible text; icon aria-hidden | reference/components/status-label.md | yes | Accessibility: "Make the word the text" (the icon is aria-hidden) |
| status-label-30: A changing status is in a polite live region | reference/components/status-label.md | yes | Accessibility: "Announce a status that changes" |
| status-label-31: One label per table cell, own column | reference/components/status-label.md | yes | Owned by data-table; linked from Usage: "Cells of a Data table" |
| status-label-32: In a card: end of the title row, one per card | reference/components/status-label.md | yes | Owned by card; linked from Usage: "corners of a Card" |
| status-label-33: In a page header: next to the title at label size | reference/components/status-label.md | yes | Owned by page-header; linked from Usage; Sizes: "A label keeps that size inside a heading, a cell or a card" |
| status-label-34: A row of labels wraps; never scrolls or hides | reference/components/status-label.md | yes | Behaviour: "A row of labels wraps onto the next line. It never scrolls sideways and never hides labels behind a \"Show all\"" |
| status-label-35: 8 px between labels side by side | reference/components/status-label.md | yes | Owned by spacing |
| status-label-36: Icon 14 px, word 13 px; one size | reference/components/status-label.md | yes | Sizes: "One size"; Specs: Icon (--size-icon-sm, 14 px), Word row |
| status-label-37: Gap from icon to word is 8 px | reference/components/status-label.md | yes | Specs: Icon to word (--s2, 8 px, "the gap Icons sets"; the old 4 px is gone) |
| status-label-38: No minimum target; 28 px when wrapped in a button or link | reference/components/status-label.md | yes | Behaviour: "a Button or a Link named for what it opens, such as \"Open test log for worker 2\"; That control brings its own states and target" |
| status-label-39: Item counts belong in the word; badge only beside nav item or tab | reference/components/status-label.md | yes | Owned by nav-item; linked from Usage: "A count beside a nav item or tab: Navigation item"; Best practices: "Put the count in the word" |
| status-label-40: Count badge holds four characters or fewer | reference/components/status-label.md | yes | Owned by nav-item; Anatomy: count "up to four characters (99+)"; linked from Usage |
| status-label-41: Count badge 16 px high, 4 px padding | reference/components/status-label.md | no | Dawid's rule: no pills or fully rounded shapes; counts are plain text, never a badge |
| status-label-42: Count badge at the trailing end, never over icon or text | reference/components/status-label.md | yes | Owned by nav-item; Anatomy: count "in plain text at the end of the row"; linked from Usage |
| status-label-43: Badge has a fixed position; mirrors in right-to-left | reference/components/status-label.md | yes | Owned by nav-item; Anatomy: count at the end of the row; linked from Usage |
| status-label-44: Badge text 4.5:1 against its container | reference/components/status-label.md | no | Dawid's rule: no pills or fully rounded shapes; counts are plain text, never a badge |
| status-label-45: Unread badge goes on select; state-count badge stays | reference/components/status-label.md | no | Dawid's rule: no pills or fully rounded shapes; counts are plain text, never a badge |
| status-label-46: Badge read after the item name with its number | reference/components/status-label.md | yes | Owned by nav-item; Accessibility: "an aria-label gives the page title and any count"; Tabs Accessibility: "The count is read with it" |
| status-label-47: Dot-only badge for unread | reference/components/status-label.md | no | Dawid's rule: status always icon plus word plus colour |
| status-label-48: Small badge to save space | reference/components/status-label.md | no | Dawid's rule: status always icon plus word plus colour |
| status-label-49: Badge colour error on every badge | reference/components/status-label.md | no | Dawid's rule: status always icon plus word plus colour |
| status-label-50: Gradient or red-to-green sequence for a status range | reference/components/status-label.md | no | Dawid's rule: status always icon plus word plus colour |
| status-label-51: Status colours are sRGB tokens, light only | reference/components/status-label.md | yes | Owned by colour; linked from Icon, word and colour; Specs: colour rows give one value each |
| status-label-52: Check contrast in dark appearance | reference/components/status-label.md | yes | Colour, Text and its background: "Success icon and word", `--success` on `--surface`, and the rows for info, warning and danger, each worked out from the dark tokens |
| status-label-53: Label-colour levels only for non-status text | reference/components/status-label.md | yes | The six statuses: Neutral row (Idle, Draft, Archived with --neutral, the wait icon and a word) |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| 1987-windows-and-dialogs-84: Three alert classes: Note, Caution, Stop, each with its own icon | reference/apple-desktop/1987-windows-and-dialogs.md | yes | The six statuses: info, warning, danger icons each with a word and colour |
| 1992-dialog-boxes-65: Alert icon shows the severity | reference/apple-desktop/1992-dialog-boxes.md | yes | Icon, word and colour: "its icon, its word and its colour, all three" |
| 2014-technologies-38: Avoid an unsaved-changes dot; show "Not Saved" only when saving failed | reference/apple-desktop/2014-technologies.md | yes | The six statuses: "Not saved" is a danger word |
| w99-11-77: Status shown as an application-supplied graphic | reference/desktop-guides/windows-1999-ch11-integrating-with-the-system.md | yes | Icon, word and colour: "all three, every time" |
| w99-12-105: "Unavailable" shows in the update column when a source cannot be found | reference/desktop-guides/windows-1999-ch12-ole-objects.md | yes | Anatomy: Word ("the state in one or two words"); Usage: "The state of a session, fleet, agent or check" |

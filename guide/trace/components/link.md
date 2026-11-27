---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Link

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| link-01: A link goes somewhere; it never runs an action | reference/components/link.md | yes | Usage: "Use something else for" (Button) |
| link-02: An action is a button even if it looks like text | reference/components/link.md | yes | Best practices: "Never let a link start, save or delete anything"; Do and don't: Open log beside Delete |
| link-03: Link text says where it goes; never click here | reference/components/link.md | yes | Best practices: "Name the place the link goes"; Do and don't: "Click here" pair |
| link-04: Two to five words inside the sentence | reference/components/link.md | yes | Best practices: "Underline the words that name the place"; Do and don't: "Four words carry the line" |
| link-05: A standalone link starts with a verb | reference/components/link.md | yes | Variants: Standalone ("View all 32 sessions") |
| link-06: A standalone link stays on one line | reference/components/link.md | yes | Variants: Standalone ("On a line of its own"); Inline "wraps with the sentence" |
| link-07: Point to a setting with a link, not a description of where it is | reference/components/link.md | yes | Do and don't: "Open notification settings" pair |
| link-08: An empty state gives a link or button to the next step | reference/components/link.md | yes | Owned by writing (Empty states: "the action as a button where there is one"); linked from Best practices ("The wording rules are on Writing") |
| link-09: Mark every link with a line, not colour alone | reference/components/link.md | yes | Best practices: "Keep the line under every link"; Anatomy: Line |
| link-10: No link line on what cannot be followed | reference/components/link.md | yes | Owned by colour (the accent marks the line under a link); linked from the Built from line |
| link-11: Link line has 3:1 contrast | reference/components/link.md | yes | Specs: Line row (--accent, 6.8:1; the line is now --accent, not --accent-line) |
| link-12: Link text keeps 4.5:1 or 3:1 | reference/components/link.md | yes | Specs: Text colour row (--text) and Hover and pressed: text (--accent-strong) |
| link-13: Text keeps its colour; the accent goes on the line | reference/components/link.md | yes | Specs: Text colour (inherits) and Line rows; Best practices: "Keep the line under every link" |
| link-14: Underline links only, not buttons | reference/components/link.md | yes | Variants: Standalone ("Its line and its weight tell it from a quiet button"); Usage: Button for actions |
| link-15: Told from plain text and a quiet button by its line and weight 500 | reference/components/link.md | yes | Variants: Standalone; Specs: Standalone, weight row (--weight-label) |
| link-16: States rest, hover, focus, pressed each look different | reference/components/link.md | yes | States: Rest, Hover, Focus and Pressed specimens |
| link-17: Hover turns the text to --accent-strong and thickens the line | reference/components/link.md | yes | States: "On hover the text turns --accent-strong and the line thickens"; Specs: Line on hover (2 px) |
| link-18: Pressed darkens the line and text one step more | reference/components/link.md | yes | States: "pressed adds the pressed layer behind the text"; Specs: Pressed layer (now 16%), Hover and pressed: text |
| link-19: A focused link shows the focus ring | reference/components/link.md | yes | States: Focus specimen; focus comes from Interaction states, linked from States |
| link-20: Focus shown by an outline, not only colour | reference/components/link.md | yes | States: Focus specimen (outline from Interaction states) |
| link-21: A visited link looks the same | reference/components/link.md | yes | States: "A visited link looks the same as one not yet visited" |
| link-22: A disabled link does not exist | reference/components/link.md | yes | Best practices: "Never disable a link" |
| link-23: Enter follows a focused link; Tab order is where it sits | reference/components/link.md | yes | Accessibility: "Make a link an <a href> element"; Behaviour: Space row |
| link-24: A link is an a href element | reference/components/link.md | yes | Accessibility: "Make a link an <a href> element" |
| link-25: The accessible name is the visible text | reference/components/link.md | yes | Owned by accessibility; linked from Accessibility: "Keep the link's words in its name" |
| link-26: Link text makes sense out of context | reference/components/link.md | yes | Best practices: "Name the place the link goes" |
| link-27: An external link carries the external icon and hidden text | reference/components/link.md | yes | Variants: External; Accessibility: "Say in hidden text that a link opens a new tab" |
| link-28: A link opens in the same window; new windows are said so | reference/components/link.md | yes | Behaviour: "Click a link to another site"; Accessibility: "Say in hidden text that a link opens a new tab" |
| link-29: No browser inside a page | reference/components/link.md | yes | Behaviour: "Another site is never shown inside a page of the app" |
| link-30: Back and forward controls for embedded views | reference/components/link.md | yes | Behaviour: another site is never shown inside a page, so there is no embedded view to need back and forward controls |
| link-31: The link look is not for text that does not navigate | reference/components/link.md | yes | Owned by colour (Do and don't: accent text "reads as a link"); linked from the Built from line |
| link-32: Text around a link stays selectable | reference/components/link.md | yes | Behaviour: "The words of a link, and the text around it, can be selected and copied like any text" |
| link-33: Link text no smaller than the sentence | reference/components/link.md | yes | Variants: Inline ("at the size and weight of the sentence"); Owned by typography |
| link-34: Clear space of 12 px round a standalone link | reference/components/link.md | yes | Specs: "Space round a standalone link" (--s3, 12 px) |
| link-35: A standalone link target at least 28 px tall | reference/components/link.md | yes | Specs: "Standalone link in a list: height" (--size-control-sm, 28 px at least) |
| link-36: No container, rounded hover shape or pill | reference/components/link.md | no | Dawid's rule: no pills or fully rounded shapes |
| link-37: No links beside chips or tags that look alike | reference/components/link.md | yes | Best practices: "Give a standalone link a line of its own" (beside tokens or status labels) |
| link-38: No all capitals or tracking in link text | reference/components/link.md | no | Dawid's rule: no tracked all-caps labels |
| link-39: A link, not a quiet button, for lower-priority go-to items | reference/components/link.md | yes | Owned by button; linked from Usage ("Running an action: Button"); the Button page links back from "Going to another page" |
| link-40: A link inside a dialog's text is still a link | reference/components/link.md | yes | Owned by popover-dialog; no link from this page |
| link-41: No links on busy backgrounds without a plain backing | reference/components/link.md | yes | Best practices: "Over a picture, set the link on a surface" |
| link-42: Hover and press share one 100 ms transition | reference/components/link.md | yes | Specs: State change row (--d-state, 100 ms, effects curve) |
| link-43: Hover and focus change colour and a mark | reference/components/link.md | yes | States: Hover (text and line) and Focus (outline) specimens |
| link-44: A dark-theme variant of the link colour | reference/components/link.md | yes | The system is dark: Colour, Accent: "Link line", "Text in the text colour, an accent line under it." |
| link-45: One scheme passes the contrast rules with margin | reference/components/link.md | yes | Specs: Text colour and Line rows (text 4.5:1, line --accent 6.8:1); Owned by colour |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| nx93-07-38: A link button highlights briefly on click and opens the linked document; an | reference/desktop-guides/nextstep-1993-ch07-controls.md | yes | Behaviour: "Click, or Enter when it has focus" |
| o06-02-67: The group label is not a link and does not open the dialog | reference/desktop-guides/office-2006-ribbon.md | yes | Owned by nav-item (Anatomy: the group label "is not a link") |
| w95-05-135: Present links in the right form: data link, jump (hyperlink), OLE linked | reference/desktop-guides/windows-1995-ch05-interaction-techniques.md | yes | Variants: Inline, Standalone and External (hyperlinks; no data or OLE links) |
| w99-06-123: Link kinds: data link, hyperlink (jump), Web link (URL), OLE linked object, | reference/desktop-guides/windows-1999-ch06-interaction-techniques.md | yes | Variants: Inline, Standalone and External (hyperlinks; no OLE links) |
| w99-13-69: Never reference a specific index entry from a topic or the UI | reference/desktop-guides/windows-1999-ch13-user-assistance.md | yes | Usage: "Going to another page of the app"; links name pages |
| w99-13-73: Cross-references jump to the target keyword (users prefer it); decide once for | reference/desktop-guides/windows-1999-ch13-user-assistance.md | yes | Behaviour: "The page it names opens in the same window" |
| w99-13-81: Links go to another topic in the window, in the file, or another file; give | reference/desktop-guides/windows-1999-ch13-user-assistance.md | yes | Usage: "Opening another site"; Variants: External |
| w99-14-238: Text hyperlinks underlined and in colour; use link colours for new and visited; | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | Best practices: "Keep the line under every link"; States: a visited link looks the same |

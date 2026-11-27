---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Navigation item

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| nav-item-01: An item is one link to one page | reference/components/nav-item.md | yes | Usage; Accessibility: "Items are links in a named nav" |
| nav-item-02: Items sit in one named <nav> | reference/components/nav-item.md | yes | Accessibility: "Make items links in a named nav" (<nav aria-label>) |
| nav-item-03: Exactly one item is current | reference/components/nav-item.md | yes | Best practices: "Mark exactly one item as current"; Do and don't: "One item is current" |
| nav-item-04: Parent stays current on a page below it | reference/components/nav-item.md | yes | Behaviour: "on a page below an item's page, such as one session, the parent item stays current" |
| nav-item-05: Current item has aria-current="page" | reference/components/nav-item.md | yes | Accessibility: "Mark the current item with aria-current=\"page\"" |
| nav-item-06: Current: cut-corner accent fill, strong label, accent icon | reference/components/nav-item.md | yes | Anatomy: Current item; Specs: "Current: fill, label", "Icon colour: rest, current", Corner; Owned by colour; linked from States |
| nav-item-07: Coloured bar on the left edge for current | reference/components/nav-item.md | no | Dawid's rule: no coloured left border as a highlight |
| nav-item-08: Pill-shaped active indicator | reference/components/nav-item.md | no | Dawid's rule: no pills or fully rounded shapes |
| nav-item-09: Rounded item and list shapes | reference/components/nav-item.md | no | Dawid's rule: cut corners |
| nav-item-10: Indicator fills the whole row; whole row is the target | reference/components/nav-item.md | yes | Anatomy: Current item ("fill across the whole row, which is the click target") |
| nav-item-11: Filled icon when current | reference/components/nav-item.md | yes | Anatomy: Current item ("the heavy icon stroke"); Specs: Current icon stroke (--stroke-icon-heavy) |
| nav-item-12: Current is not colour alone | reference/components/nav-item.md | yes | Accessibility: "Mark the current item with aria-current" ("colour is never the only sign") |
| nav-item-13: Rest, hover, focus, pressed and current looks | reference/components/nav-item.md | yes | States: Rest, Hover, Focus, Pressed and Current drawings; Specs: Hover and pressed layers |
| nav-item-14: Hover is a fill and never moves the item | reference/components/nav-item.md | yes | States: Hover; Specs: "Hover and pressed layers" (text colour at 8% and 10%; Owned by interaction) |
| nav-item-15: State change eases in 100 ms, no ripple | reference/components/nav-item.md | yes | Specs: State change (--d-state, --ease-effects, 100 ms) |
| nav-item-16: Anatomy: icon, label, count, in that order | reference/components/nav-item.md | yes | Anatomy |
| nav-item-17: Label is the title of the page | reference/components/nav-item.md | yes | Best practices: "Use the page's title as the label" |
| nav-item-18: Short labels, one to two words, sentence case | reference/components/nav-item.md | yes | Best practices: "Use the page's title as the label" (one or two words); Owned by writing; linked from Best practices (see Writing) |
| nav-item-19: A label stays on one line | reference/components/nav-item.md | yes | Behaviour: "A label too long for the bar is cut in the middle" |
| nav-item-20: Long made names truncate in the middle; tooltip | reference/components/nav-item.md | yes | Behaviour: "cut in the middle and shown whole in a Tooltip" |
| nav-item-21: Rows grow with larger text (min-height) | reference/components/nav-item.md | yes | Accessibility: "Items grow with the text"; Specs: Item height ("28 px at least; it grows with the text size") |
| nav-item-22: Every item has an icon, or none | reference/components/nav-item.md | yes | Best practices: "Give every item an icon, or none"; Variants: Label only |
| nav-item-23: 16 px icons, 8 px gap, --text-muted at rest | reference/components/nav-item.md | yes | Specs: "Icon and gap" (16, 8 px), "Icon colour: rest, current"; Anatomy: Icon, see Icons |
| nav-item-24: Sidebar icons monochrome; accent only for current | reference/components/nav-item.md | yes | Specs: "Icon colour: rest, current" (--text-muted, --accent); Owned by colour; linked from States |
| nav-item-25: Familiar symbols from the icon set | reference/components/nav-item.md | yes | Anatomy: "Icon: from the same set as everything else, see Icons" |
| nav-item-26: Icon-only item has an aria-label and a tooltip | reference/components/nav-item.md | yes | Variants: Icon only; Accessibility: "Give an icon-only item an aria-label" |
| nav-item-27: Fuller accessible name for an ambiguous label | reference/components/nav-item.md | yes | Accessibility: "Give an icon-only item an aria-label" (a label item adds words to its name only when the label alone is unclear) |
| nav-item-28: A count is optional, in caption type, at row end | reference/components/nav-item.md | yes | Anatomy: Count; Specs: Count row |
| nav-item-29: Count only where the number tells something | reference/components/nav-item.md | yes | Best practices: "Show a count only where the number tells people something"; Do and don't: count pair |
| nav-item-30: A count is plain text, not a red badge | reference/components/nav-item.md | yes | Anatomy: Count ("in plain text at the end of the row") |
| nav-item-31: Dot badge with no number | reference/components/nav-item.md | no | Dawid's rule: status always icon plus word plus colour |
| nav-item-32: Cap a count at four characters; remove when seen | reference/components/nav-item.md | yes | Anatomy: Count ("up to four characters (99+)"; a count changes in place, Behaviour) |
| nav-item-33: Count at the right end, not on the icon corner | reference/components/nav-item.md | yes | Anatomy: Count ("at the end of the row"); Specs: Count ("at the end"); Variants: Icon only (count in the Tooltip) |
| nav-item-34: A count changes in place without moving the label | reference/components/nav-item.md | yes | Behaviour: "A count changes in place as the number changes" |
| nav-item-35: Group label: caption, not a link, does nothing | reference/components/nav-item.md | yes | Anatomy: Group label; Behaviour: "A group label does nothing when clicked"; Specs: Group label rows |
| nav-item-36: Group titles short and descriptive | reference/components/nav-item.md | yes | Owned by writing |
| nav-item-37: Separate groups by spacing or one divider | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-38: No more than two levels | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour: "How items are grouped, ordered and scrolled is the Nav bar's" |
| nav-item-39: Order by frequency; live work first | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-40: Fixed order | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-41: Customise only items the person made | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-42: Nested items indented 16 px per level | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-43: Disclosure triangles or chevrons | reference/components/nav-item.md | no | Dawid's rule: no chevrons for expand and collapse |
| nav-item-44: Collapsible group uses plus and minus | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour: "whether a group can close, is the Nav bar's" |
| nav-item-45: Collapsible group header is a button with aria-expanded | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour: "whether a group can close, is the Nav bar's" |
| nav-item-46: Expanding one group expands only that group | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-47: Keep expanded and collapsed groups between visits | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour: "whether a group can close, is the Nav bar's" |
| nav-item-48: Disclosure only when content is large | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-49: At most one disclosure button in a view | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-50: Multi-column hierarchy is a data table | reference/components/nav-item.md | yes | Usage: "A hierarchy with columns of data: Data table" |
| nav-item-51: Use a table, not an outline, for flat data | reference/components/nav-item.md | yes | Owned by data-table; linked from Usage |
| nav-item-52: Search or filter field above a long nav | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-53: Click or Enter goes to the page and becomes current | reference/components/nav-item.md | yes | Behaviour: "A click, or Enter when it has focus, goes to the item's page, and that item becomes current" |
| nav-item-54: Items are links: Tab stops, Enter follows | reference/components/nav-item.md | yes | Accessibility: "Tab moves from item to item and Enter follows one" |
| nav-item-55: Up and Down arrows move focus | reference/components/nav-item.md | yes | Owned by accessibility |
| nav-item-56: Initial focus on first or current item | reference/components/nav-item.md | yes | Owned by accessibility |
| nav-item-57: Re-choosing current goes to top; keep section state | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-58: Nav bar permanently visible, collapsible to a rail | reference/components/nav-item.md | yes | Owned by app-shell; linked from Behaviour: "how the bar folds into a rail is the App shell's" |
| nav-item-59: Collapse control has a label and its own icon | reference/components/nav-item.md | yes | Owned by icons |
| nav-item-60: Nav bar scrolls on its own | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-61: No critical actions at the bottom of the nav | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-62: Opaque nav bar on the leading edge with a divider | reference/components/nav-item.md | yes | Owned by app-shell; linked from Behaviour |
| nav-item-63: One navigation component; counts by destination | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Usage and Behaviour |
| nav-item-64: Nav items are pages; views of one thing are tabs | reference/components/nav-item.md | yes | Usage: "Views of one thing on the same page: Tabs" |
| nav-item-65: Collapse to the rail below a width | reference/components/nav-item.md | yes | Owned by app-shell; linked from Behaviour |
| nav-item-66: Nav action sits above items as a normal button | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour |
| nav-item-67: No logo as a nav button | reference/components/nav-item.md | yes | Owned by top-bar |
| nav-item-68: Row 28 px, padding 8, icon 16, gap 8, label 13 px 500, current 600 | reference/components/nav-item.md | yes | Specs: Item height, Side padding, "Icon and gap", "Label: size, weight, current weight" (label is now 13 px) |
| nav-item-69: Group label spacing 12, 8, 4 px | reference/components/nav-item.md | yes | Specs: Group label padding; Owned by spacing |
| nav-item-70: One selection mechanism; no checkboxes or switches | reference/components/nav-item.md | yes | Best practices: "Keep each item to one action" (checkboxes, switches and buttons stay out) |
| nav-item-71: No dividers between single items | reference/components/nav-item.md | yes | Owned by nav-bar; linked from Behaviour: "How items are grouped, ordered and scrolled" |
| nav-item-72: Modal drawer, scrim, swipe, predictive back | reference/components/nav-item.md | no | outside the desktop-only scope: touch and phone navigation |
| nav-item-73: Phone bottom navigation bar | reference/components/nav-item.md | no | outside the desktop-only scope: a phone bottom bar |
| nav-item-74: iOS floating tab bar, iPadOS and TV tab bars | reference/components/nav-item.md | no | outside the desktop-only scope: phone, tablet, TV and headset navigation |
| nav-item-75: Swipe actions, drag, avatars and media in rows | reference/components/nav-item.md | no | outside the desktop-only scope: Android swipe-to-reveal on list items; the system's nav rows carry an icon, a label and a count only |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| 2009-macos-experience-08: Use a badge for unobtrusive status (unread count). | reference/apple-desktop/2009-macos-experience.md | yes | Anatomy: Count ("a number people act on ... in plain text at the end of the row") |
| 2014-technologies-22: Don't imitate a system badge | reference/apple-desktop/2014-technologies.md | yes | Anatomy: Count ("in plain text"; no system badge) |
| 2014-technologies-43: Badges for noncritical status; hidden, not 0, when there is nothing | reference/apple-desktop/2014-technologies.md | yes | Anatomy, part 4: "With nothing to count it is left out, never shown as 0." |
| gnc-02-27: A row linking to another view ends with a go-next arrow. | reference/desktop-guides/gnome-current-patterns-containers.md | no | superseded by the current HIG; components/nav-item.md; a nav row carries an icon, a label and a count only |
| gnc-03-23: Sidebar rows can have several lines and images; keep the key information visible. | reference/desktop-guides/gnome-current-patterns-navigation.md | no | superseded by the current HIG; components/nav-item.md; a nav row is one line with an icon, a label and a count |
| jlf-12-28: Start the tree at the second level and hide the root node. | reference/desktop-guides/java-2001-ch12-lists-tables-trees.md | yes | Owned by nav-bar; linked from Behaviour: "How items are grouped, ordered and scrolled" |
| w99-13-60: Single-click access in the Contents for most users | reference/desktop-guides/windows-1999-ch13-user-assistance.md | yes | Behaviour: "A click ... goes to the item's page" |
| w99-13-74: A multi-level keyword's first level jumps to itself and tells the user to choose a subentry; decide early and stay consistent | reference/desktop-guides/windows-1999-ch13-user-assistance.md | no | superseded by the current HIG; components/nav-item.md; an item goes to its own page and a group label is not a link |

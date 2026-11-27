---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Inline message

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| inline-message-01: An inline message sits next to its subject and says one thing | reference/components/inline-message.md | yes | Behaviour: "appears in the place it is about"; Best practices: "Put the message next to what it is about" |
| inline-message-02: Inline message, not an alert, for non-critical, non-blocking information | reference/components/inline-message.md | yes | Usage: "Use it for" list; "Use something else for" sends a decision to Popover and dialog |
| inline-message-03: An alert dialog only for critical, actionable information needing an answer | reference/components/inline-message.md | yes | Owned by Popover and dialog; linked from Usage, "A decision people must make before going on" |
| inline-message-04: A toast for a short low-priority update; inline if it must stay | reference/components/inline-message.md | yes | Owned by Toast, banner and callout; linked from Usage, "one that comes and goes" |
| inline-message-05: Never use an alert only to inform | reference/components/inline-message.md | yes | Usage: "Use it for" list (this component is the in-context way); Owned by Popover and dialog, linked from Usage |
| inline-message-06: No alert for common undoable actions | reference/components/inline-message.md | yes | Owned by Popover and dialog; linked from Usage |
| inline-message-07: No alert at start; show cached data with a message | reference/components/inline-message.md | yes | Best practices: "Say when data is old"; Do and don't, third pair |
| inline-message-08: Warn only about unexpected, irreversible data loss | reference/components/inline-message.md | yes | Owned by Popover and dialog; linked from Usage |
| inline-message-09: Confirm a significant action with a success message | reference/components/inline-message.md | yes | Best practices: "Confirm results that took more than one step"; Variants: Success |
| inline-message-10: When a command cannot be done, say so and why | reference/components/inline-message.md | yes | Variants: Danger, Warning; Usage: "A problem with one panel, table or group of fields, and what to do about it" |
| inline-message-11: Four tones: info, success, warning, danger, each icon plus words plus colour | reference/components/inline-message.md | yes | Variants: Danger, Warning, Info, Success; Anatomy: Icon; Specs: Fill and Icon colour rows |
| inline-message-12: Tone never by fill colour alone: the icon is always drawn | reference/components/inline-message.md | yes | Do and don't, second pair; Anatomy: Icon |
| inline-message-13: No coloured left border as the highlight | reference/components/inline-message.md | no | Dawid's rule: no coloured left border as a highlight |
| inline-message-14: Say what happened, then what to do; never only "Error" or an exit code | reference/components/inline-message.md | yes | Best practices: "Word the message by the rule for errors on Writing"; Do and don't, first pair; Owned by Writing, linked there |
| inline-message-15: Direct, neutral wording: no blame | reference/components/inline-message.md | yes | Owned by Writing; linked from Best practices: "Word the message by the rule for errors on Writing" |
| inline-message-16: Sentence case and a full stop for a sentence | reference/components/inline-message.md | yes | Owned by Writing; the examples in Variants and Do and don't follow it |
| inline-message-17: Keep the message short, one line where possible | reference/components/inline-message.md | yes | Specs: Text measure row (60ch); Anatomy: Text ("what happened, then what to do") |
| inline-message-18: Text held to about 60 characters a line | reference/components/inline-message.md | yes | Specs: Text measure row (--measure, 60ch) |
| inline-message-19: At most one action, a link at the end of the first line | reference/components/inline-message.md | yes | Anatomy: Link; Best practices: "Give it one link at most" |
| inline-message-20: The action reads as a link at weight 500 | reference/components/inline-message.md | yes | Specs: Link weight row; Owned by Link, linked from that row |
| inline-message-21: The action says where it goes; not a bare "Dismiss" | reference/components/inline-message.md | yes | Accessibility: "Name the link for where it goes" |
| inline-message-22: No stylised text or several links in the message text | reference/components/inline-message.md | yes | Best practices: "Give it one link at most" (the text holds no other links or styling) |
| inline-message-23: Do not explain what the action does | reference/components/inline-message.md | yes | Accessibility: "Name the link for where it goes"; the examples' links name the place, not the effect |
| inline-message-24: A message about a condition has no close button | reference/components/inline-message.md | yes | Behaviour: "stays as long as what it says is true"; Variants: Result with a close button |
| inline-message-25: A result message may carry a Dismiss icon button | reference/components/inline-message.md | yes | Variants: Result with a close button; Specs: Close button row; Accessibility: "Put the link, then the close button, in the tab order" |
| inline-message-26: A message never dismisses itself on a timer | reference/components/inline-message.md | yes | Behaviour: "never closes on a timer"; Owned by Toast, banner and callout |
| inline-message-27: A newer message about the same cause updates in place | reference/components/inline-message.md | yes | Behaviour: "When the same cause changes, the text changes in place"; Best practices: "Show one message per cause" |
| inline-message-28: Messages about different causes sit together; not several about one cause | reference/components/inline-message.md | yes | Best practices: "Put the message next to what it is about" and "Show one message per cause" |
| inline-message-29: Place the message beside its subject | reference/components/inline-message.md | yes | Behaviour: "at the top of the panel, above the table or under the group of fields" |
| inline-message-30: A message never covers an actionable element; it sits in flow | reference/components/inline-message.md | yes | Behaviour: "sits in the page's flow and never floats over the controls near it" |
| inline-message-31: A field error appears under the field in place of supporting text | reference/components/inline-message.md | yes | Owned by Text field; linked from Usage, "An error on one field: under the field" |
| inline-message-32: Field error text says how to avoid the error | reference/components/inline-message.md | yes | Owned by Text field (Best practices: "Write errors that say what to do"); linked from Usage |
| inline-message-33: Validate as people type or leave the field | reference/components/inline-message.md | yes | Owned by Text field (Best practices: "Check a value when focus leaves the field"); linked from Usage |
| inline-message-34: Make clear which data is required; a message says what is missing | reference/components/inline-message.md | yes | Variants: Error summary ("Fix 2 fields to start fleet 7", one line per field) |
| inline-message-35: Long field errors wrap with room before the next field | reference/components/inline-message.md | yes | Owned by Text field; linked from Usage, "An error on one field: under the field" |
| inline-message-36: Mark a required field with an asterisk, explained once | reference/components/inline-message.md | yes | Owned by Text field; linked from Usage, "An error on one field: under the field" |
| inline-message-37: Supporting text one line; a counter shows used over limit | reference/components/inline-message.md | yes | Owned by Text field; linked from Usage, "An error on one field: under the field" |
| inline-message-38: A failed form shows an error summary, one line per error, each a link | reference/components/inline-message.md | yes | Variants: Error summary |
| inline-message-39: The summary heading says how many fields; each item names the field and links | reference/components/inline-message.md | yes | Variants: Error summary ("Fix 2 fields to start fleet 7"; each line a link to its field) |
| inline-message-40: On submit with errors, focus moves to the summary | reference/components/inline-message.md | yes | Behaviour: "focus moves to its error summary"; Accessibility: "Let an error summary take focus" (tabindex="-1") |
| inline-message-41: A fixed error leaves the summary; the summary goes with the last | reference/components/inline-message.md | yes | Behaviour: "a line goes once its field is fixed, and the summary goes with the last line" |
| inline-message-42: A late message is announced: alert for danger, status for the rest | reference/components/inline-message.md | yes | Accessibility: "Announce a message that appears later" |
| inline-message-43: A message present at page load has no live role | reference/components/inline-message.md | yes | Accessibility: "Announce a message that appears later" ("A message present when the page loads has no role") |
| inline-message-44: Announcing never moves focus, except the error summary | reference/components/inline-message.md | yes | Behaviour: focus moves only to the error summary; Accessibility: "Announce a message that appears later" |
| inline-message-45: The icon is aria-hidden; the sentence names the state | reference/components/inline-message.md | yes | Accessibility: "Hide the icon from screen readers" |
| inline-message-46: A field error is read after the supporting text | reference/components/inline-message.md | yes | Owned by Text field (Accessibility: aria-describedby points at the help text, then the error); linked from Usage |
| inline-message-47: Tab moves between link and Dismiss; Escape does not close | reference/components/inline-message.md | yes | Accessibility: "Put the link, then the close button, in the tab order" ("Escape leaves the message alone") |
| inline-message-48: Colour alone never says a message is a problem | reference/components/inline-message.md | yes | Anatomy: Icon (the stop icon); Do and don't, second pair; Owned by Status label, linked there |
| inline-message-49: The fill is decoration and needs no 3:1 contrast | reference/components/inline-message.md | yes | Accessibility: "Hide the icon from screen readers" ("The fill is decoration, so it needs no contrast against the page") |
| inline-message-50: Message text --text, icon colour 4.5:1 on its tint | reference/components/inline-message.md | yes | Specs: Text row (now 13 px --type-body, --text); Icon colour row |
| inline-message-51: An opaque, flat message with no shadow | reference/components/inline-message.md | yes | Specs: Elevation row (--depth-flat, "flat: it is part of the page"); Owned by Elevation |
| inline-message-52: Corner is a cut, never rounded | reference/components/inline-message.md | yes | Anatomy: Fill (cut at --cut-s); Specs: Corner row (now 4 px) |
| inline-message-53: No rounded image or circular avatar in a message | reference/components/inline-message.md | no | Dawid's rule: no pills or fully rounded shapes |
| inline-message-54: A dark inverse-surface bar for a message | reference/components/inline-message.md | no | Dawid's rule: status always icon plus word plus colour |
| inline-message-55: Drop the icon because Material bans icons in snackbars | reference/components/inline-message.md | no | Dawid's rule: status always icon plus word plus colour |
| inline-message-56: Padding, 16 px icon, 8 px gaps | reference/components/inline-message.md | yes | Specs: Padding row (now 8 by 12 px), Icon row (16 px, lined up with the first line), Icon to text row (8 px) |
| inline-message-57: Fills the width of its subject; height follows the text | reference/components/inline-message.md | yes | Specs: Size row ("as wide as the item it is about; as tall as its text") |
| inline-message-58: A toast's text, placement and one-at-a-time rule | reference/components/inline-message.md | yes | Owned by Toast, banner and callout; linked from Usage |
| inline-message-59: An auto-dismissing toast repeats its information inline | reference/components/inline-message.md | yes | Owned by Toast, banner and callout; linked from Usage |
| inline-message-60: A toast with an action does not auto-dismiss | reference/components/inline-message.md | yes | Owned by Toast, banner and callout; linked from Usage |
| inline-message-61: A keyboard shortcut moves focus to a toast with an action | reference/components/inline-message.md | yes | Owned by Toast, banner and callout; linked from Usage |
| inline-message-62: Alert dialog title, buttons and Escape | reference/components/inline-message.md | yes | Owned by Popover and dialog; linked from Usage |
| inline-message-63: The caution symbol marks a warning only | reference/components/inline-message.md | yes | Variants: Warning; Owned by Status label, linked from Usage, "A one-word state" |
| inline-message-64: Do-not-show-again, Help and accessory view stay with the dialog | reference/components/inline-message.md | yes | Owned by Popover and dialog; linked from Usage |
| inline-message-65: No button-like action under an alert title explaining itself | reference/components/inline-message.md | yes | Owned by Writing; linked from Best practices |
| inline-message-66: Feedback in icon, words and colour | reference/components/inline-message.md | yes | Anatomy: Icon, Text, Fill; Accessibility: "Hide the icon from screen readers"; Owned by Accessibility, linked from Behaviour |
| inline-message-67: A message at the top of a panel does the job of a banner | reference/components/inline-message.md | yes | Usage: last "Use it for" item; "Use something else for" sends page-wide messages to Toast, banner and callout |
| inline-message-68: Right-to-left, FAB avoidance and phone heights | reference/components/inline-message.md | no | outside the desktop-only scope: phone layouts and FABs |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| gnc-05-15: Banners do not auto-hide; do not use them for events or short-lived states. | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Behaviour: "never closes on a timer"; Owned by Toast, banner and callout, linked from Usage |
| gnc-05-16: Banners are attention-grabbing, so only for important information. | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Owned by Toast, banner and callout; linked from Usage, "A message about the whole app or page" |
| w95-11-29: A selected object shows how to activate it in the status bar. | reference/desktop-guides/windows-1995-ch11-ole-objects.md | no | superseded by the current HIG; components/inline-message.md; help sits next to its subject, not in a status bar |
| w95-11-101: Status line messages for the File commands of an open object (Update, Close & Return, Save Copy As ... | reference/desktop-guides/windows-1995-ch11-ole-objects.md | no | superseded by the current HIG; components/inline-message.md; help sits next to its subject, not in a status bar |
| w95-11-102: Status line messages for the Edit menu commands (Paste, Paste Special, Paste Link, Paste Shortcut ... | reference/desktop-guides/windows-1995-ch11-ole-objects.md | no | superseded by the current HIG; components/inline-message.md; help sits next to its subject, not in a status bar |
| w95-11-103: Status messages for Show Objects and Select Object ("Double-click or press ENTER to Default Command ... | reference/desktop-guides/windows-1995-ch11-ole-objects.md | no | superseded by the current HIG; components/inline-message.md; help sits next to its subject, not in a status bar |
| w99-08-227: A balloon tip appears next to its item, above or to the left, always pointing at it, kept on screen. | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Owned by Text field: the error sits under its field |
| w99-12-93: The container shows messages about opening a link source, such as when it cannot be reached | reference/desktop-guides/windows-1999-ch12-ole-objects.md | yes | Usage: first item (a problem with one panel and what to do); Variants: Danger |
| w99-12-98: A link into a read-only document warns that edits cannot be saved to the source | reference/desktop-guides/windows-1999-ch12-ole-objects.md | yes | Variants: Warning (icon, word and colour); Usage: first item |
| w99-12-122: Message: the selected link's source is currently unavailable | reference/desktop-guides/windows-1999-ch12-ole-objects.md | yes | Variants: Danger ("Something failed and needs fixing"); Usage: first item |

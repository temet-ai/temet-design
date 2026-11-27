---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Tooltip

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| tooltip-01: A plain tooltip names an icon button or describes a control; short, nothing essential | reference/components/tooltip.md | yes | Usage: first item; Best practices: "Use the button's accessible name as the tooltip" |
| tooltip-02: Describe only the control the pointer is on | reference/components/tooltip.md | yes | Best practices: "Describe only the control under the pointer" |
| tooltip-03: Explain the action, often starting with a verb | reference/components/tooltip.md | yes | Best practices: "Say what the control does here"; Variants: Name of an icon button |
| tooltip-04: Do not repeat a visible label | reference/components/tooltip.md | yes | Best practices: "Leave a button with a visible label without a tooltip"; Do and don't, first pair |
| tooltip-05: 60 to 75 characters at most; a fragment without articles | reference/components/tooltip.md | yes | Best practices: "Keep it to one line of plain text" (about 40 characters fit in 240 px, no articles); Specs: Maximum width |
| tooltip-06: Aim for one line; do not wrap to many lines or pack in several facts | reference/components/tooltip.md | yes | Best practices: "Keep it to one line of plain text"; Specs: Maximum width (then the text wraps) |
| tooltip-07: Sentence case, no full stop on a fragment | reference/components/tooltip.md | yes | Owned by Writing; linked from Best practices: "Use the button's accessible name as the tooltip" |
| tooltip-08: Tooltip text can change with the control's state | reference/components/tooltip.md | yes | Behaviour, paragraph after the table ("Start session" and "Stop session"); Do and don't, third pair |
| tooltip-09: An icon button's tooltip is its accessible name, in aria-label | reference/components/tooltip.md | yes | Accessibility: "Put the tooltip's words in the accessible name"; Best practices: "Use the button's accessible name as the tooltip" |
| tooltip-10: No essential information only in a tooltip | reference/components/tooltip.md | yes | Best practices: "Never put the only copy of something in a tooltip"; Usage: "Anything people must read to do their work" |
| tooltip-11: A button with a text label needs no tooltip | reference/components/tooltip.md | yes | Best practices: "Leave a button with a visible label without a tooltip" |
| tooltip-12: Show a tooltip for a truncated value, only while it is clipped | reference/components/tooltip.md | yes | Variants: Full value ("Shown only while the value is cut off") |
| tooltip-13: Appears after the pointer rests for --d-tooltip-delay (400 ms) | reference/components/tooltip.md | yes | Behaviour table: The pointer rests on the trigger; Specs: Delay before showing; Owned by Motion, linked from Behaviour |
| tooltip-14: Keyboard focus shows the tooltip too, after the same delay | reference/components/tooltip.md | yes | Behaviour table: Keyboard focus reaches the trigger; Accessibility: "Show it on focus too" |
| tooltip-15: Hides 1.5 s after the pointer leaves, unless focus moves, Escape or another opens | reference/components/tooltip.md | yes | Behaviour table: The pointer leaves, Focus moves to another control, Escape, Another tooltip opens; Specs: Delay before hiding |
| tooltip-16: Only one tooltip at a time | reference/components/tooltip.md | yes | Behaviour table: Another tooltip opens ("only one shows at a time") |
| tooltip-17: Escape dismisses the tooltip without moving focus | reference/components/tooltip.md | yes | Behaviour table: Escape; Accessibility: "Hide it on Escape" |
| tooltip-18: Below the trigger, flips above when no room, stays in the window | reference/components/tooltip.md | yes | Behaviour, paragraph after the table: "moves above its trigger when there is no room below, stays inside the window" |
| tooltip-19: Gap 4 px from a bordered control, 8 px from bare text | reference/components/tooltip.md | yes | Specs: Gap from the trigger: control, plain text (4, 8 px) |
| tooltip-20: A tooltip never covers its trigger | reference/components/tooltip.md | yes | Behaviour, paragraph after the table: "never covers its trigger" |
| tooltip-21: Inverse surface (--ink) with --on-ink text | reference/components/tooltip.md | yes | Anatomy: Container; Specs: Fill, Text rows |
| tooltip-22: Text is --type-caption (12 px) | reference/components/tooltip.md | yes | Specs: Text: size, line height, colour row |
| tooltip-23: Padding 4 px by 8 px | reference/components/tooltip.md | yes | Specs: Padding row (4 px above and below, 8 px at the sides) |
| tooltip-24: Maximum width 240 px, then wrap | reference/components/tooltip.md | yes | Specs: Maximum width row |
| tooltip-25: Raised level (--depth-raised) | reference/components/tooltip.md | yes | Anatomy: Container ("on the raised level of Elevation"); Specs: Shadow row |
| tooltip-26: Container corner is a cut (--cut-s) | reference/components/tooltip.md | yes | Anatomy: Container; Specs: Corner row (now 4 px) |
| tooltip-27: Rich tooltip corners more rounded | reference/components/tooltip.md | no | Dawid's rule: cut corners |
| tooltip-28: A rich tooltip for definitions: opens on hover or focus, stays open | reference/components/tooltip.md | yes | Variants: Rich ("It stays open while the pointer or focus is inside it"); Usage: fourth item; Specs: Rich rows |
| tooltip-29: Rich layout: 12 px top, 8 px bottom, 16 px sides | reference/components/tooltip.md | yes | Specs: Rich: padding (12 px above, 16 px at the sides, 8 px below) |
| tooltip-30: Rich subhead one line; buttons side by side, at most two | reference/components/tooltip.md | yes | Variants: Rich ("A heading, a sentence and at most one button") |
| tooltip-31: Rich colours: --surface, --text, quiet buttons | reference/components/tooltip.md | yes | Specs: Rich: fill, edge, width (--surface, 1 px --rule); Variants: Rich (quiet button) |
| tooltip-32: Rich tooltip focus order top to bottom, never trapped | reference/components/tooltip.md | yes | Accessibility: "Let Tab reach the button in a rich tooltip" |
| tooltip-33: A persistent rich tooltip is a popover, never on an icon button | reference/components/tooltip.md | yes | Owned by Popover and dialog; linked from Usage, "Use something else for" |
| tooltip-34: Rich tooltips can be opened by click as well as hover | reference/components/tooltip.md | yes | Owned by Popover and dialog; linked from Usage, "Help that stays open, or opens on a click" |
| tooltip-35: role="tooltip", an id, and aria-describedby when it adds to the name | reference/components/tooltip.md | yes | Accessibility: "Link a tooltip that adds to the name" |
| tooltip-36: A disabled control has no tooltip unless it says why | reference/components/tooltip.md | yes | Best practices: "Give a disabled control a tooltip only to say why" |
| tooltip-37: Do not hide the tooltip while the pointer is on it | reference/components/tooltip.md | yes | Behaviour table: The pointer leaves ("it stays while the pointer is on it") |
| tooltip-38: A tooltip must not hide crucial information or block an action | reference/components/tooltip.md | yes | Behaviour, paragraph after the table: "never covers its trigger"; Behaviour table: Focus moving into a rich tooltip keeps it open |
| tooltip-39: Help matches the task: inline description for simple, tutorial for complex | reference/components/tooltip.md | yes | Usage: help for a task is a line on the page for a short task, a guide people can close for a long one |
| tooltip-40: Use the desktop's words (click, press, never tap) | reference/components/tooltip.md | yes | Owned by Writing; linked from Best practices: "Use the button's accessible name as the tooltip" |
| tooltip-41: Do not explain how a standard component works | reference/components/tooltip.md | yes | Best practices: "Say what the control does here" ("never explains how a kind of control works") |
| tooltip-42: A tip is one or two action-oriented sentences; it is a popover | reference/components/tooltip.md | yes | Owned by Popover and dialog (adding the tip rules); linked from Usage, "Help that stays open, or opens on a click" |
| tooltip-43: Show a tip only to people who may benefit, at a reasonable cadence | reference/components/tooltip.md | yes | Owned by Popover and dialog (adding the tip rules); linked from Usage |
| tooltip-44: A tip about a feature with an icon uses the same plain icon | reference/components/tooltip.md | yes | Owned by Icons (one set of line icons, no fill) |
| tooltip-45: Do not repeat the UI's icon inside an annotation tip | reference/components/tooltip.md | yes | Owned by Popover and dialog (adding the tip rules); linked from Usage |
| tooltip-46: A tip may carry a button to settings or more information | reference/components/tooltip.md | yes | Owned by Popover and dialog (adding the tip rules); linked from Usage |
| tooltip-47: Touch and hold to show a tooltip; tap for a persistent one | reference/components/tooltip.md | no | outside the desktop-only scope: touch |
| tooltip-48: Look-to-show tooltips on visionOS | reference/components/tooltip.md | no | outside the desktop-only scope: visionOS |
| tooltip-49: Show and hide are a quick fade, no movement | reference/components/tooltip.md | yes | Behaviour, paragraph after the table: "It fades in and out without moving"; Owned by Motion, linked there |
| tooltip-50: Keyboard focus shows it after the same delay, not at once | reference/components/tooltip.md | yes | Behaviour table: Keyboard focus reaches the trigger ("after the same delay"); Owned by Motion (which says "at once", to be aligned) |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| 1992-appendices-145: Give help balloons for items in dialogs, alerts and menus. | reference/apple-desktop/1992-appendices.md | yes | Usage: first two items; Best practices: "Leave a button with a visible label without a tooltip" |
| 1992-appendices-146: Give help balloons for window contents. | reference/apple-desktop/1992-appendices.md | yes | Usage: second item (a value cut off with an ellipsis); Variants: Full value |
| 1992-appendices-148: Each balloon answers What is this? What does this do? or What happens if I click this? | reference/apple-desktop/1992-appendices.md | yes | Best practices: "Say what the control does here" |
| 1992-appendices-149: Balloon content is short and easy to understand. | reference/apple-desktop/1992-appendices.md | yes | Best practices: "Keep it to one line of plain text" |
| 1992-appendices-152: A balloon does not cover the element it describes. | reference/apple-desktop/1992-appendices.md | yes | Behaviour, paragraph after the table: "never covers its trigger" |
| 1992-appendices-153: Different messages for different states (enabled, disabled, checked). | reference/apple-desktop/1992-appendices.md | yes | Behaviour, paragraph after the table: "The words can follow the state of their control"; Do and don't, third pair |
| 1992-language-40: A balloon appears while the pointer is over an item and disappears when it leaves; Balloon Help is ... | reference/apple-desktop/1992-language.md | yes | Behaviour table: pointer and focus rows; Owned by Motion, linked from Behaviour |
| 1992-language-41: Help balloons remain available while a modal dialog box is open. | reference/apple-desktop/1992-language.md | yes | Behaviour, paragraph: tooltips work inside a dialog as anywhere else |
| 1992-language-42: Give balloons to elements that may confuse a new user or help an expert, especially nonstandard ... | reference/apple-desktop/1992-language.md | yes | Usage: first two items (icon button names, cut-off values) |
| 1992-language-43: Balloons are short; no long instructions or numbered steps; say what the object does. | reference/apple-desktop/1992-language.md | yes | Best practices: "Say what the control does here"; Do and don't, second pair |
| 1992-language-45: Separate balloons for each state of an item, with parallel wording. | reference/apple-desktop/1992-language.md | yes | Behaviour, paragraph after the table ("Start session" and "Stop session"); Do and don't, third pair |
| 1992-language-46: A special balloon explains a hard-to-figure situation, such as a command dimmed by a preference. | reference/apple-desktop/1992-language.md | yes | Best practices: "Give a disabled control a tooltip only to say why" |
| 1992-language-47: One balloon may describe a whole group of related controls. | reference/apple-desktop/1992-language.md | no | superseded by the current HIG; components/tooltip.md; tooltip-02: describe only the control under the pointer |
| 1992-language-48: Up to 255 characters; aim for about 180 in English to allow for translation. | reference/apple-desktop/1992-language.md | no | superseded by the current HIG; apple-foundations/offering-help.md; the page holds a tooltip to about 40 characters on one line |
| 1992-language-50: Sentence fragments without a subject are fine; put what the user most wants to know first ("Saves ... | reference/apple-desktop/1992-language.md | yes | Best practices: "Keep it to one line of plain text" (no articles) |
| 1992-language-52: Describe only the simplest way to do something. | reference/apple-desktop/1992-language.md | yes | Best practices: "Say what the control does here"; Do and don't, second pair |
| 1992-language-53: An occasional hint for a discoverable feature goes on its own last line; be selective. | reference/apple-desktop/1992-language.md | yes | Best practices: "Keep it to one line of plain text" (no links or formatting); no hints in tooltips |
| 1992-language-54: Use the same wording pattern in similar balloons. | reference/apple-desktop/1992-language.md | yes | Owned by Writing; linked from Best practices, first item |
| 1992-language-55: Button balloon: "To [perform action], click this button." | reference/apple-desktop/1992-language.md | yes | Best practices: "Use the button's accessible name as the tooltip"; Owned by Writing |
| 1992-language-59: For a menu item that opens a dialog, say what it accomplishes, not that a dialog appears. | reference/apple-desktop/1992-language.md | no | superseded by the current HIG; components/tooltip.md; menu items carry no tooltip, and their words say what they do |
| 1992-language-60: Radio button balloons per state: selected (verb, then "selected"), unselected ("To ..., click this ... | reference/apple-desktop/1992-language.md | yes | Behaviour, paragraph after the table (a label per state); Best practices: "Give a disabled control a tooltip only to say why" |
| 1992-language-61: Checkbox balloon: current state, what the option does and how to toggle it; phrasing carries the ... | reference/apple-desktop/1992-language.md | yes | Best practices: "Say what the control does here" ("on a switch it names the setting") |
| 1992-language-62: An unavailable checkbox's balloon says what it does, then why it is unavailable. | reference/apple-desktop/1992-language.md | yes | Best practices: "Give a disabled control a tooltip only to say why" |
| 1992-language-63: One balloon for a group says what the options do, how to use them and how to tell which is selected. | reference/apple-desktop/1992-language.md | no | superseded by the current HIG; components/tooltip.md; tooltip-02: describe only the control under the pointer |
| 1992-language-64: Palette tool balloon: name the tool, then one or two likely uses; no list of modifier tricks. | reference/apple-desktop/1992-language.md | yes | Variants: Name of an icon button; Best practices: "Keep it to one line of plain text" |
| 1992-language-65: Window parts use the standard balloons; name only the parts the user needs. | reference/apple-desktop/1992-language.md | no | outside the desktop-only scope; OS-supplied window chrome help |
| 1992-language-67: Provide balloons for your application and its special files, not for document icons; don't explain ... | reference/apple-desktop/1992-language.md | no | outside the desktop-only scope; Finder icons |
| 1992-standard-menus-79: Balloon Help turned on from the Help menu | reference/apple-desktop/1992-standard-menus.md | no | superseded by the current HIG; components/tooltip.md; help tags are tooltips |
| 1992-53: Help balloons appear when the pointer reaches an item and disappear when it leaves. | reference/apple-desktop/1992.md | yes | Behaviour table: pointer and focus rows |
| 2009-design-fundamentals-138: Provide user assistance through the standard help mechanisms and help tags. | reference/apple-desktop/2009-design-fundamentals.md | yes | Usage: "Help that stays open, or opens on a click" goes to Popover and dialog; the tooltip covers the rest |
| 2009-macos-experience-67: Use one consistent help mechanism, not an application-specific viewer; frustrated users shouldn't ... | reference/apple-desktop/2009-macos-experience.md | yes | Usage: "Use something else for" sends all other help to one place; one tooltip component |
| 2009-macos-experience-72: A help tag hides after about 10 seconds if the pointer doesn't move. | reference/apple-desktop/2009-macos-experience.md | no | superseded by the current HIG; components/tooltip.md; the tooltip stays while the pointer rests |
| 2009-macos-experience-73: Briefly describe what the element does; if it needs more than a few words, reconsider the design. | reference/apple-desktop/2009-macos-experience.md | yes | Best practices: "Say what the control does here" |
| 2009-macos-experience-74: At most 60 to 75 characters; one concept; localisation adds 20 to 30 percent. | reference/apple-desktop/2009-macos-experience.md | yes | Best practices: "Keep it to one line of plain text" (about 40 characters fit in 240 px) |
| 2009-macos-experience-75: Don't put the element's name in the tag unless it helps and isn't on screen; names match the ... | reference/apple-desktop/2009-macos-experience.md | yes | Best practices: "Leave a button with a visible label without a tooltip"; Variants: Name of an icon button |
| 2009-macos-experience-76: Describe only the element under the pointer. | reference/apple-desktop/2009-macos-experience.md | yes | Best practices: "Describe only the control under the pointer" |
| 2009-macos-experience-78: A complete-sentence tag ends with a period. | reference/apple-desktop/2009-macos-experience.md | no | superseded by the current HIG; apple-foundations/offering-help.md; a tooltip omits the final period |
| 2009-macos-experience-79: Tag only controls unique to the application; never window controls, scroll bars or standard parts. | reference/apple-desktop/2009-macos-experience.md | yes | Usage: first two items (an icon button's name, a cut-off value); a labelled button has none |
| 2009-macos-experience-80: Context-sensitive tags are optional; the same text can serve all states. | reference/apple-desktop/2009-macos-experience.md | yes | Behaviour, paragraph after the table: "The words can follow the state of their control" |
| 2009-55: A help tag is brief text that appears when the pointer hovers over an element for a few seconds. | reference/apple-desktop/2009.md | yes | Behaviour table: The pointer rests on the trigger; Specs: Delay before showing (400 ms) |
| 2014-technologies-70: Tooltip briefly says what the element does; needing more than a few words means rethinking the ... | reference/apple-desktop/2014-technologies.md | yes | Best practices: "Say what the control does here" |
| 2014-technologies-71: Don't name the element in its tooltip unless the name helps and isn't on screen | reference/apple-desktop/2014-technologies.md | yes | Best practices: "Leave a button with a visible label without a tooltip" |
| 2014-technologies-72: Tooltip describes only the element under the pointer | reference/apple-desktop/2014-technologies.md | yes | Best practices: "Describe only the control under the pointer" |
| 2014-technologies-73: Tooltips only for the app's own controls, not standard ones (scroll bars, resize) | reference/apple-desktop/2014-technologies.md | yes | Usage: first two items; a labelled button has none |
| 2014-technologies-75: Tooltip at most 60 to 75 characters, one concept, articles may go; allow 20 to 30 percent for ... | reference/apple-desktop/2014-technologies.md | yes | Best practices: "Keep it to one line of plain text" (no articles) |
| 2014-technologies-77: Tooltip text may change with control state | reference/apple-desktop/2014-technologies.md | yes | Behaviour, paragraph after the table: "The words can follow the state of their control" |
| 2014-ui-design-basics-42: Help tags describe what an element does, appear after the pointer rests, are succinct, and never ... | reference/apple-desktop/2014-ui-design-basics.md | yes | Behaviour table: The pointer rests on the trigger (--d-tooltip-delay); Best practices: "Describe only the control under the pointer" |
| g30-02-23: Icons obey normal tooltip conventions. | reference/desktop-guides/gnome-3-0-desktop-integration.md | yes | Usage: first item (the name of an icon button) |
| gnc-05-55: If one control in a container has a tooltip, all its siblings do. | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Best practices: "Describe only the control under the pointer" (its neighbours have their own tooltips); Behaviour demo: four icon buttons |
| jlf-03-09: Give every component a tool tip that states how it works. | reference/desktop-guides/java-2001-ch03-design-considerations.md | yes | Usage: first two items; Best practices: "Leave a button with a visible label without a tooltip" |
| jlf-09-47: Default tool tip timing: show after 750 ms, hide after 4 s or on activation or pointer exit. | reference/desktop-guides/java-2001-ch09-menus-and-toolbars.md | yes | Specs: Delay before showing, Delay before hiding; Owned by Motion |
| o06-11-03: The tip times out after 20 seconds | reference/desktop-guides/office-2006-screentips.md | yes | Behaviour table: The pointer leaves, Focus moves to another control, Escape; no timeout |
| o06-11-05: The tip is shown 5 px below the Ribbon, never over it, whatever row the control is on | reference/desktop-guides/office-2006-screentips.md | yes | Specs: Gap from the trigger: control, plain text; Behaviour, paragraph after the table (above when no room, never over the trigger) |
| o06-11-09: Width does not change with the amount of text | reference/desktop-guides/office-2006-screentips.md | yes | Specs: Maximum width (240 px, then the text wraps) |
| o06-11-10: The minimum height is 50 px | reference/desktop-guides/office-2006-screentips.md | yes | Specs: Padding (4 px above and below) and Text rows (12 px, 1.4), about 24 px tall |
| w95-07-184: A tooltip is a small pop-up with descriptive text shown after a short time-out over a control. | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Behaviour table: The pointer rests on the trigger |
| w95-07-185: A tooltip is removed when the user clicks the control or moves the pointer off. | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Behaviour table: The pointer leaves, Focus moves to another control |
| w95-07-186: Show a tooltip at the lower right of the pointer, kept on screen; for text boxes, centred under the ... | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Behaviour, paragraph after the table: below its trigger, above when there is no room |
| w95-08-137: Tooltips and the writing tool are pop-up windows; tooltips name toolbar controls. | reference/desktop-guides/windows-1995-ch08-secondary-windows.md | yes | Usage: first item (the name of an icon button) |
| w95-12-14: A tooltip names a control that has no text label, usually an icon toolbar button; usable on any ... | reference/desktop-guides/windows-1995-ch12-user-assistance.md | yes | Usage: first item; Best practices: "Leave a button with a visible label without a tooltip" |
| w95-12-15: Show a tooltip after a short rest over the control; keep it until a press, a move away or a ... | reference/desktop-guides/windows-1995-ch12-user-assistance.md | yes | Behaviour table: moving to another trigger while a tooltip shows replaces it at once, with no delay |
| w95-12-16: Custom tooltips match the system tooltip. | reference/desktop-guides/windows-1995-ch12-user-assistance.md | yes | Anatomy: one tooltip component, one container |
| w95-gl-20: Tooltip: a small pop-up with descriptive text for a control or graphic. | reference/desktop-guides/windows-1995-glossary.md | yes | Usage; page intro |
| w99-08-221: A ToolTip is a small window with descriptive text shown when the pointer is over a control. | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Anatomy: Trigger, Container, Text |
| w99-08-224: ToolTips for menu commands, scroll position or progress are short phrases in sentence case. | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Best practices: "Keep it to one line of plain text"; Owned by Writing (sentence case) |
| w99-11-34: Give each new file type an InfoTip that shows as a ToolTip on hover; a program shortcut uses its ... | reference/desktop-guides/windows-1999-ch11-integrating-with-the-system.md | yes | Usage: the name of an icon button, or of an icon that stands for a kind of thing |
| w99-11-81: A ToolTip says what the status indicator is (name, value, or both) | reference/desktop-guides/windows-1999-ch11-integrating-with-the-system.md | no | Dawid's rule: status always icon plus word plus colour; a status label always shows its word |
| w99-13-21: A ToolTip shows the name of a control with no text label, mainly toolbar buttons with icons | reference/desktop-guides/windows-1999-ch13-user-assistance.md | yes | Usage: first item |
| w99-13-22: Show a ToolTip after the pointer rests briefly; it stays until press, pointer leave, or a time-out | reference/desktop-guides/windows-1999-ch13-user-assistance.md | yes | Behaviour table: pointer, focus, Escape and another tooltip rows |
| w99-13-23: Moving to another control with a ToolTip shows its tip at once, ignoring the delay | reference/desktop-guides/windows-1999-ch13-user-assistance.md | yes | Behaviour table: moving to another trigger while a tooltip shows replaces it at once, with no delay |
| w99-13-24: Custom ToolTips are consistent with the system's | reference/desktop-guides/windows-1999-ch13-user-assistance.md | yes | Anatomy: one tooltip component |
| w99-gl-13: A ToolTip gives descriptive text for a control or graphic; an InfoTip describes items in views | reference/desktop-guides/windows-1999-glossary.md | yes | Variants: Rich (a heading, a sentence and at most one button) |

---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Style guide: UX writing best practices"
source: https://m3.material.io/foundations/content-design/style-guide/ux-writing-best-practices
also_served_at: [https://m3.material.io/foundations/content-design/style-guide]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [writing, popover-dialog, text-styles]
---

# Style guide: UX writing best practices

> UI text should be understandable by anyone, anywhere

## Page structure

Three tabs: UX writing best practices (this note), Word choice, Grammar and punctuation. The capture has no "On this
page" list and starts directly at the H3 "Explain consequences"; it holds four H3 rules. Each is a paragraph and a
do / don't pair of dialog or app screenshots captioned "check Do" / "close Don't" with one sentence, except "Use
scannable words and formats", which has one figure with a plain caption. Seven figures. No tables or widgets.
The capture may be missing earlier sections (no raw copy was available to check).

## Rules, guidance and values

**Explain consequences.** State the result of a potential action in neutral, direct language. Avoid alarming,
intimidating or condescending cautions; communicate what the function does.
- Do: say what will happen and how to undo it. Dialog "Move to trash?" with "Big birthday bash will be deleted after 30 days."
- Don't: misrepresent consequences or steer the decision. "Are you sure you want to move to trash?" with "You'll be able to find "Big birthday bash" in your trash for 30 days."

**Use scannable words and formats.** People scan for what matters to them. Use specific titles and headings that
describe the topic; this helps people who are hurrying avoid mistakes. Figure: a card using headings and subheads to
prioritise and group information.

**Use sentence case.** Unless specified otherwise, capitalise only the first letter of the first word. All text:
titles, headings, labels, menu items, navigation, app bars and buttons. Product and branded terms may be capitalised.
- Do: capitalise the first word of a sentence or phrase (dialog title and consequence). Don't: title case.

**Use abbreviations sparingly.** Spell words out; short forms are hard for people and for screen readers. No Latin
abbreviations such as "e.g." or "etc.": use "for example" or "and more".
- Do: when an abbreviation fits, format and spell it correctly (AM and PM on a clock). Don't: abbreviate months and
  days on buttons when there is room to spell them out.

## Where Apple's guidance differs

On capitalisation Apple lets each element type choose title or sentence case and apply it everywhere
(apple-foundations/writing.md#writing-08). The system already chose sentence case for every element, which satisfies
both. On consequences Apple agrees (apple-foundations/feedback.md#feedback-04: warn only before unexpected
irreversible loss).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| content-design-style-guide-ux-writing-best-practices-01 | State the consequence of an action in neutral, direct language, with how to undo it; no alarming or condescending warnings. | adopt | Confirm dialogs: title is the action as a question ("Stop fleet?"), body is what happens and how to undo it. | popover-dialog, writing |
| content-design-style-guide-ux-writing-best-practices-02 | Don't misrepresent consequences or steer the decision; no "Are you sure". | adopt | | popover-dialog, writing |
| content-design-style-guide-ux-writing-best-practices-03 | Use specific titles and headings that describe the topic, so people can scan. | adopt | | writing, text-styles |
| content-design-style-guide-ux-writing-best-practices-04 | Sentence case for all text: titles, headings, labels, menu items, navigation, top bars, buttons; product and brand names keep their capitals. | adopt | Apple's writing-08 is met by choosing sentence case for every element type. | writing, text-styles |
| content-design-style-guide-ux-writing-best-practices-05 | Spell out words; abbreviate only when needed, and then correctly. | adopt | | writing |
| content-design-style-guide-ux-writing-best-practices-06 | No Latin abbreviations ("e.g.", "etc."); write "for example", "and more". | adopt | | writing |
| content-design-style-guide-ux-writing-best-practices-07 | Don't abbreviate days and months where there is room to spell them out. | adopt | Compact table columns may use 3-letter forms; everywhere else full names. | writing, data-table |

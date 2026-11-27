---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Style guide: Grammar and punctuation"
source: https://m3.material.io/foundations/content-design/style-guide/grammar-and-punctuation
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [writing, button, menu, tooltip, messages, text-styles]
---

# Style guide: Grammar and punctuation

> UI text should be understandable by anyone, anywhere

## Page structure

Third of three Style guide tabs. No "On this page" list in the capture; an intro line, then 15 H3 rules. Most are a
paragraph, sometimes bullet lists, and a do / don't pair of UI screenshots (snackbars, dialogs, buttons) captioned
"check Do" / "close Don't" / "exclamation Caution" with one sentence. Some rules have one plain-captioned figure
(colons, en dash) or two Dos (numbers). "Use hyphens with care" holds a three-column table (Rule, Examples, Why).
"Don't use caps blocks" has only a Don't. About 25 figures. No widgets.

## Rules, guidance and values

Specific to English UX writing; Google generally follows AP style.

**Skip periods and unnecessary punctuation.** Don't end single sentences with periods, especially in labels, tooltip
text, bulleted lists, dialog body text and hyperlinked text. Use periods for multiple sentences and, if it suits the
context, long or complex sentences.
- Do: omit punctuation on single-line sentences (snackbar). Don't: a period after a single short sentence.

**Use contractions.** They are easier to read and scan; "do not" can give more emphasis than "don't" when caution
is needed.
- Do: "You can't edit". Don't: "You cannot edit" (stiff, formal).

**Use serial commas.** The Oxford comma, except before an ampersand. Commas always go inside quotation marks.
- Do: serial comma in lists of three or more. Don't: skip it before "and".

**Commas for numbers between 1,000 and 1 million.** Use commas above 1,000, but not in identifiers: street addresses,
radio frequencies, years. Over 1 million it depends on context: abbreviate "million" to "M" and round when giving a
sense of volume.
- Do: "23M" views, no commas. Do: "1,185 reviews".

**Skip colons in headings.** No colon on headings of lists of items; use a colon for lists inside body text.

**Use exclamation points sparingly.** They read as shouting or over-friendly; exceptions are greetings and
congratulations.
- Do: "Congratulations!" Don't: on empty states and common tasks.

**Use ellipses sparingly.** For an action in progress or incomplete text. Truncation may add them automatically;
check with engineering. No space before an ellipsis. Omit from menu items or buttons that open a dialog or start a
process.
- Do: ellipsis for an action in progress (progress at 45%). Don't: in buttons or menu items ("Saving..." on a form button).

**Use parentheses to define terms.** For acronyms, jargon or a source reference; not for side notes or afterthoughts.
- Do: define an acronym. Don't: add extra thoughts; put needed information in the sentence.

**Skip ampersands in body text.** "&" may replace "and" in headlines, column and table headers, navigation labels and
buttons, but spelling out "and" reads better when there's room. Spell out "and" in sentences and paragraphs, before
the last item of a 3+ list, and in email subject lines.
- Caution: ampersand in a space-limited headline. Don't: ampersand in an email subject line.

**Use dashes with caution.** They fragment sentences. Three kinds: em dash —, en dash –, hyphen -. Avoid em dashes;
use a comma, period or new sentence. Use an en dash without spaces for ranges ("9 AM–Noon").

**Use hyphens with care.** Hyphens bind closely related words; they also mark negative numbers ("-100"). Never put
spaces around hyphens. Check AP style when unsure.

| Rule | Examples | Why |
|---|---|---|
| Hyphenate adjective phrases | Case-by-case basis; Best-in-class performance; Once-in-a-lifetime opportunity | Several words used together as an adjective are hyphenated |
| (exception) | Cell phone number; Chocolate chip cookie | Proper nouns and common, easily understood adjective phrases need no hyphen |
| Hyphenate noun phrases (two or more words acting as a noun, in certain cases) | Sign-off; Drive-through; Go-ahead | A noun phrase with a verb followed by an adverb |
| | Higher-up; Most-read | An adjective phrase functioning as a noun |
| | Jack-of-all-trades; Stick-in-the-mud | Some long or complicated noun phrases are always hyphenated |
| Don't hyphenate verb phrases | Look out for falling rocks; Please drive in and drop off your car; Check in to the room when you arrive | A verb plus adverb or preposition acting as a verb takes no hyphen ("check in to the room" vs "the next check-in"); "in" belongs to the verb, so it is not merged into "into" |

**Use italics sparingly.** Italics are hard to read; emphasise with bold. Italics may mark a single word or phrase
such as a name or title.
- Do: italicise a word or phrase ("Home Laptop"). Don't: italicise a sentence.

**Don't use caps blocks.** Avoid them altogether; they are not accessible. Sentence case for all product text.
- Don't: a single word in a caps block in a Maps place description.

## Where Apple's guidance differs

No Apple counterpart on this topic (the Apple notes give no punctuation rules; apple-foundations/writing.md#writing-06
on verb labels and writing-08 on consistent capitalisation agree with the rules here).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| content-design-style-guide-grammar-and-punctuation-01 | No period after a single sentence in labels, tooltips, bulleted lists, dialog body text and link text. | adopt | | writing, tooltip, popover-dialog, link |
| content-design-style-guide-grammar-and-punctuation-02 | Use periods when there are several sentences, and on long or complex sentences where it suits. | adopt | Messages with "what happened. What to do." take periods (BRIEF.md error pattern). | writing, messages |
| content-design-style-guide-grammar-and-punctuation-03 | Use contractions; "do not" only for emphasis when caution is needed. | adopt | | writing |
| content-design-style-guide-grammar-and-punctuation-04 | Serial comma in lists of three or more, except before an ampersand. | adopt | | writing |
| content-design-style-guide-grammar-and-punctuation-05 | Commas go inside quotation marks. | adopt | | writing |
| content-design-style-guide-grammar-and-punctuation-06 | Thousands separators for numbers from 1,000; none in identifiers (addresses, frequencies, years). | adapt | Numbers as numerals with units, separators from `Intl.NumberFormat`; none in years, ids, ports or commit hashes. | writing, data-table |
| content-design-style-guide-grammar-and-punctuation-07 | Above 1 million, abbreviate to "M" and round when only volume matters. | adopt | Compact forms ("2.4M tokens") from `Intl` compact notation; exact values in tables and tooltips. | writing, data-table, chart |
| content-design-style-guide-grammar-and-punctuation-08 | No colon at the end of headings over lists; use a colon to introduce a list inside body text. | adopt | | writing, text-styles |
| content-design-style-guide-grammar-and-punctuation-09 | Exclamation marks only for greetings and real accomplishments; never on empty states or common tasks. | adopt | | writing, messages |
| content-design-style-guide-grammar-and-punctuation-10 | Ellipsis only for an action in progress or truncated text, no space before it. | adopt | Truncation via CSS `text-overflow: ellipsis` with the full text in a tooltip. | writing, progress |
| content-design-style-guide-grammar-and-punctuation-11 | No ellipsis on buttons or menu items, including ones that open a dialog or start a process. | adopt | | button, menu |
| content-design-style-guide-grammar-and-punctuation-12 | Parentheses only to define acronyms and jargon or cite a source; not for asides. | adopt | | writing |
| content-design-style-guide-grammar-and-punctuation-13 | "&" only in space-limited headlines, column headers, navigation labels and buttons; spell out "and" in sentences, before the last list item and in email subjects. | adopt | | writing, data-table, nav-item |
| content-design-style-guide-grammar-and-punctuation-14 | Avoid em dashes; use a comma, period or new sentence. | adopt | | writing |
| content-design-style-guide-grammar-and-punctuation-15 | En dash without spaces for ranges ("9 AM–Noon"). | adopt | | writing |
| content-design-style-guide-grammar-and-punctuation-16 | Hyphens bind compound adjectives and some noun phrases, never verb phrases; no spaces around hyphens; AP style when unsure. | adopt | The table above goes on the writing page. | writing |
| content-design-style-guide-grammar-and-punctuation-17 | Mark negative numbers with a hyphen ("-100"). | adapt | Use the true minus sign U+2212 ("−85 lines"), as BRIEF.md's example data does; tabular figures keep columns aligned. | writing, data-table |
| content-design-style-guide-grammar-and-punctuation-18 | Emphasise with bold, not italics; italics only for a single word or phrase such as a name or title. | adopt | | writing, text-styles |
| content-design-style-guide-grammar-and-punctuation-19 | No blocks of capitals; sentence case for all product text. | adopt | Matches Dawid's rule against tracked all-caps labels. | writing, text-styles |

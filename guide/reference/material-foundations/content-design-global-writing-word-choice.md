---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Global writing: Word choice"
source: https://m3.material.io/foundations/content-design/global-writing/word-choice
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [writing]
---

# Global writing: Word choice

> Global writing is easier to read, understand, and translate. This guidance is for all American English that is localized.

## Page structure

Second tab of Global writing. One "On this page" section, Word choice, with nine H3 rules. Each rule is one or two
short paragraphs and a pair of app screenshots captioned "check Do", "close Don't" or "exclamation Caution" with one
sentence. Two rules end in a single figure with a plain caption (German vs English length; "Home"). About 16 figures.
No tables or widgets.

## Rules, guidance and values

**Use global examples and explain local references.** Local places, holidays and companies don't make sense to
everyone.
- Do: general, global examples (empty wishlist mentioning "the holidays"). Don't: a specific country's or culture's
  holiday (Christmas).
- Where a global example doesn't work, explain the reference in the message description so a translator can swap a
  local one. Call out: locations; names (common first names and nicknames); currencies; temperatures; date formats;
  providers (internet and cable).
- Caution: add message descriptions to help translators (empty state naming New York, with a note to replace it with
  a well-known city).

**Use short, simple sentences.** Break text up; use bullets or sections with headings. Other languages average 1.5
times the length of English. Figure: English and German screens; German runs longer.

**Avoid abbreviations.** They translate badly and confuse out of context; spell out. Common time abbreviations are
acceptable.
- Do: clear names for things. Caution: if abbreviations are used, give their meaning in the message description.

**Clarify pronouns.** "It" is hard for translators working on separate strings, and nouns have gender in many
languages. Repeat the noun or explain it in the message description.
- Do: "Couldn't move photo". Don't: "Couldn't move it to 'Travel' folder because it's unavailable".

**Clarify "this" and "that".** Don't start a sentence with "this" or "that" unless the noun follows at once.
- Don't: "This can be seen by your IT administrator."

**Avoid idiomatic, colloquial and polite expressions.** If used, explain purpose and context for the translator.
Avoid "Please", "Sorry" and "Thank you", especially in errors; "please" may be used when asking for something
inconvenient.
- Do: clear everyday language can be expressive when paired with imagery ("Let's go"). Don't: "Let's get this party started".

**Reduce technical jargon.** Technical terms don't always translate; be simple, sometimes literal.
- Do: plain dialog inviting sign-up to try new products. Don't: wordy, confusing dialog about communication preferences.

**Clarify ambiguities.** Words like "traffic", "filter", "change" are both noun and verb; don't use both senses in
the same string or body of text, and give context in the message description. Figure: "Home" may mean a home page or
where someone lives.

## Where Apple's guidance differs

Apple agrees on every point (apple-foundations/inclusion.md#inclusion-06 plain language over colloquialisms,
#inclusion-05 define technical terms, writing.md#writing-04 no jargon). Apple's writing-13 forbids "oops" in errors,
in line with Material's no polite or cute expressions.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| content-design-global-writing-word-choice-01 | Use global examples, not one country's or culture's holidays, places or companies. | adopt | Example data is drawn from Dawid's world (BRIEF.md), which is already culture-neutral. | writing |
| content-design-global-writing-word-choice-02 | Where a local reference is needed (location, name, currency, temperature, date format, provider), explain it for translators. | adapt | Strings carry a short developer note beside them in source when they hold such a reference; dates and money formatted with `Intl` (inclusion-21). | writing |
| content-design-global-writing-word-choice-03 | Short, simple sentences; split text with bullets or headed sections. | adopt | | writing |
| content-design-global-writing-word-choice-04 | Allow for text 1.5 times longer than English: layouts must not break when strings grow. | adopt | Labels and buttons size to content and wrap or truncate with a tooltip, never clip. | writing, layout, button |
| content-design-global-writing-word-choice-05 | Spell things out instead of abbreviating; common time abbreviations are fine; explain any abbreviation used. | adopt | | writing |
| content-design-global-writing-word-choice-06 | Prefer the noun to "it" when the referent may be unclear ("Couldn't move photo"). | adopt | | writing, messages |
| content-design-global-writing-word-choice-07 | Never start a sentence with "this" or "that" unless the noun follows immediately. | adopt | | writing |
| content-design-global-writing-word-choice-08 | No idioms or colloquial phrases. | adopt | | writing |
| content-design-global-writing-word-choice-09 | No "please", "sorry" or "thank you", especially in errors; "please" only when asking for something inconvenient. | adopt | | writing, messages |
| content-design-global-writing-word-choice-10 | Reduce technical jargon; plain, sometimes literal, descriptions. | adopt | Terms specific to agents and fleets are defined where first used (inclusion-05). | writing |
| content-design-global-writing-word-choice-11 | Don't use a word in both its noun and verb sense in the same string or passage ("filter", "change"); clarify words with several meanings. | adopt | | writing |

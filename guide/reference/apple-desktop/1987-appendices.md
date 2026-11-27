---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Human Interface Guidelines: The Apple Desktop Interface (1987): Appendices"
document: "Human Interface Guidelines: The Apple Desktop Interface (1987)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Apple%20Human%20Interface%20Guidelines%20-%20The%20Apple%20Desktop%20Interface%20%281987%29.pdf
pdf_pages: "137-150"
printed_pages: "123-136"
chapters: [The Roots of the Apple Desktop Interface, Software for International Markets, Recommended Reading]
read: in full
guide_pages: [principles, interaction, writing, data-table, button, layout, form, menu, accessibility, icons, images, typography, text-styles, top-bar, popover-dialog]
---

# Human Interface Guidelines: The Apple Desktop Interface (1987): Appendices

## Chapter structure

Three appendices. Appendix A, The Roots of the Apple Desktop Interface (printed 123-124), is two pages of history:
SRI, Xerox PARC, Lisa, Macintosh. Appendix B, Software for International Markets (printed 125-129), gives general
localisation guidelines as a bulleted list, then Macintosh localisation: Text (Line spacing, Font selection,
Uppercase and lowercase), Menus, The International Utilities Package, The Script Manager, Dialog and alert boxes. It
has one inline example of a parameterised alert string. Appendix C, Recommended Reading (printed 131-136), lists
articles and papers, books and periodicals. There are no figures or tables. PDF 144 is blank.

## Rules

### The Roots of the Apple Desktop Interface

- SRI's Augmentation Research Project (early 1960s) put the person, not the technology, at the centre; the goal of
  interaction is to enhance human performance. It led to the mouse: driving the computer by pointing rather than
  typing commands, a central tenet of the interface.
- Xerox PARC (early 1970s) gave the first computer desktop: overlapping windows, icons for familiar objects giving
  direct, visible access to files and operations, and bit-mapped graphics combining text and graphics.
- Lisa introduced the menu bar, the one-button mouse, dialog boxes, the Clipboard and the trash can; a palette of
  consistent elements made it easy to learn. Macintosh brought these to a cheaper machine.
- The goal is one consistent interface across many machines, with each machine's unique features inside it.

### Software for International Markets

#### General guidelines

- Localisation adapts an application to a locale; make it painless. Follow guidelines for text, fonts, sorting and
  date and time display.
- Make strings to be translated easy for the translator to find. No user-visible text in the program code; store it
  in resources.
- Not all alphabets have the same number of characters (German 30, English 26); don't rely on ASCII properties.
- Languages differ in punctuation, word order and alphabetising (Spanish questions open with an inverted question
  mark; many countries write 3,546.98 as 3.546,98).
- Don't rely on strings having a particular length; translation makes most strings longer.
- Laws and customs vary: address element order, postal code position, length and letters, interest and mortgage
  rules.
- Keyboards vary: characters differ; one-handed keystrokes may need two hands elsewhere (France and Italy need Shift
  for numerals).
- Units of measure and time and date formats differ ("lines per inch" is meaningless in the metric world; many
  countries use the 24-hour clock). Read such information from resources.
- Make graphics culturally neutral (telephones, mailboxes differ) or prepare alternates.
- Mnemonic shortcuts valid in one language may not be in another; keep them in resources too.

#### Macintosh localization

- Use the Resource Manager to keep code and data apart and the Macintosh's international resources where they apply
  (programming detail).

#### Text

- Some non-Roman scripts need higher resolution (Japanese system font 16-by-16 pixels). Applications should not
  change the system font or font size; let the user or system do it. (SysFontSize is the API detail.)

#### Line spacing

- Some non-Roman glyphs reach the top of the line and merge with the line above. Leave blank space around text, and
  add space before the first line, after the last, and between lines.

#### Font selection

- Scripts follow the fonts the user chooses; an application that allows only one global font restricts the mix of
  scripts.

#### Uppercase and lowercase

- Change case with the Script Manager's Transliterate routine, which handles diacritics and non-Roman scripts; not
  UprString (programming detail with the user-facing rule: case changes must be locale-aware).

#### Menus

- Menu bar height follows the system font size; don't assume it is 20; read MBarHeight.
- Scrolling menus exist only for menus users add items to (the Font menu); don't create menus too long to see without
  scrolling.
- Avoid too many menus: translation widens menu titles and pushes some to the right or off the screen. Leave room for
  menus that desk accessories add.

#### The International Utilities Package

- Use its routines for sorting, currency, measurement and date and time formatting, not the ROM routines, which can't
  be localised (programming detail).

#### The Script Manager

- Routines for non-Roman scripts and text parsing; general applications are localised through KanjiTalk and the
  Arabic Interface System (programming detail).

#### Dialog and alert boxes

- Give text room to grow: don't fill a screen-sized dialog with text; most languages need more characters than
  English.
- Let the localiser reorder parameterised sentences (placeholders such as "There was a problem doing ^0 to the ^1").
- Avoid hard-coded positions for text or graphics (UserItem or PICT are the API detail).

### Recommended Reading

- A reading list on interface design and colour: articles and papers (Baron and Pew, Buxton, Carroll, Kay, Licklider,
  Shneiderman "Direct Manipulation", Smith et al. "Designing the Star User Interface", Tesler), books (Inside
  Macintosh, which the book supersedes for its "User Interface Guidelines" chapter; Baecker and Buxton; Bertin
  *Semiology of Graphics*; Card et al. *The Psychology of Human-Computer Interaction*; Dreyfuss *Symbol Sourcebook*;
  Engelbart; Itten *The Elements of Color*; Norman *The Psychology of Everyday Things* and *User Centered System
  Design*; Shneiderman *Designing the User Interface*), and periodicals (SIGCHI Bulletin, Human Factors, International
  Journal of Man-Machine Studies). No rules.

## What still holds

- Put the person, not the technology, at the centre; pointing beats typing commands.
- Keep user-visible text out of code so it can be translated.
- Never rely on a string's length; leave room for text to grow in dialogs, buttons and menus.
- Format numbers, dates, times, units, addresses and sorting by locale.
- Let translators reorder parameterised sentences; don't build sentences from fragments.
- Leave space around text so tall scripts don't collide; don't override the user's system text size.
- Keep menus short enough to need no scrolling; few top-level menus.
- Graphics culturally neutral.
- Not taken: Resource Manager, Script Manager, International Utilities, MBarHeight and other Toolbox detail, and the
  reading list.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1987-appendices-01 | Put the person, not the technology, at the centre; the goal is to enhance human performance. | adopt | | principles |
| 1987-appendices-02 | Drive the computer by pointing at the screen rather than typing commands. | adopt | | principles, interaction |
| 1987-appendices-03 | A palette of consistent elements makes an interface easy to learn. | adopt | | principles |
| 1987-appendices-04 | One consistent interface across machines, with each machine's features inside it. | adapt | One system across the desktop apps and sites, at 1440 px first. | principles |
| 1987-appendices-05 | Make localisation painless; follow guidelines for text, fonts, sorting and dates. | adopt | | writing |
| 1987-appendices-06 | No user-visible text in program code; keep strings where translators can find them. | adopt | | writing |
| 1987-appendices-07 | Don't assume an alphabet's size or ASCII properties. | adopt | | writing |
| 1987-appendices-08 | Don't assume punctuation, word order or alphabetising rules; number separators vary by locale. | adopt | Format with Intl. | writing, data-table |
| 1987-appendices-09 | Never rely on a string's length; translation makes most strings longer. | adopt | Labels and buttons grow; nothing truncates a label by design. | writing, button, layout |
| 1987-appendices-10 | Address formats, postal codes and financial rules vary by country. | adopt | | form |
| 1987-appendices-11 | Keyboards vary; shortcuts easy in one layout may need two hands in another. | adopt | | menu, accessibility |
| 1987-appendices-12 | Units and date and time formats differ; read them from the locale. | adopt | | writing |
| 1987-appendices-13 | Make graphics culturally neutral or provide alternates. | adopt | | icons, images |
| 1987-appendices-14 | Mnemonic shortcuts may not hold in another language; keep them with the strings. | adopt | | menu |
| 1987-appendices-15 | Resource Manager, International Utilities Package, Script Manager and other Toolbox routines. | leave | outside the desktop-only scope; Macintosh programming interfaces. | writing |
| 1987-appendices-16 | Applications should not change the system font or font size; let the user or system do it. | adapt | Sizes are in rem and follow the user's browser text size. | typography |
| 1987-appendices-17 | Leave blank space around text and between lines so tall scripts don't merge with the line above. | adopt | Line heights from the text-style tokens, never 1. | text-styles |
| 1987-appendices-18 | Don't restrict a document to one global font when users may mix scripts. | adapt | Font stacks fall back to system fonts for other scripts. | typography |
| 1987-appendices-19 | Case changes must be locale-aware. | adopt | | writing |
| 1987-appendices-20 | Don't assume the menu bar height is 20; read it from the system. | adapt | Top bar height is a token; layout never hard-codes it. | top-bar |
| 1987-appendices-21 | Don't create menus too long to be seen without scrolling. | adopt | | menu |
| 1987-appendices-22 | Avoid too many menus; translated titles widen and push others off screen. | adopt | | menu, top-bar |
| 1987-appendices-23 | Leave room for menus that desk accessories add. | leave | outside the desktop-only scope; desk accessories. | menu |
| 1987-appendices-24 | Give dialog text room to grow; don't fill a dialog with text. | adopt | | popover-dialog |
| 1987-appendices-25 | Let the localiser reorder parameterised sentences; use whole-sentence placeholders. | adopt | | writing |
| 1987-appendices-26 | Avoid hard-coded positions for text or graphics. | adopt | Layout items set position; nothing absolutely placed. | layout |
| 1987-appendices-27 | Recommended reading list. | leave | outside the desktop-only scope; a bibliography, not a practice. | principles |

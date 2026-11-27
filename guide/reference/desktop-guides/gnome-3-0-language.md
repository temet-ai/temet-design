---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Language
document: gnome-3-0
chapters:
  - Language
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 4
read: in full
---

# Language (GNOME HIG 3.0)

## What it covers
Chapter 11 says the words in an interface should be consistent so users can move around comfortably. It covers labels (controls, tooltips, menus), warning and error messages, and online help (which it hands to a separate style guide).

## Principles
- Consistent labelling creates a familiar environment; the more familiar, the easier it is to find information.
- Clear labels matter most to visually impaired users, who get no help from icons, layout or spacing.

## Rules and values
### Language (chapter index)
- Three sections: 11.1 Labels, 11.2 Warning and Error Messages, 11.3 Online Help. Labels has Controls, Tooltips, Menus.

### 11.1.1. Controls
- Keep labels short: this reduces expansion when translated (English text can grow up to 30% in some languages), helps translation engines and speeds comprehension. Do not cut so far that meaning is lost: a three-word clear label beats a one-word vague one. Use the fewest words that convey the meaning.
- Do not put text in windows that explains how to use the interface (for example "You can install a new theme by dropping it here"): it adds clutter and can conflict with documentation.
- Use standard terms (the GNOME Documentation Style Guide, Recommended Terminology).
- Apply standard capitalization (see Visual Design, Capitalization).

### 11.1.2. Tooltips
- Sub-sections: Toolbar Tooltips, Application Tooltips.

### 11.1.2.1. Toolbar Tooltips
- A toolbar tooltip is the short description shown on mouse over a toolbar control.
- State the control's purpose concisely; be more descriptive than the matching menu item name but not verbose (for the Undo button: "Undo last action").
- Use sentence capitalization.

### 11.1.2.2. Application Tooltips
- An application tooltip is the short description shown over the launcher or menu item for the application, stored in the comment field of the application's desktop file.
- Keep it short: communicate the functionality in the fewest words.
- Use sentence capitalization.
- Use standard punctuation, except no period at the end of a tooltip.

### 11.1.3. Menus
- Use the recommended standard labels for menu items and titles; no synonyms (Exit instead of Quit).
- Use header capitalization for all menu items and titles.

### Warning and Error Messages
- A good message has two parts: a brief description of the problem, and a list of ways the user can fix it. Both in non-technical, jargon-free language, unless the audience is technical.
- If the application knows enough to say this, it can often fix the problem itself once the user chooses (for insufficient memory, name the application using the most memory and offer a button to close it; do not offer to launch a graphical process manager).
- Alerts (Windows chapter) give fuller guidance on writing and presenting errors, warnings and information alerts.

### Online Help
- Writing online help is a specialised task; follow the GNOME Documentation Styleguide for clear, consistent, helpful documentation.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-11-01 | Use consistent labels; they make the interface familiar | adopt | | writing |
| g30-11-02 | Keep labels short, but never so short that meaning is lost; three clear words beat one vague one | adopt | | writing |
| g30-11-03 | Allow for translated text growing up to 30% | adapt | Labels sit in fields that can grow 30% without clipping or wrapping badly at 1440 px | writing, layout |
| g30-11-04 | No text in windows that explains how to use the interface | adapt | No tutorial text on screen; short hints and tooltips are allowed where a control needs them | writing, tooltip |
| g30-11-05 | Use standard terms from a recommended terminology list | adopt | The writing page holds the term list | writing |
| g30-11-06 | Apply the standard capitalization rules | adopt | Sentence case everywhere | writing |
| g30-11-07 | Toolbar tooltip states the control's purpose, more descriptive than the menu item, not verbose ("Undo last action") | adopt | Apple: reference/components/button.md: describe the control, start with a verb, up to 60 to 75 characters | tooltip, writing |
| g30-11-08 | Tooltips use sentence case | adopt | | tooltip, writing |
| g30-11-09 | Application launcher tooltip is short, in sentence case, with no final period | adopt | No full stop on a tooltip | tooltip, writing |
| g30-11-10 | Use recommended standard menu labels, no synonyms (Quit not Exit) | adopt | | menu, writing |
| g30-11-11 | Menu items and titles use header capitalization | adapt | Sentence case (menu-08 in reference/components/menu.md and the writing page) | menu, writing |
| g30-11-12 | An error message gives a brief problem description and a list of fixes, in non-technical language | adopt | | messages, inline-message, writing |
| g30-11-13 | Where the application can fix the problem, offer a button that does so, not a technical tool | adopt | | messages, inline-message |
| g30-11-14 | Online help follows a separate documentation style guide | leave | outside the desktop-only scope: help documentation authoring, covered by a separate style guide | - |

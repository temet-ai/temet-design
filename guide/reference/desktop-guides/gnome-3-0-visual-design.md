---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Visual Design
document: gnome-3-0
chapters:
  - Visual Design
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 5
read: in full
---

# Visual Design (GNOME HIG 3.0)

## What it covers
Chapter 8 treats visual design as communication: the user should understand what is shown and how to act on it. Sections run in this order: Color (palette; hue, brightness, contrast), Window Layout (general; dialogs; spacing and alignment), Text Labels (spacing and alignment; capitalization) and Fonts.

## Principles
- Good visual design is about communication, not decoration; an application looks good if it is understandable, even without fancy graphics.
- Colour is a useful addition, never a necessity; never depend on colour alone for important information.
- Placement shows relationships: elements that relate sit close together.
- Leave the choice of fonts and sizes to the user.

## Rules and values
### Visual Design (chapter index)
- Four sections: 8.1 Color, 8.2 Window Layout, 8.3 Text Labels, 8.4 Fonts.

### Color
- Uses of colour: strengthen the desktop's look and feel by enhancing a theme; accent a dynamic alert; emphasise an element in a long list to speed scanning; add pleasing detail to an icon.
- Colour is an addition, not a necessity. Never depend on colour alone for important information; the application must stay usable when colours cannot be perceived correctly (an 8-bit display, colour blindness).

### 8.1.1. Palette
- A 32-colour palette serves the desktop: one consistently used palette gives a unified look and few visual distractions. For a darker or lighter colour (for example anti-aliasing), start from the nearest palette hue and darken or lighten. Figure 8-1: the basic palette.
- Table 8-1 RGB and hexadecimal values (values reproduced as printed):

| Description | RGB | Hex |
|---|---|---|
| Basic 3D Hilight | 234 232 227 | #EAE8E3 |
| Basic 3D Medium | 186 181 171 | #BAB5AB |
| Basic 3D Dark | 128 125 116 | #807D74 |
| 3D Shadow | 86 82 72 | #565248 |
| Green Hilight | 197 210 200 | #C5D2C8 |
| Green Medium | 131 166 127 | #83A67F |
| Green Dark | 93 117 85 | #5D7555 |
| Green Shadow | 68 86 50 | #445632 |
| Red Hilight | 224 182 175 | #E0B6AF |
| Red Medium | 193 102 90 | #C1665A |
| Red Dark | 136 70 49 | #884631 |
| Red Shadow | 102 56 34 | #663822 |
| Purple Hilight | 173 167 200 | #ADA7C8 |
| Purple Medium | 136 127 163 | #887FA3 |
| Purple Dark | 98 91 129 | #625B81 |
| Purple Shadow | 73 64 102 | #494066 |
| Blue Hilight | 157 184 210 | #9DB8D2 |
| Blue Medium | 117 144 174 | #7590AE |
| Blue Dark | 75 105 131 | #4B6983 |
| Blue Shadow | 49 78 108 | #314E6C |
| Face Skin Hilight | 239 224 205 | #EFE0CD |
| Face Skin Medium | 224 195 158 | #E0C39E |
| Face Skin Dark | 179 145 105 | #B39169 |
| Face Skin Shadow | 130 102 71 | #826647 |
| Accent Red | 223 66 30 | #DF421E |
| Accent Red Dark | 153 0 0 | #990000 |
| Accent Yellow | 238 214 128 | #EED680 |
| Accent Yellow Dark | 209 148 12 | #D1940C |
| Accent Green | 70 160 70 | #46A046 |
| Accent Green Dark | 38 199 38 (as printed; the hex below is darker) | #267726 |
| White | 255 255 255 | #ffffff |
| Black | 0 0 0 | #000000 |

### 8.1.2. Hue, Brightness, Contrast
- Users with vision disorders need alternatives to defaults: customisable preferences and accessible themes; better still, carefully chosen colour and contrast defaults.
- About 11% of the world population has some colour blindness; typical trouble is red and green (deuteranopia, protanopia) or blue and yellow (tritanopia). Allow users to customise colours wherever colour conveys important information; information must read using just the colours of whatever theme the user picks.
- A simulator (Vischeck) shows how an image appears with deuteranopia, protanopia or tritanopia. Figure 8-2: the earth as seen with normal vision, deuteranopia and tritanopia.
- Some users need high contrast (black on white, white on black); others need low contrast (grey text on lighter grey). Support the accessible themes (high and low contrast and large print); supply default and large sizes of high-, low- and regular-contrast icon sets.
- Guidelines:
  - Use the palette; for a darker or lighter shade start from a palette colour.
  - Do not use colour as the only way to distinguish information; provide at least one other method (shape, position or text).
  - Do not depend on one theme: test with different themes, especially high and low contrast, so all text appears in the theme's foreground colour on its background.
  - When colours must be recognisably different, take the light one from orange, yellow, green or blue-green, and the dark one from blue, violet, purple or red, because most colour-blind people already see blue, violet, purple and red as darker than normal.

### Window Layout
- Placement shows relationships; clean layout gives a smooth visual flow. Components covered: labels, icons, radio buttons and check boxes, text fields, command buttons, drop-down menus.

### 8.2.1. General
- See Window Layout above: layout is the placement of visual components, and relationships are indicated by position.

### 8.2.2. Dialogs
- Figure 8-3: improved window layout. In the left dialog labels are not left-aligned, so the eye has no anchor.
- Labels of similar length: left-align them for a firm left margin. If most labels differ greatly in length, right-align them so controls do not end up far from their labels.
- Bordered frames to separate groups are deprecated: use spacing and bold headers.
- Keep components consonant in size and alignment, especially within a group; minimise eye jumps.
- Figure 8-4: layout specifications.
- Leave a 12 pixel border between the window edge and the nearest controls.
- Leave a 12 pixel horizontal gap between a control and its label (the gap may be bigger for other controls in the group because labels differ in length).
- Labels must be concise and make sense out of context, so screenreader users understand a control's relation to its neighbours.
- Assign access keys to all editable controls; the access key must focus its control.
- Alert layout is in the Windows chapter (Spacing and Positioning Inside Alerts).

### 8.2.3. Spacing and Alignment
- Space components in increments of 6 pixels, growing as the relationship loosens: 6 px between icon labels and their graphics within an icon; 12 px horizontally between labels and components; 18 px vertically between groups of components; 12 px general padding between dialog contents and window borders.
- Break long choice lists into smaller groups: fewer than about eight items use radio buttons or check boxes; longer use a list or drop-down list.
- Keep elements of the same type left-aligned (in Figure 8-4 the group titles General and Actions are left-aligned and justified together).
- Indent group members 12 px to show hierarchy and association.
- Minimise the number of alignment points (an imaginary vertical or horizontal line touching the edge of one or more labels or controls).
- Right-justification within groups or the whole window (the "justification" line in Figure 8-4) is pleasing but not crucial.
- Lay out left to right, top to bottom: the first element the user meets at top left, the last at bottom right; locales that read right to left may reverse it.
- Use white space and indentation to delineate groups, in preference to frames.
- Align controls exactly; near-alignment is as distracting as none.
- Be consistent: the same spacing, alignment and component sizes in every dialog. OK and Cancel sit exactly 12 px (vertical and horizontal) from the lower right corner of every dialog window.
- Balance light and dark areas and spacing around the window; every control or group has visual weight by size, colour and white space (darker, larger areas are heavier).
- Do not make windows more than 50% longer in one dimension than the other; stay within the golden ratio (about 1.6 to 1).

### Text Labels
- Textual output carries most information for most users; for visually impaired users clear text is critical. Choose and position text carefully and leave fonts and sizes to the user.

### 8.3.1. Spacing and Alignment
- Put space between components in increments of 6 px, growing with distance of relationship.
- Table 8-2 Alignment and spacing for text elements:

| Element | Placement |
|---|---|
| Large icons (file browser) | Horizontally centred with, and (6 px, if specification is necessary) below the large icon |
| Small icons (toolbar) | Vertically centred with, and (6 px, if specification is necessary) to the right of the small icon |
| List control label | 6 px above and horizontally left-aligned with the list; or 12 px to the left of and horizontally top-aligned with the list |
| Radio button and check box labels | 6 px to the right of, and vertically centre-aligned with, the radio button |
| Text field labels | 6 px to the left of, and vertically centre-aligned with, the text field |
| Button labels | 12 px of padding to either side of the centred text (and any accompanying graphic). In a group of buttons the longest label sets the button size; centre all other labels and graphics in same-sized buttons |
| Other component labels (spin boxes, text fields and so on) | 12 px between the longest label and its component; all other labels in the group left-aligned with the longest; all labels vertically centre-aligned with their components |

- If a label precedes its control, end it with a colon (Email:); this marks it as a control label and helps some assistive screen-review utilities.
- Associate a label with a mnemonic to the control it labels.
- Left-align components and labels, unless label lengths differ widely; then right-align the labels.
- Choose label names that make sense out of context.
- Be consistent with labels and meaning across windows; do not use differently spelled labels that sound alike ("Read" and "Red").
- Do not use the same label twice in one window (magnifier and screen reader users lose context).
- Do not hard-code font styles and sizes; the user adjusts all sizes and typefaces.
- Use no more than two or three fonts and sizes in an application, visually distinct rather than similar in one window; use theme fonts, with relative sizes.
- Do not put graphical backdrops or watermarks behind text, other than the user's theme specifies; they reduce contrast.

### 8.3.2. Capitalization
- Header capitalization: capitalise all words except articles (a, an, the), conjunctions (and, but, for, not, so, yet ...) and prepositions of three or fewer letters (at, for, by, in, to ...).
- Sentence capitalization: capitalise the first letter of the first word and any other words normally capitalised in sentences, such as application names.
- Table 8-3 Style per element:

| Element | Style |
|---|---|
| Check box labels | Sentence |
| Command button labels | Header |
| Column heading labels | Header |
| Desktop background object labels | Header |
| Dialog messages | Sentence |
| Drop-down combination box labels | Sentence |
| Drop-down list box labels | Sentence |
| Field labels | Sentence |
| Filenames | Sentence |
| Graphic equivalent text (alt text on web pages) | Sentence |
| Group box or frame labels | Header |
| Items in drop-down combination boxes, drop-down list boxes and list boxes | Sentence |
| List box labels | Sentence |
| Menu items | Header |
| Menu items in applications | Header |
| Menu titles in applications | Header |
| Radio button labels | Sentence |
| Slider labels | Sentence |
| Spin box labels | Sentence |
| Tabbed section titles | Header |
| Text box labels | Sentence |
| Titlebar labels | Header |
| Toolbar button labels | Header |
| Tooltips | Sentence |
| Webpage titles and navigational elements | Header |

- Other languages may differ (Swedish has no header capitalization); ask the GNOME Translation Project when in doubt.

### Fonts
- Use only the user's theme fonts, sized relative to the theme's default size.
- Do not mix more than two or three font sizes and styles (underline, bold, italic) in a window.
- Offer alternatives to WYSIWYG where applicable: all text in one user-chosen font and size; a "wrap-to-window" option; a single-column view; a text-only view with graphics as placeholders or descriptions.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-08-01 | Visual design is communication, not decoration | adopt | | principles |
| g30-08-02 | Use colour to enhance a look, accent an alert, emphasise a list item, or detail an icon | adopt | | colour |
| g30-08-03 | Colour is an addition: never rely on colour alone for important information | adopt | Status is always icon plus word plus colour | colour, accessibility, status-label |
| g30-08-04 | Use one consistent 32-colour palette (hilight, medium, dark, shadow ramps for neutral, green, red, purple, blue, skin plus accents) | adapt | The palette's ramp idea (four steps per hue) is useful; this system's own colour tokens replace the values, and the green and red accents are not paired as the only signal | colour |
| g30-08-05 | Derive a needed lighter or darker colour from the nearest palette hue | adopt | Tint and shade steps derive from the token's hue | colour |
| g30-08-06 | Record RGB and hex values for each palette colour | adopt | Colour page lists each token with hex | colour |
| g30-08-07 | Support customised colours and accessible themes (high, low contrast, large print) | leave | dark theme only: the guide is a light theme only; a user-chosen contrast theme is the operating system's job | - |
| g30-08-08 | About 11% of people have colour blindness; red/green and blue/yellow pairs fail | adopt | Check every pair with the colour-blind simulation; red/green never alone | colour, accessibility |
| g30-08-09 | Use shape, position or text as a second channel for any colour meaning | adopt | | colour, accessibility, status-label |
| g30-08-10 | Test in high and low contrast themes so text keeps the theme foreground on its background | adapt | Test with forced-colours mode and a contrast checker; text uses foreground tokens only | accessibility, colour |
| g30-08-11 | When colours must differ, take the light one from orange, yellow, green or blue-green and the dark one from blue, violet, purple or red | adopt | Informs chart and status colour pairs | colour, chart |
| g30-08-12 | Place related elements close together: position shows relationship | adopt | | layout, spacing |
| g30-08-13 | Left-align labels of similar length; right-align labels when lengths differ widely | adopt | | form |
| g30-08-14 | Separate groups with space and bold headers, not bordered frames | adapt | Space plus a heading weight token; no borders and no coloured left border | form, panel, divider |
| g30-08-15 | Keep components consonant in size and alignment; minimise eye jumps | adopt | | layout, form |
| g30-08-16 | 12 px window border around controls | adapt | Panel padding 12 px, taken from the spacing scale | spacing, panel |
| g30-08-17 | 12 px horizontal gap between a control and its label | adopt | | spacing, form |
| g30-08-18 | Labels are concise and make sense out of context | adopt | | writing, accessibility |
| g30-08-19 | Assign access keys to editable controls and make them focus the control | adapt | Keyboard shortcuts where the app defines them; every label is bound to its input so activating the label focuses it | form, accessibility |
| g30-08-20 | Spacing in steps of 6 px, widening with distance: 6 px icon to label inside an icon, 12 px label to control, 18 px between groups, 12 px dialog padding | adapt | Steps of 6, 12 and 18 px as named steps in the spacing scale | spacing |
| g30-08-21 | Break long choice lists into smaller groups: radio or check boxes under about eight, a list or drop-down beyond | adopt | | checkbox-radio, select |
| g30-08-22 | Left-align same-type elements, such as group titles | adopt | | layout |
| g30-08-23 | Indent group members 12 px | adopt | Indent token of 12 px | spacing, form |
| g30-08-24 | Minimise the alignment points in a window | adopt | | layout |
| g30-08-25 | Right justification is pleasing but not crucial | adopt | | layout |
| g30-08-26 | Read order is left to right, top to bottom; the first element top left, the last bottom right; allow right-to-left reversal | adapt | Order by importance (Apple: reference/apple-foundations/layout.md); logical CSS properties flip under right-to-left | layout |
| g30-08-27 | Delineate groups with white space and indentation rather than graphical separators | adopt | | layout, divider |
| g30-08-28 | Align controls exactly; near alignment distracts | adopt | | layout |
| g30-08-29 | Use the same spacing, alignment and component sizes in every dialog; OK and Cancel 12 px from the lower right corner | adapt | Dialog buttons sit at the trailing end, 12 px from the dialog edge (Apple: reference/components/button.md puts dismissal buttons at the lower corner) | popover-dialog, button |
| g30-08-30 | Balance light and dark areas and spacing so visual weight is even | adopt | | layout |
| g30-08-31 | Windows no more than 50% longer in one dimension than the other (golden ratio, about 1.6 to 1) | leave | outside the desktop-only scope: windows are drawn at 1440 px wide; page and panel proportions are set by the layout page | - |
| g30-08-32 | Large icons: label horizontally centred, 6 px below | adopt | | icons, spacing |
| g30-08-33 | Small icons: label vertically centred, 6 px to the right | adopt | | icons, spacing |
| g30-08-34 | List label 6 px above and left-aligned, or 12 px left and top-aligned | adopt | | data-table, spacing |
| g30-08-35 | Radio and check box labels 6 px right of the control, vertically centred | adopt | | checkbox-radio, spacing |
| g30-08-36 | Text field label 6 px left of the field, vertically centred | adopt | | text-field, spacing |
| g30-08-37 | Button padding 12 px each side of centred text; the longest label sets a group's button width | adopt | | button, spacing |
| g30-08-38 | Other labels: 12 px to the component, left-aligned with the longest label, vertically centred | adopt | | form, spacing |
| g30-08-39 | A label that precedes its control ends with a colon | adapt | Apple uses a colon on controls; this system's labels sit above the field, so no colon is needed there (text-field page); a colon remains for inline label-beside-field rows | text-field, form |
| g30-08-40 | Associate a mnemonic label with the control it labels | adopt | `<label for>` on every input | form, accessibility |
| g30-08-41 | Use consistent label meaning across windows, avoid homophones ("Read", "Red"), and do not repeat a label in one window | adopt | | writing, accessibility |
| g30-08-42 | Do not hard-code font styles and sizes; the user adjusts sizes and typefaces | adapt | Type sizes in rem tokens so browser text scaling works; no fixed pixel type | typography, accessibility |
| g30-08-43 | No more than two or three fonts and sizes per application, visually distinct | adopt | | typography, text-styles |
| g30-08-44 | No backdrops or watermarks behind text | adopt | | surface, accessibility |
| g30-08-45 | Header capitalization (all words except short articles, conjunctions, prepositions) for command buttons, column headings, group titles, menus, tab titles, titlebars, toolbar buttons and web titles | adapt | Sentence case everywhere (the writing page's rule); Apple's title style for buttons and menus is also replaced | writing, text-styles |
| g30-08-46 | Sentence capitalization for check boxes, dialog messages, field and list labels, items, radio, slider, spin box, text box labels, filenames, alt text and tooltips | adopt | | writing, text-styles |
| g30-08-47 | Check capitalisation rules with translators for other languages | adapt | The writing page's capitalisation rule is for English; other languages follow their own conventions, checked with translators. | writing |
| g30-08-48 | Use only the user's theme fonts, sized relative to the theme default | adapt | One typeface from tokens, sizes in rem | typography |
| g30-08-49 | Mix no more than two or three sizes and styles (underline, bold, italic) in a window | adopt | | typography, text-styles |
| g30-08-50 | Offer alternatives to WYSIWYG: one font and size, wrap-to-window, single column, text-only view | adapt | Reading page offers a text-only, single-column view | reading-page, accessibility |

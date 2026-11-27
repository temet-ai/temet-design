---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines: Visual Design"
document: java-2001
chapters:
  - Visual Design
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 4
read: in full
---

# Visual Design (Java L&F 2001)

## What it covers
Chapter 4 covers the high-level visual side of the Java look and feel: themes (the eight-colour model and four type styles), layout and visual alignment (design grids, label placement, pixel spacing for dialogs, buttons, checkboxes, radio buttons, titled borders), capitalisation of interface text, and animation. All spacing is in pixels on a screen of roughly 72 to 100 pixels per inch.

## Principles
- Visual design and aesthetics affect user confidence in and comfort with an application; a polished, professional look "without excess or oversimplification" is not easy to attain.
- A clear, consistent layout streamlines movement through the application. The best designs are pleasing and easy to understand, organise components in the direction people read, and group logically related components.
- Remember that users may navigate by mouse, keyboard or assistive technology.
- Be concise and consistent with language; use animation only for meaningful feedback.

## Rules and values
### Themes
- The theme mechanism controls fundamental attributes of the look, including colours and fonts, for an entire application (for example to match a corporate identity).

### Colors
- If you change the colour theme, keep interface elements visually coherent. The simple colour model suits many platforms and colour depths.
- Eight colours are defined: three primary (colour identity and emphasis of selected items), three secondary (typically greys; neutral drawing, inactive or unavailable items), two more usually black and white (text and highlights).
- Within primary and secondary groups, the default theme runs from dark (1) to lighter (2) to lightest (3).

### Default Java Look and Feel Theme
- Table 2: colours of the default theme.

| Name | RGB | Hex | Basic drawing | 3D effects | Text |
|---|---|---|---|---|---|
| Primary 1 | 102-102-153 | #666699 | Active internal window borders | Shadows of activated items | System text (for example, labels) |
| Primary 2 | 153-153-204 | #9999CC | Highlighting to indicate activation (menu titles and menu items); indication of keyboard focus | Shadows (colour) | |
| Primary 3 | 204-204-255 | #CCCCFF | Large coloured areas (for example, the active title bar) | | Text selection |
| Secondary 1 | 102-102-102 | #666666 | | Dark border for flush 3D style | |
| Secondary 2 | 153-153-153 | #999999 | Inactive internal window borders; dimmed button borders | Shadows; highlighting of toolbar buttons upon mouse button down | Dimmed text (inactive menu items or labels) |
| Secondary 3 | 204-204-204 | #CCCCCC | Canvas colour (normal background); inactive title bar | | Background for noneditable text fields |
| Black | 000-000-000 | #000000 | | | User text and control text (including menu titles) |
| White | 255-255-255 | #FFFFFF | | Highlights | Background for user text entry area |

- Unless defining a reverse-video theme, keep a dark-to-light gradation so objects render properly. For the 3D effect secondary 1 must be darker than secondary 2, which must be darker than secondary 3 (the background colour).
- Primary 1 (used for labels) must have enough contrast with the background (secondary 3) for labels to be easily readable.

### Primary Colors
- Primary 1: active internal window borders, shadows of activated items, system text such as labels.
- Primary 2: highlighting of activated items such as menu titles and menu items; keyboard focus; active scroll boxes; progress bar fill.
- Primary 3: large coloured areas such as the title bar of active internal windows; background of selected text.
- Figure 22: primary colours in the default theme.

### Secondary Colors
- Secondary 1: the dark border that creates flush 3D effects for items such as command buttons.
- Secondary 2: inactive internal window borders, shadows, pressed buttons, dimmed command button text and borders.
- Secondary 3: background canvas, background of noneditable text fields, inactive title bars of internal windows.
- Figure 23: secondary colours in the default theme.

### Black and White
- Black appears in: user text (the entry in an editable text field); control text (menu titles, menu items); title text in an internal window; button text in command buttons; tab text in tabbed panes; text in noneditable text fields.
- White is used for highlighting the flush 3D appearance of components such as command buttons, and for the background of editable text fields.

### Redefinition of Colors
- The simplest change is to redefine the primary colours (for example greens instead of the purple-blues).
- Figure 24: green colour theme.
- The same value may serve more than one of the eight colours: a high-contrast theme might use only black, white and greys, with the same grey for primary 2 and secondary 2, and white as primary 3 and secondary 3 as well as in its normal role.
- Figure 25: high-contrast colour theme.

### Fonts
- Themes also set fonts. The default theme defines four type styles: control, system, user and small. Actual fonts vary across platforms. All fonts are defined in the default theme as Dialog, which maps to a platform font.
- Table 3: type styles.

| Type style | Default theme | Use |
|---|---|---|
| Control | 12-point bold | Buttons, checkboxes, menu titles, labels, and window titles |
| Small | 10-point plain | Keyboard shortcuts in menus and tool tips |
| System | 12-point plain | Tree components and tool tips |
| User | 12-point plain | Text fields and tables |

- Use the supplied default fonts unless there is compelling reason for an application-wide change (such as higher readability); if you do change them, use the theme mechanism.
- Do not hardcode font sizes or styles in source code; store them in resource bundles.
- Use layout managers so the layout handles different font sizes.
- Make sure chosen font settings are legible and render well on target systems.
- Six methods return the four type styles: getControlTextFont, getMenuTextFont and getWindowTitleFont return the control font; getSystemTextFont the system font; getUserTextFont the user font; getSubTextFont the small font.

### Layout and Visual Alignment
- Give careful thought to the layout of components in windows and dialogs. Use a logical order (most important elements first in reading order). Use layout managers to allow for internationalised titles and labels.
- Note: spacing illustrations use pixels; a screen of about 72 to 100 pixels per inch is assumed.

### Design Grids
- The most effective layout method is a design grid that uses blank space to set apart logically related components. Rows and columns divide the space into areas for arranging and aligning; they show the logical sequence of tasks and relationships between sets.
- Draw the grid on paper, with a software tool or on graph paper, then implement it with a layout manager. Developing a grid is ongoing: readjust until the arrangement works and looks polished.
- A grid also helps decide how much space to give a set of components (choosers, dialogs) across the application; one grid for several layouts gives consistency. Design grids are not the AWT Grid Layout Manager.

### Layout and Spacing of a Simple Dialog Box
- Steps for the Find dialog: (1) fix the functional requirements and the type and importance of components (two command buttons, an editable text field with label, a set of checkboxes, a set of radio buttons); (2) make 12-pixel margins between the dialog border and its components; (3) arrange the command button row and separate it vertically from the rest; (4) use the number and width of the other components to choose columns and column width (try several); (5) add components in logical sequence, most important first in reading order, with rows of blank space between groups; (6) align related components using the columns.
- Figure 26: spacing between border and components, 12 pixels.
- Include 12 pixels between the top and left borders of a dialog and its components.
- Figure 27: vertical separation of command buttons.
- Include 11 pixels between the bottom and right borders of a dialog and its command buttons (they look like 12 because the white border on the lower and right edges of buttons is not visually significant).
- In dialogs, right-align command buttons along the bottom margin.
- In dialogs, place 17 pixels of vertical space between the command button row and the other components.
- Figure 28: horizontal separation of elements: five grid columns for the text field and label, checkbox and radio sets and command buttons, with 11 pixels between column lines.
- Use the number and width of components and labels to decide the columns.
- Figure 29: alignment of related options and vertical separation of groups. The search string text field comes first; groups are set off in multiples of 6 pixels minus one (a row of 11 pixels separates the text box from the checkbox and radio sets); Match Case and Whole Word align on one column guide, Start at Top and Wrap Around on a secondary guide.
- Place the most important options, or those users complete first, before others in reading order.
- For spacing between rows and columns of dialog components use multiples of 6 pixels minus 1, to allow for the flush 3D border.
- Align related components using a design grid column.

### Text Layout
- Text is a design element; the main issues are label placement and alignment.

### Label Placement
- A label's position shows its association. Figure 30: a label before and at the top of a list in reading order.
- In general place labels before the component they refer to, in reading order for the locale (US: above or to the left). Left is preferable because it separates text and components into discrete columns.

### Label Alignment and Spacing
- Left-aligned labels are easier to scan and give visual structure to a block, especially with no surrounding border. Right alignment helps when label lengths vary greatly but leaves large negative space; concise wording helps.
- Insert 12 pixels between the trailing edge of a label and any associated component. With right-aligned labels, 12 pixels between each label and its component. With left-aligned labels, 12 pixels between the trailing edge of the longest label and its component.
- Align labels with the top of associated components.
- Use layout managers to allow for different label lengths and heights in translation.
- Figure 31: spacing between a label and a component.
- Always use JLabel.setLabelFor() to name the associated component; it eases mnemonics and accessible names.

### Between-Component Spacing Guidelines
- Use multiples of 6 pixels for perceived spacing between components. Where a component edge has a white border, subtract 1 pixel for the actual measurement (the white border is less visually significant than the dark one): 5 pixels between components in a group and 11 pixels between groups.
- Exceptions are given per component: toolbar buttons are 3 pixels perceived and 2 actual.
- Figure 32: perceived and actual spacing of available and unavailable components. A perceived 6-pixel vertical gap is 5 pixels between checkboxes. Unavailable components have the same dimensions as available ones, the white border replaced by an invisible 1-pixel border on the bottom and right.
- Insert 5 pixels (6 minus 1) between closely related items such as grouped checkboxes. Insert 11 pixels (12 minus 1) for greater separation between sets (a group of radio buttons and a group of checkboxes). Insert 12 pixels between items without the flush 3D border highlight (text labels and titled borders).
- Figure 33: spacing of multiple groups of components.

### Spacing Guidelines for Specific JFC Components
- Covers toolbar buttons, command buttons, toggle buttons, checkboxes and radio buttons. Struts and glue in javax.swing.Box can adjust spacing.

### Toolbar Button Spacing
- Space individual toolbar buttons 2 pixels apart. Space groups of toolbar buttons 11 pixels apart.
- Include 3 pixels above and below toolbar buttons (2 pixels below the toolbar in practice, because of the white button border).
- Figure 34: toolbar button spacing.
- With mouse-over feedback, space individual toolbar buttons 0 pixels apart within a group; groups stay 11 pixels apart.
- Toolbar button inset (padding between graphic and button border) is zero.

### Toggle Button Spacing
- Independent toggle buttons (like checkboxes) outside a toolbar: 5 pixels apart. Within a toolbar: 2 pixels.
- Figure 35: spacing between independent toggle buttons.
- Exclusive toggle buttons (a radio set), in a toolbar or elsewhere: 2 pixels apart.
- Figure 36: spacing of exclusive toggle buttons.

### Command Button Spacing and Padding
- Space buttons in a group 5 pixels apart (apparent 6 because of the white border on the right of a button).
- Centre the text within buttons. Figure 37: command button with centred text (Help).
- Use layout managers for different translated text lengths.
- The widest-text button sets the inner padding: 12 pixels perceived on either side of the button text. The other buttons in the group get the same width as that button (Figure 38: Cancel widest, OK and Help same width). 17 pixels above command button rows in dialogs.
- Determine which button has the widest text and insert 12 pixels of padding on either side of the text; make the remaining buttons the same size.
- Use the default height for whatever font size you choose.
- Make all command buttons in a group (including those with graphics) the same width and height.
- Let any of the buttons set the width of all the others, since the longest text varies by locale.
- Figure 38: spacing and padding in command button groups.

### Checkbox and Radio Button Layout and Spacing
- Align the leading edge of checkboxes with that of other components. Figure 39: checkbox layout.
- Unavailable checkbox: the square is the same height; the last row and column of pixels at bottom and right match the canvas. Apparent spacing 6 pixels, actual 5. Figure 40: checkbox and radio button spacing.
- Space checkboxes in a group 5 pixels apart; use a layout manager for consistency.
- A radio button is 12 pixels high, not counting the white highlight border; unavailable radio buttons have no white border but keep the 12-pixel height with canvas-coloured last row and column. Apparent spacing 6 pixels, actual 5.
- Space radio buttons in a group 5 pixels apart; use the appropriate layout manager.

### Titled Borders for Panels
- Components can be grouped by spacing and alignment, or, for multiple groupings, placed in a labelled box (titled border on a panel).
- Figure 41: spacing for a panel with titled border.
- Titled borders take considerable space; do not use them to title individual components (use labels).
- Use a titled border to group two or more sets of related components; do not draw titled borders around a single set of checkboxes or radio buttons (use labels).
- Use sparingly: best to emphasise one group or separate it from others in the window. Do not use multiple rows and columns of titled borders; a design grid is clearer.
- Never nest titled borders: the structure becomes hard to see and too many lines cause distracting optical effects.
- Spacing: 12 pixels between the panel edges and the titled border; 11 pixels between the top of the title and the component above; 12 pixels between the bottom of the title and the top of the first label in the panel; 11 pixels between component groups and between the bottom of the last component and the lower border.

### Text in the Interface
- Be concise and consistent. Use clear, consistent, concise language; make labels, component text and instructions readable and grammatically correct.
- Follow one of two capitalisation conventions for all interface text: headline capitalisation for most names, titles, labels and short text; sentence capitalisation for lengthy messages.
- Do not capitalise words automatically (window titles for documents the user named without capitals).
- Use standard typographical conventions for sentences and headlines; let translators decide the standards for target locales.
- Put all text in resource bundles (Appendix C lists localised terms).

### Headline Capitalization in English
- Headline capitalisation (as for book titles): capitalise every word except articles (a, an, the), coordinating conjunctions (and, or, but, so, yet, nor) and prepositions with fewer than four letters (like "in"). First and last words are always capitalised.
- Use for: checkbox text (Automatic Save Every Five Minutes); combo box text (Centimeters); command button text (Don't Save); icon names (Trash Can); labels for buttons or controls (New Contribution To:); menu items (Save As...); menu titles (View); radio button text (Start at Top); slider text (Left); tab names (RGB Color); titles of windows, panes and dialog boxes (Color Chooser); tool tips (Cut Selection).
- Tool tips longer than a few words may use sentence capitalisation; be consistent within the application.

### Sentence Capitalization in English
- For full sentences, capitalise only the first word (and proper nouns, proper adjectives, acronyms). Use proper punctuation within and at the end of full sentences. Avoid long phrases that are not full sentences; if one is needed, no end punctuation.
- Use for: alert box text (The document you are closing has unsaved changes.); error or help messages (The printer is out of paper.); labels that indicate changes in status (Operation is 75% complete.).

### Animation
- Animation can give effective emphasis but think whether it is warranted: the eye is drawn to animated elements, and if attention should be elsewhere animation may increase errors.
- Do not use animation when it detracts from more important screen elements, interferes with the user's work, or dazzles without purpose.
- Useful animations: progress or status animations; an animated graphic when the user empties the trash or system state changes; animated application graphics to call attention to user actions.
- Limit animation to situations that provide meaningful feedback.
- Figure 42: text inside a progress bar. A process-control progress bar acts as a gauge for a vat's temperature (more than three-quarters of maximum), with text giving the exact value (114 degrees).
- Keep a message inside a progress bar concise so localised text does not outgrow the bar.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-04-01 | Use a theme mechanism so colours and fonts change across the whole application at once (for corporate identity). | adopt | Colour and type tokens in `tokens-components.css`; components never carry raw values. | colour, typography |
| jlf-04-02 | Keep a changed colour theme visually coherent. | adopt | | colour |
| jlf-04-03 | A small colour model of three primary, three secondary (grey) and two text and highlight colours (black, white). | adapt | Token roles instead of eight fixed slots: accent, surface and text scales, with the roles below. | colour |
| jlf-04-04 | Primary 1 #666699 for active window borders, shadows of activated items and labels. | adapt | Labels use the text token; the accent token marks the active window border. No Java purple-blue values. | colour, text-styles |
| jlf-04-05 | Primary 2 #9999CC for highlighting of activated menu titles and items, keyboard focus, active scroll boxes, progress fill. | adapt | A 2 px focus ring token; the progress fill and selected menu items take the accent token with the label still shown. | colour, interaction, progress, menu |
| jlf-04-06 | Primary 3 #CCCCFF for large coloured areas (active title bar) and selected text background. | adapt | An accent-tint token for the active title bar and selected text; selection also keeps its text colour readable. | colour, top-bar |
| jlf-04-07 | Secondary 1 #666666 as the dark border of flush 3D controls. | adapt | A 1 px border token on controls; no bevel. | shape, button |
| jlf-04-08 | Secondary 2 #999999 for inactive borders, shadows, pressed buttons and dimmed text. | adapt | A disabled-text token and a muted-border token; a pressed state also changes the fill token. | colour, interaction |
| jlf-04-09 | Secondary 3 #CCCCCC as canvas, background of noneditable text fields and inactive title bars. | adapt | The canvas is a light neutral token; read-only fields share the surface token with no input border. | surface, text-field |
| jlf-04-10 | Black for user text, control text, window titles, button text, tab text and read-only field text; white for flush highlights and the editable field background. | adapt | Text is the primary text token; an editable field has the input background token (white). | colour, text-field |
| jlf-04-11 | Keep the dark-to-light gradation: secondary 1 darker than secondary 2 darker than secondary 3 (background). | adopt | Surface, border and text tokens keep the same ordering. | colour, elevation |
| jlf-04-12 | Label text must contrast enough with the background. | adopt | Text on canvas meets at least 4.5:1. | accessibility, colour |
| jlf-04-13 | Redefine only the primary colours for the simplest re-theme; one value may fill several slots (a high-contrast theme). | adopt | Re-theme by changing accent tokens; a high-contrast set reuses neutral tokens. | colour |
| jlf-04-14 | Four type styles: control 12-point bold, small 10-point plain, system 12-point plain, user 12-point plain. | adapt | Text-style tokens in rem (px at 16 px to the rem): a label style, a small style, a body style; sizes follow the macOS type scale in typography, not 12 and 10 point. | typography, text-styles |
| jlf-04-15 | Control style (12-point bold) for buttons, checkboxes, menu titles, labels and window titles. | adapt | Medium weight for buttons and window titles; labels and checkbox text stay regular weight. | text-styles, button |
| jlf-04-16 | Small style (10-point plain) for menu shortcuts and tool tips. | adapt | The caption text style for shortcut text and tooltips. | text-styles, menu, tooltip |
| jlf-04-17 | System style (12-point plain) for trees and tool tips; user style (12-point plain) for text fields and tables. | adopt | Body style for those. | text-styles, data-table, text-field |
| jlf-04-18 | Use the default fonts unless there is compelling reason; change them only through the theme. | adopt | | typography |
| jlf-04-19 | Never hardcode font sizes in code; keep them in resources. | adopt | Sizes only as tokens. | typography |
| jlf-04-20 | The layout must cope with different font sizes. | adopt | | layout, accessibility |
| jlf-04-21 | One font family across the application, a platform font under the name Dialog. | adapt | One system UI font stack token. | typography |
| jlf-04-22 | Order components logically; the most important first in reading order. | adopt | Apple also orders by importance, see reference/apple-foundations/layout.md. | layout, form |
| jlf-04-23 | Build a design grid of rows and columns, with blank space to set apart logical sets, and reuse one grid across dialogs and choosers. | adopt | A column grid token at 1440 px. | layout, spacing |
| jlf-04-24 | 12 px margins from dialog border to its components (top and left). | adapt | Dialog padding from the spacing tokens, 20 px as in Apple's panels (reference/apple-desktop/2009-layout.md), not 12 px. | popover-dialog, spacing |
| jlf-04-25 | 11 px between the bottom and right dialog borders and the command buttons. | adapt | Same dialog padding token on all four sides; no 1 px bevel compensation. | popover-dialog, spacing |
| jlf-04-26 | Right-align command buttons along the bottom margin of dialogs. | adopt | Default action at the trailing end. | popover-dialog, button |
| jlf-04-27 | 17 px of vertical space between the command button row and the other components. | adapt | One larger spacing token above the action row. | popover-dialog, spacing |
| jlf-04-28 | Five columns with 11 px between column lines in the Find dialog grid. | adapt | Column count follows the content; gutters from the spacing tokens. | layout, form |
| jlf-04-29 | Space groups and rows in multiples of 6 px minus 1 for the flush 3D border. | adapt | A 4 px base scale of spacing tokens; no minus 1 because there is no bevel. | spacing |
| jlf-04-30 | Align related components on a grid column guide, and secondary options on a secondary guide. | adopt | | layout, form |
| jlf-04-31 | Place labels before the component in reading order; to the left is preferred, above is allowed. | adopt | Left labels in forms at 1440 px. | form, text-field |
| jlf-04-32 | Left-align labels for scanning; right-align only when label lengths vary greatly; keep labels concise. | adopt | | form |
| jlf-04-33 | 12 px between the trailing edge of a label (the longest, if left-aligned) and its component. | adapt | A spacing token between label and field. | form, spacing |
| jlf-04-34 | Align labels with the top of the associated component. | adopt | | form |
| jlf-04-35 | Always bind a label to its component (setLabelFor). | adopt | `<label for>`. | form, text-field |
| jlf-04-36 | Spacing between components in multiples of 6 px; 5 px within a group, 11 px between groups, 12 px for items without the bevel (labels, titled borders). | adapt | Three spacing tokens: within group, between groups, between sections. | spacing, layout |
| jlf-04-37 | Unavailable components keep the same size and spacing as available ones. | adopt | Disabled state changes colour only, never size. | interaction, spacing |
| jlf-04-38 | Toolbar buttons 2 px apart, groups 11 px apart, 3 px above and below. | adapt | Toolbar gap and group-gap tokens. | top-bar, button |
| jlf-04-39 | With mouse-over feedback toolbar buttons touch (0 px) within a group. | adapt | Toolbar buttons keep the 2 px gap token; hover shows a fill on the button, so no zero-gap rule. | top-bar, button |
| jlf-04-40 | Toolbar button inset (graphic to border) is zero. | adapt | Icon-only buttons use a fixed square hit area with padding token, at least 24 px. | button, icons |
| jlf-04-41 | Independent toggle buttons 5 px apart outside a toolbar and 2 px inside; exclusive toggle buttons 2 px apart anywhere. | adapt | Toggle spacing from the group-gap token; a segmented group shares one border. | button, spacing |
| jlf-04-42 | Command buttons 5 px apart, text centred, default height, all buttons in a group the same width and height. | adapt | Button group gap token; equal widths set by the widest label. | button |
| jlf-04-43 | The widest label sets padding of 12 px each side and the width for the whole group. | adapt | Button padding token; equal-width group. | button |
| jlf-04-44 | Let any button in the group be the one that sets the width (locale changes the longest). | adopt | | button |
| jlf-04-45 | Align the leading edge of checkboxes with other components; checkboxes 5 px apart. | adapt | Checkbox rows spaced by the within-group token. | checkbox-radio |
| jlf-04-46 | Radio button is 12 px high; radio buttons 5 px apart. | adapt | Control size from the checkbox-radio component spec, not 12 px; gap from the within-group token. | checkbox-radio |
| jlf-04-47 | Group two or more related sets of components in a titled border; not a single set; no titles for individual components. | adapt | A bordered panel with a heading for 2+ sets; a single set takes a label. | panel, form |
| jlf-04-48 | Use titled borders sparingly; no grids of them. | adopt | | panel |
| jlf-04-49 | Never nest titled borders. | adopt | | panel |
| jlf-04-50 | Titled border spacing: 12 px edges, 11 px above the title, 12 px below the title, 11 px between groups and above the lower border. | adapt | Panel padding and heading gap from the spacing tokens. | panel, spacing |
| jlf-04-51 | Use clear, consistent, concise, grammatical language for labels, component text and instructions. | adopt | | writing |
| jlf-04-52 | Use one of two capitalisation conventions for all interface text, and do not capitalise words automatically. | adopt | | writing, text-styles |
| jlf-04-53 | Headline capitalisation (every word but short articles, conjunctions and prepositions) for buttons, menus, titles, tabs, labels, tool tips. | leave | Apple says otherwise: reference/apple-foundations/writing.md: pick one case per element and apply it everywhere; this system uses sentence case (see reference/apple-desktop/2009-text-icons-pointers.md). | - |
| jlf-04-54 | Sentence capitalisation for alert text, error and help messages and status labels; full sentences with end punctuation; no long phrases that are not sentences. | adopt | | writing, messages, status-label |
| jlf-04-55 | Let translators set typographic conventions per locale; keep all text in resources. | adopt | | writing |
| jlf-04-56 | Use animation only for meaningful feedback; not when it distracts, interferes with work or dazzles without purpose. | adopt | | motion |
| jlf-04-57 | Useful animation: progress and status, a graphic on trash empty or state change, graphics that draw attention to user actions. | adapt | Progress and state-change transitions use the motion tokens; honour reduced motion. | motion, progress |
| jlf-04-58 | A progress bar can act as a gauge with a short text value inside (114 degrees); keep the text concise for localisation. | adapt | A meter with value text beside it plus a status word, so colour is not the only cue. | progress, status-label |

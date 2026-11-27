---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines, second edition: Text Components"
document: java-2001
chapters:
  - "Text Components"
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 5
read: in full
---

# Text Components (Java L&F 2001)

## What it covers
Chapter 11 covers components that show and edit text: labels, text fields (noneditable and editable), password fields, text areas and editor panes with plug-in editor kits. Sections in order: Labels (that identify controls, available and unavailable, mnemonics, that communicate status), Text Fields, Password Fields, Text Areas, Editor Panes (default, styled text, RTF, HTML kits).

## Principles
- A label identifies a control and gives keyboard access to it, or reports status; users cannot select it.
- Do not act on typed text until users signal completion.
- Selecting all text when focus arrives by keyboard lets users replace or skip the field with one key.
- Keep text in resource bundles so it can be translated without source changes.

## Rules and values
### 11: Text Components
- A label is the simplest text component (read-only information, usually tied to another component). A text field is a rectangular area for one line of text, editable or noneditable. A password field is an editable text field that shows masking characters. A text area shows multiple lines in one font, size and style. An editor pane shows other kinds of text through a plug-in editor (plain text, styled text, RTF, HTML). Figure 169: text components.
- Keep text in resource bundles for easier localisation (see Planning for Internationalization and Localization).

### Labels
- A label is read-only text, graphics or both, used to (1) identify components and let users navigate to components without their own text, and (2) communicate status and other information. Users cannot select a label or any part of it.

### Labels That Identify Controls
- Associate a label with a component (text field, slider, checkbox) to describe its use. Figure 170: "Salary Contribution" label on a slider.
- A label can describe a group: Figure 171, a "Color" label over three radio buttons (Red, Yellow, Blue are part of the radio buttons); the group label is not a navigation target.
- Keep label text brief, in familiar terms.
- Use headline capitalisation in label text and end it with a colon.

### Available and Unavailable Labels
- Make a label unavailable when the component it describes is unavailable. Available labels use the primary 1 colour of the colour theme; unavailable labels the secondary 2 colour (Figure 172).

### Mnemonics in Labels
- A label can carry a mnemonic that gives focus to the component it describes, typically an editable text field (Figure 173: text field gets focus on Alt-N).
- If a mnemonic cannot be put on the component itself (an editable text field), put it on the component's label.
- displayedMnemonic sets the label mnemonic; labelFor (JLabel.setLabelFor()) ties label to component so it gains focus on the mnemonic and sets the target's accessible name.
- Label alignment and spacing: see Label Alignment and Spacing (Layout chapter, outside this slice).

### Labels That Communicate Status and Other Information
- A label can report status or change to show a change of state. Figure 174: a progress bar with two labels, the top one showing the file being copied, the bottom one updated as the bar fills.
- Use sentence capitalisation in a status label; no end punctuation unless it is a complete sentence.
- For accessibility set the containing window's accessibleDescription to the label text; whenever the label changes generate a VISIBLE_PROPERTY_CHANGE event so assistive technology reads it again.

### Text Fields
- A rectangular area displaying one line of text; editable or noneditable.

### Noneditable Text Fields
- Users can select and copy text (unlike labels) but cannot change it; only the application changes the content. Background is the secondary 3 colour of the colour theme (grey in the default theme, Figure 175).

### Editable Text Fields
- Users type or edit one line (find dialog search string). With focus it shows a blinking bar insertion point. Text longer than the field scrolls horizontally. Default background white (Figure 176: "Language" label is a separate component).
- Users can: type to insert or replace selection; cut, copy, paste by menu or Ctrl-X, Ctrl-C, Ctrl-V; click to set the insertion point; double-click to select a word; triple-click to select the whole line; drag to select a range; select everything by arriving with the Tab key or the label's mnemonic.
- Figure 177: "Jeffer" selected with the insertion point at its end; typing or pasting overwrites it.
- When focus enters a field by any means other than a mouse click (mnemonic, Tab, or initial focus when a dialog opens, Figure 84), select all its contents. Users then type to replace or press Tab to keep the text. With text selected, the left or right arrow deselects and moves the insertion point so users can correct by keyboard. On a mouse click place the insertion point near the click without selecting.
- To give a text field a mnemonic it needs a label; assign the mnemonic to the label and make it focus the field. Keyboard: Table 29.
- Where data allows, check characters as typed (a letter in a numbers-only field): do not show the character; sound the system beep. After three illegal characters in a row show an Error alert box explaining legal entries.
- Start any action based on the field's string (search, calculation) only when users signal completion by pressing Enter or moving focus out of the field, not before.

### Password Fields
- An editable text field that shows a masking character. Default asterisks; any Unicode character can be the mask (also called "secure") character if it exists in the current font. Used in login dialogs (Figure 178; "Password" label is a separate component).
- It gives some editing capabilities of an editable field but not cut and copy. Keyboard: Table 29. setEchoChar changes the mask (for example pound signs).

### Text Areas
- A rectangular space to view, type and edit multiple lines, in a single font, size and style (Figure 179). Editing features as in Text Fields. Keyboard: Table 28.
- Word wrap can be enabled so text wraps at the edge (Figure 179). Scrolling by placing the text area in a scroll pane (Figure 180).
- If the text is in a scroll pane make sure the vertical scrollbar is always present and show a horizontal scrollbar only as needed (not the default).
- Enable word wrap for prose. Enable horizontal scrolling where exact line breaks matter (code, poetry).
- lineWrap and wrapStyleWord set to true wrap on word boundaries.

### Editor Panes
- A multiline pane with a plug-in editor kit showing a specific text type such as RTF or HTML. A kit can show all AWT fonts. Four kits: default, styled text, RTF, HTML; custom or third-party kits possible. setEditable turns editing on or off.

### Default Editor Kit
- One font, size and style; functionally equal to a text area.

### Styled Text Editor Kit
- Edit and show multiple fonts, sizes and styles; images and components (such as tables) can be embedded (Figure 181).

### RTF Editor Kit
- Reads, writes and shows RTF; all styled-kit capabilities and more (Figure 182).

### HTML Editor Kit
- Shows HTML 3.2. Clicking a link raises an event that can replace the pane's contents (Figure 183).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-11-01 | Text component types: label, text field, password field, text area, editor pane. | adopt | | text-field |
| jlf-11-02 | A label is read-only text or graphic that identifies a control or reports status; users cannot select it. | adopt | | text-field, form |
| jlf-11-03 | Associate a label with each control, and a group label with a group of radios, which is not a separate focus target. | adopt | | form, checkbox-radio |
| jlf-11-04 | Label text brief, familiar terms, headline capitalisation, ending with a colon. | adapt | Short label, sentence-style capitalisation per the writing page; colon only for side-by-side labels, none above the field. | form, writing |
| jlf-11-05 | A label is unavailable when its component is unavailable. | adopt | | form |
| jlf-11-06 | Label colours: primary 1 available, secondary 2 unavailable. | adapt | Text colour token and a muted-text token, with contrast checked. | colour, form |
| jlf-11-07 | A label mnemonic (Alt-N) focuses its component; put it on the label when the field cannot take one; the label names the field for assistive technology. | adapt | Clicking the label focuses its field; label tied to field for screen readers. | form, accessibility |
| jlf-11-08 | Status labels (progress bar captions) change with state; sentence capitalisation, no end punctuation unless a full sentence. | adopt | | progress, status-label, writing |
| jlf-11-09 | Status label changes are announced to assistive technology. | adopt | | accessibility, progress |
| jlf-11-10 | Noneditable field: text can be selected and copied but not changed; grey (secondary 3) background. | adapt | Read-only field with a tinted background token and a dashed or plain outline, text still selectable. | text-field |
| jlf-11-11 | Editable field: white background, blinking bar insertion point, text scrolls horizontally when too long. | adopt | | text-field |
| jlf-11-12 | Editing: type to insert or replace; Ctrl-X, Ctrl-C, Ctrl-V; click sets the insertion point; double-click selects a word; triple-click selects the line; drag selects a range. | adapt | Command key on macOS as well. | text-field, interaction |
| jlf-11-13 | When focus arrives by Tab, mnemonic or initial dialog focus, select all text; arrow key deselects and moves the caret; a click only places the caret. | adopt | | text-field, interaction |
| jlf-11-14 | Reject illegal characters as typed: do not show them, beep, and after three in a row show an Error alert stating legal entries. | adapt | Show an inline message beside the field stating what is accepted instead of beeping or interrupting with a dialog; icon plus word plus colour. | text-field, inline-message |
| jlf-11-15 | Act on a field's string (search, calculate) only on Enter or when focus leaves, never before entry is complete. | adopt | | text-field, interaction |
| jlf-11-16 | Password field masks typed characters (asterisks default, any Unicode character available in the font); no cut or copy. | adopt | Mask with filled dots; copy and cut are blocked. | text-field |
| jlf-11-17 | Text area: multiple lines, one font, size and style, with word wrap on for prose. | adopt | | text-field |
| jlf-11-18 | Text area in a scroll pane: vertical scrollbar always shown, horizontal only as needed. | adopt | | text-field |
| jlf-11-19 | Enable horizontal scrolling instead of wrap for code or poetry where line breaks matter. | adopt | | text-field |
| jlf-11-20 | Editor pane with plug-in kits (default, styled, RTF, HTML 3.2); links raise events. | leave | outside the desktop-only scope: Swing editor kits, a programming interface; rich text editing is not part of the guide | - |
| jlf-11-21 | Keep text in resource bundles for translation. | adopt | | writing |
| jlf-11-22 | Label alignment and spacing relative to its component. | adopt | Values come from the layout chapter, which is outside this slice. | form, spacing |

---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Form: reference note

Guide page: `form` (patterns). A form collects what an action needs before it runs: fields in one column, each with its label, the action at the end, and errors shown at the top and at each field.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Entering data | https://developer.apple.com/design/human-interface-guidelines/entering-data |
| Apple | Text fields | https://developer.apple.com/design/human-interface-guidelines/text-fields |
| Apple | Combo boxes | https://developer.apple.com/design/human-interface-guidelines/combo-boxes |
| Apple | Pickers | https://developer.apple.com/design/human-interface-guidelines/pickers |
| Apple | Steppers | https://developer.apple.com/design/human-interface-guidelines/steppers |
| Apple | Token fields | https://developer.apple.com/design/human-interface-guidelines/token-fields |
| Apple | Settings | https://developer.apple.com/design/human-interface-guidelines/settings |
| Apple | Feedback | https://developer.apple.com/design/human-interface-guidelines/feedback |
| Material 3 | Text fields: guidelines | https://m3.material.io/components/text-fields/guidelines |
| Material 3 | Text fields: accessibility | https://m3.material.io/components/text-fields/accessibility |

The text field component itself (container, anatomy, icons, prefix and suffix, line breaks, read-only look) is in reference/components/text-field.md. This note keeps what bears on a form as a whole; for the two text field pages, see text-field.md for the rest of each page.

## Apple

### Entering data (https://developer.apple.com/design/human-interface-guidelines/entering-data)

What it is: designing ways for people to give information easily and without mistakes. Two aims: pre-gather as much as possible so people supply less; support every input method so people choose the one that suits them.

Best practices
- **Get information from the system whenever possible.** Don't ask for what you can read from settings or get with permission (location, calendar).
- **Be clear about the data you need.** A prompt in the field ("username@company.com") or an introductory label ("Email"). Prefill reasonable defaults to cut decisions and speed entry.
- **Use a secure text-entry field for sensitive data**: input is obscured, usually a filled dot per character. (tvOS secure digit entry and visionOS privacy notes are platform details.)
- **Never prepopulate a password field.** Always ask, or use biometric or keychain authentication.
- **Offer choices instead of text entry where possible.** Choosing from a list is easier than typing even with a keyboard; use a picker, menu or other selection control.
- **Let people drag and drop or paste data** wherever possible.
- **Validate field values dynamically.** Correcting mistakes after a long form frustrates; check values as soon as they are entered and give feedback as soon as a problem is found. For numbers, a number formatter accepts only numeric values and can show decimals, percent or currency.
- **Make clear that required data must be given before proceeding.** For example, enable Next or Continue only once the required data is entered.

macOS (in full)
- **Consider an expansion tooltip to show the full text of a clipped or truncated field**: appears when the pointer rests on the field.

Other platforms: no additional considerations for iOS, iPadOS, tvOS, visionOS, watchOS.

### Text fields (https://developer.apple.com/design/human-interface-guidelines/text-fields)

What bears on a form (see text-field.md for the rest of this page):
- **Use a text field for a small amount of information** (a name, an email); a text view for longer text.
- **Show a hint to communicate the field's purpose**; because placeholder text vanishes on typing, also give a separate label.
- **Use secure text fields for private data** such as passwords.
- **Match a field's size to the expected amount of text**; the size tells people how much to give.
- **Evenly space multiple fields.** Leave enough space that each field clearly belongs to its label. Stack fields vertically when possible and use consistent widths (e.g. first and last name one width, address and city another).
- **Make tabbing between fields flow in the expected, logical order.**
- **Validate when it makes sense.** If only digits are valid, tell people when they type other characters. Timing depends on context: an email address is best checked when people move to another field; a user name or password needs checking before they leave the field.
- **Use a number formatter for numeric data**, but don't assume the presentation: formatting varies by locale. Figure: two stacked fields, one with four decimal places, one with currency.
- **Consider an expansion tooltip for clipped or truncated text.**
- Platform: show the right virtual keyboard (iOS, iPadOS, tvOS, visionOS); minimise text entry on tvOS and watchOS; Clear button and end images on iOS, iPadOS. macOS: **use a combo box to pair text entry with a list of choices.** watchOS: present a text field only when necessary.

### Combo boxes (https://developer.apple.com/design/human-interface-guidelines/combo-boxes)

What it is: a text field joined to a pull-down button. People type a custom value or choose from predefined values; a typed value is not added to the list.

- **Populate the field with a meaningful default from the list.** It may be empty, but it is best when the default points to the hidden choices; it need not be the first item.
- **Use an introductory label so people know what to expect.** Title-style capitalisation and a trailing colon (Apple convention).
- **Provide relevant choices**: the most likely values plus the freedom to type.
- **Keep list items no wider than the field**, or they truncate.
- macOS only; not on iOS, iPadOS, tvOS, visionOS, watchOS.

### Pickers (https://developer.apple.com/design/human-interface-guidelines/pickers)

What it is: one or more scrollable lists of distinct values; styles differ by value type; values and order follow the device language. Single or multipart values; date pickers add a calendar or keypad entry.

- **Use a picker for medium-to-long lists.** A short list suits a pull-down button; a very large set suits a list or table, which can grow in height and have an index.
- **Use predictable, logically ordered values** (an alphabetised list of countries), since many are hidden until opened.
- **Don't switch views to show a picker.** Show it in context, below or near the field being edited, typically at the bottom of a window or in a popover.
- **Consider coarser minute steps in a date picker.** Default 60 values (0 to 59); any interval that divides 60 evenly, e.g. quarter hours (0, 15, 30, 45).
- macOS (in full): **choose a date picker style that suits the app.** Textual: for limited space and specific dates and times. Graphical: for browsing days in a calendar, choosing a range, or where a clock face fits.
- iOS, iPadOS: compact, inline, wheels and automatic styles; date, time, date and time, countdown (max 23 h 59 min) modes; compact style when space is constrained (touch layouts). tvOS: available with SwiftUI. watchOS: Digital Crown, wheels, outline, caption, navigation-link button. visionOS: none.

### Steppers (https://developer.apple.com/design/human-interface-guidelines/steppers)

What it is: a two-segment control that raises or lowers an incremental value; it sits next to a field that shows the value, since it shows none itself.

- **Make the value it changes obvious.**
- **Pair a stepper with a text field when large changes are likely**: stepper for small changes, the field for a specific value (e.g. number of copies).
- macOS (in full): **for large ranges, support Shift-click to change by more than the default step** (10 times, for example).
- No additional for iOS, iPadOS, visionOS; not on watchOS or tvOS.

### Token fields (https://developer.apple.com/design/human-interface-guidelines/token-fields)

What it is: a text field that turns text into tokens that can be selected, dragged to reorder, or moved to another field (Mail recipients). It can suggest values while typing; choosing a suggestion inserts a token. A token can carry a context menu (edit, mark, view details). Tokens can also be search terms.

- **Add value with a context menu** on each token.
- **Offer more ways to make a token.** By default a comma converts; add others such as Return.
- **Consider a delay before showing suggestions.** Default is immediate, which can distract while typing; tune the delay.
- macOS only.

### Settings (https://developer.apple.com/design/human-interface-guidelines/settings)

What it is: ways to customise the experience. System settings hold global options; an app's own settings area holds general settings; task-specific options belong in the task.

Best practices
- **Choose defaults that give the best experience to most people**, so many never need to change anything.
- **Minimise the number of settings.** Too many feel unapproachable and make any one hard to find.
- **Make settings reachable the expected way**: Command-Comma on a keyboard (Esc in games).
- **Don't use settings to ask for setup information you can detect** (a connected controller, dark mode).
- **Respect systemwide settings and don't duplicate them** (accessibility, scrolling, authentication); a copy implies the system setting doesn't apply.
- **Put general, rarely changed settings in the settings area** (window configuration, keyboard mappings, account options), since people must leave their task to open it.
- **Let people change task-specific options where they work** (show or hide parts of the view, reorder, filter); a separate area disconnects them from context and hides the result.
- **Add only the rarest options to the system Settings app**; offer a button that opens it.

macOS (in full)
- The Settings item in the App menu opens a settings window; it usually has a toolbar of buttons switching between panes of related settings.
- **Put a Settings item in the App menu**, not a settings button in a window's toolbar (it takes space from frequent commands). Document-level options go in the File menu.
- **Dim the settings window's minimise and maximise buttons**: it opens quickly with Command-Comma and sizes to its pane.
- **Use a non-customisable toolbar that stays visible and always shows the active pane.**
- **Update the window title to the visible pane**; with one pane, title it "App Name Settings".
- **Reopen the most recently viewed pane.**

watchOS: no custom settings in the system app; a few options at the bottom of the main view or a More menu. Other platforms: none.

### Feedback (https://developer.apple.com/design/human-interface-guidelines/feedback)

What it is: telling people what is happening, what they can do next, the results of actions, and helping them avoid mistakes: current status, success or failure of an important task, a warning before a harmful action, a chance to correct a mistake. Match the delivery to the significance: passive for status, interrupting for possible data loss.

- **Make all feedback accessible**: several channels (colour, text, sound, haptics) so it reaches people who silence the device, look away or use a screen reader.
- **Integrate status feedback into the interface, near what it describes**, so people need not act or leave context.
- **Use alerts for critical, ideally actionable, information**; too many alerts lose their effect.
- **Warn before a task that can cause unexpected, irreversible data loss**; don't warn when the loss is the expected result (deleting a file).
- **Confirm completion of significant actions when it makes sense**; reserve it for important ones, since people expect success and need to hear only of failure.
- **Show when a command can't be carried out and help people understand why** (Maps: cannot route from and to the same place).
- watchOS: avoid indeterminate loaders; notify on completion instead. Others: none.

## Material 3

### Text fields: guidelines (https://m3.material.io/components/text-fields/guidelines)

Layout of the page: Usage, Choosing text fields (with a do/don't pair), Anatomy (numbered parts for filled and outlined), Containers, Label text, Adjacent label, Required text indicator, Input text, Prefix and suffix, Supporting text and counter, Error text (do, don't, caution), Error icon, Icons and images, Read-only fields, Adaptive design (don't figure), Density. The text ends at Density; later sections may be missing.

What bears on a form (see text-field.md for the rest of this page):
- Use text fields to enter contact or payment information and the like. Figure: a contact form of outlined fields.
- Outlined fields have less emphasis than filled; in forms with many fields their lower emphasis simplifies the layout.
- **Use one variant per region; don't mix filled and outlined in the same form.** Do: separate variants by region (a filled form, a dialog with outlined). Don't: mix them next to each other in one form.
- **Every field has a label**, aligned with the input, always visible, short, never truncated and never on several lines (two don't figures).
- **An adjacent label may replace the field's own label**; align it to the field's leading edge. Figure: a form with labels outside and above the fields.
- **Required fields**: an asterisk next to the label, explained either in supporting text or in one note at the start of the form; mark all required fields; if required text has a colour, give the asterisk the same colour. Figure: asterisk with "required" supporting text.
- Single-line fields don't suit long responses; use a text area (fixed height, scrolls) on the web for long answers.
- **Supporting text** says more about the field, such as how it will be used; ideally one line; always visible or visible on focus. A character or word counter when there is a limit.
- **Error text replaces supporting text** so the layout does not jump. One possible error: say how to avoid it; several possible: describe how to avoid the most likely. Do: swap supporting text for error text. Don't: add error text as well as supporting text. Caution: long errors may wrap; leave enough space between fields that a two-line error does not push content.
- **Show an error icon in the error state**: a second indicator for people with low vision and for colour-blind people.
- Valid or error icons make error states clear without colour.
- Read-only fields look like normal fields and are clearly labelled read-only.
- Adaptive: set minimum and maximum widths and margins; full width only on compact screens; on larger ones bound fields by flexible margins or containers. Don't: fields across the full width of a large screen.
- Density: dense fields help scan large amounts of information (figure: dense event form). **Don't apply density by default**: it drops targets below 48×48 CSS px; offer a denser layout as an option and keep the control that reverts it at 48×48 px or more.

### Text fields: accessibility (https://m3.material.io/components/text-fields/accessibility)

Layout of the page: Use cases, Interaction and style (do/don't on contrast), Keyboard navigation (table), Labelling elements (figures each showing the label and role read aloud).

What bears on a form (see text-field.md for the rest of this page):
- Use cases: people can reach and activate a field with assistive technology, enter information, receive and understand supporting text and error messages, and reach interactive icons.
- Colour and stroke changes give visual cues for state; containers create contrast with surrounding content; the outline has at least 3:1 contrast with the background (do and don't).
- Keyboard: Tab moves focus to the next non-disabled field.
- The accessible name of a field is its visible label (figure: "Email", role textbox); assistive tech reads the label then the role.
- Interactive trailing icons get names that say their function ("Show password", "Hide password", role button); a non-acting error icon is named "Error".
- Prefix and suffix get their own names (the currency name for "€", "At gmail dot com").
- **On error, the error message gets the alert role and is part of the field's label**; with both supporting and error text, supporting text is read first, then the error. Figure: "Not a valid ZIP code", role alert.
- A counter is named as "Character count, 5/20".
- Supporting text is used as its own accessible label (figure: "Please use the company email address").
- **A required field's accessible name includes the asterisk** (figure: "Username*", textbox).

## Where they agree

- Every field has a visible label; placeholder or hint text never replaces it.
- Errors are found and shown early, at the field, and say how to fix the problem.
- Keyboard focus moves through the fields in a logical order with Tab.
- Feedback is never carried by one channel alone (Apple: colour, text, sound; Material: error icon as well as colour).

## Where they differ

- When to validate: Apple validates as soon as values are entered, timed to the field (email on leaving the field, password before leaving it), and disables Continue until required data is in; Material's pages say nothing on timing. This system follows Apple for timing per field, but keeps the submit button enabled and lists what is missing in the error summary, because a disabled button cannot say why.
- Required fields: Material marks required fields with an asterisk and a note at the form's start; Apple's pages are silent. Adopted from Material.
- Label punctuation: Apple's combo box uses title case and a trailing colon; this system follows its writing rules (sentence case, no colon). The difference is wording, owned by writing.
- Target size: Material asks for 48×48 px targets unless the person chooses density; Apple's pages give no size. This system follows its own 28 px minimum and 32 px controls (interaction and layout), at 1440 desktop.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Entering data (https://developer.apple.com/design/human-interface-guidelines/entering-data)

Best practices:

- **Get information from the system whenever possible.** → 01, 43
- **Be clear about the data you need.** → 03, 23
- **Use a secure text-entry field when appropriate.** → 05
- **Never prepopulate a password field.** → 06
- **When possible, offer choices instead of requiring text entry.** → 07
- **As much as possible, let people provide data by dragging and dropping it or by pasting it.** → 02
- **Dynamically validate field values.** → 08
- **When data entry is necessary, make sure people understand that they must provide the required data before they can proceed.** → 10

Platform considerations > macOS:

- **Consider using an expansion tooltip to show the full version of clipped or truncated text in a field.** → 11

### Text fields (https://developer.apple.com/design/human-interface-guidelines/text-fields)

Best practices:

- **Use a text field to request a small amount of information, such as a name or an email address.** → 12
- **Show a hint in a text field to help communicate its purpose.** → 03
- **Use secure text fields to hide private data.** → 05
- **To the extent possible, match the size of a text field to the quantity of anticipated text.** → 14
- **Evenly space multiple text fields.** → 15
- **Ensure that tabbing between multiple fields flows as people expect.** → 18
- **Validate fields when it makes sense.** → 19
- **Use a number formatter to help with numeric data.** → 09
- **Adjust line breaks according to the needs of the field.** → 86
- **Consider using an expansion tooltip to show the full version of clipped or truncated text.** → 11
- **In iOS, iPadOS, tvOS, and visionOS apps, show the appropriate keyboard type.** → 85
- **Minimize text entry in your tvOS and watchOS apps.** → 85

Platform considerations > iOS, iPadOS:

- **Display a Clear button in the trailing end of a text field to help people erase their input.** → 85
- **Use images and buttons to provide clarity and functionality in text fields.** → 85

Platform considerations > macOS:

- **Consider using a combo box if you need to pair text input with a list of choices.** → 21

Platform considerations > watchOS:

- **Present a text field only when necessary.** → 85

### Combo boxes (https://developer.apple.com/design/human-interface-guidelines/combo-boxes)

Best practices:

- **Populate the field with a meaningful default value from the list.** → 22
- **Use an introductory label to let people know what types of items to expect.** → 23
- **Provide relevant choices.** → 25
- **Make sure list items aren’t wider than the text field.** → 26

### Pickers (https://developer.apple.com/design/human-interface-guidelines/pickers)

Best practices:

- **Consider using a picker to offer medium-to-long lists of items.** → 27
- **Use predictable and logically ordered values.** → 28
- **Avoid switching views to show a picker.** → 29
- **Consider providing less granularity when specifying minutes in a date picker.** → 30

Platform considerations > iOS, iPadOS:

- **Use a compact date picker when space is constrained.** → 32

Platform considerations > macOS:

- **Choose a date picker style that suits your app.** → 31

### Steppers (https://developer.apple.com/design/human-interface-guidelines/steppers)

Best practices:

- **Make the value that a stepper affects obvious.** → 33
- **Consider pairing a stepper with a text field when large value changes are likely.** → 34

Platform considerations > macOS:

- **For large value ranges, consider supporting Shift-click to change the value quickly.** → 35

### Token fields (https://developer.apple.com/design/human-interface-guidelines/token-fields)

Best practices:

- **Add value with a context menu.** → 38
- **Consider providing additional ways to convert text into tokens.** → 37
- **Consider customizing the delay the system uses before showing suggested tokens.** → 39

### Settings (https://developer.apple.com/design/human-interface-guidelines/settings)

Best practices:

- **Aim to provide default settings that give the best experience to the largest number of people.** → 40
- **Minimize the number of settings you offer.** → 41
- **Make settings available in ways people expect.** → 42
- **Avoid using settings to ask for setup information you can get in other ways.** → 43
- **Respect people’s systemwide settings and avoid including redundant versions of them in your custom settings area.** → 44

General settings:

- **Put general, infrequently changed settings in your custom settings area.** → 45

Task-specific options:

- **When possible, prefer letting people modify task-specific options without going to your settings area.** → 46

System settings:

- **Add only the most rarely changed options to the system-provided Settings app.** → 87

Platform considerations > macOS:

- **Include a settings item in the App menu.** → 47
- **Dim a settings window’s minimize and maximize buttons.** → 51
- **In your settings window, use a noncustomizable toolbar that remains visible and always indicates the active toolbar button.** → 48
- **Update the window’s title to reflect the currently visible pane.** → 49
- **Restore the most recently viewed pane.** → 50

### Text fields: accessibility (https://m3.material.io/components/text-fields/accessibility)

- Do: Make sure the container outline has a minimum contrast of 3:1 to the background → 76
- Don't: Don't choose colors that won't pass Material's minimum contrast of 3:1 → 76

### Text fields: guidelines (https://m3.material.io/components/text-fields/guidelines)

- Do: When using both variants of text fields in a UI, separate them by region → 88
- Don't: When using both variants of text fields, don't use both next to each other or within the same form → 59
- Don't: Label text shouldn’t take up multiple lines → 60
- Do: Swap supporting text with error text → 67
- Don't: Don't add error text in addition to supporting text, as their appearance will shift content → 67
- Caution: Long errors can wrap to multiple lines if there isn't enough space to clearly describe the error. In this case, ensure padding between text fields is sufficient to prevent multi-lined errors from bumping layout content. → 69
- Don't: Don’t use fixed text field margins on large devices. Text fields shouldn’t span the full width of a large screen. → 72

## Page sections

Source page format: Apple's entering data, text field, combo box, picker, stepper, token field, settings and feedback pages each open with an abstract (and usually a sketch), then best practices with bold lead sentences, sometimes topic sections (general settings, task-specific options), and platform considerations per platform, macOS in full. Material has no form page; its text field guidelines tab holds usage, a numbered anatomy figure (10 parts filled, 9 outlined), sections on labels, required indicator, supporting and error text with do, don't and caution figures, adaptive design and density, and its accessibility tab holds use cases, contrast do/don't, a keyboard table and labelling figures that show the name and role read aloud. The guide page copies Material's order (usage, anatomy with numbered parts, layout and behaviour, best practices, do and don't, specs, accessibility with a keyboard table) and takes its rules from Apple's best practices.

| Guide section | Rows |
|---|---|
| Usage | 01, 07, 12, 21, 27, 40-46 |
| Anatomy | 13, 16, 23, 60-62, 65, 67, 83, 84 |
| Variants | 27, 31, 36, 47-50, 51 |
| States | 67, 70, 71 |
| Behaviour | 08, 10, 19, 29, 30, 35, 37, 39, 42, 50, 53, 56-58, 83 |
| Best practices | 01-07, 09, 11, 13-17, 20-26, 28, 33, 34, 38, 40, 41, 43-46, 52, 54, 55, 59, 63, 64, 66, 68, 69, 72, 86, 88 |
| Do and don't | 08, 13, 14, 16, 59, 62, 67, 68, 70, 83 |
| Specs | 14, 15, 17, 65, 69, 72-74, 76 |
| Accessibility | 18, 52, 75-82 |
| Left out | 32, 85, 87 |

### Anatomy

1. **Error summary**: shown after a failed submit, above the first field; lists each error as a link to its field and takes focus. Source: this system's meaning of a form; Apple's feedback, "Show people when a command can't be carried out and help them understand why".
2. **Label**: above its field, one line, always visible, its left edge aligned with the field's. Source: Material's text field anatomy part 4 (label text) and "Adjacent label"; Apple's "Be clear about the data you need".
3. **Required or optional marker**: "(optional)" after the label when most fields are required, otherwise an asterisk explained once at the top; in the label's colour and part of the accessible name. Source: Material's "Required text indicator" and accessibility "Username*". Not drawn yet.
4. **Field**: sized to the answer it expects, marked when its value is wrong. Source: Material's part 1 (container); Apple's "Match the size of a text field to the quantity of anticipated text".
5. **Help text, optional**: one line under the field on what the value is used for. Source: Material's part 9 (supporting text).
6. **Error message**: takes the help text's place, with icon, word and colour, saying what is wrong and what to enter. Source: Material's "Error text" and "Error icon".
7. **Actions**: at the end of the form, the primary button last with Cancel beside it. Source: this system's meaning; Apple's entering data, the Next or Continue button after the fields.

### Do and don't

1. **Do:** a label above each field, with a format example as placeholder. **Don't:** placeholder text as the only label, gone once someone types. Source: Apple's text fields, "Show a hint... include a separate label"; rows 13, 60.
2. **Do:** fields in one column, a short field for a short answer. **Don't:** fields scattered in two columns, all at full width. Source: Apple's "Stack multiple text fields vertically", "Match the size"; Material's don't on fields across a large screen; rows 14, 16, 72.
3. **Do:** the error replaces the help text in the same slot. **Don't:** the error added under the help text, pushing the fields below down. Source: Material's do/don't "Swap supporting text with error text"; row 67.
4. **Do:** the error shown with an icon, the word "Error" and colour, saying how to fix it: "Enter a number of agents from 1 to 8." **Don't:** a red border alone, or "Invalid input". Source: Material's "Error icon"; Apple's feedback "Make sure all feedback is accessible"; rows 68, 70.
5. **Do:** one field style throughout the form. **Don't:** two field styles mixed in one form. Source: Material's do/don't on mixing filled and outlined; row 59.
6. **Do:** after a failed submit, a summary at the top whose links jump to each field. **Don't:** errors only at the fields, out of view below the fold. Source: Apple's feedback, "Show people when a command can't be carried out"; rows 58, 83.
7. **Caution:** "(optional)" on the two optional fields is better than asterisks on eight required ones. Source: Material's required indicator; row 62.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| form-01 | Ask only for what cannot be read from the system or earlier data | adopt | Prefill the project from the current window; never ask for what mike already knows | form |
| form-02 | Accept every input method: typing, choosing, pasting and dropping | adopt | Fields accept paste; file fields accept a drop | form |
| form-03 | Say clearly what each field needs, with a label and, where useful, a hint | adopt | Label above, hint below the field | form |
| form-04 | Prefill reasonable defaults to cut decisions | adopt | Fields start on the most likely value, e.g. 4 agents | form |
| form-05 | Obscure sensitive input such as tokens and passwords | adopt | Secret fields mask characters with a Show toggle | text-field |
| form-06 | Never prefill a password or secret | adopt | Secret fields always start empty | form |
| form-07 | Offer a choice instead of typing where the values are known | adopt | Known values use select, radio or checkbox | form |
| form-08 | Validate each value as soon as it is entered and say so at once | adapt | Check when focus leaves the field; on submit, check all and show the summary | form |
| form-09 | Constrain numeric fields to numbers and format them | adopt | Number fields accept digits only and show their unit | text-field |
| form-10 | Make clear required data must be given before going on | adapt | The action stays enabled; pressing it with gaps shows the summary listing each missing field. Apple disables Continue instead | form |
| form-11 | Show the full value of a truncated field in a tooltip on hover | adopt | Truncated values show an expansion tooltip; see tooltip | tooltip |
| form-12 | Use a single-line field for short values and a text area for long ones | adopt | Descriptions and notes use a text area | text-field |
| form-13 | Keep a visible label; don't rely on placeholder text, which vanishes on typing | adopt | Every field has a label; placeholders only show a format | form |
| form-14 | Size each field to the amount of text expected | adopt | Short fields (a count, a port) are narrower than the column | form |
| form-15 | Space fields evenly so each clearly belongs to its label | adopt | Label-to-field and field-to-field gaps from spacing | spacing |
| form-16 | Stack fields vertically in one column | adopt | Fields in one column, label above field | form |
| form-17 | Use consistent widths; related short fields may share a row at one width | adopt | Fields fill the column; a pair such as start and end time may share a row | form |
| form-18 | Tab moves through the fields in the visual order | adopt | DOM order matches the visual order; see accessibility | accessibility |
| form-19 | Time validation to the field: format checks on leaving it, rules such as a unique name before leaving it | adopt | A name already in use is flagged as it is typed; an email when focus leaves | form |
| form-20 | Don't assume number and date presentation; follow the locale | adopt | Numbers and dates follow the writing rules | writing |
| form-21 | Pair typing with a list of choices in a combo box | adopt | Suggestions for fields that allow a custom value; see select | select |
| form-22 | Give a combo box a meaningful default from its list | adopt | Defaults to the most used value | select |
| form-23 | Label each control so people know what to expect | adopt | Every control has a label | form |
| form-24 | Title-case labels ending in a colon | adapt | Labels are sentence case with no colon; see writing | writing |
| form-25 | Offer the most likely values in a list | adopt | Lists lead with the likely values | select |
| form-26 | Keep list items no wider than their field | adopt | Option text fits the field width | select |
| form-27 | Use a list control for medium-to-long lists, a menu for short ones, a table for very large sets | adopt | Under 5 options: radio; 5 to 15: select; more: a searchable list | form |
| form-28 | Order choices predictably (alphabetical, numeric, by time) | adopt | Options are sorted | select |
| form-29 | Show a picker in place, near its field, not in another view | adopt | Pickers open as a popover under the field | popover-dialog |
| form-30 | Offer coarser steps (e.g. 15 minutes) where precision is not needed | adopt | Time fields step by 15 minutes where minutes don't matter | form |
| form-31 | Use a textual date field when space is short and dates are specific, a calendar for browsing or ranges | adopt | Typed date field with a calendar popover for ranges | form |
| form-32 | Touch-style date wheels and compact date buttons | leave | outside the desktop-only scope; phone pickers | form |
| form-33 | Make obvious which value a stepper changes, with the value shown beside it | adopt | Stepper buttons sit inside the number field | text-field |
| form-34 | Pair a stepper with a typed field when large changes are likely | adopt | Number fields take typing and arrow keys | text-field |
| form-35 | Shift-click (and Shift+Arrow) changes the value by 10 steps | adopt | Shift multiplies the step by 10 | text-field |
| form-36 | Turn entries into tokens that can be selected, reordered and removed | adopt | Multi-value fields (agents, labels) make tokens | form |
| form-37 | Comma and Enter both turn text into a token | adopt | Comma or Enter makes a token | form |
| form-38 | Give tokens a context menu with actions on them | adopt | Right-click a token for Edit and Remove | menu |
| form-39 | Delay suggestions so they don't distract while typing | adopt | Suggestions after a short pause; durations live in motion | motion |
| form-40 | Choose defaults that suit most people so few need changing | adopt | Settings forms open with working defaults | form |
| form-41 | Offer as few settings as possible | adopt | One form per settings area, grouped | form |
| form-42 | Open settings the expected way: Ctrl+Comma | adopt | Ctrl+, opens settings | form |
| form-43 | Don't ask for what can be detected | adopt | Detected values are shown, not asked | form |
| form-44 | Don't duplicate system-wide settings | adopt | No in-app copies of system options such as reduced motion | form |
| form-45 | Keep general, rarely changed settings in the settings area | adopt | Settings page holds general options | form |
| form-46 | Put task options (show, hide, sort, filter) where the task is, not in settings | adopt | Filters sit next to their list | form |
| form-47 | Put the settings entry in the app menu, not a toolbar button | adapt | The settings entry is in the top bar's account menu, not a standalone toolbar button | top-bar |
| form-48 | Group related settings into panes with a navigation that always shows the active one | adopt | Settings groups in the nav bar, the current one marked | nav-bar |
| form-49 | Title the window or page after the visible group | adopt | Page title names the group, e.g. "Settings: fleets" | page-header |
| form-50 | Reopen the last viewed settings group | adopt | Settings opens on the group last used | form |
| form-51 | Dim minimise and maximise on a settings window | adapt | Settings open as a page in the main area, or in a dialog whose only window action is Close; the window's own buttons belong to the operating system | form |
| form-52 | Make feedback reach people in more than one way | adopt | Errors are icon, word and colour plus a screen reader announcement | status-label |
| form-53 | Match the feedback's weight to its importance | adopt | Field errors inline, summary on submit, alert dialog only for data loss | form |
| form-54 | Show status near what it describes | adopt | Each error sits under its field | form |
| form-55 | Use alerts only for critical, actionable information | adopt | See popover-dialog | popover-dialog |
| form-56 | Warn before unexpected, irreversible data loss; not for an expected result | adopt | Cancel on a changed form asks to discard; saving does not ask | form |
| form-57 | Confirm completion of significant actions only | adopt | A toast after creating a fleet; none after a routine save | messages |
| form-58 | When an action can't run, say so and why | adopt | The error summary says what stops the action and links each field | form |
| form-59 | Use one field style throughout a form | adopt | One field style in every form | text-field |
| form-60 | Every field has a short, always visible label, never truncated or wrapped | adopt | Labels are one line | form |
| form-61 | Place a label outside the field aligned to its leading edge | adopt | Label above the field, left edges aligned | form |
| form-62 | Mark required fields with an asterisk and explain it once at the start of the form | adapt | Mark the minority instead: when most fields are required, mark the optional ones "(optional)"; otherwise an asterisk with a note at the top. Material always uses the asterisk | form |
| form-63 | Mark every required (or optional) field, not just some | adopt | All marked by the same rule | form |
| form-64 | Give the asterisk the same colour as its label text | adopt | Marker in label colour, never in status colour | form |
| form-65 | Use supporting text to say how a value is used, ideally one line | adopt | Hint under the field, one line | form |
| form-66 | Show a counter when a field has a limit | adopt | "12/80 characters" under the field | text-field |
| form-67 | Error text replaces the hint so the layout does not jump | adapt | The error replaces the hint in the same slot; the slot keeps room for two lines so nothing moves | form |
| form-68 | An error says how to fix it; with several possible, the most likely | adopt | "Enter a number of agents from 1 to 8." | writing |
| form-69 | Leave room so a wrapped error does not push other content | adopt | Field gap holds a two-line error | form |
| form-70 | Show an error icon as well as colour | adopt | Error is icon, word and colour | status-label |
| form-71 | Mark read-only fields clearly as read-only | adopt | Read-only fields show the value as text with the label | text-field |
| form-72 | Bound fields by margins or a container; don't stretch them across a wide screen | adopt | The form column is at most --measure wide | layout |
| form-73 | Don't apply density by default; offer it as a choice | adapt | Forms use the comfortable density; compact is a user choice | layout |
| form-74 | Keep targets 48×48 px | adapt | Targets at least 28 px, controls 32 px, at 1440 desktop; see interaction | interaction |
| form-75 | Each field is reachable and operable with assistive technology | adopt | Native inputs with labels | accessibility |
| form-76 | Outline of a field has at least 3:1 contrast with its background | adopt | Field border token passes 3:1 | colour |
| form-77 | Tab moves to the next enabled field | adopt | Disabled fields are skipped | accessibility |
| form-78 | A field's accessible name is its visible label | adopt | `<label for>` on every field | accessibility |
| form-79 | Icon buttons in a field are named by their function | adopt | "Show token", "Hide token" | icons |
| form-80 | The hint is linked to its field and read after the label | adopt | aria-describedby on the hint | form |
| form-81 | A field error is announced and linked to its field, read after the hint | adopt | aria-invalid, the error in aria-describedby; the summary is announced as an alert on submit | form |
| form-82 | The required marker is part of the accessible name | adopt | The name includes "required" or "optional" | form |
| form-83 | On a failed submit, show a summary at the top listing each error as a link to its field, and move focus to it | adopt | Error summary (c-errsum) above the first field; system meaning, consistent with "show where and why" above | form |
| form-84 | Put the action at the end of the form, primary last, with Cancel beside it | adopt | Actions at the end; primary rule owned by button | button |
| form-85 | Show the right keyboard, a Clear button, or less typing on touch, TV and watch devices | leave | outside the desktop-only scope; iOS, iPadOS, tvOS, visionOS and watchOS text field guidance | form |
| form-86 | Adjust line breaks to the field: Enter ends a single-line field, a text area takes a line break | adopt | Enter submits or moves on in a single-line field; in a text area Enter inserts a line break | text-field |
| form-87 | Put only the most rarely changed options in the system-provided Settings app | leave | outside the desktop-only scope; the system Settings app that iOS and iPadOS apps add to | form |
| form-88 | When two field styles are needed, keep them in separate regions, never side by side | adopt | The system has one field style, so none are mixed; see form-59 | text-field |

---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: text-field
title: Text field
sources:
  apple:
    - title: Text fields
      url: https://developer.apple.com/design/human-interface-guidelines/text-fields
    - title: Search fields
      url: https://developer.apple.com/design/human-interface-guidelines/search-fields
    - title: Token fields
      url: https://developer.apple.com/design/human-interface-guidelines/token-fields
    - title: Combo boxes
      url: https://developer.apple.com/design/human-interface-guidelines/combo-boxes
    - title: Entering data
      url: https://developer.apple.com/design/human-interface-guidelines/entering-data
    - title: Searching
      url: https://developer.apple.com/design/human-interface-guidelines/searching
  material:
    - title: Text fields – overview
      url: https://m3.material.io/components/text-fields/overview
    - title: Text fields – specs
      url: https://m3.material.io/components/text-fields/specs
    - title: Text fields – guidelines
      url: https://m3.material.io/components/text-fields/guidelines
    - title: Text fields – accessibility
      url: https://m3.material.io/components/text-fields/accessibility
    - title: Search – overview
      url: https://m3.material.io/components/search/overview
    - title: Search – specs
      url: https://m3.material.io/components/search/specs
    - title: Search – guidelines
      url: https://m3.material.io/components/search/guidelines
    - title: Search – accessibility
      url: https://m3.material.io/components/search/accessibility
    - title: Chips – overview (input chips)
      url: https://m3.material.io/components/chips/overview
    - title: Chips – specs (input chip)
      url: https://m3.material.io/components/chips/specs
    - title: Chips – guidelines (input chips)
      url: https://m3.material.io/components/chips/guidelines
    - title: Chips – accessibility
      url: https://m3.material.io/components/chips/accessibility
    - title: Filled text field tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-text-field.scss
    - title: Outlined text field tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-text-field.scss
    - title: Search bar tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-search-bar.scss
    - title: Input chip tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-input-chip.scss
---

# Text field: reference notes

The text field is the system's keyboard entry control: a bordered container with a label above it, optional help text
or an error below it, and optional icons, prefix or suffix inside. This note also covers its three relatives, which the
guide page lists as variants or should list: the multi-line field (text area), the search field, and the token field
(the chip-in-a-field pattern). Apple's Text fields, Search fields, Token fields, Combo boxes, Entering data and
Searching pages map onto it, as do Material's Text fields, Search and the input-chip parts of Chips. Inline edit (a
value that turns into a field on click) is covered by neither source; the page keeps its current behaviour.

## Apple

### Usage

- A text field is a rectangular area in which people enter or edit small, specific pieces of text (a name, an email
  address). For larger amounts of text use a text view.
- Always use a secure text field for sensitive data such as a password.
- A search field is an editable text field with a Search icon, a Clear button and placeholder text, where people enter
  what they are searching for. People expect a search field to search within an app. It may use a scope bar and tokens
  to narrow the search.
- A token field is a text field that converts text into tokens that are easy to select and manipulate (Mail's address
  fields). Tokens can also represent search terms.
- A combo box combines a text field with a pull-down button: people type a custom value or choose from a list.
- Entering data: get information from the system whenever possible; offer choices in place of typing where possible;
  let people paste or drag and drop.
- Searching: if search is important give it a primary position; aim to make content searchable from a single place.

### Anatomy

- Text field: the field, placeholder text, a separate introductory label, an optional expansion tooltip. (iOS and iPadOS:
  a Clear button at the trailing end; images or buttons at either end.)
- Search field: Search icon, placeholder text, Clear button; optional scope bar and tokens.
- Token field: text, tokens (each can carry a context menu), optional list of suggestions.
- Combo box: introductory label, text field, pull-down button, list of values.
- Secure field: each typed character is shown as a small filled circle.

### Variants and styles

- Text field; secure text field; number-formatted field (decimal places, percentage, currency); search field (with scope
  bar and tokens); token field (macOS); combo box (macOS).
- Line handling: by default text beyond the field's bounds is clipped. A field can instead wrap at character or word
  level, or truncate with an ellipsis at the beginning, middle or end.
- Search placement variants (iOS: tab, toolbar, inline; iPadOS and macOS: trailing side of the toolbar, top of the
  sidebar, an item in the sidebar or tab bar). Search tab styles in iOS: standard tab, button appearance.

### States

- The page names one state in text: placeholder text shows only when the field has no other text and disappears when
  typing starts.
- Search field: before a search starts it can show recent searches; while typing it can show predictive suggestions.
- Token field: suggestions appear immediately by default, after a delay if configured.
- Apple gives no hover, focus, error or disabled look for fields.

### Behaviour

- Tabbing between fields must move focus in a logical sequence; the system does this automatically.
- Validation timing: an email address is best validated when people switch to another field; a user name or password
  must be validated before people switch to another field. Entering data: verify values as soon as people enter them and
  give feedback as soon as a problem is detected.
- A number formatter configures a field to accept only numeric values and to show the value in a specific way. Do not
  assume the presentation: formatting varies with locale.
- Expansion tooltip: shows the full version of clipped or truncated text when the pointer rests over the field.
- Search: start searching as soon as the person types, so results refine as the text gets more specific. Suggestions
  (recent searches before typing, predictive ones while typing) help people search faster.
- Token field: text becomes a token when the person types a comma by default; other triggers (such as Return) can be
  added. Tokens can be selected, dragged to reorder or moved into another field, and edited through a context menu.
- Combo box: a custom value is not added to the list. Choose a meaningful default from the list.
- Dedicated search area: consider focusing the field immediately when the person navigates to it (not on iPad when only
  a virtual keyboard is available).
- Required data: if a Next or Continue button follows a set of fields, make it available only after the required data is
  entered.

### Best practices

Text fields:

- **Use a text field to request a small amount of information, such as a name or an email address.** For larger text use
  a text view.
- **Show a hint in a text field to help communicate its purpose.** Placeholder text such as "Email" or "Password" shows
  when the field has no text. Because it disappears when people start typing, also include a separate label describing
  the field.
- **Use secure text fields to hide private data.** Always, when asking for something sensitive such as a password.
- **To the extent possible, match the size of a text field to the quantity of anticipated text.** The size helps people
  gauge how much to provide.
- **Evenly space multiple text fields.** Leave enough space so people can see which field belongs with each
  introductory label. Stack fields vertically when possible and use consistent widths (first and last name one width,
  address and city another).
- **Ensure that tabbing between multiple fields flows as people expect.**
- **Validate fields when it makes sense.** If the only legitimate value is a string of digits, alert people who enter
  other characters. When: email, when people switch to another field; user name or password, before they switch.
- **Use a number formatter to help with numeric data.** It accepts only numeric values and can display decimal places,
  a percentage or currency. Do not assume presentation: it varies with locale.
- **Adjust line breaks according to the needs of the field.** Default clip; or wrap at character or word; or truncate
  with an ellipsis at the beginning, middle or end.
- **Consider using an expansion tooltip to show the full version of clipped or truncated text.** It behaves like a
  regular tooltip and appears when the pointer is over the field.
- **In iOS, iPadOS, tvOS and visionOS apps, show the appropriate keyboard type** (numbers, URLs) for the content.
- **Minimize text entry in your tvOS and watchOS apps.**

Entering data:

- **Get information from the system whenever possible.** Do not ask for what you can gather from settings or by getting
  permission (location, calendar).
- **Be clear about the data you need.** A prompt in the field ("username@company.com") or an introductory label
  ("Email"). Prefill reasonable default values to minimise decisions and speed entry.
- **Use a secure text-entry field when appropriate.** It obscures input, typically with a small filled circle per
  character.
- **Never prepopulate a password field.** Ask people to enter their password or use biometric or keychain
  authentication.
- **When possible, offer choices instead of requiring text entry.** A picker, menu or other selection component is
  usually easier than typing.
- **As much as possible, let people provide data by dragging and dropping it or by pasting it.**
- **Dynamically validate field values.** People get frustrated going back to fix mistakes after a lengthy form. Verify
  as soon as values are entered and give feedback as soon as a problem is detected. For numeric data use a number
  formatter.
- **When data entry is necessary, make sure people understand they must provide the required data before they can
  proceed.** A Next or Continue button is available only after the required data is entered.

Search fields and Searching:

- **Use placeholder text to help people know what they can search for.** It reinforces the scope or educates people
  about the content search covers.
- **If possible, start search immediately when a person types.**
- **Consider showing suggested search terms.** Recent searches before search begins, predictive suggestions as a person
  types.
- **Simplify search results.** Most relevant first; consider categorising.
- **Consider letting people filter search results.** For example a scope bar in the results area.
- **Use a scope bar to filter among clearly defined search categories.** It helps move from a broader to a narrower
  scope.
- **Default to a broader scope and let people refine it as they need.**
- **Use tokens to filter by common search terms or items.** A token encapsulates a term so people can select and edit it
  as one item. **Consider pairing tokens with search suggestions** so people learn which tokens exist.
- **If search is important, give it a primary position in your app or view.**
- **Aim to make your app's content searchable through a single location.** A local search is still useful in clearly
  distinct sections (it acts as a filter on the current view).
- **Clearly display the current scope of a search.** Descriptive placeholder text, a scope bar or a title.
- **Provide suggestions to make searching easier.** Recent searches before typing, predictive suggestions while typing.
- **Take privacy into consideration before displaying search history.** People may not want it visible to others; if you
  show history, let them clear it.
- Systemwide search (Spotlight indexing, metadata, file importers, Quick Look generators, system open and save views):
  these are app-integration guidance for Apple platforms; one line is enough.

Token fields:

- **Add value with a context menu.** A context menu with extra options or information about a token.
- **Consider providing additional ways to convert text into tokens.** By default a comma; add shortcuts such as Return.
- **Consider customizing the delay the system uses before showing suggested tokens.** Suggestions that appear too
  quickly may distract people while typing; by default they appear immediately.

Combo boxes:

- **Populate the field with a meaningful default value from the list.** The field can be empty, but a default that refers
  to the hidden choices is best; it need not be the first item.
- **Use an introductory label to let people know what types of items to expect.** Title-style capitalisation, ending in
  a colon (Apple's style; this system uses sentence case, see the table).
- **Provide relevant choices.** People like to type a custom value and to pick from the likely choices.
- **Make sure list items aren't wider than the text field**; a wide item may be truncated and is hard to read.

### Do and don't

- Do: label a field with text that stays after typing; placeholder as hint. Don't: use the placeholder as the only
  description.
- Do: a secure field for passwords. Don't: prepopulate a password field.
- Do: validate an email when focus leaves the field; check a user name or password before the person moves on. Don't:
  make people go back and fix mistakes after a long form.
- Do: size a field to the expected input; stack fields with equal widths. Do: offer choices, paste and drop. Don't: ask
  for what the system already knows.
- Do: show recent searches and suggestions; show the current search scope. Don't: show search history where others may
  see it without a way to clear it.

### Measurements

- Apple gives no heights, paddings or widths for text, search, token or combo fields.
- Tooltip text for truncated values: see the tooltip note (60 to 75 characters).
- Tip cadence in the searching and help pages does not apply to fields.

### Accessibility

- Apple's field pages give no screen-reader text. Points that bear on access: a separate label (not only placeholder);
  logical tab order; secure fields; expansion tooltip for clipped text; dynamic validation feedback as soon as a
  problem is found; required data made clear before the person proceeds.
- Search: the search icon, placeholder, scope bar or title tell people what is being searched.

### macOS

- Consider a combo box when text input is paired with a list of choices.
- Consider an expansion tooltip for clipped or truncated text; it appears when the pointer rests on the field. Applies
  to iOS and iPadOS apps running on a Mac too.
- Token fields and combo boxes exist only in macOS (AppKit NSTokenField, NSComboBox).
- Search in iPadOS and macOS: put a search field at the trailing side of the toolbar for common uses (split-view apps,
  results shown in the detail view); put it at the top of the sidebar when it filters sidebar content or navigation
  (Settings); or make search an item in the sidebar or tab bar for a dedicated discovery area with suggestions,
  categories and recent searches. Keep the experience consistent across iPad and Mac. In a search field in a dedicated
  area, consider focusing it as soon as the person arrives. Account for window resizing when placing the field (it
  resizes fluidly with the window; in compact views place it where it is most useful, above the content list).

### Other platforms

- iOS and iPadOS: a Clear button at the trailing end; images and buttons at either end (leading end shows purpose,
  trailing end offers features such as Bookmarks); keyboard types; search as a tab (standard or button appearance), in
  a bottom or top toolbar, or inline above the list it searches.
- watchOS: present a text field only when necessary; prefer a list of options. Tapping the search field opens a
  full-screen text-input control; Cancel and Search return to the app.
- tvOS: a search screen is a keyboard screen with results below; provide popular and context-specific suggestions;
  minimise text entry.
- visionOS: the system shows entered secure data to the wearer but not to others (blurs it when streamed).
- Token fields and combo boxes are not supported on iOS, iPadOS, tvOS, visionOS or watchOS.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Text fields (https://developer.apple.com/design/human-interface-guidelines/text-fields)

*Best practices*

- **Use a text field to request a small amount of information, such as a name or an email address.** To let people input larger amounts of text, use a text view instead.
- **Show a hint in a text field to help communicate its purpose.** A text field can contain placeholder text — such as “Email” or “Password” — when there’s no other text in the field. Because placeholder text disappears when people start typing, it can also be useful to include a separate label describing the field to remind people of its purpose.
- **Use secure text fields to hide private data.** Always use a secure text field when your app asks for sensitive data, such as a password. For developer guidance, see SecureField.
- **To the extent possible, match the size of a text field to the quantity of anticipated text.** The size of a text field helps people visually gauge the amount of information to provide.
- **Evenly space multiple text fields.** If your layout includes multiple text fields, leave enough space between them so people can easily see which input field belongs with each introductory label. Stack multiple text fields vertically when possible, and use consistent widths to create a more organized layout. For example, the first and last name fields on an address form might be one width, while the address and city fields might be a different width.
- **Ensure that tabbing between multiple fields flows as people expect.** When tabbing between fields, move focus in a logical sequence. The system attempts to achieve this result automatically, so you won’t need to customize this too often.
- **Validate fields when it makes sense.** For example, if the only legitimate value for a field is a string of digits, your app needs to alert people if they’ve entered characters other than digits. The appropriate time to check the data depends on the context: when entering an email address, it’s best to validate when people switch to another field; when creating a user name or password, validation needs to happen before people switch to another field.
- **Use a number formatter to help with numeric data.** A number formatter automatically configures the text field to accept only numeric values. It can also display the value in a specific way, such as with a certain number of decimal places, as a percentage, or as currency. Don’t assume the actual presentation of data, however, as formatting can vary significantly based on people’s locale.
- **Adjust line breaks according to the needs of the field.** By default, the system clips any text extending beyond the bounds of a text field. Alternatively, you can set up a text field to wrap text to a new line at the character or word level, or to truncate (indicated by an ellipsis) at the beginning, middle, or end.
- **Consider using an expansion tooltip to show the full version of clipped or truncated text.** An expansion tooltip behaves like a regular tooltip and appears when someone places the pointer over the field.
- **In iOS, iPadOS, tvOS, and visionOS apps, show the appropriate keyboard type.** Several different keyboard types are available, each designed to facilitate a different type of input, such as numbers or URLs. To streamline data entry, display the keyboard that’s appropriate for the type of content people are entering. For guidance, see Virtual keyboards.
- **Minimize text entry in your tvOS and watchOS apps.** Entering long passages of text or filling out numerous text fields is time-consuming on Apple TV and Apple Watch. Minimize text input and consider gathering information more efficiently, such as with buttons.

*Platform considerations > macOS*

- **Consider using a combo box if you need to pair text input with a list of choices.** For related guidance, see Combo boxes.

#### Search fields (https://developer.apple.com/design/human-interface-guidelines/search-fields)

*Best practices*

- **Use placeholder text to help people know what they can search for.** Placeholder text can be helpful when you need to reinforce the scope of your search or to educate people about the type of content that search has access to.
- **If possible, start search immediately when a person types.** Searching while someone types makes the search experience feel more responsive because it provides results that are continuously refined as the text becomes more specific.
- **Consider showing suggested search terms.** For example, you can display recent searches before search begins, or predictive search suggestions as a person types. This can help someone search faster, even when the search itself doesn’t begin immediately.
- **Simplify search results.** Provide the most relevant search results first to minimize the need for someone to scroll to find what they’re looking for. In addition to prioritizing the most likely results, consider categorizing them to help people find what they want.
- **Consider letting people filter search results.** For example, you can include a scope bar in the search results content area to help people quickly and easily filter search results.

*Scope bars and tokens*

- **Use a scope bar to filter among clearly defined search categories.** A scope bar can help someone move from a broader scope to a narrower one. For example, in Mail on iPhone, a scope bar helps people move from searching their entire mailbox to just the specific mailbox they’re viewing. For developer guidance, see Scoping a search operation.
- **Default to a broader scope and let people refine it as they need.** A broader scope provides context for the full set of available results, which helps guide people in a useful direction when they choose to narrow the scope.
- **Use tokens to filter by common search terms or items.** When you define a token, the term it represents gains a visual treatment that encapsulates it, indicating that people can select and edit it as a single item. Tokens can clarify a search term, like filtering by a specific contact in Mail, or focus a search to a specific set of attributes, like filtering by photos in Messages. For the related macOS component, see Token fields.
- **Consider pairing tokens with search suggestions.** People may not know which tokens are available, so pairing them with search suggestions can help people learn how to use them.

#### Token fields (https://developer.apple.com/design/human-interface-guidelines/token-fields)

*Best practices*

- **Add value with a context menu.** People often benefit from a context menu with additional options or information about a token.
- **Consider providing additional ways to convert text into tokens.** By default, text people enter turns into a token whenever they type a comma. You can specify additional shortcuts, such as pressing Return, that also invoke this action.
- **Consider customizing the delay the system uses before showing suggested tokens.** By default, suggestions appear immediately. However, suggestions that appear too quickly may distract people while they’re typing. If your app suggests tokens, consider adjusting the delay to a comfortable level.

#### Combo boxes (https://developer.apple.com/design/human-interface-guidelines/combo-boxes)

*Best practices*

- **Populate the field with a meaningful default value from the list.** Although the field can be empty by default, it’s best when the default value refers to the hidden choices. The default value doesn’t have to be the first item in the list.
- **Use an introductory label to let people know what types of items to expect.** Generally, use title-style capitalization for labels and end them with a colon. For related guidance, see Labels.
- **Provide relevant choices.** People appreciate the ability to enter a custom value, as well as the convenience of choosing from a list of the most likely choices.
- **Make sure list items aren’t wider than the text field.** If an item is too wide, the text field might truncate it, which is hard for people to read.

#### Entering data (https://developer.apple.com/design/human-interface-guidelines/entering-data)

*Best practices*

- **Get information from the system whenever possible.** Don’t ask people to enter information that you can gather automatically — such as from settings — or by getting their permission, such as their location or calendar information.
- **Be clear about the data you need.** For example, you might display a prompt in a text field — like “username@company.com” — or provide an introductory label that describes the information, like “Email.” You can also prefill fields with reasonable default values, which can minimize decision making and speed data entry.
- **Use a secure text-entry field when appropriate.** If your app or game needs sensitive data, use a field that obscures people’s input as they enter it, typically by displaying a small filled circle symbol for each character. For developer guidance, see SecureField. In tvOS, you can also configure a digit entry view to obscure the numerals people enter (for developer guidance, see isSecureDigitEntry). When you use the system-provided text field in visionOS, the system shows the entered data to the wearer, but not to anyone else; for example, a secure text field automatically blurs when people use AirPlay to stream their content.
- **Never prepopulate a password field.** Always ask people to enter their password or use biometric or keychain authentication. For guidance, see Managing accounts.
- **When possible, offer choices instead of requiring text entry.** It’s usually easier and more efficient to choose from lists of options than to type information, even when a keyboard is conveniently available. When it makes sense, consider using a picker, menu, or other selection component to give people an easy way to provide the information you need.
- **As much as possible, let people provide data by dragging and dropping it or by pasting it.** Supporting these interactions can ease data entry and make your experience feel more integrated with the rest of the system.
- **Dynamically validate field values.** People can get frustrated when they have to go back and correct mistakes after filling out a lengthy form. When you verify values as soon as people enter them — and provide feedback as soon as you detect a problem — you give them the opportunity to correct errors right away. For numeric data in particular, consider using a number formatter, which automatically configures a text field to accept only numeric values. You can also configure a formatter to display the value in a specific way, such as with a certain number of decimal places, as a percentage, or as currency.
- **When data entry is necessary, make sure people understand that they must provide the required data before they can proceed.** For example, if you include a Next or Continue button after a set of text fields, make the button available only after people enter the data you require.

*Platform considerations > macOS*

- **Consider using an expansion tooltip to show the full version of clipped or truncated text in a field.** An *expansion tooltip* behaves like a regular tooltip, appearing when the pointer rests on top of a field. Apps running in macOS — including iOS and iPadOS apps running on a Mac — can use an expansion tooltip to help people view the complete data they entered when a text field is too small to display it. For guidance, see Offering help > macOS, visionOS.

#### Searching (https://developer.apple.com/design/human-interface-guidelines/searching)

*Best practices*

- **If search is important, give it a primary position in your app or view.** For example, in the Notes app, a search field is in the bottom toolbar alongside other important actions. In apps that use tab bars, like Photos and Apple TV, search is a dedicated tab.
- **Aim to make your app’s content searchable through a single location.** People appreciate having one clearly identified location they can use to find anything they’re looking for in your app. For apps with clearly distinct sections, it may still be useful to offer a local search. For example, search acts as a filter on the current view when searching your songs and albums in the iOS Music app.
- **Clearly display the current scope of a search.** Use a descriptive placeholder text, a scope bar, or a title to help reinforce what someone is currently searching. For example, in the Mail app there is always a clear reference to the mailbox someone is searching.
- **Provide suggestions to make searching easier.** When you display a personʼs recent searches before they start typing or offer predictive search suggestions while they’re typing, you can help people search faster and type less. For developer guidance, see searchSuggestions(_:).
- **Take privacy into consideration before displaying search history.** People might not appreciate having their search history appear where others might see it. If you do show search history, provide a way for people to clear it if they want.

*Systemwide search*

- **Make your app’s content searchable in Spotlight.** You can share content with Spotlight by making it indexable and specifying descriptive attributes known as *metadata*. Spotlight extracts, stores, and organizes this information to allow for fast, comprehensive searches.
- **Define metadata for custom file types you handle.** Supply a Spotlight File Importer plug-in that describes the types of metadata your file format contains. For developer guidance, see CSImportExtension.
- **Use Spotlight to offer advanced file-search capabilities within the context of your app.** For example, you might include a button that instantly initiates a Spotlight search based on the current selection. You might then display a custom view that presents the search results or a filtered subset of them.
- **Prefer using the system-provided open and save views.** The system-provided open and save views generally include a built-in search field that people can use to search and filter the entire system. For related guidance, see File management.
- **Implement a Quick Look generator if your app produces custom file types.** A Quick Look generator helps Spotlight and other apps show previews of your documents. For developer guidance, see Quick Look.

## Material

### Usage

- Use a text field when someone needs to enter text into a UI, such as contact or payment information. Text fields
  commonly appear in forms and dialogs.
- Two variants provide the same functionality; the choice can rest on style alone: filled (more visual emphasis, often
  in dialogs and short forms) and outlined (less emphasis, often in long forms where reduced emphasis simplifies the
  layout). Choose the one that suits the app's visual style, best accommodates the UI's goals and is most distinct from
  buttons and surrounding content.
- If both variants are used in a UI, use them consistently in different sections, never intermixed in one region or
  form.
- Make sure text fields look interactive; the state (blank, with input, error) should be visible at a glance; keep
  labels and error messages brief and easy to act on.
- Search helps people find information quickly; use it for products with many items to manage, such as files or
  messages. Entry points: search bar (searches a specific view), search app bar (when search is the primary global
  function), search icon button (when search is secondary).
- Input chips represent discrete pieces of information entered by a person (Gmail contacts, filter options in a search
  field). They turn text into chips and so verify input.
- Chips are not buttons: chips are dynamic and appear as a set; buttons are persistent and mark linear steps.

### Anatomy

Filled text field (10 parts): container; leading icon (optional); label text in empty field; label text in populated
field; trailing icon (optional); focused active indicator; caret; input text; supporting text (optional); enabled
active indicator.

Outlined text field (9 parts): enabled container outline; label text in empty field; leading icon (optional); label
text in populated field; trailing icon (optional); focused container outline; caret; input text; supporting text
(optional).

Search (6 parts): search bar container; leading icon; supporting text (the hint); avatar or trailing icon (optional);
input text; container for search suggestions or results.

Input chip: container; label text; leading icon, logo or avatar (optional); trailing icon (required, removes the chip).

Details of parts (guidelines):

- Container: improves discoverability by contrasting with the surroundings. It has a fill and a stroke around the whole
  container or just the bottom edge; stroke colour and thickness change when active. Outlined containers have rounded
  corners; filled containers have rounded top corners and square bottom corners.
- Label text: tells people what is requested. Every text field should have a label. It is aligned with the input text,
  always visible, rests in the middle of the field or near the top, and moves from the middle to the top when the field
  is selected. It must not be truncated or take several lines: short, clear, fully visible.
- Adjacent label: a field needs no label inside if a separate adjacent label states its purpose; adjacent labels align
  to the leading edge of the container.
- Required indicator: an asterisk next to the label text, explained either in supporting text or in a single note at the
  start of the form. Indicate all required fields; if the required text has a colour, use the same colour for the
  asterisk.
- Input text: single line (scrolls left when the cursor reaches the right edge; unsuitable for long responses);
  multi-line (grows to fit, pushing content down, starts as a single line, good for compact layouts); text area (fixed
  height, taller, wraps and scrolls vertically; "should be used instead of multi-line fields on the web").
- Prefix text (such as a currency symbol); suffix text (such as a unit of measurement or an email domain).
- Supporting text and character counter: supporting text says how the field will be used; ideally one line, may wrap;
  persistently visible or visible only on focus. With a character or word limit include a counter showing used against
  the limit (e.g. 5/20).
- Error text: for fields that validate content (passwords), replace supporting text with error text; swapping prevents
  new lines bumping content. One possible error: say how to avoid it. Several: say how to avoid the most likely one.
  Long errors may wrap if there is not enough room; leave enough padding between fields so a wrapped error does not
  bump layout.
- Error icon: strongly recommended in the error state; it helps people with visual impairments and colour blindness and
  is a second sensory indicator.
- Icons and images (all optional): icon signifier (type of input; can be a touch target for a nested component such as
  a date picker), valid or error icon, clear icon (appears only when there is input text), voice input icon, dropdown
  icon (a nested selection component), image (e.g. a card brand). Images up to 24 dp high fit inside. Leading and
  trailing positions swap in right-to-left layouts.
- Read-only field: shows pre-filled text people cannot edit; styled like a regular field and clearly labelled as
  read-only.

### Variants and styles

- Filled and outlined (see Usage). Configurations for both: supporting text; trailing icon; leading icon; leading and
  trailing icons; prefix; suffix; multi-line.
- Search styles: contained (recommended, M3 Expressive: persistent filled container) and divided (baseline; a divider
  separates bar and results; not recommended). Layouts: docked (list opens below the bar, scrim over content; best for
  medium and expanded windows) and full-screen (default for compact windows).
- Input chips (see Chips below). The chip page also has assist, filter and suggestion chips; only input chips relate to
  fields (filter chips may sit under a search field to narrow results).

### States

- Text fields, empty and populated: enabled, focused, hovered, disabled. Error: enabled, focused, hovered (empty and
  populated). Error messages show below the field as supporting text until fixed.
- Search bar: enabled, hovered, focused, pressed (ripple). Suggestions and results have the same four states.
- Input chip: enabled, disabled, hovered, focused, pressed, dragged; selected and unselected.

### Behaviour

- Single-line fields scroll as the cursor reaches the edge; multi-line fields grow; text areas scroll.
- Label moves from the middle of the field to the top when the field is selected.
- Clear icon appears only when input text is present. Show and hide password: a trailing icon button.
- Supporting text can be persistent or on focus only. Error text replaces supporting text.
- Search focus: when selected, search becomes focused and can show historical suggestions before typing, show
  suggestions or results while typing, or wait until a search is queried. The back icon releases focus, dismisses
  suggestions or results and returns the bar to its original state. Individual elements keep their own states when
  search is focused.
- Executing a search: type a query and press Enter, or select a suggestion or result without querying. Results appear in
  a list below the bar and scroll beneath it. When a query runs, the input text stays visible but not focused. Focused
  search needs a clear status indicator that it is searching content, such as a search icon or a Results label (e.g.
  Quick results).
- Search suggestions and results are a list by default; add variety and context: leading icons, category labels (Recent,
  Contacts, Suggestions), avatars, filter chips, gaps between groups.
- Scroll: a search bar can scroll away with content and reappear on scrolling up, or stay fixed at the top.
- M3 Expressive: the search bar grows wider when focused (margins change from 24 dp to 12 dp). In the contained style the
  container stays the same shape focused and unfocused: avoid changing container behaviour.
- Predictive back (Android): phone only.
- Input chips: text converts to chips from input. Editing: selecting the chip, or a second interaction after selecting,
  reverts it to a text string. Backspace with the cursor before a chip selects the whole chip; Backspace again deletes
  it. One field can hold several chips, which can be reordered or moved to other fields. Chips can expand to show more
  (container transform). Overflow: an unfocused field with overflowing chips shows the beginning of the input; tapping
  snaps to the end with the cursor active. Placement: inline with the cursor in a field, in a stacked list, or in a
  horizontally scrollable list; they wrap to a new row if all must be visible.
- Horizontal overflow (accessibility): when there are too many chips for one row, avoid scrolling; use a leading "Show
  all" filter chip to reflow (pushes content down) or a leading button that shows a menu (do not use the menu method on
  chips with a second action).

### Best practices

- **Every text field should have a label**, or an adjacent label that states its purpose.
- **Label text must not be truncated or take up multiple lines.**
- **Show required fields with an asterisk and explain it** (supporting text, or one note at the start of the form).
  Mark all required fields. Match the asterisk colour to the required text.
- **Use a text area, not a multi-line field, on the web.**
- **Replace supporting text with error text; do not add error text beside supporting text.**
- **Error text says how to avoid the error** (the most likely one if several are possible).
- **Show an error icon with the error state.**
- **Pad between fields enough that a two-line error does not bump layout.**
- **Do not use both variants side by side or in the same form;** separate by region.
- **Text fields should not span the full width of a large screen;** bound them with flexible margins or containers, set
  minimum and maximum margins, padding and container dimensions as layouts scale.
- **Avoid applying density by default.** A denser field lowers its target below 48 x 48 CSS px. Offer density as a
  choice (denser layout or theme) and keep the controls that change it at 48 x 48 CSS px each.
- **Container outline needs at least 3:1 contrast with the background.**
- **Search:** use a short hint ("Search replies", "Search your messages"); place the bar at the top of the content and
  keep it close to the content it searches; use one or two trailing icons at most (maximum of two; an avatar combines
  with at most one other icon button); the leading side is a navigation icon button or a non-functional search icon;
  an optional clear icon in focused search; suggestions and results in a compact organised list.
- **Search bar colour:** `surface container high` on a white or tonal `surface` background; do not put it on a
  `surface container` background (use roles more than one step apart).
- **Search bar position:** stays in its pane and scales in width; internal elements anchor left and right as the parent
  scales. Docked layout for medium (600 to 839 dp) and expanded (840 to 1199 dp) windows; full-screen for compact (under
  600 dp). Swap from full-screen to docked as windows grow.
- **Input chips:** labels are 20 characters or fewer and use the button type style; skip articles to save space. Use a
  system icon to identify a chip's category. Leading images (avatars) are larger than icons. The trailing icon is
  required and removes the chip; it is always at the end side. Secondary actions need a 48 x 48 dp target that does not
  interfere with the primary action (edit or drag): apply a minimum chip width of 88 dp, or 42 dp for the label.
  Keep at least 8 dp between chips; chips need a 48 dp minimum target regardless of placement or density (the target may
  extend beyond the visible container). Chips appear in a set, not alone. Chips use an outline on regular backgrounds,
  elevation only on top of images or busy backgrounds, never to show pressed. Chip labels truncate when wrapped or wider
  than the window.
- **Chips are not buttons:** do not use chips for major actions or to finish a task.

### Do and don't

- Do: swap supporting text with error text. Don't: add error text in addition to supporting text.
- Do: separate filled and outlined variants by region. Don't: mix them in one form.
- Do: keep label text short and fully visible. Don't: truncate it or let it wrap.
- Do: make the container outline at least 3:1. Don't: choose colours that fail it.
- Do: bound text field width on large screens. Don't: fixed margins that let a field span a large screen.
- Search: do use a docked layout on large screens; do not put `surface container high` on `surface container`.
- Chips: do use an outline on regular backgrounds; do not elevate chips placed on the page; do not show a single chip.

### Measurements

Filled text field (specs table, dp):

| Attribute | Value |
|---|---|
| Default container height | 56 |
| Label alignment (unpopulated) | vertically centred |
| Top and bottom padding | 8 |
| Left and right padding without icons | 16 |
| Left and right padding with icons | 12 |
| Icon alignment | vertically centred |
| Padding between icons and text | 16 |
| Supporting text and counter, top padding | 4 |
| Padding between supporting text and counter | 16 |
| Target size | 56 |

Outlined text field: container height 56; left and right padding 16 without icons, 12 with icons; icon to text 16; icons
vertically centred; supporting text and counter top padding 4; supporting text to counter 16; label vertically centred;
left and right padding of the populated label text 4; target size 56.

Search bar (dp): container width min 360, max 720; height 56; label start-aligned; leading and trailing padding
unfocused 24, focused 12; leading icon to label 4 and label to trailing icon 4 (from the tap target); avatar 30.
Focused contained style: full-screen container full width and height; docked container width min 360 and max 720,
height min 240 and max two thirds of the screen height; search bar container height 56; leading and trailing padding 16;
icon to label 4. The divided style's focused measurements are drawn in images only.

Input chip (dp): height 32; shape 8 dp corner; icon size 18; avatar shape 12 dp corner; avatar size 24; label centred
vertically and start-aligned horizontally; left padding for avatar 4, right 8; left and right padding for icon 8;
padding between elements 8; target size for the close icon min 48.

Chip placement: minimum 8 dp between chips; 48 dp minimum target.

### Accessibility

- Users must be able to: navigate to and activate a text field with assistive technology; input information; receive and
  understand supporting text and error messages; navigate to and select interactive icons.
- Keys: text field, Tab lands on a non-disabled text field. Search: Tab or Shift+Tab move between interactive elements;
  Space or Enter activates the search field for input; arrow keys move between result items. Chips: Tab moves focus to
  an enabled chip or chip group; Space or Enter activates, selects or deselects the focused chip; Backspace or Delete
  removes the focused input chip; arrow keys move between chips.
- Initial focus in search lands on the first interactive element: a leading icon button, or the text field if there is
  no leading icon.
- Labels: with the UI text correctly linked, a screen reader reads the text followed by the role. The accessibility
  label of a field is the field's label; the role is textbox. Search: the hinted text is the accessibility label; the
  role is Text field (Android) or Search field (iOS).
- A trailing icon that acts as a button is labelled by its function ("Show password", then "Hide password"; role
  Button). An icon with no action, such as an error icon, is labelled "Error".
- Prefix and suffix need a unique id attribute and a label, for example "Euro" for a currency symbol and "At gmail dot
  com" for an email domain.
- With an error, the "alert" role is applied and the error message is the label text. If a field shows both supporting
  text and error text, the label includes the supporting text first, then the error text ("Not a valid ZIP code").
- Character counter label: "Character count, 5/20".
- Supporting text carries its own accessibility label ("Please use the company email address", no role).
- A required field's label includes the asterisk ("Username*"; the label must include it).
- Search suggestions and results must be announced when they appear. They use the list component, which screen readers
  announce as a list (follow list accessibility guidelines). Focused search needs a clear status indicator that it is
  searching content.
- Chips: the label of a chip is its text; remove icon label is "Remove {chip content}"; a chip with only a remove icon is
  one focusable element; with a second action (select), the content and remove icon are two focusable elements. Basic
  chip role: gridcell (web); selectable chip: checkbox or radio. Hide images and icons inside chips from assistive
  technology. Chip label needs 3:1 contrast with its background. Show interactivity with a secondary indicator (a
  label before the chips, page context such as "Filter results", the `outline` colour in place of `outline variant`, or
  an interactive label or icon).
- A chip that performs an action presents button semantics to the accessibility API.
- Display the remove icon whenever a chip can be removed.

### Tokens

Values from the v0_192 token files (light scheme). Colour roles are Material's names. Typography values from the
`md-sys-typescale` file: body-large 16 px / 24 px, tracking 0.5 px; body-small 12 px / 16 px, tracking 0.4 px;
label-large 14 px / 20 px, medium weight, tracking 0.1 px. State layers from `md-sys-state`: hover 8%, focus 12%,
pressed 12%, dragged 16%. Shapes from `md-sys-shape`: corner-extra-small 4 px; corner-extra-small-top 4 px 4 px 0 0;
corner-small 8 px; corner-full 9999 px. Elevation levels: level0 0, level1 1, level2 3, level3 6, level4 8, level5 12
(dp).

Both text fields, common: input text body-large, colour `on-surface`; placeholder, prefix and suffix colour `on-surface-
variant`; label body-large (12 px / 16 px, body-small, when populated); supporting text body-small, colour `on-surface-
variant`; leading and trailing icon size 24 px, colour `on-surface-variant`; caret `primary`.

| State | Filled field | Outlined field |
|---|---|---|
| Container | `surface-container-highest`, shape 4 px top corners | no fill; shape 4 px all corners |
| Rest line | active indicator 1 px `on-surface-variant` | outline 1 px `outline` |
| Hover | indicator 1 px `on-surface`; state layer `on-surface` 8%; label `on-surface-variant` | outline 1 px `on-surface`; label `on-surface` |
| Focus | indicator 2 px `primary`; label `primary`; supporting text `on-surface-variant` | outline 2 px `primary`; label `primary` |
| Error | indicator, label, supporting text and trailing icon `error`; leading icon `on-surface-variant`; input text `on-surface`; caret `error` on focus | outline, label, supporting text and trailing icon `error`; same for focus |
| Error hover | indicator, label and trailing icon `on-error-container`; supporting text `error`; state layer `on-surface` 8% | outline, label and trailing icon `on-error-container`; supporting text `error` |
| Disabled | indicator `on-surface` 38%, 1 px; container `on-surface` 4%; text, label, icons, supporting text `on-surface` 38% | outline `on-surface` 12%, 1 px; text, label, icons, supporting text `on-surface` 38% |

Search bar (unfocused only; the search view token set was not available as a file): container `surface-container-high`;
elevation level3; height 56 px; shape corner-full; avatar 30 px, corner-full; leading icon `on-surface`; trailing icon
`on-surface-variant`; input text `on-surface`, body-large; hint (supporting) text `on-surface-variant`, body-large;
hover state layer `on-surface` 8%; pressed state layer `on-surface` 12%. The search specs tab gives colour roles for
the focused layouts: full-screen, bar `surface container low` and results `surface container high`; docked, both
`surface container high`; text `on-surface`, icons and hint `on-surface-variant`. The tab lists "Search view container
surface tint layer colour" #6750A4.

Input chip: height 32 px; shape corner-small 8 px; elevation level0, dragged level4; label-large; unselected outline 1
px `outline`, selected container `secondary-container` with no outline (0 px); unselected label `on-surface-variant`,
selected label `on-secondary-container`; focused unselected outline `on-surface-variant`; state layers: unselected
`on-surface-variant`, selected `on-secondary-container`, at hover 8%, focus 12%, pressed 12%, dragged 16%; leading
icon 18 px, unselected `on-surface-variant`, selected `primary`; trailing icon 18 px, unselected `on-surface-variant`,
selected `on-secondary-container`; avatar 24 px, corner-full; disabled label 38%, selected container `on-surface` 12%,
unselected outline 12%.

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### text-fields/guidelines (https://m3.material.io/components/text-fields/guidelines)

- Do: When using both variants of text fields in a UI, separate them by region
- Don't: When using both variants of text fields, don't use both next to each other or within the same form
- Don't: Label text shouldn’t take up multiple lines
- Do: Swap supporting text with error text
- Don't: Don't add error text in addition to supporting text, as their appearance will shift content
- Caution: Long errors can wrap to multiple lines if there isn't enough space to clearly describe the error. In this case, ensure padding between text fields is sufficient to prevent multi-lined errors from bumping layout content.
- Don't: Don’t use fixed text field margins on large devices. Text fields shouldn’t span the full width of a large screen.

#### text-fields/accessibility (https://m3.material.io/components/text-fields/accessibility)

- Do: Make sure the container outline has a minimum contrast of 3:1 to the background
- Don't: Don't choose colors that won't pass Material's minimum contrast of 3:1

#### search/guidelines (https://m3.material.io/components/search/guidelines)

- Caution: Using a **surface container high** color on a **surface container** background reduces contrast and may affect accessibility

#### chips/guidelines (https://m3.material.io/components/chips/guidelines)

- Do: Use chips to present contextual, supplemental options
- Don't: Avoid replacing major actions with chips. Actions that progress people to the next or previous step should always be displayed as buttons.
- Do: Use buttons for the final step in a task
- Don't: Avoid using chips to finish or progress a task
- Do: Chips can be scrolled horizontally
- Don't: Don’t display a single chip by itself. Chips should appear in a set.
- Do: Use an outline to define the edge of the chip's container on regular backgrounds
- Do: Chips may use elevation when placed on an image
- Don't: Chips shouldn't be elevated when placed directly on the page
- Don't: Avoid using elevation to indicate a chip's pressed state. Instead, use the visual ripple effect.
- Do: Keep chip labels short
- Don't: Avoid chip labels longer than 20 characters
- Caution: In compact windows, make sure the whole chip opens the menu. Otherwise, the target area is likely too small to be accessible.
- Don't: Filter chips should not present only a single option

## Where they agree

- A field has a label that names what to enter; placeholder or hint text is only a supporting hint.
- Match field size to the content expected; do not stretch fields across a wide window.
- Validate; give the person feedback they can act on; secure entry for passwords.
- Supporting text and clear formats help; a clear button helps on fields that hold text (search); a leading icon says
  what the field is for and a trailing icon offers a function.
- Search: a short placeholder or hint that names what is searched; suggestions and recent searches; start results while
  typing; show the scope; search belongs close to the content it searches.
- Token and chip entry: text becomes a discrete item that can be selected, edited, moved and removed.
- Tab moves focus through fields in a logical order.

## Where they differ

- Label placement: Apple uses a separate introductory label, with the placeholder as a hint; Material puts the label
  inside the container (it floats to the top) or in an adjacent label. This system follows Apple: a label above the
  field, always visible.
- Required marking: Material uses an asterisk and a legend; Apple says nothing. This system marks the minority with a
  word ("(optional)"), which needs no legend and carries no colour.
- Validation timing: Apple says check email on leaving the field, and user names and passwords before the person
  leaves the field; also validate dynamically as values are entered. Material gives none. This system checks on
  leaving the field by default, as the brief asks, and while typing only for fields being created.
- Container: Apple gives no style; Material has filled (rounded top, square bottom) and outlined (rounded) containers.
  This system has one bordered container with cut corners.
- Heights: Material 56 dp (filled and outlined) and 48 dp targets; this system follows its own control sizes (28, 32,
  40 px; minimum target 28 px).
- Search shape: Apple's search field is fully rounded, as is Material's search bar (corner-full, 56 dp). This system's
  search field is a normal field with cut corners.
- Search focus: Material's contained search bar widens on focus (M3 Expressive); this system keeps field size constant
  on state change.
- Search shell: Material's search app bar, divided style, docked and full-screen layouts; Apple's placement patterns
  (trailing toolbar side, top of sidebar, dedicated area). This system follows Apple's desktop placements and Material's
  docked list.
- Clear button: Apple documents it for iOS and iPadOS text fields and for search fields; Material for any field, shown
  only when there is input.
- Multi-line: Material separates multi-line (grows) and text area (fixed height, scrolls; the web choice). Apple has a
  text view for larger text.
- Token entry: Apple converts text to a token on a comma (and optionally Return), with a context menu per token;
  Material converts to input chips with a required remove icon, an edit mode, Backspace deletion and wrapping. This
  system combines them.
- Error: Material says replace supporting text with error text and always add an icon; Apple names none. This system
  follows Material here (no Apple guidance to conflict).
- Density: Material warns against applying density by default (48 px targets); this system's desktop scope uses a
  28 px minimum target.
- Inline edit: covered by neither source.

## Pages read

Apple (JSON converted to Markdown; all read in full):

- Text fields: https://developer.apple.com/design/human-interface-guidelines/text-fields (read in full)
- Search fields: https://developer.apple.com/design/human-interface-guidelines/search-fields (read in full)
- Token fields: https://developer.apple.com/design/human-interface-guidelines/token-fields (read in full)
- Combo boxes: https://developer.apple.com/design/human-interface-guidelines/combo-boxes (read in full)
- Entering data: https://developer.apple.com/design/human-interface-guidelines/entering-data (read in full)
- Searching: https://developer.apple.com/design/human-interface-guidelines/searching (read in full)

Material tabs (via r.jina.ai; all read in full):

- Text fields: overview, specs, guidelines, accessibility (the specs tab's token tables are drawn by script; the
  measurements and colour role lists came through as text).
- Search: overview, specs, guidelines, accessibility (specs: the divided-style focused measurements are in images only;
  the token-table area shows one token, "Search view container surface tint layer colour" #6750A4).
- Chips: overview, specs, guidelines, accessibility (input-chip parts used; assist, filter and suggestion chips noted
  only where they touch fields).

Material token files (read in full): `filled-text-field.scss`, `outlined-text-field.scss`, `search-bar.scss`,
`input-chip.scss`, with `sys-state.scss`, `sys-typescale.scss`, `sys-shape.scss` and `sys-elevation.scss` to resolve
names. Not available: the search-view token file (only the unfocused search bar has tokens), and the `md-ref-typeface`
file, so the exact font weights are named as regular and medium only.

The system today: `page("text-field", ...)` in `design/guide/pages_components.py` (from line 274, with `_field`, `_inp`
and `_ie`) and the `c-field`, `c-input`, `c-label`, `c-help`, `c-err` and `c-inline-edit` rules in
`design/guide/tokens-components.css` (lines 108 to 120), plus `.x-search` in `components.extra.css`.

Not stated by either source: Escape in a search field; inline edit; how to validate on submit; announcement role for
tokens.

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| text-field-01 | Use a single-line text field for a small piece of information (a name, an email address, a path, an amount); use a text area when the answer is longer than a line | adopt | Usage: names, paths, amounts, short free text; Variants has Multi-line | Apple text-fields#Best practices; Material text-fields/guidelines#Input text | text-field |
| text-field-02 | A single-line field scrolls its text sideways as the caret reaches the edge; it is not used for long answers | adopt | Behaviour sentence under Variants, Single line | Material text-fields/guidelines#Input text | text-field |
| text-field-03 | A text area has a fixed initial height (minimum `--size-textarea`, 80 px), wraps text onto new lines and scrolls vertically; do not grow it with content | adapt | Material's multi-line field (grows, pushes content down) is not used on the web; keep the existing Multi-line variant, resizable by dragging its corner | Material text-fields/guidelines#Input text | text-field |
| text-field-04 | Every field has a visible label above its container, aligned to the container's leading edge, always visible, never floating into the container | adapt | `.c-label` above the field (already so); Material's floating label is not used; Apple's separate introductory label is | Apple text-fields#Best practices; Material text-fields/guidelines#Label text | text-field |
| text-field-05 | A label is short, fits on one line, and is never truncated or wrapped | adopt | Add to Best practices; fields in a row keep labels short | Material text-fields/guidelines#Label text | text-field |
| text-field-06 | Placeholder text is a hint, such as an example or the format ("username@company.com"), never the label; it disappears when typing starts so the label stays | adopt | Best practice and Do and don't pair already say this; show an example in the placeholder | Apple text-fields#Best practices; Apple entering-data#Best practices | text-field |
| text-field-07 | A search field may have no visible label when its search icon and surroundings identify it; its accessible name is set with `aria-label`, not taken from the placeholder | adapt | Search variant keeps `aria-label`; the placeholder says what is searched | Apple search-fields#Best practices; Material search/accessibility#Labeling elements | text-field |
| text-field-08 | Mark required or optional fields with a word after the label ("(optional)"), on whichever kind is the minority; no asterisk, no colour alone | adapt | `.c-label .opt` exists; Material's asterisk is replaced by a word, so the marker needs no legend; the word is part of the accessible label | Material text-fields/guidelines#Required text indicator | text-field |
| text-field-09 | A required field also carries the `required` attribute so its requirement is exposed to assistive technology and the browser | adopt | Accessibility list | Material text-fields/accessibility#Labeling elements | accessibility |
| text-field-10 | Show help (supporting) text below the field for format, limits or how the value is used; one line where possible, may wrap | adopt | `.c-help` below the container; "Give the format before the error" is already a practice | Material text-fields/guidelines#Supporting text; Apple entering-data#Best practices | text-field |
| text-field-11 | Help text may be always visible or shown only while the field has focus; choose one per form | adopt | State which the page uses; today always visible | Material text-fields/guidelines#Supporting text | text-field |
| text-field-12 | The gap from label to field and from field to help text is 4 px (`--s1`) | adopt | `.c-field` gap `--s1`; matches Material's 4 dp supporting text top padding | Material text-fields/specs#Measurements | spacing |
| text-field-13 | An error message replaces the help text in the same place; never show both, so nothing shifts | adopt | `_field` shows err in place of help; Anatomy says "An error takes its place" | Material text-fields/guidelines#Error text | text-field |
| text-field-14 | Error text says what to do: if one error is possible, how to avoid it; if several, how to avoid the most likely | adopt | The writing page owns the wording; this page links to it | Material text-fields/guidelines#Error text | writing |
| text-field-15 | Leave room between stacked fields so a two-line error does not push the next field around | adopt | Form gap on the spacing scale, large enough for a wrapped error | Material text-fields/guidelines#Error text | text-field |
| text-field-16 | An error state shows an icon, the message and the danger colour together, never colour alone | adapt | `.c-err` has the stop icon, text and `--danger`; the icon sits with the message below, not inside the container as in Material | Material text-fields/guidelines#Error icon | status-label |
| text-field-17 | In error the container border is `--danger`; the focus ring is still the accent ring | adopt | `.c-input.err`; remove the transparent inset left shadow on `.c-input.err`, which looks like a left-border highlight rule leftover | Material text-fields/specs#Error states | text-field |
| text-field-18 | A field in error has `aria-invalid="true"` and `aria-describedby` listing its help text first, then its error text | adopt | Accessibility list already says this; add the order | Material text-fields/accessibility#Labeling elements | text-field |
| text-field-19 | An error that appears after the person has acted is announced (`role="alert"` on the message) | adopt | Accessibility page owns announcements; this page links | Material text-fields/accessibility#Labeling elements | accessibility |
| text-field-20 | Validate when focus leaves the field, not on every keystroke; for a value being created (a user name, a new password) check as the person types so they can correct it before moving on | adapt | Best practice already says on leave; add the creation case, showing the rules as help text up front | Apple text-fields#Best practices; Apple entering-data#Best practices | text-field |
| text-field-21 | On submit, check every field; a failed submit lists the problems and focuses the first invalid field | adopt | Link to the error summary (`.c-errsum`) | Apple entering-data#Best practices | text-field |
| text-field-22 | When a submit button follows required fields, either keep it unavailable until the required data is present and say what is missing next to it, or leave it available and report the problems on submit | adapt | Apple makes the button available only after required data is entered; the system adds the explanation so a disabled button never stays unexplained | Apple entering-data#Best practices | text-field |
| text-field-23 | Numeric fields accept only numeric input and display the value formatted (decimal places, percentage, currency) without assuming the locale's format | adopt | Add a numeric variant or note: formatted on leave, parsed by locale | Apple text-fields#Best practices; Apple entering-data#Best practices | text-field |
| text-field-24 | Prefix and suffix text (a currency symbol, a unit, an email domain) sits inside the container, in `--text-muted`, outside the editable value | adapt | New: inline prefix and suffix in the container; the value keeps its own padding | Material text-fields/guidelines#Prefix text; Material text-fields/guidelines#Suffix text | text-field |
| text-field-25 | A prefix or suffix has its own accessible name ("Euro", "At gmail dot com"), joined to the field by `aria-describedby` or the label | adopt | Accessibility list | Material text-fields/accessibility#Labeling elements | text-field |
| text-field-26 | Show a character counter when there is a limit: used out of limit ("5/20"), at the trailing end of the help line, 16 px (`--s4`) from the help text | adapt | New: counter in the help row; Material's 16 dp gap becomes `--s4` | Material text-fields/guidelines#Supporting text; Material text-fields/specs#Measurements | text-field |
| text-field-27 | The counter's accessible text is "Character count, 5/20" | adopt | Accessibility list | Material text-fields/accessibility#Labeling elements | text-field |
| text-field-28 | A leading icon says what the field is for; a trailing icon offers a function. Icons are 16 px (`--size-icon`), inset `--s2`, with the system's icon-to-text gap | adapt | Search variant already has a leading icon inset `--s2`; Material's 24 dp icons and 16 dp gap are replaced by the icon scale | Material text-fields/guidelines#Icons and images; Apple text-fields#Platform considerations | icons |
| text-field-29 | A trailing icon that acts is a button with an accessible name that says what it does ("Show password", "Clear search"); an icon that does nothing, such as the error icon, is named "Error" or hidden from assistive technology | adopt | Accessibility list | Material text-fields/accessibility#Labeling elements | accessibility |
| text-field-30 | A clear button sits at the trailing end of a search field and of any field that holds long text; it appears only when there is text and leaves focus in the field | adapt | New: `Clear search` button, icon `close`, shown when the field has a value; focus returns to the input | Apple search-fields#Overview; Material text-fields/guidelines#Icons and images | text-field |
| text-field-31 | A password field has a show and hide toggle in its trailing end, labelled "Show password" and "Hide password" | adapt | Apple only says to obscure; Material gives the toggle and its labels | Material text-fields/accessibility#Labeling elements | text-field |
| text-field-32 | An image inside a field (a card brand) is no taller than the large icon size, 20 px | adapt | Material allows 24 dp images; the system's large icon is 20 px | Material text-fields/guidelines#Icons and images | icons |
| text-field-33 | Voice input icon in the field | leave | outside the desktop-only scope: the system has no voice entry | Material text-fields/guidelines#Icons and images | text-field |
| text-field-34 | A field with a list of choices (combo box) shows the system's select glyph (up and down triangles), not a chevron, in its trailing end | adapt | Material's dropdown arrow replaced by the `.c-select` glyph; the list follows the select page | Apple combo-boxes; Material text-fields/guidelines#Icons and images | select |
| text-field-35 | A combo box starts with a meaningful default from its list, has an introductory label saying what to expect, offers relevant choices, and keeps list items no wider than the field; a typed custom value is not added to the list | adopt | Add a note under Variants; the label follows the label rule (sentence case, above the field) | Apple combo-boxes#Best practices | text-field |
| text-field-36 | Where text entry can be replaced by a choice (a picker, menu or select) offer the choice | adopt | Usage "Don't use" already points to the select page | Apple entering-data#Best practices | text-field |
| text-field-37 | Do not ask for what the system already knows; prefill sensible defaults | adopt | Add to Best practices | Apple entering-data#Best practices | text-field |
| text-field-38 | Fields accept paste, and drag and drop where it fits; never block paste, including in password fields | adopt | Add to Best practices | Apple entering-data#Best practices | text-field |
| text-field-39 | Use a secure field for sensitive data: characters are obscured (`type="password"`); never prepopulate a password; set `autocomplete` so password managers can fill | adopt | Add a Secure variant | Apple text-fields#Best practices; Apple entering-data#Best practices | text-field |
| text-field-40 | Set the input type, `inputmode` and `autocomplete` that match the content (email, url, number, password, search) | adapt | Apple's keyboard-type guidance is for virtual keyboards; on the web the same attributes pick validation and autofill | Apple text-fields#Best practices | text-field |
| text-field-41 | Virtual keyboard types, and minimising text entry on watch and TV | leave | outside the desktop-only scope: no virtual keyboards or watch or TV screens | Apple text-fields#Best practices | text-field |
| text-field-42 | Size a field to the quantity of text expected (a postcode is short, an address long); a field never spans a wide window | adopt | `x-w*` width classes on the demos; state a width per kind of value | Apple text-fields#Best practices; Material text-fields/guidelines#Adaptive design | text-field |
| text-field-43 | Stack fields vertically with equal widths for related values and enough space that each label clearly belongs to its own field | adopt | Add to Best practices; the label-to-field gap (4 px) is smaller than the gap between fields | Apple text-fields#Best practices | layout |
| text-field-44 | Tab order follows the visual order; Tab lands on enabled fields, and a disabled field is skipped | adopt | Accessibility page owns keyboard order | Apple text-fields#Best practices; Material text-fields/accessibility#Keyboard navigation | accessibility |
| text-field-45 | A single-line field clips by default; a read-only or display value may truncate with an ellipsis | adopt | Variants note | Apple text-fields#Best practices | text-field |
| text-field-46 | When a value is clipped or truncated, resting the pointer on the field shows its whole value in a tooltip | adopt | Use the tooltip page's Full value variant | Apple text-fields#Best practices; Apple entering-data#macOS | tooltip |
| text-field-47 | A container's border needs 3:1 contrast with its background | adapt | `--rule-strong` #A6A6A6 on `--surface` #FFFFFF is about 2.4:1 (computed), below 3:1; the field border needs a darker token | Material text-fields/accessibility#Interaction & style | accessibility |
| text-field-48 | Show these states: rest (empty with placeholder, filled with value), hover, focus, disabled, read-only and error | adapt | States section adds filled and read-only to rest, focus, error, disabled | Material text-fields/specs#Color; Material text-fields/guidelines#Read-only fields | text-field |
| text-field-49 | Hover darkens the border (`--text-muted`); rest, hover, focus and disabled looks come from the interaction page | adopt | `.c-input:hover` | Material text-fields/specs#Color | interaction |
| text-field-50 | Focus shows the 2 px accent ring, offset 2 px; the border colour does not change | adapt | `.c-input:focus`; replaces Material's 2 px primary outline or indicator and primary label | Material text-fields/specs#Color | accessibility |
| text-field-51 | A disabled field is dimmed (`--sunken` fill, `--text-faint` text, `--rule` border) and not focusable | adapt | `.c-input:disabled`; replaces Material's 38% opacity and 4% container | Material text-fields/specs#Color | interaction |
| text-field-52 | A read-only field looks like a normal field, is labelled as read-only with a word after the label, stays selectable and in the Tab order | adapt | New state: label "(read only)"; value copyable; no change on hover beyond the normal one | Material text-fields/guidelines#Read-only fields | text-field |
| text-field-53 | Use one container style, the bordered field; do not add a second (filled) style in the same system | adapt | Material's filled and outlined variants are one here | Material text-fields/guidelines#Choosing text fields | text-field |
| text-field-54 | Filled field with rounded top corners and square bottom, outlined field with rounded corners | leave | Dawid's rule: cut corners (top left and bottom right, `--cut-s`) | Material text-fields/guidelines#Containers | shape |
| text-field-55 | Fully rounded search field and search bar | leave | Dawid's rule: no pills or fully rounded shapes | Apple search-fields; Material search/guidelines#Anatomy | shape |
| text-field-56 | Field height is `--size-control` (32 px), `--size-control-sm` (28 px) in toolbars and filters, and `--size-control-lg` (40 px) in comfortable rows | adapt | Replaces Material's 56 dp; the 28 px minimum target applies | Material text-fields/specs#Measurements | layout |
| text-field-57 | Do not apply density by default; let people choose it | adapt | Density is a user setting (layout page); targets stay at least 28 px | Material text-fields/guidelines#Density | layout |
| text-field-58 | Side padding is `--s3` (12 px); with an icon the icon is inset `--s2` and the text clears it | adapt | Replaces Material's 16 dp, 12 dp with icons and 16 dp icon gap; today `.c-input` has `--s3`, search padding-left is 2 x `--s2` + icon | Material text-fields/specs#Measurements | spacing |
| text-field-59 | Border is 1 px at rest and on hover; focus adds the 2 px ring outside the border | adapt | Replaces Material's 1 px, 1 px hover and 2 px focus line | Material text-fields/specs#Measurements; Material filled tokens | shape |
| text-field-60 | Value text is `--type-body` (14 px); the label `--type-label` 500; help and error `--type-caption` | adapt | Replaces Material's body-large 16 px and body-small 12 px; the typography page owns the sizes | Material text-fields/specs#Tokens | typography |
| text-field-61 | A search field has a search icon, a placeholder that names what is searched ("Search sessions"), and a clear button when it holds text | adopt | Search variant has icon and placeholder; add the clear button | Apple search-fields#Overview; Material search/guidelines#Text | text-field |
| text-field-62 | Search as the person types where it is cheap; otherwise on Enter. Enter runs the search; choosing a suggestion runs it too | adapt | Apple: start immediately; Material: show results while typing or wait for a query | Apple search-fields#Best practices; Material search/guidelines#Behavior | text-field |
| text-field-63 | Escape in a search field closes an open suggestions or results list and returns focus to the field; clearing stays on the clear button | adapt | Neither source names Escape; Material's back icon releases focus and dismisses suggestions, and Escape is the desktop equivalent | Material search/guidelines#Behavior | text-field |
| text-field-64 | Offer suggestions: recent searches before typing, predictive suggestions while typing; group with category labels (Recent, Suggestions) and leading icons | adopt | Docked list below the field | Apple search-fields#Best practices; Material search/guidelines#Search suggestions & results | text-field |
| text-field-65 | A search history is cleared on request and not shown where others may see it | adopt | Add a "Clear recent searches" item to the list | Apple searching#Best practices | text-field |
| text-field-66 | Show the search scope in the placeholder, a title or a scope bar; default to the broader scope and let people narrow it | adopt | Scope bar is a segmented control or tabs | Apple search-fields#Scope bars and tokens; Apple searching#Best practices | text-field |
| text-field-67 | Results: most relevant first, grouped when it helps, with a status label such as "Results" or "Quick results" | adopt | Add to the search demo | Apple search-fields#Best practices; Material search/guidelines#Behavior | text-field |
| text-field-68 | Suggestions and results open in a docked list below the field, no wider than the field's own width limits (360 to 720 px for a global search bar), at the raised level | adapt | Replaces the full-screen layout and the scrim | Material search/specs#Measurements; Material search/guidelines#Adaptive design | elevation |
| text-field-69 | The search field does not change size when focused | adapt | Material's focus widening (24 to 12 margins) is not used | Material search/specs#Measurements | interaction |
| text-field-70 | A search field has at most two trailing controls; the leading search icon does nothing | adopt | Icon is `pointer-events: none` already | Material search/guidelines#Icons & icon buttons | text-field |
| text-field-71 | Place search at the trailing side of the toolbar, at the top of a sidebar it filters, or in a dedicated area; keep it near the content it searches | adopt | Layout rows | Apple search-fields#iPadOS, macOS; Material search/guidelines#Placement | app-shell |
| text-field-72 | In a dedicated search area focus the field on arrival | adopt | Add to Behaviour | Apple search-fields#iPadOS, macOS | text-field |
| text-field-73 | Suggestions and results are announced when they appear, as a list; a search field has the role search or searchbox | adopt | Use `role="search"` on the container, `aria-expanded` and `aria-activedescendant`, a live status | Material search/accessibility; Material search/accessibility#Labeling elements | accessibility |
| text-field-74 | Keys in search: Tab and Shift+Tab move between interactive elements; Enter runs the search; arrows move between results | adopt | Accessibility list | Material search/accessibility#Keyboard navigation | accessibility |
| text-field-75 | Full-screen search layout, predictive back, search as a bottom tab or bottom toolbar | leave | outside the desktop-only scope: phones and tablets | Material search/guidelines#Adaptive design; Apple search-fields#iOS | text-field |
| text-field-76 | Search bar surface contrasts with its background (not two nearly equal surface steps) | adapt | The system's field is `--surface` with a border on `--ground`, which contrasts | Material search/guidelines#Container color | text-field |
| text-field-77 | A token field turns typed text into tokens on a comma, and on Return where that is not used to submit; each token can be selected, edited, removed and dragged to reorder or into another field | adapt | New variant: token field; Return is a trigger only if the field does not submit a form | Apple token-fields#Best practices; Material chips/guidelines#Input chips | text-field |
| text-field-78 | A token has a label, an optional leading icon, and a remove button; labels are 20 characters or fewer, with a tooltip for the full text | adapt | Replaces chips' rounded shape and `secondary-container` selection colour | Material chips/guidelines#Input chips; Material chips/specs | text-field |
| text-field-79 | Tokens have a cut-cornered shape (`--cut-s`), 1 px border and 28 px height in a 32 px field | adapt | Replaces Material's 8 dp corner, 32 dp height and 48 dp target | Material chips/specs#Input chip | shape |
| text-field-80 | Rounded chip corners and circular avatars | leave | Dawid's rule: no pills or fully rounded shapes | Material chips/specs#Input chip | shape |
| text-field-81 | Backspace with the caret before a token selects it; Backspace or Delete again removes it; Enter or a second interaction edits it, turning it back into text | adopt | Add to Behaviour | Material chips/guidelines#Input chips; Material chips/accessibility#Keyboard navigation | text-field |
| text-field-82 | Arrow keys move between tokens; each token with only a remove button is one focus stop; the remove button is named "Remove {token}" | adopt | Accessibility list | Material chips/accessibility#Labeling elements | accessibility |
| text-field-83 | Keep at least 8 px (`--s2`) between tokens; tokens wrap to new rows inside the field so all stay visible, or the field scrolls horizontally when it is one row high | adopt | Replaces Material's 48 dp target; the 28 px minimum target applies | Material chips/guidelines#Placement | spacing |
| text-field-84 | A token field with overflow shows the start of its content when unfocused and moves to the end when focused | adopt | Add to Behaviour | Material chips/guidelines#Input chips | text-field |
| text-field-85 | Suggestions for tokens appear after a short delay so they do not distract while typing | adapt | Apple says customise the delay; the motion page owns the value | Apple token-fields#Best practices | motion |
| text-field-86 | A token can have a context menu with extra options or information | adopt | Use the menu page | Apple token-fields#Best practices | text-field |
| text-field-87 | Inline edit: a value shown as text becomes a field on click; Enter saves, Escape restores, leaving saves, a failed check keeps the field open with its error | adopt | Neither source covers it; keep the page's Inline edit section as it is | System today (page text-field, Inline edit) | text-field |
| text-field-88 | A token's selected look is not a coloured left border or highlight bar | adapt | Selection uses the interaction page's selected look (accent-subtle fill and outline) | Material chips/specs#Input chip | interaction |
| text-field-89 | State layers (hover 8%, focus 12%, pressed 12%, dragged 16%) | adapt | Replaced by the interaction page's fill and border changes | Material text-fields/specs; Material tokens | interaction |
| text-field-90 | Show the field's limit or format before the person breaks it | adopt | Help text or counter, see rows 10 and 26 | Apple entering-data#Best practices | text-field |

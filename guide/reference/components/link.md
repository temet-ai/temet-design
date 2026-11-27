---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: link
title: Link
sources:
  apple:
    - title: Text views
      url: https://developer.apple.com/design/human-interface-guidelines/text-views
    - title: Web views
      url: https://developer.apple.com/design/human-interface-guidelines/web-views
    - title: Buttons (plain and borderless use, text-only buttons)
      url: https://developer.apple.com/design/human-interface-guidelines/buttons
    - title: Color (link colour, interactivity)
      url: https://developer.apple.com/design/human-interface-guidelines/color
    - title: Writing (link labels)
      url: https://developer.apple.com/design/human-interface-guidelines/writing
    - title: Accessibility (contrast, colour alone, keyboard, targets)
      url: https://developer.apple.com/design/human-interface-guidelines/accessibility
  material:
    - title: Buttons – overview (text button)
      url: https://m3.material.io/components/buttons/overview
    - title: Buttons – specs (text button)
      url: https://m3.material.io/components/buttons/specs
    - title: Buttons – guidelines (text style)
      url: https://m3.material.io/components/buttons/guidelines
    - title: Buttons – accessibility
      url: https://m3.material.io/components/buttons/accessibility
    - title: Text button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-text-button.scss
---

# Link: reference notes

A link takes the reader to another page, or to another place on the same page. In the system it is the bare `a`
rule in `tokens-components.css` (colour inherited, a 3 px offset underline in `--accent-line`, hover to
`--accent-strong` with the line at `--accent`), the `x-sa` (standalone, weight 500) and `x-ext` (external, icon after
the text) helpers in `components.extra.css`, and `page("link", ...)` in `pages_components.py` (from line 133). There is
no `c-link` class. The accent's "link line" use belongs to the colour page.

Neither source has a link component page. Apple's Human Interface Guidelines have no Links page; they treat a link as a
kind of text or as a borderless button, and they mention links in passing (Writing, Color, Accessibility). Material 3
has no link component either; its nearest component is the text button, and its guidance on hyperlinks in body text
sits in the Typography pages (applying type), which are not among the pages read. This note therefore gathers every
passage on links, link colour, link text and inline actions that the pages read contain, and says where a source is
silent. The note leans on Material's text-button tokens only for state values (state-layer, contrast), never for the
look of a link.

## Apple

### Usage

- Text views and web views carry links inside text; Apple's pages say nothing more on the link itself.
- A link is for text that functions as a link: iOS defines a `Link` dynamic colour ("text that functions as a link")
  and macOS defines `linkColor` ("a link to other content"). Both appear among the foreground colours next to label
  colours and separators (Color).
- Writing: when labelling buttons and links, it is almost always best to use a verb. Prioritise clarity over being cute.
  For links, avoid "Click here" in favour of descriptive words ("Learn more about UX Writing"). This matters most for
  people using screen readers.
- Writing: if you need to direct someone to a setting, give a direct link or button rather than describing where the
  setting is.
- Writing (empty states): guide people on what to do next and give them a button or link to do so if possible.
- Web views: use a web view to let people briefly reach a website without leaving the context of the app (Mail shows
  HTML message content in one). Do not rebuild a browser; Safari is the primary way people browse.
- Text views: use a text view for long, editable or specially formatted text; for a small amount of text a label (or a
  text field, if editable) is simpler.
- Buttons: a button initiates an instantaneous action. A link is not a button; Apple's Buttons page does not describe a
  plain or borderless button style in these pages. The only mentions are: Color ("if you use your brand color to indicate
  that a borderless button is interactive...") and Image buttons ("in general, avoid including a system-provided border in
  an image button").

### Anatomy

- Apple's pages give no parts for a link. Inferred from the pages: the link text (a label, with a verb for a link that
  acts and descriptive words for one that goes somewhere) and the link colour. Nothing in them names an underline, an icon
  or any other mark.

### Variants and styles

- Inline text link (in a text view or label): the pages give no rules beyond link colour and wording.
- Text-only button: "consider using text when a short label communicates more clearly than an icon"; a few words that
  describe the action, starting with a verb, in title-style capitalisation (Buttons).
- Borderless button: named in Color as a case where brand colour marks interactivity.
- Web view content: HTML and websites shown inside the app; supports forward and back navigation when people are likely to
  visit more than one page.

### States

- No link states are described. Applicable passages: every custom button needs a press state, or it can feel unresponsive
  (Buttons); focus is marked by more than colour (Color, tvOS); a macOS control shows a keyboard focus ring
  (`keyboardFocusIndicatorColor`, "the ring that appears around the currently focused control when using the keyboard").
- Visited state: no Apple page read mentions one.

### Behaviour

- Web views: forward and back navigation is not on by default; support it (with controls) when people are likely to visit
  several pages. A link that loads another page in a web view should be reversible with a back control.
- Keyboard: people can use the keyboard alone to move through and use an app (Full Keyboard Access); do not override
  system shortcuts (Accessibility).
- Opening in a new window: no page read says anything about it.
- Text views: make useful text selectable and copyable (an error message, a serial number, an IP address). Text views
  align content to the leading edge and use the system label colour by default.

### Best practices

- **Avoid using the same color to mean different things.** Use colour consistently, especially for status and
  interactivity. If the brand colour marks a borderless button as interactive, using the same or a similar colour for
  non-interactive text is confusing. (Color)
- **Avoid relying solely on color to differentiate between objects, indicate interactivity, or communicate essential
  information.** Give the same information another way: text labels or glyph shapes. (Color)
- **Convey information with more than color alone.** Red-green and blue-orange pairings are particularly hard for some
  people; add shapes or icons. (Accessibility)
- **Strive to meet colour contrast minimums.** WCAG AA values: text up to 17 pt, all weights, 4.5:1; 18 pt, all weights,
  3:1; bold, any size, 3:1. Check light and dark appearances; provide a higher-contrast scheme when Increase Contrast is on.
  (Accessibility)
- **Be action oriented.** A verb in button and link labels; "Send" over "Let's do it!"; no "Click here". (Writing)
- **Direct people to a setting with a link or button** rather than a description of where it is. (Writing)
- **Keep text legible.** Test with accessibility options such as bold text on. (Text views)
- **Make useful text selectable.** (Text views)
- **Support forward and back navigation when appropriate**; **avoid building a web browser** in a web view. (Web views)
- **Describe the interface and content for VoiceOver**, and label interface elements for Voice Control. (Accessibility)
- **Offer sufficiently sized controls.** macOS default control size 28 x 28 pt, minimum 20 x 20 pt; about 12 pt of
  padding around elements with a bezel and about 24 pt around elements without one. (Accessibility)
- **Use a button for an action, with a short label in a verb-first form**, and a press state. (Buttons)

### Do and don't

- Do write link text that says where the link goes ("Learn more about UX Writing"); don't write "Click here".
- Do give a direct link to a setting; don't describe the setting's location.
- Do keep one colour for one meaning (link colour only for things that can be followed); don't colour non-interactive
  text like an interactive control.
- Do give a second cue beyond colour; don't rely on colour alone to show something is a link.
- Don't turn a web view into a browser.

### Measurements

- Contrast: 4.5:1 for text up to 17 pt, 3:1 at 18 pt or bold (above).
- macOS control size: default 28 x 28 pt, minimum 20 x 20 pt. Padding: about 12 pt around bordered elements, about 24 pt
  around borderless ones. Hit region for a button: at least 44 x 44 pt (Buttons).
- No measure is given for link underlines, link colour values or link spacing.

### Accessibility

- VoiceOver (screen reader) users get link names from the text: "Click here" is useless out of context (Writing).
- Full Keyboard Access: the app must work from the keyboard alone (Accessibility). Switch Control, Voice Control and
  Pointer Control also depend on labelled elements.
- Colour is never the only signal of interactivity (Color, Accessibility).
- Contrast minimums as above.

### macOS

- `linkColor` is a dynamic system colour ("a link to other content"). The Control accent is the colour people choose in
  System Settings; the keyboard focus indicator is a ring around the focused control.
- Web views: Safari is the primary browser; in-app web views are for brief visits.
- Controls: 28 x 28 pt default and 20 x 20 pt minimum.

### Other platforms

- iOS, iPadOS: `link` dynamic colour; text views show a keyboard appropriate to the content when editable.
- tvOS: text views show text only; editable text uses text fields; focus is shown by scaling and animation, not by colour alone.
- visionOS, watchOS: no link guidance in the pages read; web views are not supported in tvOS or watchOS.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Text views (https://developer.apple.com/design/human-interface-guidelines/text-views)

*Best practices*

- **Use a text view when you need to display text that’s long, editable, or in a special format.** Text views differ from text fields and labels in that they provide the most options for displaying specialized text and receiving text input. If you need to display a small amount of text, it’s simpler to use a label or — if the text is editable — a text field.
- **Keep text legible.** Although you can use multiple fonts, colors, and alignments in creative ways, it’s essential to maintain the readability of your content. It’s a good idea to adopt Dynamic Type so your text still looks good if people change text size on their device. Be sure to test your content with accessibility options turned on, such as bold text. For guidance, see Accessibility and Typography.
- **Make useful text selectable.** If a text view contains useful information such as an error message, a serial number, or an IP address, consider letting people select and copy it for pasting elsewhere.

#### Web views (https://developer.apple.com/design/human-interface-guidelines/web-views)

*Best practices*

- **Support forward and back navigation when appropriate.** Web views support forward and back navigation, but this behavior isn’t available by default. If people are likely to use your web view to visit multiple pages, allow forward and back navigation, and provide corresponding controls to initiate these features.
- **Avoid using a web view to build a web browser.** Using a web view to let people briefly access a website without leaving the context of your app is fine, but Safari is the primary way people browse the web. Attempting to replicate the functionality of Safari in your app is unnecessary and discouraged.

## Material

### Usage

- Material has no link component. Its guidance for the nearest component, the text button, says: use text buttons for
  the lowest-priority actions, especially when several options are offered; they sit on simple backgrounds, not on
  images or video; the container is not visible until someone interacts with the button.
- "Don't underline the text button. Use hyperlinked body text instead to emphasize links." (Buttons, Text style; the link
  goes to Material's typography guidance on hyperlinks, not read here.)
- When a screen has too many buttons, put further actions in a navigation rail, chips, text links or icon buttons
  (Buttons, Usage). Text links are named as a lighter alternative to a button.
- Text buttons are often in cards (to keep the focus on card content), dialogs (the missing container joins the action to
  the dialog text; align to the trailing edge) and snackbars ("Retry").

### Anatomy

- Text button: container (invisible until hovered, focused or pressed), label text, icon (optional, 18 px, before the label).
- A link in body text has no anatomy in the pages read.

### Variants and styles

- Text style is one of five colour styles; it has no toggle variant ("there is no toggle text button").
- Default only: label and icon in `primary`.

### States

- States for the text button: enabled, disabled, hovered, focused, pressed. The container is invisible at rest, but the
  state layer applies as for other styles.
- State layers: hover 8%, focus 10%, pressed 10% (Icon buttons specs; the token files name the layers without values).
- The text button's label colour is `primary` in every state, the state-layer colour is `primary`; disabled label colour
  `on-surface` at 38%.
- No visited state; the pages do not mention one.

### Behaviour

- Keyboard (buttons): Tab navigates to a button; Space or Enter activates it.
- Hover: a state layer fades in, so the container appears.
- Rapid clicks (web): use a modified motion curve to avoid resonant effects from overlapping animations.
- Opening in a new window: not mentioned.

### Best practices

- **Label text** is the most important element: 1 to 3 words, sentence case, never wrapped or truncated, always one line.
- **Label colour must be recognisable from non-button text and elements**, because a text button has no container.
- **Do not underline a text button.** Use hyperlinked body text to emphasise links.
- **Accessibility label matches the visible label text** ("Done", "Send", "Reply") and can carry extra context.
- **Keep labels concise** so they do not wrap at 200% text size (Android: two lines).
- **Use caution putting outlined and text buttons next to look-alikes** such as chips or large text.

### Do and don't

- Do use a text button for the lowest-priority action; do not underline it.
- Do use hyperlinked body text for links.
- Do keep a label to one line; do not wrap it.
- Do keep the label colour distinct from plain text.

### Measurements

- Text button: container height 40 px; icon 18 px; label from the `label-large` type role; container shape `corner-full`
  (fully rounded); touch target 48 x 48 dp for extra small and small sizes.
- Contrast: enabled buttons need 3:1 against the background, measured on the label text for the text style.
- State layers: 8% hover, 10% focus, 10% pressed. Disabled label 38%.
- Link underline thickness, offset and link colour values: not given.

### Accessibility

- Use cases: perform an action with a button; navigate to and activate it.
- Contrast: 3:1 on the label text for text buttons.
- Keyboard: Tab to reach, Space or Enter to activate.
- Name: the accessibility label matches the visible text; may add context.
- Button label at 200% text size: at most two lines on Android; otherwise offer another way to reach the full text in one
  tap (phone-only).

### Tokens

From `_md-comp-text-button.scss`, light scheme:

| Part | Value |
|---|---|
| Container height | 40 px |
| Container shape | `corner-full` |
| Label colour: rest, hover, focus, pressed | `primary` |
| Label type | `label-large` (font, size, line height, weight, tracking from the type scale) |
| Icon size | 18 px |
| Icon colour: rest, hover, focus, pressed | `primary` |
| State-layer colour: hover, focus, pressed | `primary` |
| State-layer opacity | hover, focus, pressed from `md-sys-state` (8%, 10%, 10% per the Icon buttons specs) |
| Disabled label | `on-surface` at 38% |
| Disabled icon | `on-surface` at 38% |
| Container colour, outline, elevation | none |

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

The tabs this note reads in full carry no Do, Don't or Caution captions.

## Where they agree

- Link text says where the link goes or what it does; neither accepts a vague name (Apple: no "Click here", a verb for
  action labels; Material: label is the most important element, concise).
- A link must be told from plain text by more than hue alone (Apple: colour is not the only signal; Material: the label
  colour of a container-less control must be recognisable from non-button text, and text buttons are never underlined
  because hyperlinks in body text handle that).
- Contrast is measured on the text itself (Apple 4.5:1 or 3:1 by size; Material 3:1 for text-button labels).
- A keyboard user reaches and activates the control (Apple Full Keyboard Access; Material Tab and Enter).
- The accessible name matches the visible text.

## Where they differ

- Apple has no underline guidance; its macOS `linkColor` is a system colour. Material says a text button must not be
  underlined and that links in body text are hyperlinked; it gives no hyperlink values in the pages read. The system
  keeps an underline on every link (colour of text is inherited), which satisfies both sources: Apple's "not colour alone"
  and Material's "do not underline a button".
- Material's text button is a button (an action) with the link-like look of coloured text; Apple has no text-only style
  in the pages read. The system keeps link and button apart: a link navigates, a quiet button acts.
- Material label colour is `primary` always; the system keeps link text in the surrounding text colour and puts the
  accent only on the line (and on hover). This follows Apple's "avoid using the same colour to mean different things",
  and the system's own accent rule.
- Material's rounded container on hover (corner-full) is not adopted: no rounded shapes.
- Material 40 px height and 48 dp targets are for buttons; a link inside a sentence has no target size of its own in
  either source.

## Pages read

Neither source has a link component page. The note was built from what each says about links and text-styled actions.

Apple (JSON converted to Markdown), all read in full:

- Text views: https://developer.apple.com/design/human-interface-guidelines/text-views (read in full; it says nothing about links)
- Web views: https://developer.apple.com/design/human-interface-guidelines/web-views (read in full)
- Buttons: https://developer.apple.com/design/human-interface-guidelines/buttons (read in full for the button note; reused here: roles, text-only buttons, image buttons; there is no plain or borderless style described)

Apple foundation pages, searched for links, link colour, link text and inline actions (another seat notes them in full):

- Color: https://developer.apple.com/design/human-interface-guidelines/color: "avoid using the same color to mean different things" (borderless button), "avoid relying solely on color ... interactivity", dynamic colours `Link` and `linkColor`, keyboard focus indicator colour.
- Writing: https://developer.apple.com/design/human-interface-guidelines/writing: verbs for button and link labels, "Click here", direct link to a setting, empty states with a link.
- Accessibility: https://developer.apple.com/design/human-interface-guidelines/accessibility: contrast table, more than colour alone, VoiceOver, keyboard, control sizes and spacing. It has no passage on links as such.

Material (via r.jina.ai), read in full: `buttons__overview`, `buttons__specs`, `buttons__guidelines`, `buttons__accessibility` (text button, nearest component). Token file `_md-comp-text-button.scss` read in full. The Material typography pages on hyperlinks were not available among the files; the text button guidelines point to them.

The system today: `page("link", ...)` in `design/guide/pages_components.py` (from line 133); `a`, `a:hover` and `:focus-visible` rules in `design/guide/tokens-components.css`; `.x-sa`, `.x-ext`, `a.x-sa.is-hover`, `a.x-sa.is-focus` in `design/guide/components.extra.css`. There is no `c-link` class and no `a:active`, `a:visited` or underline-thickness rule.

Not covered by either source: a visited state, opening in a new window, underline thickness and offset, link colour values.

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| link-01 | A link goes to another page or another place on the same page; it never runs an action (save, start, delete) | adopt | Usage section on the page | Apple buttons (intro: a button initiates an action); Material buttons/guidelines#Text style | link |
| link-02 | An action that starts, saves or deletes is a button, even if it looks like text | adopt | Practices row and the Do and Don't pair on the page | Apple buttons (intro); Material buttons/guidelines#Usage | button |
| link-03 | Write link text that says where the link goes; never "click here", "here" or "more" | adopt | Practices row 1 and its Don't pair | Apple writing#Best practices | writing |
| link-04 | Link text is the words that name the place, two to five words, inside the sentence; never a whole sentence | adopt | Practices row 4 | Apple writing#Best practices; Material buttons/guidelines#Label text (1 to 3 words) | link |
| link-05 | A standalone link (a line of its own) starts with a verb and says what opens ("View all 32 sessions") | adopt | Standalone variant | Apple writing#Best practices | link |
| link-06 | Keep link text on one line where it stands alone; do not truncate a standalone link | adopt | Standalone links are one line; an inline link may wrap with its sentence | Material buttons/guidelines#Label text | link |
| link-07 | Direct people to a setting with a link to it, not with a description of where it is | adopt | Add a Do and Don't pair ("Open notification settings") | Apple writing#Best practices | writing |
| link-08 | In an empty state, give a link or button to the next step | adopt | Link to the empty-state pattern | Apple writing#Best practices | writing |
| link-09 | Mark every link with a line under the text, not by colour alone | adopt | The `a` rule draws the underline; the text keeps the colour of the words around it | Apple color#Best practices; Apple accessibility#Vision | link |
| link-10 | Do not put the link line on anything that cannot be followed | adopt | The accent's "link line" use belongs to interactive text only; the colour page owns the list of five accent uses | Apple color#Best practices ("same colour, different meanings") | colour |
| link-11 | The link line has a contrast of at least 3:1 against its background | adapt | Today `--accent-line` (#E3A1C2) on white is about 2.1:1, below 3:1; since the line is the only mark of an inline link, darken it or use `--accent` for the line at rest. Needs a design decision | Apple accessibility#Vision; Material buttons/accessibility#Color contrast | colour |
| link-12 | Link text keeps a contrast of at least 4.5:1 (text up to 17 pt) or 3:1 (18 pt or bold) | adopt | Text inherits `--text` (18.4:1); hover `--accent-strong` is 9.8:1; `--accent` on white is 6.8:1 | Apple accessibility#Vision | colour |
| link-13 | A link keeps its colour for body text and puts the accent on the line, never a separate "link blue" | adopt | Specs: text colour inherits, line `--accent-line`, hover `--accent-strong` and `--accent` | Apple color#Best practices; Apple color#macOS (`linkColor` is a distinct system colour) | colour |
| link-14 | Do not underline a button or a quiet button; underline only links | adopt | Button note row button-34 states the same | Material buttons/guidelines#Text style | link |
| link-15 | A link is told apart from plain text and from a quiet button by its line and, when standalone, by weight 500 | adopt | Standalone weight 500 | Material buttons/guidelines#Text style (label colour recognisable from non-button text) | link |
| link-16 | Link states: rest, hover, focus, pressed; each has a different look | adapt | Page shows rest, hover, focus; add pressed (the system has no `a:active` rule today). Material text buttons have pressed as well | Apple buttons#Best practices (press state); Material buttons/specs#States | link |
| link-17 | Hover turns the text to `--accent-strong` and the line to `--accent`; nothing moves | adopt | `a:hover` rule exists | Material buttons/specs#States (hover state layer) | interaction |
| link-18 | Pressed: the line and text darken one step more (suggested `--accent-strong` for both) | adapt | New row for the States section; Material's pressed layer is 10%, hover 8% | Material icon-buttons/specs#States (8% and 10% layers); Material buttons/specs#States | interaction |
| link-19 | A focused link shows the system focus ring: 2 px `--accent`, offset 2 px | adopt | `:focus-visible` global rule; `.is-focus` for the specimen | Apple color#macOS (keyboard focus indicator); Material buttons/specs#States | accessibility |
| link-20 | Focus is shown by an outline, not only by colour | adopt | Outline 2 px | Apple color#Best practices | accessibility |
| link-21 | A visited link looks the same as an unvisited one | adopt | Page already says so; neither source mentions a visited state | none (neither source mentions visited); current page | link |
| link-22 | A disabled link does not exist: remove it or turn it into plain text with the reason | adapt | Material has a disabled text button (label `on-surface` at 38%); a link that cannot be followed is plain text | Material text-button tokens (disabled label) | link |
| link-23 | Enter follows a focused link; it is in the tab order where it sits in the text | adopt | Accessibility row 1; Space does not follow a link (Space is for buttons) | Apple accessibility#Motor (Full Keyboard Access); Material buttons/accessibility#Keyboard (Tab, Space or Enter for buttons) | accessibility |
| link-24 | A link is an `a href` element; never a button, div or span with a click handler | adopt | Accessibility row 1 | Apple accessibility#Vision (VoiceOver); Material buttons/accessibility | link |
| link-25 | The accessible name of a link is its visible text; add context only after it | adopt | Accessibility row 2 | Material buttons/accessibility#Labeling elements | accessibility |
| link-26 | Link text makes sense out of context, as screen readers list links alone | adopt | Practices row 1 | Apple writing#Best practices | accessibility |
| link-27 | A link to another site carries the external icon after the text, with hidden text "opens another site" | adopt | External variant; Accessibility row 3 | none (neither source covers it); Apple web-views#Best practices (leaving the app is a significant step) | link |
| link-28 | A link opens in the same window; one that opens another window or tab says so in its name or icon text | adapt | Neither source covers new windows; the external link already carries "opens another site"; extend the hidden text to "opens in a new tab" where it applies | none (neither source says anything about new windows) | link |
| link-29 | Do not build a browser inside a page: show other sites by link, and use an embedded view only for a brief visit | adopt | Add to External links text | Apple web-views#Best practices | link |
| link-30 | If a link opens content inside the page (a panel or an embedded view) that can show several pages, give it back and forward controls | adopt | Only for embedded views; links to pages use the browser's own | Apple web-views#Best practices | link |
| link-31 | Do not use the link look for text that does not navigate | adopt | Same as link-10 | Apple color#Best practices | colour |
| link-32 | Keep text around a link selectable, so people can copy useful text such as error messages, serial numbers and IP addresses | adopt | No `user-select: none` on body text or links | Apple text-views#Best practices | typography |
| link-33 | Keep link text legible: no smaller than the surrounding text; inline links take the size and weight of the sentence | adopt | Inline variant | Apple text-views#Best practices | typography |
| link-34 | An inline link has no target size of its own; a standalone link has a clear space around it of 12 px | adapt | Apple gives about 12 pt around bordered elements and about 24 pt around borderless ones; inline links sit in text, so the rule applies to standalone links only | Apple accessibility#Motor | spacing |
| link-35 | A standalone link at least 28 px tall (the minimum target) where it is a click target of its own, as in a list of links | adopt | Row height 32 px (compact) or 40 px (comfortable) | Apple accessibility#Motor; Material buttons/specs#Target areas | interaction |
| link-36 | A link has no container, no rounded hover shape and no pill | leave | Dawid's rule: no pills or fully rounded shapes | Material text-button tokens (container-shape `corner-full`) | shape |
| link-37 | Do not place links beside chips or tags that look alike; the line and the text colour tell a link from them | adopt | Add a Don't on the page; Material warns that outlined and text buttons resemble chips | Material buttons/guidelines#Label text | link |
| link-38 | Do not use all capitals or tracking for link text | leave | Dawid's rule: no tracked all-caps labels | Material buttons/guidelines#Label text (sentence case); `label-large` tracking token | typography |
| link-39 | Use a link rather than a button for lower-priority "go to" items beside buttons; a quiet button is not a link | adopt | Cross-reference from the Button page | Material buttons/guidelines#Usage (text links as lighter alternative) | button |
| link-40 | A text button in a dialog is a button; a link inside a dialog's text is still a link | adopt | Dialog text uses the same link look | Material buttons/guidelines#Text style | popover-dialog |
| link-41 | Do not set links on images, video or other busy backgrounds without a plain backing | adopt | Material cautions text buttons on images; a link over an image needs a solid surface behind it | Material buttons/guidelines#Text style | link |
| link-42 | Do not overlap animations on repeated clicks; link hover and press share one 100 ms transition | adopt | `--d-state` | Material buttons/accessibility#Rapid clicks | motion |
| link-43 | A link must not say anything with colour alone, so hover and focus show both a change of colour and a change of mark (line colour, outline) | adopt | Hover changes text and line; focus draws an outline | Apple color#Best practices; Apple accessibility#Vision | accessibility |
| link-44 | A link's colour has a dark-theme variant | leave | dark theme only: the system is light only | Apple color#Best practices (light, dark and increased contrast) | colour |
| link-45 | Link colours meet contrast at one setting with margin, since the system has no separate increased-contrast scheme | adapt | Apple asks for an increased-contrast variant of custom colours; the system is one light theme, so the single scheme must pass the 4.5:1 rule (link-12) and link-11 | Apple color#Best practices; Apple accessibility#Vision | colour |

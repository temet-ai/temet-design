---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: status-label
title: Status label
sources:
  apple:
    - title: Labels
      url: https://developer.apple.com/design/human-interface-guidelines/labels
    - title: Color (passages on status, meaning and colour alone)
      url: https://developer.apple.com/design/human-interface-guidelines/color
    - title: Accessibility (passages on contrast and colour alone)
      url: https://developer.apple.com/design/human-interface-guidelines/accessibility
    - title: Feedback (status passages)
      url: https://developer.apple.com/design/human-interface-guidelines/feedback
    - title: Alerts (the non-intrusive label passage)
      url: https://developer.apple.com/design/human-interface-guidelines/alerts
  material:
    - title: Badges – overview
      url: https://m3.material.io/components/badges/overview
    - title: Badges – specs
      url: https://m3.material.io/components/badges/specs
    - title: Badges – guidelines
      url: https://m3.material.io/components/badges/guidelines
    - title: Badges – accessibility
      url: https://m3.material.io/components/badges/accessibility
    - title: Chips – overview
      url: https://m3.material.io/components/chips/overview
    - title: Chips – specs
      url: https://m3.material.io/components/chips/specs
    - title: Chips – guidelines
      url: https://m3.material.io/components/chips/guidelines
    - title: Chips – accessibility
      url: https://m3.material.io/components/chips/accessibility
    - title: Badge tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-badge.scss
    - title: Assist chip tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-assist-chip.scss
    - title: Suggestion chip tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-suggestion-chip.scss
---

# Status label: reference notes

A status label says what state a thing is in (a session, a fleet, a check) with an icon, a word and a colour, always
all three. It is static text, not a control. Neither source has a "status label" page, so this note draws on the
nearest pages. Apple's Labels page gives the rules for static text; Apple's Color, Accessibility and Feedback pages
give the rules for status colours and for not relying on colour alone (those are foundation pages another seat notes in
full; only the passages that bear on status labels are recorded here). Material's Badges page covers counts and dots;
its Chips page covers assist and suggestion chips, the nearest thing to a labelled state (filter and input chips are
interactive and belong to other notes; only what bears on a non-interactive label is kept). The system's own page is
`page("status-label", ...)` in `design/guide/pages_components.py` with the `c-status` rules in
`design/guide/tokens-components.css`.

## Apple

### Usage

- **Labels page.** "A label is a static piece of text that people can read and often copy, but not edit." Labels
  display text in buttons, menu items and views to help people understand the current context and what they can do
  next. Three uses are named: inside a button (what the button does), inside a list (describing each item, "often
  accompanied by a symbol or an image"), and inside a view (context that introduces a control or describes a common task).
- **Use a label for a small amount of text that people do not need to edit.** To edit a small amount of text use a text
  field; for a large amount, a text view.
- **Feedback page, status.** Feedback can communicate "the current status of something". "It often works well to
  display status information in a passive way so that people can view it when they need it"; a warning about data loss
  needs to interrupt. Match the significance of the information to the way it is delivered.
- **Alerts page.** A status that is only informative should not be an alert: "when a server connection is unavailable,
  Mail displays an indicator that people can choose to learn more." At startup, "show cached or placeholder data and a
  nonintrusive label that describes the problem" rather than an alert.

### Anatomy

- A label is a piece of text, with an optional symbol or image beside it in lists. Apple names no other parts.
- Four system label colours give text relative importance: label (primary information), secondary label (a subheading
  or supplemental text), tertiary label (text that describes an unavailable item or behaviour), quaternary label
  (watermark text).

### Variants and styles

- Plain or styled text. Apple gives no status-label variants. The label colour levels above are the only style set.
- Apple does not define a status colour set for labels; it defines system colours (red, green and others, with light,
  dark and increased-contrast values) and tells designers to use them consistently when they carry meaning.

### States

- Apple gives no states for a label. A label is not interactive. "Tertiary label: text that describes an unavailable
  item or behavior" is the nearest to a disabled look.

### Behaviour

- **Make useful label text selectable.** "If a label contains useful information, like an error message, a location, or
  an IP address, consider letting people select and copy it."
- A label supports Dynamic Type by default (where available). The macOS note: to show uneditable text use
  `isEditable` on `NSTextField`.

### Best practices

- **Use a label to display a small amount of text that people don't need to edit.**
- **Prefer system fonts.** If you adjust the style or use custom fonts, "make sure the text remains legible".
- **Use system-provided label colors to communicate relative importance** (the four above).
- **Make useful label text selectable** (error message, location, IP address).
- **Color: communicate status and feedback.** Colour can "communicate status and feedback, and help people understand
  information". Use system colours where possible; they adapt to vibrancy and accessibility settings.
- **Color: avoid using the same color to mean different things.** "Use color consistently throughout your interface,
  especially when you use it to help communicate information like status or interactivity."
- **Color: avoid relying solely on color to differentiate between objects, indicate interactivity, or communicate
  essential information.** "Be sure to provide the same information in alternative ways so people with color blindness
  or other visual disabilities can understand it. For example, you can use text labels or glyph shapes to identify
  objects or states."
- **Color: avoid colours that make content hard to perceive.** "Insufficient contrast can cause icons and text to blend
  with the background", and "people who are color blind might not be able to distinguish some color combinations".
- **Color: consider other cultures.** "Red communicates danger in some cultures, but has positive connotations in other
  cultures. Make sure the colors in your app send the message you intend." (Apple's example: a rising stock is green in
  English markets and red in Chinese.) The word, not the colour, must carry the meaning.
- **Color: avoid hard-coding system colour values.** Documented values are for reference and "may fluctuate from release
  to release"; use the colour APIs.
- **Color: apply colour sparingly on Liquid Glass.** "Reserve it for elements that truly benefit from emphasis, such as
  status indicators or primary actions." (Liquid Glass is not part of this system.)
- **Color: wide colour.** "Visual data and status indicators that use wide color can be more meaningful" (Display P3,
  16 bits per channel, PNG).
- **Color: light, dark and increased contrast.** All colours must work in light, dark and increased-contrast contexts.
- **Accessibility: strive to meet colour contrast minimums.** WCAG Level AA values used by Accessibility Inspector:

  | Text size | Text weight | Minimum contrast ratio |
  |---|---|---|
  | Up to 17 pts | All | 4.5:1 |
  | 18 pts | All | 3:1 |
  | All | Bold | 3:1 |

  If the app does not meet this by default it should provide a higher-contrast scheme when Increase Contrast is on.
  Check light and dark appearances.
- **Accessibility: prefer system-defined colours** (they have accessible variants).
- **Accessibility: convey information with more than colour alone.** "Some people have trouble differentiating between
  certain colors and shades. For example, people who are color blind may have particular difficulty with pairings such
  as red-green and blue-orange. Offer visual indicators, like distinct shapes or icons, in addition to color to help
  people perceive differences in function and changes in state."
- **Feedback: make all feedback accessible.** Use several ways at once: "when you provide feedback using color, text,
  sound, and haptics, people can receive it whether they silence their device, look away from the screen, or use
  VoiceOver."
- **Feedback: consider integrating status feedback into your interface.** "When status feedback is available near the
  items it describes, people get important information without having to take action or leave their current context."
  (Mail shows the last update and the unread count in the toolbar: "unobtrusive but easy for people to check".)

### Do and don't

- Do: provide the same information as text labels or glyph shapes, as well as colour.
- Do: use a colour for one meaning throughout.
- Do: show a problem at startup with a non-intrusive label and cached data.
- Don't: use colour alone for essential information.
- Don't: use an alert merely to give information.
- Don't: redefine what a dynamic system colour means (for example, the separator colour as a text colour).

### Measurements

- Contrast: 4.5:1 for text up to 17 pt (all weights), 3:1 for 18 pt text and for bold text.
- Apple gives no size, padding or icon measurement for labels.

### Accessibility

- Labels support Dynamic Type; text should stay legible at larger sizes.
- Colour is never the only carrier of status; add icons or text. Contrast minimums as above.
- VoiceOver reads the label's text, so the text must say the state.

### macOS

- Uneditable text in an `NSTextField` (`isEditable` off). Nothing else specific. (The macOS colour list includes
  label, secondary label, tertiary label and quaternary label colours.)

### Other platforms

- iOS, iPadOS, tvOS, visionOS: no additional considerations on the Labels page.
- watchOS: date, time and countdown text components, adjusted automatically to fit the space; used in complications.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Labels (https://developer.apple.com/design/human-interface-guidelines/labels)

*Best practices*

- **Use a label to display a small amount of text that people don’t need to edit.** If you need to let people edit a small amount of text, use a text field. If you need to display a large amount of text, and optionally let people edit it, use a text view.
- **Prefer system fonts.** A label can display plain or styled text, and it supports Dynamic Type (where available) by default. If you adjust the style of a label or use custom fonts, make sure the text remains legible.
- **Use system-provided label colors to communicate relative importance.** The system defines four label colors that vary in appearance to help you give text different levels of visual importance. For additional guidance, see Color.
- **Make useful label text selectable.** If a label contains useful information — like an error message, a location, or an IP address — consider letting people select and copy it for pasting elsewhere.

## Material

Material has no status-label component. The nearest are the large and small badges (counts and a dot) and the assist
and suggestion chips (short labels with an optional icon). Badges are about navigation items and icons.

### Usage

- **Badges** "show notifications, counts, or status information on navigation items and icons". They indicate "a
  notification, item count, or other information relating to a navigation destination" and sit "on the ending edge of
  icons, typically within other components" (navigation bar, navigation rail, app bar, tabs).
- **Small badge**: "a simple circle, used to indicate an unread notification"; no text. **Large badge**: contains label
  text communicating item count information.
- **Chips** "help people enter information, make selections, filter content, or trigger actions". Four variants:
  assist (smart or automated actions), filter, input, suggestion (dynamically generated suggestions).
- **Chips aren't buttons.** Chips are dynamic to the situation and appear as a group of interactive elements; buttons
  appear consistently. "Use chips to enhance a person's current journey. Use buttons to progress them through the
  product." Actions that move people to the next or previous step "should always be displayed as buttons". A chip
  represents a forking path; a button a linear step. "Don't display a single chip by itself. Chips should appear in a
  set." There should be no more than 3 buttons in one arrangement.
- Chip purpose table: action (assist chip), filter (filter chip), information the user authored (input chip),
  information the product authored (suggestion chip). So a chip that merely shows information is an input chip (user
  content) or a suggestion chip (product suggestion), both interactive.
- Chips are interactive. None of Material's chips is a read-only state label.

### Anatomy

- **Small badge**: one shape, no text.
- **Large badge**: container and label (parts 2 and 3); the specs add a maximum-character-count container and label
  (parts 4 and 5).
- **Assist chip**: container, label text, leading icon (optional). **Suggestion chip**: container, label text only.
  (Filter and input chips add a trailing icon.)
- Chip container: "slightly rounded with an 8dp corner", with an outline on regular backgrounds; may be elevated on an
  image or dynamic background.

### Variants and styles

- Badge: small (6 dp circle) and large (label text). Badge containers are anchored inside the icon's bounding box; as
  the count grows the width expands and the placement stays.
- Chip: flat (outlined) and elevated. "Use an outline to define the edge of the chip's container on regular
  backgrounds." Elevation only on images or complicated backgrounds, "shouldn't be elevated when placed directly on the
  page"; do not use elevation for the pressed state, use the ripple.
- Aug 2024 update: stroke colour changed from **outline** to **outline variant**, "softened to improve visual hierarchy
  between chips and buttons".
- M2 to M3: chip shape is now a rounded rectangle; action chips split into assist and suggestion chips.

### States

- Badge states are those of the navigation destination it sits on: inactive with label, inactive, active with label,
  active without label (bar), active without label (rail), each with small, large and large maximum-count badges (15
  combinations).
- Chip states: enabled, disabled, hovered, focused, pressed, dragged, each selected or unselected, flat or elevated.
  Disabled label text is `on-surface` at 0.38 opacity; disabled outline `on-surface` at 0.12.
- **In navigation bars, hide the badge once the destination has been selected.** "When a badge is used to indicate an
  unread notification, the badge gets hidden once it's selected."

### Behaviour

- **Badges**: placed at a fixed position; "don't change the position of the badge arbitrarily or place the badge over
  the icon". For right-to-left languages change the position to the other side.
- **Assist chips** act "as though the person asked an assistant to complete the action"; they appear dynamically after
  primary content (below a card or persistent at the bottom of a screen); their text "begins with a short verb, like
  Get or Add" and adjusts when the state changes, such as Save to Saved. They can show progress and confirmation.
- **Suggestion chips**: nouns or short phrases; "place them inline as a row of options, not listed vertically.
  Overflowing chips should break to the next line." One-row fields can scroll horizontally.
- **Horizontal overflow** (accessibility tab): when there are too many chips, show them all and avoid scrolling,
  either by reflowing with a leading "Show all" filter chip or with a leading menu button.
- **Keyboard** (interactive chips): Tab to a chip or chip group; Space or Enter activates, selects or deselects; Backspace
  or Delete removes an input chip; arrows move between chips.

### Best practices

- **Badge colour**: "Use the default color mapping" (container `error`, label `on-error`) "to avoid color conflict
  issues". "Avoid using custom color roles for the badge container and label text. If custom roles are necessary, make
  sure they have contrast of at least 3:1."
- **Badge label text**: counts or a status; "the maximum number of characters within large badge label text is four,
  including a + to indicate more" (quantities over 999 show as "999+"). "Truncate badge labels as needed"; "don't let
  the badge get cut off or collide with another element".
- **Badge placement**: use a large badge for counts "when visual collisions aren't an issue, such as in a navigation
  rail"; use a small badge when space is tight, such as app bars, where "small badges won't run into the edge of the
  screen" (caution); "when an icon with a badge is followed by text or another element, place a large badge at the
  trailing edge"; avoid a large badge that overlaps the icon and text in a tab (use the trailing edge or a small badge).
- **Chip label**: "20 characters or fewer"; "the same typography style as buttons"; "skip conventional grammar rules,
  such as articles (take 'a' walk), to save space". Keep labels short; truncate in a wrapped layout and when wider than
  the window.
- **Write assist chips like buttons: start with a verb.** Suggestion chips are nouns or short phrases (20 characters).
- **Leading icon**: use a system icon to help identify a chip's category. Default icon colour `primary`; `on-surface-variant`
  when less emphasis is wanted.
- **Chip spacing**: "Keep an 8dp minimum space between chips." Minimum 48 dp target regardless of placement or
  density; the target may extend beyond the visible container.
- **Contrast**: "The chip label needs at least 3:1 contrast with the background." High contrast "helps differentiate chips
  clustered together". Badges "must use default color with at least 3:1 contrast".
- **Interactive indicator**: Material requires a secondary indicator that a chip is interactive (a label before the
  group such as "Select type", page context such as "Filter results", the `outline` role for 3:1 contrast, or an
  interactive label or leading icon). A status label is not interactive, so it must not borrow this look.
- **Density**: "Don't apply density to chips by default": that lowers targets below 48x48 CSS pixels.

### Do and don't

- Do: keep chip labels short; use outline on regular backgrounds; use the default badge colour; change badge position
  for RTL; truncate badge labels; use trailing placement when a badge would overlap text; hide an unread badge on select.
- Don't: avoid chip labels over 20 characters; elevate chips placed directly on the page; use elevation for pressed;
  show a single chip alone; replace major actions with chips; move a badge arbitrarily or over the icon; use custom
  badge colours under 3:1; let a badge be cut off or collide; use a large badge where it overlaps a trailing element.

### Measurements

Badges (specs tab, dp):

| Attribute | Value |
|---|---|
| Small badge shape | 3 dp corner radius |
| Small badge size (H x W) | 6 dp |
| Large badge shape | 8 dp corner radius |
| Large badge one digit size (H x W) | 16 dp |
| Large badge max character count size (H x W) | 16 x 34 dp |
| Small badge: top trailing icon corner to bottom leading badge corner | 6 x 6 dp |
| Large badge: top trailing icon corner to bottom leading badge corner | 14 x 12 dp |
| Large badge padding between badge and text container | 4 dp |

Assist chip and suggestion chip (specs tab, dp; same values for both): height 32; shape 8 dp radius; icon 18; vertical
label alignment centred; horizontal label alignment start; left and right padding 16 without an icon and 8 with an icon;
padding between elements 8. Input chips add a minimum 48 dp target for the close icon. Chips need an 88 dp minimum width
(or 42 dp for the label) to hold a 48 x 48 dp trailing target.

### Accessibility

- **Badge reading**: the accessibility label is read after its navigation destination. "Any numerical badges will have
  their number read, while non-counting badges will simply announce **New notification**."
- People should be able to understand dynamic badge information and act on a badge's destination.
- **Chips**: a chip that performs an action "should present the same semantics as a button". Labels: the chip's text
  ("{chip content}"), role gridcell (web, basic chip), button or checkbox for two actions; "Image / Icon within chip:
  hide image" (the icon is decorative); remove icon is "Remove {chip content}".
- Contrast: badge 3:1; chip label 3:1.

### Tokens

Badge (`_md-comp-badge.scss`): container `error` (small and large); large label `on-error`; large label type
label-small (11 px / 16 px line, weight medium, tracking 0.03125 rem); shape `corner-full` for both (9999 px); small size
6 px; large size 16 px.

Assist chip (`_md-comp-assist-chip.scss`): container height 32 px; shape `corner-small` (8 px); label type label-large
(14 px / 20 px line, weight medium, tracking 0.00625 rem); label colour `on-surface`; flat outline `outline`, 1 px;
disabled outline `on-surface` 0.12; disabled label and icon 0.38; leading icon 18 px in `primary`; state layer
`on-surface` at hover 0.08, focus 0.12, pressed 0.12, dragged 0.16; flat elevation level 0; elevated container
`surface-container-low`, level 1 (hover level 2, focus level 1, pressed level 1); dragged level 4 (8 px elevation
value in `sys-elevation`; levels 0 to 5 are 0, 1, 3, 6, 8, 12).

Suggestion chip (`_md-comp-suggestion-chip.scss`): the same, with label and state-layer colour `on-surface-variant`,
outline `outline`, no icon token.

System tokens used: `sys-shape` (corner-small 8 px, corner-full 9999 px, corner-extra-small 4 px), `sys-state`
(opacities above), `sys-typescale` (label-small, label-large), `sys-elevation`.

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### badges/guidelines (https://m3.material.io/components/badges/guidelines)

- Do: Change the position of the badge for right-to-left languages
- Don't: Badges have fixed positions. Don’t change the position of the badge arbitrarily or place the badge over the icon.
- Do: Use the default badge color
- Don't: Avoid using custom color roles for the badge container and label text. If custom roles are necessary, make sure they have contrast of at least 3:1.
- Do: Truncate badge labels as needed
- Don't: Don’t let the badge get cut off or collide with another element
- Do: Use a large badge to show count information when visual collisions aren’t an issue, such as in a navigation rail
- Caution: Use a small badge when spaces are tightly constrained, such as app bars. Small badges won’t run into the edge of the screen.
- Do: When an icon with a badge is followed by text or another element, place a large badge at the trailing edge
- Don't: Avoid using a large badge when it might overlap with a trailing element. Either place it at the trailing edge or use a small badge instead.

#### badges/accessibility (https://m3.material.io/components/badges/accessibility)

- Do: Badges must use default color with at least 3:1 contrast
- Don't: Avoid using custom color roles for the badge container and label text. If custom roles are necessary, make sure they have contrast of at least 3:1.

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

- Colour is not enough: Apple says to use text labels or glyph shapes with colour; Material's badge accessibility tab
  tells screen readers to read a count or "New notification", and its text fields (see the inline-message note) say an
  error icon is a second indicator "for people with visual impairments".
- A status or count sits beside the thing it describes, not in a separate place (Apple: "near the items it describes";
  Material: badges on the item's ending edge).
- Contrast: both set a minimum (Apple 4.5:1 for small text; Material 3:1 for chip labels and badges).
- Keep wording short: Apple alerts want brief text; Material chips 20 characters, badges four characters.
- Passive over interrupting: Apple's status "in a passive way"; Material's badge "uses only shape to indicate a status
  change".

## Where they differ

- **Contrast level.** Apple's table asks 4.5:1 for text up to 17 pt; Material asks 3:1 for chip labels. This system
  follows Apple: status words are 13 px text, so 4.5:1 (all five status colours pass on `--surface` and `--ground`; the
  lowest on `--sunken` is 4.55:1, warning).
- **Interactive or static.** Material's assist and suggestion chips are interactive buttons with state layers; Apple's
  label is static. A status label is static, so this system follows Apple and keeps chips' wording and length limits only.
- **Verb or state.** Material writes assist chips like buttons (verb first); a status label is a state (Failed, Needs
  you), which matches the system's page and neither source.
- **Shape.** Material rounds chip containers (8 dp) and badges to full circles (`corner-full`, 3 dp small / 8 dp large
  in the specs table); the system's status label has no container, and a count badge, if one is drawn, uses cut corners.
- **Dot badge.** Material's small badge uses shape alone; the system never shows a status by shape or colour alone.
- **Text and token disagree.** The badge specs tab says "3dp corner radius" (small) and "8dp corner radius" (large); the
  token file sets both shapes to `corner-full`. The tab is quoted as the current site.
- **Colour roles.** Material gives badges one colour (`error` on `on-error`); this system has five status colours with
  one icon each and uses a count badge only for counts, not for statuses.
- **Icon to word gap.** The system's status label uses 4 px (`--s1`) today; the icons page rule is 8 px icon-to-text
  and Material's chip padding between elements is 8 dp. This note recommends 8 px.

## Pages read

Apple (JSON converted to Markdown):

- Labels: https://developer.apple.com/design/human-interface-guidelines/labels (read in full)
- Color: https://developer.apple.com/design/human-interface-guidelines/color (searched for status, colour for meaning, colour alone, contrast, culture and system colours; the passages that bear on status labels are recorded; the page is a foundation page another seat notes in full)
- Accessibility: https://developer.apple.com/design/human-interface-guidelines/accessibility (searched for colour alone, contrast and animation; passages recorded; foundation page)
- Feedback: https://developer.apple.com/design/human-interface-guidelines/feedback (read in full)
- Alerts: https://developer.apple.com/design/human-interface-guidelines/alerts (read in full; the non-intrusive label passage used)

Material tabs (via r.jina.ai; all four tabs of each loaded with text; the specs tabs' token tables are drawn by script, so values come from the token files):

- Badges: overview, specs, guidelines, accessibility (read in full)
- Chips: overview, specs, guidelines, accessibility (read in full; the filter and input chip parts are recorded only where they bear on a non-interactive label)

Material token files (read in full): `badge.scss`, `assist-chip.scss`, `suggestion-chip.scss`, and `sys-shape.scss`,
`sys-state.scss`, `sys-typescale.scss`, `sys-elevation.scss`, `sys-motion.scss`.

The system today: `page("status-label", ...)` (lines 716 to 768) with `_st` and `_STATUS` in `design/guide/pages_components.py`, and
the `c-status` rules in `design/guide/tokens-components.css` (lines 145 to 146). No page or tab could not be read.
Contrast ratios in rows 21 and 22 were computed from the hex values in `tokens-components.css`.

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| status-label-01 | A status label is static text: not a button, not a link, not a tag filter; it has no hover, pressed or focus look and no tab stop | adopt | Usage section already says what it is not; the Usage "not for" list adds buttons and filters | Apple labels (intro); Material chips/guidelines#Chips aren't buttons | status-label |
| status-label-02 | If a status must open something (a log, a detail), put it inside a button or link, never make the label itself interactive | adapt | Material makes chips interactive; here the label stays static and a button or link wraps it, with that component's states and 28 px minimum target | Material chips/guidelines; Material chips/accessibility | status-label |
| status-label-03 | A status label does not borrow the look of an interactive chip: no outline box, no state layer, no leading verb | adapt | Material requires an interactive chip to show a secondary indicator; the label avoids all of them so it reads as text | Material chips/accessibility#Showing chip interactivity | status-label |
| status-label-04 | Every status label is an icon, a word and a colour, all three, every time | adopt | Page rule "Icon, word and colour" | Apple color#Best practices; Apple accessibility; Material badges/guidelines | status-label |
| status-label-05 | Each status has one icon that means that status only; the five are info (info), success (ok), warning (warn), danger (stop), neutral (wait); different words under one status keep its icon and colour | adopt | The five statuses table; the Do and don't about two danger words | Apple color#Best practices (same colour, one meaning); Apple accessibility | status-label |
| status-label-06 | The five status icons differ in outline, not only in colour (red-green and blue-orange pairs must be told apart by shape) | adopt | Icons are distinct glyphs (info, ok, warn, stop, wait); check the set stays distinct in a colour-blind simulation | Apple accessibility ("distinct shapes or icons") | status-label |
| status-label-07 | Never show a status as a dot, square or other shape in a colour with no word | leave | Dawid's rule: status always icon plus word plus colour. Material's small badge (a 6 dp circle) and the page's Don't (coloured squares) are both this | Material badges/guidelines#Container | status-label |
| status-label-08 | A status colour means status only, never decoration or emphasis | adopt | Colour page owns the roles; the label uses `--info`, `--success`, `--warning`, `--danger`, `--neutral` only for status | Apple color#Best practices | colour |
| status-label-09 | Reference status colours through tokens, never hard-coded hex | adopt | `c-status.info` and the other four use `var(--info)` etc. | Apple color#System colors | status-label |
| status-label-10 | A status colour's icon uses the same colour as its word | adapt | Material's leading icon is `primary` or `on-surface-variant`; here the icon is always the status colour | Material chips/guidelines#Leading icon | status-label |
| status-label-11 | Pick the status from what the person should do: danger needs fixing, warning needs a person soon, info is under way, success finished well, neutral nothing is happening | adopt | Best practices "Pick the status from what the person should do" | Apple feedback#Best practices (status, success or failure, warning, correction) | status-label |
| status-label-12 | Word wording: one or two words that name a state ("Failed", "Needs you"), not an action; a longer explanation is an inline message | adapt | Material starts assist chips with a verb; a status word is a state, not an action | Material chips/guidelines#Assist chips | status-label |
| status-label-13 | A status label is 20 characters or fewer, counting any number | adopt | Material's limit, applied to the label (page examples are 4 to 15 characters) | Material chips/guidelines#Label text | status-label |
| status-label-14 | Drop articles and grammar in the word ("Needs you", not "It needs you") | adopt | Word list in the statuses table | Material chips/guidelines#Label text | status-label |
| status-label-15 | Put a count inside the word: "2 failed", "3 over budget"; a number alone beside an icon is not a status label | adopt | Best practice "Put the count in the word" | Material badges/guidelines#Label text | status-label |
| status-label-16 | Write the word in sentence case, with no all-caps, no tracking and no ending full stop | adapt | Material's label type has tracking (label-large 0.00625 rem, label-small 0.03125 rem); here the label is `--type-label` 500 with no tracking | Material tokens (assist-chip, badge) | writing |
| status-label-17 | Status text is Archivo at `--type-label`, 13 px, weight 500 | adapt | Apple says prefer system fonts and keep text legible; here the system face and size apply | Apple labels#Best practices | typography |
| status-label-18 | The status label has no container: no fill, no border, no radius; it sits on the surface of its row or card | adapt | Material draws a 32 dp chip with an 8 dp rounded corner and a 1 px outline; here the label is text only. If a container is ever drawn it takes cut corners | Material chips/specs | shape |
| status-label-19 | Never use a pill or fully rounded container for a status label or count | leave | Dawid's rule: no pills or fully rounded shapes. Material badges use `corner-full` | Material badge tokens | status-label |
| status-label-20 | Do not elevate a status label | adapt | Material elevates chips on images; a status label stays flat, and on an image it sits on a solid `--surface` panel | Material chips/guidelines#Container | elevation |
| status-label-21 | Status word and icon contrast at least 4.5:1 on `--surface`, `--ground` and `--sunken` | adopt | Measured here: info 6.65, 5.99, 5.58; success 5.55, 5.00, 4.65; warning 5.43, 4.89, 4.55; danger 5.60, 5.05, 4.70; neutral 6.48, 5.84, 5.44 (surface, ground, sunken). Apple's 4.5:1 for text up to 17 pt, over Material's 3:1 | Apple accessibility#Vision; Material chips/accessibility | status-label |
| status-label-22 | Check contrast again when a status label sits on a tinted fill | adopt | On the `-subtle` fills the five colours measure 5.71 (info), 4.79 (success), 4.80 (warning), 4.73 (danger) and 5.44 (neutral); keep each at 4.5:1 or more | Apple accessibility#Vision | status-label |
| status-label-23 | A status colour never carries the status alone, in labels, messages, table rows or charts | adopt | Rule paragraph on the page; accessibility page states colour never alone | Apple accessibility; Apple color | accessibility |
| status-label-24 | The word carries the meaning, not the colour, because a colour's meaning varies between readers and cultures | adopt | Page rule paragraph; the word must name the state | Apple color#Best practices (cultures) | status-label |
| status-label-25 | Use a status label, not an alert, for a passive problem such as no connection; show cached data with it | adopt | Usage: a one-word state; the inline message handles a sentence | Apple alerts#Best practices; Apple feedback | status-label |
| status-label-26 | Show a status near the thing it describes, passively, so it can be read without leaving context | adopt | Table cells, card corners, page headers | Apple feedback#Best practices | status-label |
| status-label-27 | Give feedback in more than one channel: colour, icon and word (the desktop has no haptics or sound for this) | adapt | Apple lists colour, text, sound and haptics; here the three channels are icon, word, colour | Apple feedback#Best practices | status-label |
| status-label-28 | Status text is plain, selectable text, not an image or a canvas drawing | adopt | The word is real text so people can select and copy it | Apple labels#Best practices | status-label |
| status-label-29 | The word is the accessible text; the icon is decorative and hidden from screen readers (`aria-hidden`) | adopt | Page Accessibility section | Apple labels; Material chips/accessibility ("Hide image") | status-label |
| status-label-30 | A status that changes while the page is open sits in a polite live region | adopt | Page Accessibility section | Material badges/accessibility; Apple feedback | accessibility |
| status-label-31 | One word and one icon per status in a table cell; the status column is its own column, left-aligned, and the cell holds one label | adapt | Row height follows the data-table density (40 or 32 px); no row shows two labels | Apple labels (list item with a symbol) | data-table |
| status-label-32 | In a card, the status label sits at the end of the title row, one per card | adapt | Hero shows labels in a row list; card page owns the position | Apple labels (list item label) | card |
| status-label-33 | In a page header the status label sits next to the title at the label size, never larger than the heading text | adapt | Material gives no header rule; Apple's label stays with its subject | Apple feedback#Best practices | page-header |
| status-label-34 | A row of status labels wraps to a new line; it never scrolls sideways and never collapses behind a "show all" | adapt | Material wraps or scrolls chip sets and reflows with a "Show all" chip; here labels wrap only | Material chips/accessibility#Horizontal overflow; Material chips/guidelines#Placement | status-label |
| status-label-35 | Keep 8 px between labels placed side by side in a group | adopt | `x-group` spacing; Material keeps 8 dp between chips | Material chips/guidelines#Placement | spacing |
| status-label-36 | Icon is 14 px (`--size-icon-sm`), word 13 px at weight 500; the status label has one size | adapt | Material chip icon is 18 dp and a 32 dp container; this system has no size variants, so a label never grows with its surroundings | Material chips/specs (assist chip) | status-label |
| status-label-37 | The gap from icon to word is 8 px | adapt | Material padding between elements is 8 dp and the icons page owns 8 px icon-to-text; the page's spec says 4 px (`--s1`) today, so change the status label's gap to `--s2` or record the exception on the icons page | Material chips/specs (padding between elements 8 dp) | icons |
| status-label-38 | A status label has no minimum target; if wrapped in a button or link it takes the 28 px minimum target | adapt | Material requires 48 dp targets for chips; this system's minimum is 28 px | Material chips/accessibility#Avoid applying density by default | interaction |
| status-label-39 | The count of items in a state belongs in the word; a count badge is only for counts beside a nav item or tab | adapt | Usage "not for" list sends nav counts to nav-item. A badge here is a number in a cut-corner box, never a circle | Material badges/guidelines#Usage | nav-item |
| status-label-40 | A count badge holds a number or a status word of four characters or fewer, counting a "+" ("999+") | adopt | Truncate with "+", never clip | Material badges/guidelines#Label text | nav-item |
| status-label-41 | A count badge is 16 px high, 4 px padding each side of its text, width grows with the digits (16 x 34 px at four characters) and keeps its anchor | adapt | dp read as px; cut corners in place of 8 dp radius | Material badges/specs#Measurements | nav-item |
| status-label-42 | A count badge sits at the trailing end of the item, never over its icon or text, and never collides with a neighbour | adopt | Placement for the nav item and tab pages | Material badges/guidelines#Placement | nav-item |
| status-label-43 | A badge has a fixed position; its place changes only to mirror in a right-to-left layout | adapt | Place by the inline end so right-to-left mirrors without a second rule | Material badges/guidelines | nav-item |
| status-label-44 | A count badge's text is at least 4.5:1 against its container | adapt | Material asks 3:1; the badge text is small text, so Apple's 4.5:1 applies | Material badges/accessibility; Apple accessibility | nav-item |
| status-label-45 | A badge that shows an unread marker is removed once the item is selected; a badge that counts items in a state stays | adapt | Material hides every badge on select in navigation bars; hiding a failed-count would hide a status | Material badges/guidelines; Material badges/accessibility | nav-item |
| status-label-46 | A count badge is read after its item's name with its number; a badge with no number is not used | adapt | Material reads "New notification" for a non-counting badge; here there is no number-less badge | Material badges/accessibility#Labeling elements | nav-item |
| status-label-47 | A dot-only badge for an unread notification is not used | leave | Dawid's rule: status always icon plus word plus colour; and a dot is a fully rounded shape | Material badges/guidelines#Container | status-label |
| status-label-48 | Use a small badge to save space when tight | leave | Dawid's rule: status always icon plus word plus colour; the small badge shows state by shape alone | Material badges/guidelines#Placement | status-label |
| status-label-49 | Use the badge colour `error` on `on-error` for every badge | leave | Dawid's rule: status always icon plus word plus colour; one red for all would erase the five statuses and rely on red | Material badge tokens | status-label |
| status-label-50 | Use a gradient or red-to-green colour sequence to show a status range | leave | Dawid's rule: status always icon plus word plus colour | Apple color (wide colour, status indicators) | status-label |
| status-label-51 | Status colours are sRGB tokens; check them in light and, where the page offers it, with increased contrast; no P3 requirement | adapt | Apple asks for light, dark and increased-contrast values and suggests P3; the system is light and desktop only | Apple color#Best practices; Apple accessibility | colour |
| status-label-52 | Check contrast in dark appearance | leave | dark theme only: the system has a light theme only | Apple accessibility#Vision | colour |
| status-label-53 | Use the label-colour levels (primary, secondary, tertiary, quaternary) only for non-status text; a neutral status uses `--neutral` with its icon and word | adapt | Apple's tertiary label means an unavailable item; the neutral status (Idle, Draft, Archived) is a state with an icon | Apple labels#Best practices | colour |

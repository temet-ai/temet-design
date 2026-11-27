# Content parts and popouts: how mature design systems define them

Method note: pages were read on 26 Nov 2026 through a fetch tool that returns an extracted digest, not the raw page. Text in quotation marks is what that digest gave as verbatim. Check it against the live page before you rely on the exact wording. Anything marked "not read" was not retrieved. Several pages came back truncated: Primer Card, Primer FormControl and Primer's overlay pattern page (that URL returned only the Primer landing page). A Polaris toast URL redirected and then returned 404, so there is no Polaris material.

## Cards and panels: when a card is right, anatomy, nesting, clickable cards

### Takeaway
Primer defines Card as a styled container that groups related content, with fixed slots: Icon, Image, Heading, Description, a top-right Action and bottom Metadata. Its markup depends on whether the card stands alone (a section landmark) or is one item in a list (`<li>`). No system I read gives one rule on nesting. The majority view, from smaller systems, is "don't nest cards; use headings and dividers".

### Cited Findings
- Primer: "Card is a styled container component that groups related content." The correct markup depends on whether the card stands alone or is one item in a list. — [Primer Card](https://primer.style/product/components/card/) (page truncated; when-to-use guidance not seen)
- Primer Card anatomy: Icon, Image, Heading, Description, Action ("Interactive control for the top-right corner of the card") and Metadata ("Metadata content for the bottom of the card"). A standalone card can render as a `section` landmark. Cards in a list use the default `div` inside an `<li>`. — [Primer Card](https://primer.style/product/components/card/)
- ServiceTitan Anvil: "Don't nest cards within cards. Use headings, body text, and actions to provide structure to your layout." — [Anvil Card](https://anvil.servicetitan.com/docs/web/components/card/design) (via search snippet)
- Genesys Spark allows nested cards for information hierarchies but warns that too many nested layers make an interface complex. SEB Green allows nesting only with "-2" contrast variants inside a card or modal. — [Spark](https://spark.genesys.com/latest/components/layout-and-containers/card/usage-2m0T8zL6), [SEB Green](https://cdn.jsdelivr.net/npm/@sebgroup/green-core@3.5.0/generated/mcp/card/guidelines.md) (search snippets)
- An Instructure UI pull request proposes that a base Card must not contain another base Card. — [instructure-ui PR 2660](https://github.com/instructure/instructure-ui/pull/2660) (snippet)

### Inferences
- Rule to adopt: a card is one self-contained object in a collection of peers (a grid or list of similar items). One block of page content is a panel or section with a heading, not a card. Never put a card inside a card. Use a divider or subheading instead.
- Clickable card: give it one primary link, on its heading. Primer's separate top-right Action slot implies that secondary controls must stay independently focusable. So don't wrap the whole card in an anchor when it holds other controls.

### Gaps
- Atlassian's and Primer's own guidance against overusing cards was not found or read. The Primer page was truncated and I fetched no Atlassian card page.
- No primary source for where the link goes in a clickable card (the "stretched link" pattern). The inference above is not sourced.

## Overlays: menu, popover, tooltip, dialog, alert dialog, drawer. Decision rules

### Takeaway
The systems agree on one ladder:
- tooltip: brief, non-interactive, appears on hover or focus, never takes focus
- toggletip or popover: opens on click, may hold controls, non-modal
- menu: a list of actions, arrow-key navigation
- modal dialog: a task or a critical message, focus trapped
- alert dialog: an interruption that demands a response

### Cited Findings
- APG tooltip: "a popup that displays information related to an element when the element receives keyboard focus" or on mouse hover, usually after a small delay.
  - "Tooltip widgets do not receive focus."
  - "Escape: Dismisses the Tooltip."
  - A tooltip opened by focus closes when the trigger loses focus. A hover tooltip stays open while the pointer is over the trigger or the tooltip.
  - Hover content that holds focusable elements should be a non-modal dialog.
  - Source: [APG Tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/)
- Carbon: "A tooltip is exposed on hover or focus when you need to disclose brief, supplemental information that is not interactive."
  - "A toggletip is used on click or enter when you must expose interactive elements."
  - "Do not include interactive elements within a tooltip." No links, buttons or images. Don't put essential task steps in a tooltip.
  - "Tooltips for icon-only components, like icon buttons, should provide a concise one- or two-word description." Icon-only components have built-in tooltips.
  - Popover is the base layer that tooltips are built on.
  - Source: [Carbon Tooltip](https://carbondesignsystem.com/components/tooltip/usage/)
- Atlassian Popup: "Use the popup component to display a brief message in an overlay." It also hosts small interactive content such as menus.
  - "if it's intended to help someone complete a small task, use a modal dialog instead."
  - "For non-essential, non-interactive messages, use the tooltip component."
  - Opens with Enter, closes with Escape. "The popup is always dismissed when the user clicks outside of the popup area", so keep required fields out of popups.
  - Don't make popups scrollable. Avoid nesting popups. Set role `menu` or `dialog` and give it an accessible name.
  - `placement` sets the preferred side. The popup flips near the viewport edge. `auto` picks the side with the most room. `fallbackPlacements` supplies backup positions.
  - Source: [Atlassian Popup](https://atlassian.design/components/popup/usage)
- Radix Popover: "Displays rich content in a portal, triggered by a button."
  - Parts: Root, Trigger, Anchor, Portal, Content, Close, Arrow.
  - Space or Enter toggles it. "Esc: Closes the popover and moves focus to `Popover.Trigger`."
  - Positioning defaults: `side` "bottom", `align` "center", `avoidCollisions` true, `collisionPadding` 0. `modal` defaults to false.
  - Source: [Radix Popover](https://www.radix-ui.com/primitives/docs/components/popover)
- Radix Alert Dialog: "A modal dialog that interrupts the user with important content and expects a response." "Esc: Closes the dialog and moves focus to `AlertDialog.Trigger`." — [Radix Alert Dialog](https://www.radix-ui.com/primitives/docs/components/alert-dialog). The digest did not cover how it differs from Dialog: no overlay-click dismissal, initial focus on Cancel.
- APG modal dialog:
  - "When a dialog opens, focus moves to an element inside the dialog."
  - "Tab and Shift + Tab do not move focus outside the dialog", and focus wraps from last to first.
  - "Escape: Closes the dialog."
  - "When a dialog closes, focus returns to the element that invoked the dialog" unless that element is gone or the workflow needs another target.
  - Source: [APG Dialog (Modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- Carbon Modal:
  - Variants: passive (no actions), transactional (Cancel and primary), danger (destructive; the primary becomes a danger button), acknowledgment (single OK), progress (multi-step).
  - Four sizes: XS, S, M, L.
  - Button order: secondary left, primary right. With three buttons, only the rightmost may be primary.
  - Initial focus goes to the first input. With no inputs, it goes to the primary button. Focus stays trapped until close.
  - Passive modals close with the close icon, an outside click or Esc.
  - For non-critical messages, "consider using a toast or inline notification instead of a modal."
  - Source: [Carbon Modal](https://carbondesignsystem.com/components/modal/usage/)
- APG menu button: Enter or Space opens the menu and focuses the first item. Down Arrow (optional) opens it on the first item, Up Arrow (optional) on the last. — [APG Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)
- APG menu:
  - Down and Up arrows move between items, optionally wrapping.
  - Home and End go to the first and last item.
  - Typeahead is optional.
  - Escape: "Close the menu that contains focus and return focus to the element or context", meaning the menu button or the parent menuitem.
  - Source: [APG Menubar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/)

### Inferences
Decision rules:
1. Non-interactive hint of one or two words: tooltip. Never the only way to reach essential information. Icon-only buttons always carry one.
2. Has links or controls, or must persist: popover (toggletip). Non-modal, Esc closes it and returns focus to the trigger, an outside click closes it, never scrolls, no required fields.
3. A list of commands: menu, with role=menu and the arrow-key model. Site navigation uses links in a `nav` with disclosure, not role=menu. That last point is common APG practice but was not confirmed in what I read.
4. A small self-contained task: modal dialog.
5. A destructive or blocking confirmation: alert dialog.
6. No nested overlays.

### Gaps
- Drawers and side panels were not read: Carbon side panel, Primer Dialog's `position="right"`, Atlassian Drawer, Material side sheet.
- Primer ActionMenu, Dialog and Tooltip pages were not read. The Primer overlays URL returned the landing page.
- Base UI was not read. The APG disclosure pattern was not read.
- No source read for tooltip show and hide delays.

## Messages: toast vs banner vs inline vs callout vs modal; toast duration and content

### Takeaway
Carbon gives the clearest taxonomy. Inline messages attach to a section or task. A toast is a system message not tied to any part of the UI. A banner is product-level. A callout is static context that loads with the page. A modal is only for critical messages. A toast with an action stays until the user dismisses it.

### Cited Findings
- Inline: "Provide users with nondisruptive feedback or the status of an action." It sits near the related item, often next to field errors, and persists until dismissed or until the issue is resolved. Keep it under two lines. — [Carbon Notification pattern](https://carbondesignsystem.com/patterns/notification-pattern/)
- Toast: for "system-generated messages that do not correspond to a specific section of the UI."
  - More disruptive than inline.
  - At most three lines; the timestamp is optional.
  - Without actions it "can disappear automatically or can be dismissed by user". With actions it persists "until dismissed by user".
  - An actionable toast may contain only one tertiary button.
  - Source: [Carbon Notification pattern](https://carbondesignsystem.com/patterns/notification-pattern/)
- Actionable notifications "take focus when triggered". The same page warns this is highly disruptive to screen-reader and keyboard users. — [Carbon Notification pattern](https://carbondesignsystem.com/patterns/notification-pattern/)
- Callout: "used to highlight important information contextually within the contents of the page". It loads with the page and cannot be dismissed. Banner: "System or product level notifications that are not specific to a task". It persists until dismissed and is not sticky. Modal: "Only use a modal when the message is critical and needs the user's immediate attention or action." — [Carbon Notification pattern](https://carbondesignsystem.com/patterns/notification-pattern/)

### Inferences
- Rules to adopt:
  - Result of the user's own action, low stakes: toast that auto-dismisses.
  - Anything with an action, or an error: does not auto-dismiss.
  - State of a region or task: inline message in that region.
  - State of the whole product: banner at the top.
  - Static guidance: callout.
  - Nothing to show yet: empty state in the content area, never a toast.

### Gaps
- No Polaris material: the redirect ended in a 404, so I have no toast duration from Polaris. Carbon gives no toast timeout in milliseconds in what I read.
- No empty-state guidance was read from any system.

## Inputs and forms: anatomy, validation timing, input choice, error summary

### Takeaway
A field is label, input, caption (help text) and validation message, with a visible required marker that matches the `required` attribute in code. Validate on submit. Inline validation is acceptable only after the user has changed the field, never while they are still typing. GOV.UK shows an error summary at the top of the page, moves focus to it, and links each error to its field.

### Cited Findings
- Primer FormControl "displays a labelled input and, optionally, associated validation text and/or hint text." Parts: FormControl.Label, Caption and Validation, plus an input such as TextInput, Select or Autocomplete. `required` shows an asterisk by default; `requiredIndicator` controls whether that asterisk is hidden from assistive technology. Horizontal layout is for checkbox and radio. — [Primer FormControl](https://primer.style/product/components/form-control/) (truncated)
- Primer Forms on timing: "The default behavior of the web is to perform validation when the user attempts to submit the form." Inline validation only after the user has changed the input. — [Primer Forms](https://primer.style/product/ui-patterns/forms/)
- Primer Forms on marking and messages:
  - Required fields are "visibly marked as required" and also set as required in code.
  - A single checkbox or radio cannot be marked required.
  - Show one message for a group of inputs, tied to the input with `aria-describedby`. Hide the caption when an error shows.
  - Source: [Primer Forms](https://primer.style/product/ui-patterns/forms/)
- Primer Forms on labels and input choice:
  - Labels are at most about 3 words, in sentence case. A placeholder "is never an acceptable substitute for a label."
  - Free text field when there is no list of values. Autocomplete when values can be suggested.
  - Radio for one choice from a short list, checkbox group for several, select for one choice from a long list.
  - Source: [Primer Forms](https://primer.style/product/ui-patterns/forms/)
- GOV.UK validation: "Do not validate when the user moves away from a field." Wait until the user presses continue or submit. — [GOV.UK Validation](https://design-system.service.gov.uk/patterns/validation/)
- GOV.UK error summary:
  - "Always show an error summary when there is a validation error, even if there's only one."
  - Place it at the top of `main`, below the back link or breadcrumbs and above the heading. Move focus to it.
  - "You must link the errors in the error summary to the answer they relate to." For a date, link to the first field with an error. For radios and checkboxes, link to the first option.
  - Also show an inline error message at each field, with the same wording as the summary.
  - Prefix the page title with "Error:".
  - Source: [GOV.UK Error summary](https://design-system.service.gov.uk/components/error-summary/)

### Inferences
- The two systems conflict on blur validation. Primer allows inline validation after a change; GOV.UK forbids validating on blur. A strict single rule: validate on submit, then re-validate a field live once it has shown an error.

### Gaps
- Not read: Carbon form guidance, switch versus checkbox guidance, and combobox (APG combobox pattern).

## Data tables and lists

### Takeaway
Carbon table anatomy: title and description, toolbar, column header, rows, pagination. Five row heights from 24 to 64 px, with the header matching the row height. An icon only on the sorted column. Two-state row checkboxes plus a batch-action mode that disables row actions. A per-row overflow menu, or inline icon buttons when there are fewer than three actions. Skeleton rows while loading.

### Cited Findings
- Anatomy: "Title and description: contains the data table title and an optional description", then toolbar, column header, table row and pagination bar. — [Carbon Data table](https://carbondesignsystem.com/components/data-table/usage/)
- Five sizes from 24 px (XS, for "highly dense layouts") to 64 px. "The column header row … should always match the row size of the table." — [Carbon Data table](https://carbondesignsystem.com/components/data-table/usage/)
- "Only the sorted column displays an icon, and unsorted icons are only visible on hover." — [Carbon Data table](https://carbondesignsystem.com/components/data-table/usage/)
- Selection: checkboxes have only checked and unchecked. In batch mode, row icons and overflow menus are disabled. — [Carbon Data table](https://carbondesignsystem.com/components/data-table/usage/)
- Each row has an overflow menu of row actions. "When the overflow menu contains fewer than three options, keep the actions inline as icon buttons instead." — [Carbon Data table](https://carbondesignsystem.com/components/data-table/usage/)
- "If extra load time is expected to display information, use skeleton states instead of spinners." — [Carbon Data table](https://carbondesignsystem.com/components/data-table/usage/)

### Gaps
- Numeric alignment (right-aligned, tabular figures) is not in what I read from the Carbon page.
- Empty states were not covered.
- No source read on when a list beats a table (Primer, Atlassian or Polaris guidance).

## Graphics: charts, figures, icons, illustrations

### Takeaway
Carbon's chart anatomy: title, axes, ticks, axis title, legend, toolbar, zoom bar, graph frame and tooltip. Icons are solid monochrome at the same 4.5:1 contrast as text, 16 or 20 px next to 14 or 16 px text, centred on the text rather than on its baseline. Icon-only controls need a short tooltip label (see Carbon Tooltip above).

### Cited Findings
- Chart parts: "Chart title," "Axes," "Ticks," "Axis title," "Legends," "Toolbar," "Zoom bar," "Graph frame," "Tooltip."
  - The title "should be descriptive and qualitative."
  - "The legend should explain the chart's meaning by defining the association of each visual property."
  - The graph frame is the area where the data is drawn.
  - Source: [Carbon Chart anatomy](https://carbondesignsystem.com/data-visualization/chart-anatomy/)
- Icons:
  - "16px and 20px icons are optimized to feel balanced when paired with 14px and 16px IBM Plex." Use 24 or 32 px for larger icons, and keep sizes consistent.
  - "When used next to text, icons should be center-aligned"; not baseline-aligned.
  - "Icons are always a solid, monochromatic color." 4.5:1 contrast, colour matched to adjacent text.
  - Source: [Carbon Icons usage](https://carbondesignsystem.com/elements/icons/usage/)

### Gaps
- No figure-caption rules were found. Carbon's chart anatomy names neither a container nor a caption.
- Illustration usage was not read: Atlassian, Polaris and Material illustration guidance.
- Material 3 was not read for any part.

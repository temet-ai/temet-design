---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Inputs
source: https://m3.material.io/foundations/interaction/inputs
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [interaction, accessibility, menu, tooltip, text-field, popover-dialog]
---

# Inputs

> Inputs are devices that provide interactive control of an app. Common inputs include a mouse, keyboard, or touchpad.

## Page structure

Two summary bullets and a lead figure (large-screen editor with highlighted text and visible text cursor).
"On this page": External inputs for devices (Common features, three device lists with images; Input device
behaviors, a two-column table Input device action / Anticipated behavior); Mouse and cursor interactions
(Primary click, Secondary click > Context menus, Hover, Cursors > Pointer / Hand / Resize arrows / I-beam, Text
selection, Text selection with touch control, Stylus input); Mouse wheel and trackpad gestures (Vertical
scroll, Touch scroll & mouse text selection, Horizontal scroll); Physical keyboard (Show and hide virtual
keyboard, a Do / Do pair; Common keyboard interactions > Enter key, Spacebar control, Tab focus, Escape key).
Cursor figures carry a numbered callout. Nine videos with captions. No tokens.

## Rules, guidance and values

Summary: design for touch, keyboard and mouse; embrace multiple input methods in one app. Lead caption: people
use the inputs they prefer, like a mouse to highlight text on a tablet.

### External inputs for devices
Mouse, keyboard or stylus on phone, tablet, foldable, TV, laptop or desktop; people expect familiar behaviour;
designing for several inputs makes a product more usable and accessible.
Common features: Mouse: left and right click, wheel, extra buttons. Trackpad: left and right click, gestures,
haptics. Physical keyboard: replaces virtual keyboard, media keys, modifier keys.

| Input device action | Anticipated behavior |
|---|---|
| Mouse and trackpad movement | Show a mouse cursor on the screen |
| Primary click | Treat mouse clicks differently than touch events |
| Secondary click | Activate context menus |
| Hover | Change component states |
| Highlight | Allow text to be selected by the mouse cursor |
| Mouse wheel and trackpad two finger drag | Scroll list vertically and horizontally |
| Trackpad pinch | Zoom an element or page |
| Physical keyboard | Hide and show on screen keyboard |

### Mouse and cursor interactions
Show a cursor whenever a mouse is used, on any device; a mouse can coexist with touch; on devices that don't
recognise mouse or stylus, the mouse acts as touch.
- **Primary click**: a click or stylus tap gives the same feedback as touch (the pressed-state ripple).
- **Secondary click / context menus**: secondary click (single button or two-finger trackpad) opens a context
  menu of more options for the clicked object. Figure: link menu (Open link in new window, Save link as, Copy
  link location, Inspect).
- **Hover**: visual change on interactive elements helps discovery; hover state is a cue (see states). Hover
  with cursor or stylus also shows tooltips where applicable. Figure: icon button, FAB and menu items without
  (1) and with (2) hover state.
- **Cursors**: pointer by default; hand for links and linked images; resize arrows on edges of resizable
  elements; I-beam over text. In editable text: single click places the caret; double click selects a word;
  triple click selects a paragraph; single click deselects and repositions.
- **Text selection** (mouse, trackpad, stylus): highlight the selection in a single colour; don't show touch
  handles.
- **Text selection with touch control**: with touch, always show touch handles even if other inputs are
  connected; with mouse, trackpad or stylus, show the I-beam and the context menu even on a touch device.
- **Stylus input**: cursors usually unnecessary unless they show tool properties (brush size or shape: a
  circle cursor).

### Mouse wheel and trackpad gestures
- **Vertical scroll**: wheel or two-finger gesture scrolls the list under the cursor; only the panel under the
  cursor scrolls.
- **Touch scroll & mouse text selection**: touch-drag scrolls a text area; mouse-drag selects text and images.
- **Horizontal scroll**: wheel scrolls horizontal fields; trackpad uses a two-finger horizontal gesture
  (carousels).

### Physical keyboard
Any action of the virtual keyboard, and more, is possible from a physical keyboard.
- Show and hide virtual keyboard: Do: hide it when a physical keyboard is attached. Do: show it when removed.
- **Enter**: performs the common action, such as sending a message.
- **Spacebar** (or media keys): plays and pauses media.
- **Tab focus**: focus follows a logical order, usually left to right, top to bottom; keyboard focus shows a
  ring-like focus indicator; focus moves between elements with each Tab.
- **Escape**: dismisses visible modal elements (menus, dialogs, bottom sheets); removes visible focus
  indicators and resets the focus order to 0; removes the text cursor while typing but keeps typed text.

## Where Apple's guidance differs

- Keyboard: Apple adds that everything works by keyboard alone and app shortcuts never take system shortcuts
  (apple-foundations/accessibility.md#accessibility-24): follow Apple, a stronger rule than Material's.
- Hover: Apple adds that hover must not be the only way to an action (accessibility-25) and that frequent
  hover and focus changes get no motion (apple-foundations/motion.md#motion-06): follow Apple.
- Escape removing focus "and setting focus order to 0": Apple's notes have no counterpart; on the web, Escape
  closing a popover returns focus to the control that opened it, which is what to follow.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| interaction-inputs-01 | Design for keyboard, mouse and trackpad, and support several inputs in one app. | adopt | Every component specs mouse and keyboard behaviour. | interaction |
| interaction-inputs-02 | External inputs behave in familiar, conventional ways. | adopt | Follow browser and OS conventions. | interaction |
| interaction-inputs-03 | Show a cursor whenever a mouse or trackpad is used. | adopt | Never `cursor: none`. | interaction |
| interaction-inputs-04 | Treat mouse clicks differently from touch events. | adapt | Desktop only: mouse behaviour is the baseline; no touch-only affordances. | interaction |
| interaction-inputs-05 | A click gives the same pressed feedback as touch. | adapt | Pressed state layer instead of a ripple. | interaction |
| interaction-inputs-06 | Secondary click (button or two-finger) opens a context menu of options for the clicked object. | adopt | Context menus on rows, cards and canvases use the menu component, with a visible menu button alternative. | menu, interaction |
| interaction-inputs-07 | Hover changes the state of interactive elements to aid discovery. | adopt | Hover state layer on every `c-*` control; instant or shortest motion token (apple-foundations/motion.md#motion-06); never the only route to an action (Apple: accessibility-25). | interaction |
| interaction-inputs-08 | Hover (and focus) shows tooltips where applicable. | adopt | Tooltip on hover and keyboard focus. | tooltip |
| interaction-inputs-09 | Default cursor is the pointer (arrow). | adopt | `cursor: default` on non-link controls. | interaction |
| interaction-inputs-10 | Hand cursor for links and linked images. | adopt | `cursor: pointer` on links. | link, interaction |
| interaction-inputs-11 | Resize arrows on the edges of resizable elements. | adopt | `col-resize`, `row-resize`, `ew-resize` on splitters and table column edges. | panel, data-table |
| interaction-inputs-12 | I-beam over text; click places the caret, double click selects a word, triple click a paragraph, click deselects. | adopt | Native browser text behaviour kept; never disable selection on readable text. | text-field, interaction |
| interaction-inputs-13 | Highlight mouse text selection in a single colour, with no touch handles. | adopt | `::selection` uses one accent tint token, contrast checked. | colour, interaction |
| interaction-inputs-14 | With touch input always show touch selection handles. | leave | outside the desktop-only scope: touch selection. | - |
| interaction-inputs-15 | With mouse, trackpad or stylus show the I-beam and a context menu even on a touch device. | adopt | | interaction |
| interaction-inputs-16 | Stylus cursors only when they show tool properties (brush size or shape). | leave | outside the desktop-only scope: stylus drawing tools. | - |
| interaction-inputs-17 | Wheel or two-finger gesture scrolls only the scroll area under the cursor. | adopt | Each panel scrolls on its own; `overscroll-behavior: contain` on nested scroll areas. | layout, panel |
| interaction-inputs-18 | Mouse-drag in a text area selects text (touch-drag scrolls). | adopt | Mouse half only; touch half outside scope. | text-field |
| interaction-inputs-19 | Wheel and two-finger horizontal gesture scroll horizontal regions. | adopt | Wide tables and any horizontal strip accept horizontal wheel and trackpad. | data-table, layout |
| interaction-inputs-20 | Trackpad pinch zooms an element or page. | adapt | Only on zoomable charts, images or canvases; page zoom stays the browser's. | chart, images |
| interaction-inputs-21 | A physical keyboard performs every virtual-keyboard action and more. | adopt | Apple differs (apple-foundations/accessibility.md#accessibility-24): follow Apple: everything works by keyboard alone and never overrides browser or OS shortcuts. | interaction, accessibility |
| interaction-inputs-22 | Hide the virtual keyboard when a physical one is attached; show it when removed. | leave | outside the desktop-only scope: on-screen keyboard. | - |
| interaction-inputs-23 | Enter performs the common action (send, submit). | adopt | Enter submits single-line forms and sends in message fields; Shift+Enter for a newline in multi-line fields. | form, text-field |
| interaction-inputs-24 | Space (or media keys) plays and pauses media. | adopt | Also Space activates the focused button or checkbox (native). | interaction |
| interaction-inputs-25 | Tab focus follows a logical order, left to right, top to bottom. | adopt | DOM order matches visual order; no positive tabindex. | accessibility, interaction |
| interaction-inputs-26 | Keyboard focus shows a visible ring-like focus indicator. | adapt | `:focus-visible` outline in the accent following the cut shape (no rounded ring), 3:1 against its surroundings. | interaction, accessibility |
| interaction-inputs-27 | Escape dismisses visible modal elements (menus, dialogs, sheets). | adopt | Escape closes menu, popover and dialog and returns focus to the opener. | popover-dialog, menu |
| interaction-inputs-28 | Escape removes visible focus indicators and resets focus order. | adapt | Escape clears a selection or closes the open layer; focus returns to the opener rather than resetting to the page start. | interaction, accessibility |
| interaction-inputs-29 | Escape removes the text caret while typing but keeps the typed text. | adopt | Escape blurs or cancels an inline edit without deleting entered text (cancel restores the previous value only in inline edit). | text-field |

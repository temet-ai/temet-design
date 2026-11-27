---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Accessibility designing: Flow
source: https://m3.material.io/foundations/designing/flow
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [accessibility, interaction, popover-dialog, card, menu, tool-page]
---

# Accessibility designing: Flow

> Implement intuitive, accessible layouts, considering structure, color, and flow

## Page structure

Fourth tab of Designing. "On this page": Focus order & key traversal; Keyboard shortcuts. The first has H3s Use defaults and Determining user flows, the latter with three numbered H4 steps. Four figures: the Google home page with initial focus on search (captioned), a calendar card focus diagram, a card with three interactive elements traversed by Tab, and a group diagram (Tab to the group, arrows within, numbered captions). Keyboard shortcuts is one Requirements list with a preference-ranked sub-list. No do / don't pairs, tables or widgets.

## Rules, guidance and values

### Focus order & key traversal

- People must be able to use the app without mouse or touch; goals reachable with Tab, arrow and other common navigation keys.
- Simplify flows by ordering tab stops strategically and reducing page complexity.

### Use defaults

- Use the predefined tab order unless a journey needs tailoring. Default follows the DOM, generally left to right, top to bottom. Common components may predefine key traversal; keep defaults unless a pattern or custom component breaks from them.

### Determining user flows

1. **Group product use cases** into primary and secondary journeys; their priority drives flow priority.
2. **Define initial focus and component-level focus.** Focus is the control that is the active target. Tab moves focus between interactive elements. Define the initial focus on screen load and inside components with several interactive elements (a complex card, a dialog). Figure: Google home puts initial focus on search, the most common goal, despite links above. Focus matters when an element is activated or context changes. For a dialog: focus moves into the dialog, likely to a specific element (a text field or edit button); on close or cancel, focus returns to the element that opened it. Figure: focus moving as a calendar card opens and closes.
3. **Define atypical key traversal.** Primary and secondary journeys completable with Tab, arrows and shortcuts. Figure: Tab through three elements on a card.
   - Tab moves between interactive elements (primary navigation); Shift+Tab reverses.
   - Arrow keys move within components (cells in a form, items in a menu).
   - Enter activates a link or button, or submits a form when a form item has focus.
   - In unique layouts, group interactive elements into one tab stop and use arrows for the sub-elements. Figure captions: 1. Tab focuses the group; 2. arrows traverse sub-elements.

### Keyboard shortcuts

Shortcuts reach menus and functions without a mouse on desktop apps and sites. Requirements (to stop speech users firing several shortcuts at once and keyboard users triggering unwanted actions):

- Shortcuts use two or more keys by default.
- Provide a tutorial, list or help page of all custom shortcuts (example: Cmd+Z / Ctrl+Z undoes deleting an event in Google Calendar).
- If a shortcut is a single key, give at least one of: (most preferred) remap it to include one or more non-printable keys; (preferred) active only when a relevant component has focus; (not preferred, temporary) turn it off.

## Where Apple's guidance differs

Apple agrees on every point and adds: never override system keyboard shortcuts (apple-foundations/accessibility.md#accessibility-24). Follow both.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-designing-flow-01 | Every goal is achievable without mouse or touch, using Tab, arrows and common keys. | adopt | | accessibility, interaction |
| accessibility-designing-flow-02 | Order tab stops strategically and reduce page complexity. | adopt | | accessibility, layout |
| accessibility-designing-flow-03 | Use the default tab order (DOM order, left to right, top to bottom); no custom tabindex order unless a pattern needs it. | adopt | Positive `tabindex` never used. | accessibility |
| accessibility-designing-flow-04 | Keep components' built-in key traversal unless a custom component needs otherwise. | adopt | | interaction |
| accessibility-designing-flow-05 | Group use cases into primary and secondary journeys and let priority drive flow design. | adopt | Each template page names its primary journey. | tool-page, dashboard, reading-page |
| accessibility-designing-flow-06 | Define initial focus on load, on the element serving the most common goal. | adopt | Each template states its initial focus (search or first field on a tool page; main heading on a reading page). | tool-page, reading-page, accessibility |
| accessibility-designing-flow-07 | Define component-level initial focus for components with several interactive elements. | adopt | Card, dialog and menu pages state where focus lands. | card, popover-dialog, menu |
| accessibility-designing-flow-08 | On opening a dialog, focus moves into it, to a specific interactive element. | adopt | First field, or the least destructive button in an alert dialog. | popover-dialog |
| accessibility-designing-flow-09 | On closing or cancelling a dialog, focus returns to the element that opened it. | adopt | Escape closes and focus returns. | popover-dialog |
| accessibility-designing-flow-10 | Tab moves between interactive elements; Shift+Tab reverses. | adopt | | accessibility |
| accessibility-designing-flow-11 | Arrow keys move within a component (menu items, grid cells). | adopt | Menus, tabs, radio groups, data-table cells. | menu, tabs, checkbox-radio, data-table |
| accessibility-designing-flow-12 | Enter activates a link or button, or submits the form from a field. | adopt | | button, link, form |
| accessibility-designing-flow-13 | Group related elements into one tab stop and traverse within by arrows (roving focus). | adopt | Toolbars, tab lists, radio groups. | interaction, tabs, top-bar |
| accessibility-designing-flow-14 | Keyboard shortcuts use two or more keys by default. | adopt | Modifier plus key; never taking browser or OS shortcuts (apple-foundations/accessibility.md#accessibility-24). | accessibility, menu |
| accessibility-designing-flow-15 | List all custom shortcuts in one help place. | adopt | Shortcut list reachable from the app shell; menus show each shortcut. | app-shell, menu |
| accessibility-designing-flow-16 | A single-key shortcut is, in order of preference, remappable to include a non-printable key, active only when its component has focus, or able to be turned off. | adopt | Prefer the focused-component scope (for example in a data table). | accessibility |

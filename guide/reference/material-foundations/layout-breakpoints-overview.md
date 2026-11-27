---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Breakpoints: Overview"
source: https://m3.material.io/foundations/layout/breakpoints/overview
also_served_at: [https://m3.material.io/foundations/layout/breakpoints]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, app-shell, nav-bar, popover-dialog, menu, text-styles, card, tabs, button, panel]
---

# Breakpoints

> Breakpoints ensure layouts work across a wide range of devices

## Page structure

Five tabs: Overview (this note), Compact, Medium, Expanded, Large & extra-large. A three-bullet summary at the
top, then two "On this page" sections: Breakpoints overview (with a Height breakpoints subsection) and Designing
across breakpoints (five numbered question subsections: 1. revealed, 2. divided, 3. resized, 4. repositioned,
5. swapped, then a Common swappable components table). Two tables: breakpoint widths with common devices, and
panes/navigation/communication/action per breakpoint; a third table of swappable components by window class.
About 16 figures, all illustrations of app layouts at different window sizes (email, messaging, video, settings,
card, tabs, button, food delivery), each with a one-line caption; some carry numbered callouts. Do and don't
pairs use "check Do" and "close Don't" labels with a caption sentence: two Do figures and one Don't figure in
the swap section. No token widgets.

## Rules, guidance and values

### Summary

- There are five breakpoints: compact, medium, expanded, large, extra-large. A breakpoint (formerly "window size
  class") is an opinionated window size at which a layout changes to match available space, device conventions
  and ergonomics.
- Layouts typically go from one pane to two or three as the window grows.
- Across breakpoints, decide what to reveal, divide, resize, reposition or swap.

### Breakpoints overview

- Breakpoints apply to Android and web. Every device falls into one of the five.
- Designing for breakpoints rather than an ever-growing list of display states keeps layouts working across
  devices. Figure: three windows, compact, medium, expanded. Large and extra-large are for laptops, desktops and
  external monitors (figure: two devices, large and extra-large).
- Design for breakpoints, not devices, because available window space changes with use (multi-window, unfolding
  a foldable) and because orientation moves a device between breakpoints.
- Widths:

| Breakpoint | Width (dp) | Common devices |
|---|---|---|
| Compact | under 600 | phone in portrait |
| Medium | 600–839 | tablet in portrait; foldable in portrait (unfolded) |
| Expanded | 840–1199 | phone in landscape; tablet in landscape; foldable in landscape (unfolded); desktop |
| Large | 1200–1599 | desktop |
| Extra-large | 1600+ | desktop; ultra-wide monitors |

#### Height breakpoints

- On Android, compact, medium and expanded also exist for height, for unusually short or tall space. Since most
  layouts scroll vertically, layouts rarely need to adjust to height.

### Designing across breakpoints

- Products should adapt automatically to any breakpoint (figure: an email app at compact, medium, expanded).
  A layout should adjust to each breakpoint, e.g. two panes at large, three at extra-large (figure). Each view
  should have a layout for the breakpoints that suit the platform and its users.
- Different components serve the same function at different sizes:

| Breakpoint | Panes | Navigation | Communication | Action |
|---|---|---|---|---|
| Compact | 1 | navigation bar, modal expanded navigation rail | simple dialog, full-screen dialog | bottom sheet |
| Medium | 1 (recommended) or 2 | navigation bar, modal expanded navigation rail | simple dialog | menu |
| Expanded | 1 or 2 (recommended) | modal or standard expanded navigation rail | simple dialog | menu |
| Large | 1 or 2 (recommended) | modal or standard expanded navigation rail | simple dialog | menu |
| Extra-large | 1 to 3 (recommended) | modal or standard expanded navigation rail | simple dialog | menu |

- Design for one breakpoint first, then adjust for the next by asking five questions.

#### 1. What should be revealed?

- UI hidden at small sizes can be revealed at larger ones: on mobile the navigation rail is collapsed by default;
  at expanded it can be open by default, showing more actions (figure: email app compact vs expanded, caption "A
  product's navigation rail can be revealed in an expanded layout").
- Same for panes: a larger layout can show the inbox and the selected conversation at once. Extra space does not
  just mean making the same thing bigger (figure: messaging app reveals a second pane with the selected
  conversation).

#### 2. How should a screen be divided?

- Compact and medium: one pane works best. Expanded and large: two panes recommended. Extra-large: consider three
  (figure caption: compact and medium use a single pane, larger breakpoints can use two).
- At medium, two panes are useful for low-density content with clear actions; don't use two panes at medium with
  high information density (figure: settings menu plus a list of switches, a good two-pane medium use).
- Rotating often changes the breakpoint: two panes in landscape, one in portrait (figure: video app).
- Single-pane layouts focus attention on one action or view for distraction-free goals: playing a game, watching
  a movie, video calls, creative applications. Figure caption: consider an immersive single-pane layout for video
  calls (expanded, landscape).

#### 3. What should be resized?

- Small elements can grow at larger breakpoints; panes can expand to rearrange elements. Consider resizing cards,
  feeds, lists, panes.
- Resizing can highlight imagery and improve readability; it changes scale of content and relationships between
  objects. A vertical card on mobile can change margins, orientation, text size and density for a tablet (figure:
  card rearranged and resized at medium).
- At every breakpoint, adjust margins and type styles to keep text at 40–60 characters per line.

#### 4. What should be repositioned?

- UI can reflow or reposition to use extra space and to match changing ergonomics and input, e.g. moving actions
  from the bottom of a compact window to the leading edge of medium and expanded. Similar to responsive web design.
- Consider: repositioning cards; adding a second column; a more complex photo layout; more negative space;
  reachability of navigation and interactive elements.
- Inner elements can anchor left, right or centre as a parent scales, or keep fixed positions (e.g. a FAB in a
  navigation rail). Figure: tabs stay anchored to the middle at compact and medium.
- A button's icon and label stay anchored to each other, centred, as the container widens (figure: label stays
  the same size and centred).

#### 5. What should be swapped?

- Components with similar functions can be exchanged across breakpoints to adjust for large changes in ergonomics
  and function, e.g. bottom navigation bar at compact swapped for a navigation rail at medium.
- Do: swap a navigation bar at compact for a navigation rail at medium or expanded.
- A navigation rail can also go from collapsed to expanded at larger breakpoints.
- Use caution: interchangeable components must be functionally equivalent, and the swap must serve a functional
  and ergonomic purpose. Don't swap a button for a chip; be careful switching between list items and cards.
- Do: a collapsed navigation rail at medium or expanded can become an expanded rail at large or extra-large.
- Don't: arbitrarily swap components that aren't functionally equivalent, such as a button for a menu (figure:
  food delivery app).

#### Common swappable components

| Component type | Compact | Medium | Expanded |
|---|---|---|---|
| Navigation | navigation bar | collapsed navigation rail | collapsed navigation rail |
| Navigation | modal expanded navigation rail | modal expanded navigation rail | standard expanded navigation rail |
| Communication | basic or full-screen dialog | basic dialog | basic dialog |
| Supplemental selection | bottom sheet | menu | menu |

Glossary lines in the table: navigation bars switch views on smaller devices; collapsed rails take minimal space,
best for medium and larger; expanded rails show text labels and an extended FAB and can be default or modal;
full-screen dialogs fill the screen for multi-step tasks (e.g. a calendar entry); basic dialogs interrupt with
urgent information, details or actions (alerts, quick selection, confirmation); bottom sheets show secondary
content anchored to the bottom; menus list choices on a temporary surface.

## Where Apple's guidance differs

Apple agrees on every point. Apple also bases layout on available space rather than device or orientation
(apple-foundations/layout.md#layout-13) and keeps functionality the same while changing only how much is visible
(apple-foundations/layout.md#layout-15), which matches Material's "swap only functionally equivalent components".
Apple adds that full screen changes proportions, not which items appear (apple-foundations/going-full-screen.md#going-full-screen-02);
Material's "reveal" question is consistent with this since it only reveals what was collapsed, not new function.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-breakpoints-overview-01 | Define layout by a small set of window-width breakpoints, not by device. | adapt | Desktop only, designed at 1440 px (Material's large, 1200–1599). Layout responds to available width with container or media queries; no device sniffing (apple-foundations/layout.md#layout-13). | layout, app-shell |
| layout-breakpoints-overview-02 | Use the five widths: compact <600, medium 600–839, expanded 840–1199, large 1200–1599, extra-large 1600+. | adapt | Only expanded, large and extra-large are in scope; name them by px with large (1200–1599) as the design frame. Compact and medium are outside the desktop-only scope. | layout |
| layout-breakpoints-overview-03 | Rarely adjust layout to window height, since content scrolls vertically. | adopt | Layouts scroll vertically; check short windows only (apple-foundations/layout.md#layout-14). | layout |
| layout-breakpoints-overview-04 | Every view has a layout for each breakpoint relevant to the platform and adapts automatically. | adapt | Each template states its layout at expanded, large (1440) and extra-large; narrower windows show less. | layout, tool-page, reading-page, dashboard |
| layout-breakpoints-overview-05 | Pane count by breakpoint: 1 or 2 (two recommended) at expanded and large; 1 to 3 at extra-large. | adopt | Main area plus optional side pane at 1440; a third pane only from 1600 px. | app-shell, layout |
| layout-breakpoints-overview-06 | Navigation at expanded and above: modal or standard expanded navigation rail. | adapt | The nav bar (`--size-nav` 232 px, labels shown) is standard at 1440; it collapses to the rail (`--size-rail` 56 px) when space is short. | nav-bar, app-shell |
| layout-breakpoints-overview-07 | Communication at medium and above: a simple (basic) dialog; full-screen dialogs only at compact. | adopt | Dialog at `--size-dialog`; no full-screen dialogs. | popover-dialog |
| layout-breakpoints-overview-08 | Supplemental actions at medium and above use a menu, not a bottom sheet. | adopt | | menu |
| layout-breakpoints-overview-09 | Design one breakpoint first, then adapt to the next by asking what to reveal, divide, resize, reposition, swap. | adapt | Design at 1440, then check expanded (840–1199) and extra-large (1600+) with the five questions. | layout |
| layout-breakpoints-overview-10 | Reveal at larger sizes what is hidden at smaller ones (rail open by default, a second pane with the selected item); more space is not just bigger. | adopt | Wider windows open the nav bar and side pane; narrower windows show less (layout's rule). | layout, app-shell |
| layout-breakpoints-overview-11 | Divide: one pane at compact and medium, two at expanded and large, consider three at extra-large. | adapt | Two-region main plus side pane at 1440; three regions at 1600+. Compact/medium are out of scope. | app-shell, layout |
| layout-breakpoints-overview-12 | Use two panes at medium only for low-density content with clear actions; never with high information density. | leave | outside the desktop-only scope: medium window class. | - |
| layout-breakpoints-overview-13 | Use an immersive single pane for focused goals (game, movie, video call, creative work). | adopt | A tool page may hide the side pane and collapse navigation for focused work (apple-foundations/going-full-screen.md#going-full-screen-07). | tool-page, app-shell |
| layout-breakpoints-overview-14 | Resize cards, feeds, lists and panes at larger breakpoints, adjusting margins, orientation, text size and density. | adapt | Grid columns and card widths grow with the window; density stays a choice (comfortable 40 / compact 32 px rows), text sizes stay token sizes. | layout, card |
| layout-breakpoints-overview-15 | Keep text between 40 and 60 characters per line at every breakpoint by adjusting margins and type. | adapt | Reading columns are capped by `--measure`; the current 68ch is above Material's 60, so text-styles should confirm or tighten it. | text-styles, reading-page |
| layout-breakpoints-overview-16 | Reposition and reflow to use space: move cards, add a second column, richer photo layouts, more negative space, keep navigation reachable. | adopt | Grid adds columns as width grows; extra width goes to negative space beyond the measure. | layout |
| layout-breakpoints-overview-17 | Move actions from the bottom of compact windows to the leading edge at medium and above. | adapt | Actions live at the leading-edge nav and in the top bar or page header, never only at the bottom (apple-foundations/layout.md#layout-18). | app-shell, page-header |
| layout-breakpoints-overview-18 | Inner elements anchor left, right or centre, or keep fixed positions, as their container scales. | adopt | Layout items declare alignment (Row start/end/centre); fixed items stay in place. | layout |
| layout-breakpoints-overview-19 | Tabs can stay anchored to the same place as the layout widens. | adopt | Tabs stay start-aligned in their container at any width. | tabs |
| layout-breakpoints-overview-20 | A button's icon and label stay together and centred as the button widens. | adopt | | button |
| layout-breakpoints-overview-21 | Swap functionally similar components across breakpoints (navigation bar to rail; collapsed rail to expanded). | adapt | Nav bar to rail and back is the only navigation swap; done by window width. | nav-bar, app-shell |
| layout-breakpoints-overview-22 | Swap only functionally equivalent components and only for a functional or ergonomic reason; don't swap a button for a chip or a menu; take care between list items and cards. | adopt | Same function at every width (apple-foundations/layout.md#layout-15). | layout |
| layout-breakpoints-overview-23 | Do: a collapsed rail at medium or expanded becomes an expanded rail at large and extra-large. | adapt | Rail (56 px) below 1200 px, full nav bar (232 px) at 1200 px and above. | nav-bar |
| layout-breakpoints-overview-24 | Swappable table: navigation bar at compact; full-screen dialog at compact; bottom sheet at compact. | leave | outside the desktop-only scope: compact window class. | - |

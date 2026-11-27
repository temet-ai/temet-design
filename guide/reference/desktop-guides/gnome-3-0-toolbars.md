---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Toolbars
document: gnome-3-0
chapters:
  - Toolbars
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 4
read: in full
---

# Toolbars (GNOME HIG 3.0)

## What it covers
Toolbars give quick access to commonly used functions. The chapter has an introduction, then 5.1 Appearance and Content (what goes on the main toolbar, vertical toolbars, media player toolbars), 5.2 Controlling Display and Appearance (showing, hiding and icon or text display, with View menu entries) and 5.3 Labels and Tooltips.

## Principles
- A toolbar speeds up tasks by giving direct access to functions otherwise hidden in a menu, but only for the most important ones.
- Too many controls make a toolbar harder to scan, and too many rows take screen space from the content.
- Consistency between applications makes the toolbar familiar at first run.

## Rules and values
### Toolbars (chapter introduction)
- A toolbar is a strip of controls giving convenient access to commonly used functions. Most hold only graphical buttons; in more complex applications other controls such as drop-down lists can help.
- Figure 5-1: Example toolbar from a simple mail application.
- Use toolbars only for the most important functions. Too many controls reduce efficiency; too many rows reduce the space for the rest of the application.

### Appearance and Content
- Keep toolbars consistent between applications; the toolbar is one of the first things a user sees, so a familiar one makes them comfortable. Look at the toolbars of other well-designed GNOME 2.0 applications for what to include and leave out.
- However many toolbars or toolboxes there are, provide one main toolbar by default, with a representative subset of the application's functionality. Many of its buttons are the same in all application types.
- An office application's main toolbar nearly always starts with New, Open and Save. A browser's first buttons always include Back, Forward, Stop and Reload, in that order.
- Place only the most commonly used functions on toolbars; do not add a button for every menu item.
- By default put toolbars directly below the main menu bar.
- Let users turn toolbars on and off in the Preferences dialog and with the View > Toolbar menu item. With more than one toolbar, individual entries in the View > Toolbar submenu turn them on and off.
- Every toolbar function must also be reachable from the main menu bar, directly (an equivalent menu item) or indirectly (in a Options > Settings dialog).
- Arrange toolbar buttons in the same order and groups as their menu equivalents. Always group sets of mutually exclusive buttons.
- By default do not add Help, Close or Quit buttons (rarely used). Add Undo, Redo and the standard clipboard buttons only if there is space without giving up more useful application-specific controls.
- Provide options to show toolbar buttons as text, graphics or both (menus in Figure 5-2), and an option to return all toolbars to the control center default for this setting.
- Let users configure toolbars to hold their own selection of commands in any order, with an option in the configuration dialog to return them to default.
- Save the toolbar position and contents as part of the application configuration and restore them on restart.

#### 5.1.1. Vertical Toolbars
- In general do not use vertical toolbars: the eye scans vertically less well than horizontally; groups of mutually exclusive buttons are less obvious; labels are awkward and less space-efficient; some controls (drop-down lists) cannot be used vertically.
- Consider a vertical toolbar only if the window layout would waste a lot of space with a horizontal one, or the application would otherwise need three or more rows of toolbars below the menu bar by default (the better alternative there is usually fewer toolbars by default).
- If a vertical toolbar is used, let the user make it horizontal.

#### 5.1.2. Media Player Toolbars
- For consistency, always present playback buttons in the same order with the same stock icons.
- Show separate Stop and Pause buttons. Do not change Play to Pause while the clip is playing.

### Controlling Display and Appearance
- For each toolbar the user can choose whether to show it, and whether to show its contents as icons only, text only or both.
- Allow overriding the control center toolbar defaults for the application in its Preferences dialog. In particular the user can: choose icons only, text only or both separately for each toolbar; return that setting for all toolbars to the system default; show text labels either at the side of some icons or below all toolbar icons, and return it to the system default; return the layout and order of all toolbars to the application default.
- One toolbar: a View > Toolbar check box menu item turns it on and off.
- Two or three toolbars: one View menu item for each (Main Toolbar, Drawing Toolbar, Formatting Toolbar), together in one group, Main Toolbar first (if any), the rest alphabetical.
- More than three toolbars: one item for each in a Toolbars submenu of View, Main Toolbar first (if any), the rest alphabetical.
- Figure 5-2: Example View menu fragments for applications with one toolbar (left), two or three toolbars (middle), four or more toolbars (right).

### Labels and Tooltips
- Most toolbar controls need a text label on, below or beside them: as short as possible, preferably one verb (Open, Undo).
- Every toolbar control has a tooltip, with or without a label: a concise description giving more information than the label where possible (Open an existing document; Undo last operation).
- A button matching a menu item takes the menu item's label without the trailing ellipsis (Open, Save).
- Do not give toolbar buttons access keys: toolbars share the keyboard focus context with the menubar, so unique access keys for every title and control would be too hard. Toolbars are mainly a mouse shortcut, though keyboard-navigable for accessibility.
- Labels below icons: show a label for every control. Figure 5-3: Toolbar with labels under all buttons.
- Labels beside icons ("priority text"): do not label every button. Label only the most frequently used buttons, no more than four per toolbar, or the effect is diluted and the toolbar becomes very wide. Figure 5-4: Toolbar with "priority text" labels beside the first few buttons only. If unsure which are most used, label the first few.
- The tooltip should be more descriptive than the matching menu item, yet concise (Create new document for the Open toolbar button, as written in the source). Use sentence capitalisation for tooltips (Section 8.3.2).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-05-01 | Toolbars give direct access to the most important functions otherwise hidden in a menu. | adopt | | top-bar, menu, button |
| g30-05-02 | Use toolbars only for the most important functions; avoid many controls and many rows. | adopt | | top-bar, layout |
| g30-05-03 | A toolbar may hold other controls (drop-down lists) as well as buttons. | adopt | | top-bar, select, button |
| g30-05-04 | Keep toolbar design consistent between applications. | adopt | | top-bar, interaction |
| g30-05-05 | Provide one main toolbar by default with a representative subset of functions. | adopt | | top-bar |
| g30-05-06 | An office application's toolbar starts with New, Open, Save; a browser's with Back, Forward, Stop, Reload in that order. | adopt | | top-bar, nav-bar |
| g30-05-07 | Do not add a button for every menu item. | adopt | | top-bar, menu |
| g30-05-08 | Toolbars appear directly below the menu bar by default. | adopt | | top-bar, app-shell |
| g30-05-09 | Toolbars can be turned off in Preferences and with View > Toolbar; several toolbars get individual entries in a submenu. | adopt | | top-bar, menu, form |
| g30-05-10 | Every toolbar function is also reachable from the menu bar, directly or indirectly. | adopt | | top-bar, menu, accessibility |
| g30-05-11 | Order and group buttons like their menu equivalents; always group mutually exclusive buttons. | adopt | | top-bar, button |
| g30-05-12 | By default no Help, Close or Quit buttons; Undo, Redo and clipboard buttons only if there is room. | adopt | | top-bar, button |
| g30-05-13 | Offer text, graphics or both for toolbar buttons, and a reset to the system default. | adapt | One setting in preferences: icon, text or both for the top bar, with reset. | top-bar, form |
| g30-05-14 | Let users choose their own commands in their own order, with a reset to default. | adapt | A customise panel with reorder and "Restore defaults" for the top bar. | top-bar, panel |
| g30-05-15 | Save toolbar position and contents and restore them on restart. | adopt | | top-bar |
| g30-05-16 | Do not use vertical toolbars, except where a horizontal one would waste much space or need three or more rows; give a way to make it horizontal. | adapt | A vertical tool rail is allowed only in tool pages with a canvas (a tool palette); the top bar stays horizontal. | top-bar, tool-page |
| g30-05-17 | Prefer fewer toolbars by default to three or more rows. | adopt | | top-bar |
| g30-05-18 | Media toolbars use the same button order and stock icons everywhere. | adopt | | top-bar, icons, button |
| g30-05-19 | Separate Stop and Pause buttons; do not change Play to Pause during playback. | adapt | Apple says otherwise: reference/apple-foundations/playing-video.md: Space plays or pauses, one toggle. Use a single Play and Pause toggle with a changing icon and label. | button, icons |
| g30-05-20 | The user chooses per toolbar whether to show it and whether to show icons only, text only or both. | adapt | Per-toolbar show and display mode in preferences. | top-bar, form |
| g30-05-21 | Preferences let users restore the system default for icon and text, choose labels beside or below icons, and restore the application layout and order. | adapt | Same options in one customise panel. | top-bar, form |
| g30-05-22 | One toolbar: a View > Toolbar check box item. | adopt | | menu, checkbox-radio |
| g30-05-23 | Two or three toolbars: one View item each in one group, Main Toolbar first, rest alphabetical. | adopt | | menu |
| g30-05-24 | More than three toolbars: items in a View > Toolbars submenu, Main Toolbar first, rest alphabetical. | adopt | | menu |
| g30-05-25 | Toolbar labels are as short as possible, preferably one verb (Open, Undo). | adopt | | top-bar, button, writing |
| g30-05-26 | Every toolbar control has a tooltip more informative than its label (Open an existing document). | adopt | | tooltip, writing |
| g30-05-27 | A button matching a menu item uses the menu label without the trailing ellipsis. | adopt | | button, menu, writing |
| g30-05-28 | No access keys on toolbar buttons; toolbars are keyboard-navigable for accessibility. | adopt | Buttons are in the tab order with a visible focus ring. | top-bar, accessibility, interaction |
| g30-05-29 | Labels below icons: label every control. | adopt | | top-bar, button |
| g30-05-30 | Labels beside icons ("priority text"): label only the most used buttons, at most four per toolbar, the first few if unsure. | adopt | | top-bar, button |
| g30-05-31 | Tooltips use sentence capitalisation. | adopt | | tooltip, writing |

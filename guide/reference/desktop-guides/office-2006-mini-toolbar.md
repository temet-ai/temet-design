---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Mini Toolbar (Optional)
document: office-2006
chapters:
  - Mini Toolbar (Optional)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 107-114 (printed pages 107-114)
read: in full
---

# Mini Toolbar (Optional) (Office 2007 UI guidelines)

## What it covers
The Mini Toolbar appears next to the pointer when text is selected with the mouse and offers the most useful text
formatting controls. It starts nearly transparent, becomes opaque as the pointer moves toward it, and goes away when the
pointer moves off or the user types. The chapter has these sections: Requirements for Mini Toolbar, Displaying the Mini
Toolbar, Dismissing the Mini Toolbar, Controls Displayed on the Mini Toolbar and Displaying the Mini Toolbar with
Context Menus.

## Principles
- Quick access to the most useful formatting controls at the point of selection, without moving to the Ribbon.
- The toolbar fades with the distance of the pointer: far means almost invisible, near means opaque.
- Controls on it behave exactly as they do on the Ribbon.

## Rules and values
### Mini Toolbar (Optional)
- Figure 107.1: select text with the mouse (1), the Mini Toolbar appears translucent (2).

### Requirements for Mini Toolbar
- The Mini Toolbar is OPTIONAL. If implemented, the rules in this chapter are REQUIRED and all nine required elements
  MUST also be implemented (Application Menu, Ribbon, Tabs, Groups, Controls, Ribbon Resizing, Quick Access Toolbar,
  Visual Appearance, Keyboard Access).

### Displaying the Mini Toolbar
- It MUST be displayed when text is selected with the mouse.
- It MUST NOT be displayed when text is selected with the keyboard.
- Its bottom left corner MUST be approximately 11 pixels at 96 dpi above the pointer when the left mouse button is
  released after selecting text (mouse up). The value is in pixels at 96 dpi and MUST be scaled for other dpi settings.
  (Figure: the Mini Toolbar position.)
- It MUST be positioned relative to the pointer when the button is released, not relative to the text selection, so it may
  appear over selected text. (Figure: displayed over text selected by dragging from upper left to lower right.)
- For discontiguous text selections, it MUST appear approximately 11 pixels above the pointer when the CTRL key is
  released, instead of when the mouse button is released.
- It MUST NOT be displayed off screen; it MUST be moved as little as possible so all edges stay on screen.
- It MAY be displayed over the Ribbon or task panes.
- It MAY be displayed outside the application window when the window is not maximised.
- It MUST be mostly invisible when first displayed.
- It MUST be completely opaque (translucency = 0) when the pointer is over it.
- It MUST become gradually less translucent as the pointer moves closer, and gradually more translucent as it moves away.

| Pointer position | Translucency |
|---|---|
| Far from the Mini Toolbar | roughly 75% |
| Closer to the Mini Toolbar | roughly 25% |
| Close to the Mini Toolbar | roughly 5% |
| Over the Mini Toolbar | 0% |

- Changes in translucency MUST be linear over a range of 11 pixels from the edge of the Mini Toolbar.

### Dismissing the Mini Toolbar
- It MUST be completely dismissed, and MUST NOT reappear for that instance of selected text, when the pointer moves more
  than 44 pixels from its closest edge, if the user has never hovered over it.
- If the pointer has crossed the toolbar's edge, the distance for complete dismissal MUST change from 44 pixels to 176
  pixels.
- The distance that decides complete dismissal MUST be independent of the distance that decides translucency changes.
- If the pointer has not crossed the edge (the toolbar has not become fully opaque), the translucency distance MUST change
  from 11 pixels to 22 pixels. So the distance at which it becomes fully transparent is greater than the distance the
  pointer had to move to make it opaque.
- If the pointer has crossed the edge and made it opaque, the translucency distance MUST change from 11 pixels to 44
  pixels.
- It MUST be dismissed, and the text selection preserved, when the user types ESC.
- It MUST be dismissed, and the text selection preserved, when the user scrolls with the mouse scroll wheel.
- It MUST be completely dismissed when the user types any key or clicks anywhere outside it; the selection then behaves as
  if the user had clicked there without having seen the Mini Toolbar.

### Controls Displayed on the Mini Toolbar
- Controls on it MUST show the same mouse states as on the Ribbon: normal, hover, pressed, selected, hover selected.
  (Figure: the five states.)
- Controls on it MUST NOT have tooltips.
- Controls on it MUST behave as on the Ribbon; for example, clicking a split button or combo box MUST drop a menu. (Figure:
  the Font Color split button drops its menu from the Mini Toolbar.)
- It MUST stay displayed after a control is selected: the action runs immediately but the toolbar is not dismissed, so more
  controls can be used for the same selected text. If the pointer moves 176 pixels away, it MUST be dismissed.
- Combo boxes on it MUST have the same keyboard behaviour as on the Ribbon. You MUST be able to click inside a combo box
  and type a value.
- When a selection is made from a combo box menu on it, the command MUST run immediately and the Mini Toolbar MUST NOT
  disappear, even if the pointer is more than 176 pixels away. (Figure: still displayed with the pointer over the Arial
  option, more than 176 pixels away.)

### Displaying the Mini Toolbar with Context Menus
- If the user right-clicks where selecting would show the Mini Toolbar, it MUST be displayed along with the context menu,
  in a separate window.
- It MUST be above the context menu when the menu opens downward from the right-click position, and below when the menu
  opens upward. (Figure: the two positions.)
- The context menu's position MUST NOT change when the Mini Toolbar is shown.
- A 15 pixel gap (at 96 dpi) MUST separate the context menu and the Mini Toolbar.
- The left edge of the Mini Toolbar MUST align with the left edge of the context menu.
- The minimum width of a context menu that shows the Mini Toolbar MUST be at least the width of the Mini Toolbar.
- The Mini Toolbar MUST NOT be shown with a context menu narrower than itself.
- With a context menu it MUST be opaque, never translucent, whatever the pointer or keyboard focus position.
- It MUST NOT be shown when the context menu is opened with SHIFT+F10 or the context menu key.
- It MUST be dismissed by the same rules as the context menu; when the context menu goes, the Mini Toolbar goes.
- Users MUST NOT be able to move from the context menu to the Mini Toolbar with the keyboard.
- When a Mini Toolbar control is used, the context menu MUST disappear and the Mini Toolbar MUST stay, for further
  controls. After that it behaves as it does for selected text.
- A way to turn off the Mini Toolbar SHOULD be in the application's options. That option SHOULD NOT turn off the Mini
  Toolbar shown with context menus, which SHOULD always be displayed.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-10-01 | A small formatting toolbar appears near a text selection made with the mouse | adopt | A floating text-format bar near the selection | popover-dialog, text-field |
| o06-10-02 | It does not appear for keyboard selection | adopt | | interaction |
| o06-10-03 | Its bottom left corner sits about 11 px above the pointer at mouse up, scaled for other dpi | adapt | About 11 px above the pointer in CSS pixels; CSS pixels already scale with the display | spacing, popover-dialog |
| o06-10-04 | It is placed from the pointer at mouse up, not from the text selection, so it may cover selected text | adapt | Placed from the pointer, kept clear of the selected text where room allows | popover-dialog |
| o06-10-05 | For discontiguous selections it appears when CTRL is released | adopt | | interaction |
| o06-10-06 | It is never off screen; moved as little as needed | adopt | | popover-dialog |
| o06-10-07 | It may cover the Ribbon or task panes | adopt | | popover-dialog, elevation |
| o06-10-08 | It may sit outside a non-maximised window | leave | outside the desktop-only scope: operating-system window geometry; a page cannot draw outside its window | - |
| o06-10-09 | It starts mostly invisible | adapt | Starts at low opacity | motion, elevation |
| o06-10-10 | It is fully opaque when the pointer is over it | adopt | | motion |
| o06-10-11 | It becomes less translucent as the pointer nears and more as it leaves | adopt | A distance-based fade | motion |
| o06-10-12 | Translucency steps: about 75% far, 25% closer, 5% close, 0% over it | adopt | Opacity follows these values | motion |
| o06-10-13 | Translucency changes linearly over 11 px from the toolbar edge | adopt | | motion |
| o06-10-14 | It is dismissed for good when the pointer is more than 44 px away if never hovered | adopt | | interaction |
| o06-10-15 | After the pointer has crossed its edge, the dismissal distance is 176 px | adopt | | interaction |
| o06-10-16 | The dismissal distance is independent of the translucency distance | adopt | | interaction |
| o06-10-17 | If the pointer has not crossed the edge, the translucency distance is 22 px | adopt | | motion |
| o06-10-18 | If the pointer has crossed the edge and made it opaque, the translucency distance is 44 px | adopt | | motion |
| o06-10-19 | ESC dismisses it and keeps the selection | adopt | | interaction |
| o06-10-20 | Scrolling with the mouse wheel dismisses it and keeps the selection | adopt | | interaction |
| o06-10-21 | Any key or a click outside dismisses it, and the selection acts as if it had not been seen | adopt | | interaction |
| o06-10-22 | Controls show the same states as on the Ribbon | adopt | | button, interaction |
| o06-10-23 | Controls on it have no tooltips | leave | Apple says otherwise: reference/apple-desktop/2014-ui-design-basics.md: provide help tags (tooltips) that describe what a UI element does | - |
| o06-10-24 | Controls behave as on the Ribbon, for example split buttons and combo boxes open menus | adopt | | button, menu |
| o06-10-25 | It stays after a control is used so more controls can be applied; gone at 176 px | adopt | | interaction |
| o06-10-26 | Combo boxes on it take typed values like those on the Ribbon | adopt | | select, text-field |
| o06-10-27 | Choosing from a combo box menu runs at once and keeps the toolbar, even beyond 176 px | adopt | | select, interaction |
| o06-10-28 | A right-click that could show the toolbar shows it with the context menu, in a separate window | adopt | | menu, popover-dialog |
| o06-10-29 | It is above a downward context menu and below an upward one | adopt | | menu |
| o06-10-30 | The context menu does not move when the toolbar appears | adopt | | menu |
| o06-10-31 | A 15 px gap separates the context menu and the toolbar | adopt | A gap token of 15 px, or the nearest spacing step | spacing, menu |
| o06-10-32 | Their left edges align | adopt | | menu, layout |
| o06-10-33 | A context menu that carries the toolbar is at least as wide as the toolbar | adopt | | menu |
| o06-10-34 | The toolbar is not shown with a narrower context menu | adopt | | menu |
| o06-10-35 | With a context menu the toolbar is always opaque | adopt | | menu |
| o06-10-36 | It is not shown for a context menu opened by SHIFT+F10 or the menu key | adopt | | menu, accessibility |
| o06-10-37 | It is dismissed by the same rules as the context menu | adopt | | menu |
| o06-10-38 | The keyboard cannot move from the context menu to the toolbar | adopt | | menu, accessibility |
| o06-10-39 | Using a toolbar control closes the context menu and keeps the toolbar | adopt | | menu |
| o06-10-40 | An option turns the toolbar off for selection, but not for context menus | adopt | | form, interaction |

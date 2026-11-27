---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "GNOME Human Interface Guidelines: Reference (reference)"
document: gnome-current
chapters:
  - Reference (reference)
  - Standard Keyboard Shortcuts (reference/keyboard)
  - Palette (reference/palette)
  - Backgrounds (reference/backgrounds)
source: https://developer.gnome.org/hig/
pages: 4
read: in full
---

# Reference (reference) (GNOME HIG (current))

## What it covers
Reference material: the standard keyboard shortcuts (nine groups of tables plus a list of reserved system shortcuts and a rule for shortcut dialog sections), the GNOME colour palette (45 named colours with RGB and hex values) for app icons and illustrations, and the guidelines for desktop background wallpapers. Pages in order: Reference, Standard Keyboard Shortcuts, Palette, Backgrounds.

## Principles
- Shortcuts follow shared conventions so apps stay consistent.
- The palette is the base for app icon and illustration colours, not for interface styling.

## Rules and values
### Reference (reference)
- Design reference materials. Pages: Standard Keyboard Shortcuts, Color Palette, Backgrounds.

### Standard Keyboard Shortcuts (reference/keyboard)
#### Intro
- When providing keyboard shortcuts, follow these conventions so apps are consistent.
#### Basic Shortcuts

| Action | Shortcut | Description |
|---|---|---|
| Close | Ctrl+W | Closes the current tab or window. |
| Quit | Ctrl+Q | Closes the app, including all its windows. |
| Help | F1 | Opens the help app on the page for the app. |
| Side Pane | F9 | Toggles utility pane visibility. |
| Menu | F10 | Opens the primary or secondary menu. |
| Keyboard Shortcuts | Ctrl+? | Opens the keyboard shortcuts dialog. |
| Preferences | Ctrl+, | Opens the preferences window |
#### Content & Files

| Action | Shortcut | Description |
|---|---|---|
| New | Ctrl+N | Creates a new content item, sometimes in a new window or tab. |
| Open | Ctrl+O | Opens an existing content item, often by presenting the open file dialog. |
| Save | Ctrl+S | Saves the current content item. In some cases this requires showing the save as dialog. |
| Save As | Shift+Ctrl+S | Saves the current content item with a new filename. Raises the save as dialog. |
| Print | Ctrl+P | Prints the current content item, and opens the print dialog. |
| Print Preview | Shift+Ctrl+P | Shows a print preview of the current content item. |
| Send | Ctrl+M | Sends or shares the current content item. |
| Properties | Alt+Return | Shows properties for the current content item. |
#### Editing

| Action | Shortcut | Description |
|---|---|---|
| Undo | Ctrl+Z | Reverts the last taken action. |
| Redo | Shift+Ctrl+Z | Performs the last taken action, if it has been previously reverted. |
| Cut | Ctrl+X | Removes the selected content and adds it to the clipboard. |
| Copy | Ctrl+C | Copies the selected content to the clipboard. |
| Paste | Ctrl+V | Inserts the contents of the clipboard. |
| Paste Special | Shift+Ctrl+V | Inserts a non-default version of the clipboard content. |
| Duplicate | Ctrl+U | Creates a duplicate of the selected object. |
| Select All | Ctrl+A | Selects all content in the focused control or view. |
| Deselect All | Shift+Ctrl+A | Deselects all content in the focused control or view. |
| Find | Ctrl+F | Shows and focuses a find/search UI. |
| Find Next | Ctrl+G | Selects the next find/search result. |
| Find Previous | Shift+Ctrl+G | Selects the previous find/search result. |
| Replace | Ctrl+H | Shows and focuses a find and replace UI. |
#### View Options

| Action | Shortcut | Description |
|---|---|---|
| Zoom In | Ctrl++ | Enlarges the content in the view. |
| Zoom Out | Ctrl+- | Reduces the content in the view. |
| Normal Size | Ctrl+0 | Resets the zoom level to the default. |
| Reload | Ctrl+R | Reloads the current view or content item. |
#### Formatting

| Action | Shortcut | Description |
|---|---|---|
| Bold | Ctrl+B | Toggles bold formatting for the current text selection. |
| Italic | Ctrl+I | Toggles italicisation for the current text selection. |
| Underline | Ctrl+U | Toggles the underlining of the current text selection. |
#### Bookmarking

| Action | Shortcut | Description |
|---|---|---|
| Add Bookmark | Ctrl+D | Adds a bookmark for the current location. |
| Edit Bookmarks | Ctrl+Alt+D | Opens the bookmark list. |
#### Navigation

| Action | Shortcut | Description |
|---|---|---|
| Back | Alt+← | Navigates to the previous location. |
| Forward | Alt+→ | Navigates to the next location in the navigation history. |
| Up | Alt+↑ | Navigates to the parent location. |
| Home | Alt+Home | Navigates to the starting location. |
| Enter Location | Ctrl+L | Allows the user to specify an address or URI. |
| Previous Page | PageUp | Navigates to the previous page. |
| Next Page | PageDown | Navigates to the next page. |
| First Page | Ctrl+Home | Navigates to the first page. |
| Last Page | Ctrl+End | Navigates to the last page. |
#### Legacy System Reserved Shortcuts
- Apps avoid these; the system uses them.

| Keys | Function |
|---|---|
| Alt+Tab, Shift+Alt+Tab | Switches to the next/previous window. |
| Alt+Tab+`, Shift+Alt+Tab+` | Switches to the next/previous window of the focused app. |
| Alt+F4 | Close the focused window. |
| Alt+F6, Shift+Alt+F6 | Switches to the next/previous window of the focused app. |
| Alt+F7 | Moves the focused window. |
| Alt+F8 | Resizes the focused window. |
| Alt+F5 | Unmaximizes the focused window. |
| Ctrl+Alt+Tab, Shift+Ctrl+Alt+Tab | Switches between system areas |
| Alt+Space | Opens window menu. |
| Ctrl+Alt+Delete | System power off. |
#### Sections
- In the keyboard shortcuts dialog, group shortcuts into sections. Not present on the GNOME desktop, but section titles and grouping follow menu bar conventions, except that more general shortcuts go in "General" instead of "File".
- If a section gets too long, subdivide it with unnamed sections.

### Palette (reference/palette)
#### Intro
- The GNOME colour palette is for use in app icons and illustrations. Available also in the Palette app, as predefined palettes in recent GIMP and Inkscape, or as a GIMP/Inkscape download. Each row of the source table also shows a swatch of the colour.
#### Colours

| Name | RGB | Hexadecimal |
|---|---|---|
| Blue 1 | (153, 193, 241) | #99c1f1 |
| Blue 2 | (98, 160, 234) | #62a0ea |
| Blue 3 | (53, 132, 228) | #3584e4 |
| Blue 4 | (28, 113, 216) | #1c71d8 |
| Blue 5 | (26, 95, 180) | #1a5fb4 |
| Green 1 | (143, 240, 164) | #8ff0a4 |
| Green 2 | (87, 227, 137) | #57e389 |
| Green 3 | (51, 209, 122) | #33d17a |
| Green 4 | (46, 194, 126) | #2ec27e |
| Green 5 | (38, 162, 105) | #26a269 |
| Yellow 1 | (249, 240, 107) | #f9f06b |
| Yellow 2 | (248, 228, 92) | #f8e45c |
| Yellow 3 | (246, 211, 45) | #f6d32d |
| Yellow 4 | (245, 194, 17) | #f5c211 |
| Yellow 5 | (229, 165, 10) | #e5a50a |
| Orange 1 | (255, 190, 111) | #ffbe6f |
| Orange 2 | (255, 163, 72) | #ffa348 |
| Orange 3 | (255, 120, 0) | #ff7800 |
| Orange 4 | (230, 97, 0) | #e66100 |
| Orange 5 | (198, 70, 0) | #c64600 |
| Red 1 | (246, 97, 81) | #f66151 |
| Red 2 | (237, 51, 59) | #ed333b |
| Red 3 | (224, 27, 36) | #e01b24 |
| Red 4 | (192, 28, 40) | #c01c28 |
| Red 5 | (165, 29, 45) | #a51d2d |
| Purple 1 | (220, 138, 221) | #dc8add |
| Purple 2 | (192, 97, 203) | #c061cb |
| Purple 3 | (145, 65, 172) | #9141ac |
| Purple 4 | (129, 61, 156) | #813d9c |
| Purple 5 | (97, 53, 131) | #613583 |
| Brown 1 | (205, 171, 143) | #cdab8f |
| Brown 2 | (181, 131, 90) | #b5835a |
| Brown 3 | (152, 106, 68) | #986a44 |
| Brown 4 | (134, 94, 60) | #865e3c |
| Brown 5 | (99, 69, 44) | #63452c |
| Light 1 | (255, 255, 255) | #ffffff |
| Light 2 | (246, 245, 244) | #f6f5f4 |
| Light 3 | (222, 221, 218) | #deddda |
| Light 4 | (192, 191, 188) | #c0bfbc |
| Light 5 | (154, 153, 150) | #9a9996 |
| Dark 1 | (119, 118, 123) | #77767b |
| Dark 2 | (94, 92, 100) | #5e5c64 |
| Dark 3 | (61, 56, 70) | #3d3846 |
| Dark 4 | (36, 31, 49) | #241f31 |
| Dark 5 | (0, 0, 0) | #000000 |

### Backgrounds (reference/backgrounds)
#### Intro
- For distributions making GNOME wallpapers; documents the technical considerations for background images.
#### Image size
- Recommended wallpaper size is 4096×4096px, to cover high-resolution, ultrawide and portrait displays.
#### Scaling and cropping
- Backgrounds are cropped to different display sizes and orientations; be aware of it.
- GNOME scales with the "zoom" method: scaled to the display, aspect ratio fixed, as much of the image visible as possible; what does not fit is cut. Only the centre of the image is guaranteed on all displays.
- System interface elements, such as the top bar, overlay the image.
- Figures: the visible part of a 4096×4096px background on a 1920×1200px display; cropping for landscape ratios 32/9, 16/9 and 4/3; cropping for portrait displays.
- Avoid awkward layouts when cropped; test across resolutions and orientations. An overlay image is available for testing.
#### Lock screen
- Backgrounds are used on the lock screen, which shows a blurred version with UI overlaid: first the time and date, then a login prompt when authenticating. Figures: both states.
- Designs look good when blurred: not muddy or overly diffuse; strong visual elements stay balanced.
- Visual elements must not conflict with lock screen UI.
#### Light and dark mode
- From GNOME 42, a background can have light and dark variants, used by the user's UI style.
- Not every background needs both, but a good range should have them.
- Design both variants as a pair, treating them equally; photographs processed for light or dark must not look artificial.
- Such backgrounds link both files in their XML definitions.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| gnc-06-01 | Close: Ctrl+W (current tab or window); Quit: Ctrl+Q. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: Command-W and Command-Q; list Ctrl and Command forms side by side | interaction, menu |
| gnc-06-02 | Help F1; Side Pane F9; Menu F10; Keyboard Shortcuts Ctrl+?; Preferences Ctrl+,. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: Preferences is Command-,; keep F1, F9, F10 and Ctrl+? as GNOME-only extras | interaction, menu |
| gnc-06-03 | Content and files: New Ctrl+N, Open Ctrl+O, Save Ctrl+S, Save As Shift+Ctrl+S, Print Ctrl+P, Print Preview Shift+Ctrl+P, Send Ctrl+M, Properties Alt+Return. | adapt | Same actions with Command in place of Ctrl; Send and Properties shortcuts are GNOME only | interaction, menu |
| gnc-06-04 | Editing: Undo Ctrl+Z, Redo Shift+Ctrl+Z, Cut Ctrl+X, Copy Ctrl+C, Paste Ctrl+V, Paste Special Shift+Ctrl+V, Duplicate Ctrl+U, Select All Ctrl+A, Deselect All Shift+Ctrl+A. | adapt | Same with Command; Apple's Duplicate item has no shortcut in reference/apple-desktop/2014-menus.md, so Ctrl+U is shown as the GNOME key only | interaction, menu |
| gnc-06-05 | Find Ctrl+F, Find Next Ctrl+G, Find Previous Shift+Ctrl+G, Replace Ctrl+H. | adapt | Command-F and Command-G (Apple); Replace has no fixed Apple key | interaction, text-field |
| gnc-06-06 | View: Zoom In Ctrl++, Zoom Out Ctrl+-, Normal Size Ctrl+0, Reload Ctrl+R. | adapt | Command forms (Apple) | interaction |
| gnc-06-07 | Formatting: Bold Ctrl+B, Italic Ctrl+I, Underline Ctrl+U. | adapt | Command forms (Apple) | interaction |
| gnc-06-08 | Bookmarking: Add Bookmark Ctrl+D, Edit Bookmarks Ctrl+Alt+D. | adapt | Keys left to the app; Ctrl+D and Ctrl+Alt+D shown as GNOME conventions | interaction |
| gnc-06-09 | Navigation: Back Alt+←, Forward Alt+→, Up Alt+↑, Home Alt+Home, Enter Location Ctrl+L, Previous Page PageUp, Next Page PageDown, First Page Ctrl+Home, Last Page Ctrl+End. | adapt | Show Command forms where Apple defines them; keep PageUp, PageDown, Home, End as they are | interaction, nav-bar |
| gnc-06-10 | Avoid the legacy system reserved shortcuts (Alt+Tab, Alt+F4, Alt+F6 to F8, Alt+F5, Ctrl+Alt+Tab, Alt+Space, Ctrl+Alt+Delete). | leave | outside the desktop-only scope: operating-system window and power shortcuts | - |
| gnc-06-11 | A keyboard shortcuts dialog groups shortcuts in sections following menu bar titles, with "General" instead of "File"; long sections split into unnamed sections. | adapt | A shortcuts list on the interaction page grouped by menu names, with Apple's File for file actions | interaction, menu |
| gnc-06-12 | The palette: 45 named colours in nine hues of five steps (Blue, Green, Yellow, Orange, Red, Purple, Brown, Light, Dark), for app icons and illustrations. | adapt | Use only as a source for illustration colours; interface colour comes from the system's own tokens, chosen to be safe for red-green colour blindness | colour, icons, images |
| gnc-06-13 | Offer the palette as an app, GIMP and Inkscape palette file. | leave | outside the desktop-only scope: distribution of tool files | - |
| gnc-06-14 | Wallpaper size 4096×4096px, scaled with "zoom" and cropped to the display; only the centre is guaranteed visible. | leave | outside the desktop-only scope: operating-system wallpaper, not interface | - |
| gnc-06-15 | Backgrounds hold up when blurred on the lock screen and do not conflict with its UI. | leave | outside the desktop-only scope: operating-system lock screen | - |
| gnc-06-16 | Backgrounds may have paired light and dark variants (GNOME 42 on), linked in XML. | leave | dark theme only: no dark variants; also operating-system wallpaper plumbing | - |

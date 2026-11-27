---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# App shell: reference note

Guide page: `app-shell` (patterns). The app shell divides the window into regions (top bar, nav bar, main area and side pane), and sets the width of each, what scrolls and the order the keyboard moves through them.

The system is designed at 1440 px wide only. Breakpoint rules for other widths are outside the desktop-only scope; this note records what the sources prescribe for the 1440 px case, which falls in Material's large class (1200 to 1599 dp), with expanded and extra-large given where they say the same. The nav bar's own content (groups, counts, current item) is in `nav-bar.md`.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Windows | https://developer.apple.com/design/human-interface-guidelines/windows |
| Apple | Split views | https://developer.apple.com/design/human-interface-guidelines/split-views |
| Apple | Layout | https://developer.apple.com/design/human-interface-guidelines/layout |
| Apple | Designing for macOS | https://developer.apple.com/design/human-interface-guidelines/designing-for-macos |
| Apple | Multitasking | https://developer.apple.com/design/human-interface-guidelines/multitasking |
| Apple | Going full screen | https://developer.apple.com/design/human-interface-guidelines/going-full-screen |
| Apple | Sidebars (shell parts; rest in nav-bar.md) | https://developer.apple.com/design/human-interface-guidelines/sidebars |
| Apple | Column views (shell parts; rest in nav-bar.md) | https://developer.apple.com/design/human-interface-guidelines/column-views |
| Material 3 | Layout overview: overview | https://m3.material.io/foundations/layout/layout-overview/overview |
| Material 3 | Layout overview: parts of layout | https://m3.material.io/foundations/layout/layout-overview/parts-of-layout |
| Material 3 | Layout overview: adaptive design | https://m3.material.io/foundations/layout/layout-overview/adaptive-design |
| Material 3 | Scaffold: overview | https://m3.material.io/foundations/layout/scaffold/overview |
| Material 3 | Scaffold: bars | https://m3.material.io/foundations/layout/scaffold/bars |
| Material 3 | Scaffold: rails | https://m3.material.io/foundations/layout/scaffold/rails |
| Material 3 | Scaffold: panes | https://m3.material.io/foundations/layout/scaffold/panes |
| Material 3 | Grids and spacing: grids | https://m3.material.io/foundations/layout/grids-spacing/grids |
| Material 3 | Grids and spacing: spacing | https://m3.material.io/foundations/layout/grids-spacing/spacing |
| Material 3 | Breakpoints: overview | https://m3.material.io/foundations/layout/breakpoints/overview |
| Material 3 | Desktop | https://m3.material.io/foundations/desktop |
| Material 3 | Navigation rail and drawer (shell parts; rest in nav-bar.md) | https://m3.material.io/components/navigation-rail/guidelines |

## Apple

### Windows (https://developer.apple.com/design/human-interface-guidelines/windows)

What it is: a window presents the app's views and components. In iPadOS, macOS and visionOS windows bound app content, separate it from the system, and enable multitasking. They include system frames and controls to open, close, resize and move. Figure: a window with close, minimise and full-screen buttons.

Two kinds: a **primary** window holds the main navigation, content and their actions; an **auxiliary** window holds one task or area, allows no navigation to other areas, and usually has a button to close it when done.

Best practices:
- **Make windows adapt fluidly to different sizes** for multitasking and multiwindow work.
- **Choose the right moment to open a new window.** Separate windows help multitasking and keep context (Mail's Compose opens a window so both messages show). Too many windows clutter and confuse. **Don't open new windows by default** unless it suits the app.
- **Consider offering to view content in a new window**, through a context menu command or the File menu.
- **Avoid custom window UI.** Don't make custom frames or controls or imitate the system's; an imperfect match feels broken.
- **Use the term "window"** in user-facing text, not "scene".

Platform considerations:
- macOS (in full): people run several apps at once, see windows from several apps, and switch, move, resize, minimise and reveal them.
  - Anatomy: a window is a **frame** and a **body area**. People move it by dragging the frame and often resize it by dragging its edges. The frame sits above the body and can hold window controls and a toolbar. Rarely, a **bottom bar** below the body is part of the frame.
  - States: **main** (the frontmost window of the app; one per app), **key** (the active window that takes input; one on screen; usually the main window, but a panel can be key), **inactive** (not in the foreground). The system gives each a different look: the key window's close, minimise and zoom buttons are coloured, others grey; inactive windows lose vibrancy and look subdued and farther away. Figure: a stack of inactive, main and key windows. Note: panels like Colors or Fonts become key only when people click their title bar or a field that takes typing.
  - **Make custom windows use the system-defined appearances**, so people can tell the foreground window and which will take their input.
  - **Avoid putting critical information or actions in a bottom bar**, because people often move a window so its bottom edge is hidden. If there is one, use it for a small amount of information about the window's content or selection (Finder's status bar: item count, selected count, free space). For more information use an inspector, which usually sits on the trailing side of a split view.
- iPadOS: full-screen or windowed modes; window controls must not overlap leading toolbar items; pinch to open content in a new window. Tablet only.
- visionOS: windows and volumes, glass background, 1280 × 720 pt default, min and max sizes, 3D depth, ornaments, baseplate. Headset only. One principle bears on desktop and is kept: **choose a minimum and maximum size for each window** so elements don't overlap when small or become unusable when large; and **aim for an initial shape that suits the content**.
- Not supported in iOS, tvOS, watchOS.

### Split views (https://developer.apple.com/design/human-interface-guidelines/split-views)

What it is: manages several adjacent panes of content (tables, collections, images, custom views). Figure: a window of three areas: sidebar, canvas, inspector.

Usage: show several levels of the hierarchy at once; selecting an item in the primary pane shows its contents in the secondary pane; a tertiary pane can show more. Commonly the leading pane is a sidebar of top-level items or collections, the secondary and tertiary panes show child collections and item details. Rarely, panes hold supplementary functions around a main view (Keynote's navigator, presenter notes and inspector around the canvas).

Best practices:
- **Persistently highlight the current selection in each pane that leads to the detail view.** It shows how panes relate and keeps people oriented.
- **Consider letting people drag and drop content between panes.**

Platform considerations:
- macOS (in full): panes can be arranged vertically, horizontally or both (figures: two stacked panes; two side by side with a narrower left pane; three panes split both ways). Dividers between panes can be dragged to resize.
  - **Set reasonable minimum and maximum pane sizes.** Keep the divider visible; a pane too small makes the divider seem to vanish.
  - **Consider letting people hide a pane when it makes sense**, for more editing room or less distraction (Keynote hides navigator and notes).
  - **Provide several ways to reveal hidden panes**: a toolbar button, or a menu command with a keyboard shortcut.
  - **Prefer the thin divider style.** 1 point wide: most room for content, still easy to use. Use thicker dividers only with a specific need, such as strong lines in table rows on both sides.
- iOS: prefer a split view in a regular, not compact, environment. Phone.
- iPadOS: two or three vertical panes; account for narrow, compact and intermediate widths; navigate between panes logically. Tablet.
- tvOS: one third primary, two thirds secondary by default, or half and half; one title above; title alignment by content. TV.
- visionOS: prefer a split view to a new window for supplementary information; a sheet for a small task. Headset.
- watchOS: list or detail full screen; show the most relevant detail; vertical tab view for several detail pages. Watch.

### Layout (https://developer.apple.com/design/human-interface-guidelines/layout)

What it is: a consistent layout that adapts across sizes, orientations and multitasking helps people understand the app. Familiar relationships between controls and content let people use features at once.

Visual hierarchy:
- **Order content by importance.** People read top to bottom and leading to trailing; put the most important items near the top and leading side. Support right-to-left with standard components.
- **Align elements to make them easy to scan; use indentation to show hierarchy.** People take aligned items as related and indented items as subordinate.
- **Group related items** with negative space, container shapes or separator lines.
- **Use progressive disclosure**: disclosure triangles, menus, nested views or scrollable sections to reduce what is shown at first.
- **Differentiate controls from content.** Use Liquid Glass for controls; a scroll edge effect instead of a solid or semi-opaque background beneath controls lifts them above content. Full-screen background content extends under sidebars, toolbars and tab bars. A background extension effect can mirror an image beneath sidebars and inspectors (figure: Mount Fuji photo flipped and blurred under the sidebar).

Adaptability:
- Apps adapt to display sizes, orientation, window size, multitasking. Common characteristics: size classes; screen sizes; orientations and aspect ratios; Dynamic Island; external displays, Display Zoom and resizable windows on iPad and Mac; text-size changes; locale (direction, formats, font, text length).
- **Design a layout that adapts gracefully and consistently.** Respect safe areas, margins and guides. Even a fixed-orientation app should resize well.
- **Be prepared for text-size changes.** Adjacent views may stack, rows grow, single lines become multiple.
- **Preview on multiple devices, size classes, localisations and text sizes**; test the largest and smallest layouts first.
- **Scale background artwork when the display changes**; keep its aspect ratio and fill.
- Size classes (iOS, iPadOS): compact or regular in each dimension. **Base layout on size classes, not device type or orientation.** **Consider all combinations.** **Keep functionality the same as size classes change, and keep layout changes recognisable**: change how much is visible, not what the app does; larger spaces can switch a tab bar to a sidebar or show what was in an overflow menu. The idiom stays the same when resizing.
- Guides and safe areas: a layout guide is a rectangle for positioning, aligning and spacing content, with standard margins and a readable text width. A safe area is the part of a window not covered by hardware or bars; respect it.

Platform considerations:
- macOS (in full): **avoid placing controls or critical information at the bottom of a window**; people move windows so the bottom edge is below the screen. **Avoid displaying content behind the camera housing at the top edge of the window.**
- tvOS: safe area 60 pt top and bottom, 80 pt sides; padding between focusable elements; grids of two to nine columns at 860 to 160 pt widths, 40 pt horizontal spacing, 100 pt minimum vertical spacing; titled rows need extra space; consistent spacing; symmetrical partial items. TV.
- visionOS: support resizing, keep content centred when very large; min and max sizes but not to prevent resizing; 3D sparingly; supplemental content in an adjacent window; button centres at least 60 pt apart. Headset.
- watchOS: no more than two or three controls side by side; autorotation for showing others. Watch.
- iOS, iPadOS: no additional considerations.

### Designing for macOS (https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)

Device characteristics: a large, high-resolution display, often extended with more displays; used while stationary at a desk; touch on a touch display is for brief, deliberate actions; input mainly keyboard and pointer, also trackpad gestures, Siri, Voice Control, game controllers; sessions from minutes to hours, several apps open, smooth moves between active and inactive; system features: menu bar, file management, full screen, Dock menus.

Best practices (all kept):
- **Use large displays to show more content in fewer nested levels and with less modality**, while keeping a comfortable density that doesn't strain people.
- **Let people resize, hide, show and move windows**, and support full-screen mode for a distraction-free context.
- **Use the menu bar for all commands.**
- **Handle keyboard shortcuts** to speed actions and allow keyboard-only work.
- **Support high-precision input** for pixel-exact selection and editing.
- **Support standard gestures** on trackpads and touch displays; larger touch targets that expand on touch, while keeping control size and density for keyboard and pointer.
- **Allow personalisation**: customise toolbars, configure windows to show the views people use most, choose colours and fonts.

### Multitasking (https://developer.apple.com/design/human-interface-guidelines/multitasking)

People expect multitasking and may think something is wrong without it. Every app needs to work well with it. Because it starts at any time, **always be prepared to save and restore people's context.**
- **Pause activities that need attention when people switch away**, and let them continue as if they never left.
- **Respond smoothly to audio interruptions** (pause for primary interruptions; lower or pause for short ones and resume).
- **Finish user-initiated tasks in the background.**
- **Use notifications sparingly**: for an important task finishing after people switched away, not routine ones.
- macOS (in full): multitasking is the default; several windows are layered with drop shadows and state effects (see Windows: macOS window states).
- iOS (Picture in Picture), iPadOS (full-screen or windowed, coloured window controls on the front window), tvOS (Picture in Picture), visionOS (one active window, feathered inactive windows, playback continues): each outside a desktop app. watchOS not supported.

### Going full screen (https://developer.apple.com/design/human-interface-guidelines/going-full-screen)

Full-screen mode expands a window to fill the screen, hides system controls and removes distraction. Not on TV, watch or headset.
- **Support full-screen mode when it suits the experience** (games, media, in-depth tasks).
- **Adjust the layout in full screen if needed, but don't programmatically resize the window.** Keep essential content prominent, maybe adjust proportions without changing which items appear; keep changes subtle.
- **Keep essential features and controls available** so people can finish without leaving full screen.
- **Let people reveal the Dock in full screen** (except games).
- **Help people resume where they left off** after switching away.
- **Let people choose when to exit full screen.**
- **Prioritise content by temporarily hiding toolbars and navigation controls**, restored by a familiar action like moving the pointer to the top of the screen; keep controls visible when they are essential for navigation or tasks.
- macOS (in full): **use the system-provided full-screen experience** (it accommodates the camera housing); in a game don't change the display mode; **always let people choose to enter full screen** with the window's button, View menu item or Control-Command-F; avoid a custom menu of window modes.
- iOS, iPadOS: defer system gestures to prevent accidental exits. Touch.

### Sidebars and Column views: shell parts

See nav-bar.md for the rest of these pages.
- Sidebars: a sidebar appears on the leading side and needs a lot of vertical and horizontal space. **Let people hide the sidebar** (macOS show/hide button, Show Sidebar and Hide Sidebar commands in the View menu), not hidden by default. **No more than two levels; for deeper data use a split view with a content list between sidebar and detail.** macOS: **consider hiding and revealing the sidebar automatically as the window resizes**; avoid critical items at the bottom.
- Column views: a deep hierarchy can be a series of resizable columns, one per level, the root in the first, with item information when there are no children.

## Material 3

### Layout overview: overview (https://m3.material.io/foundations/layout/layout-overview/overview)

Layout of the page: a bullet summary, a numbered parts figure, availability, "What's new" (May 2026), a glossary of layout terms.

- Use layout to organise every element, signal hierarchy and draw attention to key actions. Adapt layouts to compact, medium, expanded, large and extra-large breakpoints. **Build from an established canonical layout.** **Design for bidirectionality** (LTR and RTL). **Apply consistent arrangement, sizing and spacing.** Material layout applies to Android and web.
- Parts figure: 1 Column, 2 Fold, 3 Margin, 4 Bar, 5 Drag handle, 6 Pane, 7 Rail.
- What's new: use the layout scaffold, start from a canonical example, scale across breakpoints. Window size classes renamed breakpoints; responsive layout renamed adaptive design. Figure: compact and expanded layouts from one scaffold.
- Terms: adaptive design; **bars** frame the page and typically hold the app bar and bottom navigation bar; bidirectionality; breakpoints; **column**: vertical blocks of content within a pane; **drag handle** resizes panes; fold; **gap**: space between elements in a container; **margin**: space between the screen edge and the elements in it; multi-window mode; **pane**: a container for components within an app, fixed, flexible, floating or semi-permanent; **rails**: perimeter space around panes holding navigation rails, toolbars and pane controls; RTL; **rulers**: global alignment lines; **safety region**: zones for system UI; **scaffold**: the base structure for assembling key screen components; spacer (foldables).

### Layout overview: parts of layout (https://m3.material.io/foundations/layout/layout-overview/parts-of-layout)

Layout of the page: parts with a figure each, numbered figure captions, then the layout scaffold (bars, rails, panes, containment, drag handles).

- On desktop, windows can be resized and moved freely and should adapt (figures: two windows with a taskbar; two overlapping desktop windows).
- Grids: **the layout grid is the foundation for every layout.** Use it to group related information in columns, apply spacing consistently, create focal points for primary actions, and **align bars, rails and panes**. Column count, width and spacing change with the breakpoint (figure).
- Bars: help navigation; frame the main content; contain an app bar or navigation bar; **span one or several panes**. Figure caption: app bars at the top describe the screen and hold 1 to 2 essential actions like search or back.
- Rails: the next level after bars; fill the perimeter around panes or float above them; hold navigation rails, toolbars, chat inputs, FABs and other primary controls. Figure: 1 on mobile a toolbar, 2 **on desktop the rail region holds the navigation rail**.
- Panes: make up most of the window. **All content must be in a pane.** A layout has **1 to 3 panes** of various widths that adapt to the breakpoint and language; in RTL navigation is on the right. People can navigate to or between panes; showing several at once makes a product more efficient. Figure: 1 first pane, 2 second pane.
- Containment: **implicit grouping**: panes blend with the background, showing their relation; **explicit grouping**: distinct colours or outlines delineate content. Figure: in multi-pane layouts use colour for emphasis and close spacing to group. Spatial (XR) panes use a container colour.
- Drag handles: resize panes: adjust flexible pane width; fully collapse and expand fixed panes to switch between one and two panes. Figure: rulers keep margins and placement consistent.

### Layout overview: adaptive design (https://m3.material.io/foundations/layout/layout-overview/adaptive-design)

Layout of the page: definition, experience types (mobile, desktop, spatial) with a figure each, adaptive layouts with pane figures, adapting components (resizing, showing and hiding, presentation).

- Adaptive design changes the interface to fit context (people's settings, device, usage such as resizing); responsive design scales one layout. Structure, components and whole layouts can adapt.
- Three experiences: mobile, desktop, spatial; start with mobile and scale up (the desktop-only system starts at desktop). **Build for all inputs: touch, pointer and physical keyboard.**
- Mobile: full-screen, split-screen, bubbles. Phone and tablet.
- **Desktop: free-form windows that adapt across breakpoints; split screens, floating and free-form windows for multitasking.** A tablet becomes desktop with keyboard and mouse. Figure: a desktop layout goes from three to two columns at medium.
- Spatial: XR, a rail becomes an orbiter. Headset.
- Adaptive layouts: panes and breakpoints organise content. **A pane is a single destination** (message list one pane, a thread another). Panes change size, enter and exit, and reorganise: strategies **show and hide, levitate, reflow**. Figures: co-planar (side by side), floating (above, like a dialog), docked (pinned to an edge, like a bottom sheet). Navigation 3 shows several destinations at once.
- Adapting components: by placement relative to containers and pane edges, use of space, and input type. Resizing (buttons hug content or span the container; figure); showing and hiding (list items reveal more text on tablet; figure); presentation changes (orientation, colour, type, shape; FAB to extended FAB, rails automatically expanded; figure).

### Scaffold: overview (https://m3.material.io/foundations/layout/scaffold/overview)

Short page (four bullets only):
- **The scaffold structures every part of an adaptive layout into bars, rails and panes.**
- Bars frame the page to help people navigate.
- Rails create the perimeter around panes for navigation and toolbars.
- Panes hold the primary content and adapt to breakpoints.

### Scaffold: bars (https://m3.material.io/foundations/layout/scaffold/bars)

Layout of the page: bars with numbered figures, then the safety region.

- **Bars frame the screen**; they usually hold an app bar or bottom navigation bar. **Bars can span a single pane or the full width of the window.** Figure: 1 navigation bar on mobile at the bottom; 2 **an app bar occupies the top bar region on the web**.
- App bars sit at the top with a title and 1 to 2 essential actions (search, back). Figure: the app bar sits at the top, outside the safety region.
- Navigation bars switch 3 to 5 views at compact or medium (phone/tablet).
- Safety region: bars sit next to the system UI zones; **the safety region holds no primary content.** Mobile figure.

### Scaffold: rails (https://m3.material.io/foundations/layout/scaffold/rails)

Layout of the page: rails with numbered figures for mobile, desktop and XR.

- Rails fill the perimeter around panes or float above them, next to bars. Figure: 1 a toolbar above the navigation bar (mobile); 2 **a navigation rail and a companion rail occupy the leading and trailing sides of a large window**.
- Compact: top and bottom rails hold toolbars, chat inputs, FABs, screen controls (phone).
- **Larger screens have rails on the sides (and top and bottom); the leading side rail usually holds the navigation rail**; at larger breakpoints it can hold an expanded rail (figure).
- **The trailing rail on a large screen can hold supporting controls or actions that change or relate to a pane's content** (figure: trailing vertical toolbar).
- XR: rails become orbiters. Headset.

### Scaffold: panes (https://m3.material.io/foundations/layout/scaffold/panes)

Layout of the page: pane counts table, fixed and flexible, permanent and temporary, single, two and three pane layouts with figures, expansion and resizing, display modes, adaptation strategies, spatial panels, accessibility considerations.

- **All layouts have 1 to 3 visible panes**, chosen by breakpoint and product. Recommended totals: compact 1; medium 1 (or 2); expanded 2 (or 1); **large 2 (or 1)**; extra-large 2 (or 1, 3).
- **Fixed** panes keep their width; **flexible** panes grow and shrink. **Every layout needs at least one flexible pane.** Figure: 1 fixed, 2 flexible.
- Panes are **permanent or temporary**; temporary panes appear and are dismissed, changing the size of the others (figures).
- Single-pane: one flexible pane filling the width; any breakpoint, recommended compact and medium.
- Two-pane, split-pane: keeps the spacer centred, for foldables and dynamic layouts; with a rail or drawer present only one pane shrinks, the other stays at 50% of the window; without navigation both are 50%.
- **Two-pane, fixed-and-flexible: common at expanded, large and extra-large; the panes can be in whichever order suits the content. The fixed pane is often temporary, used for side sheets or lists of light density.** Figure: 1 fixed, 2 flexible, in two orders.
- Three-pane: less common, extra-large only, a standard side sheet as the third pane; the expanded rail can stay, collapse or hide. **Don't use more than three panes.** Fixed panes here are recommended at **412 dp**; side sheets default to a maximum of **400 dp**.
- Expansion and resizing: drag handles resize, expand and collapse. Split-pane: both flexible panes adjust freely or snap. **Fixed-and-flexible: the handle fully collapses and expands the fixed pane**, switching one and two panes. **Selecting the handle also toggles between sizes** (tap, double tap or long press). At expanded, large and extra-large, two-pane layouts can snap to **360 dp, 412 dp, or the split with the spacer centred**.
- **Persistent resizing remembers the width people chose; use it for most resizable layouts.** It persists after closing the app and across breakpoint changes (a collapsed layout stays collapsed).
- Temporary resizing does not remember; for supporting panes where resizing is rare; returns to the default after the pane or product closes.
- Displaying several panes: **co-planar** side by side (**persistent utilities like tool panels should be co-planar with the primary content** to stay accessible); **floating** above larger panes (**temporary tasks like dialogs float at any breakpoint**); **docked** pinned to a window edge (bottom sheet).
- Adapting: show and hide (panes enter and leave with size); levitate (floating or docked panes in front of content, can be dragged or resized, with accessible controls for moving and resizing; **on large screens floating panes are the default and the scrim is optional**; figure 1 with scrim, 2 without; docked panes can become floating or co-planar at medium and expanded; **on large screens change docked panes into co-planar panes**); reflow (panes reorder or stack when space is short).
- Spatial panels: XR. Headset.
- Accessibility considerations: **Co-planar panes: the focus order matches the visual arrangement of the panes.** Modal floating pane: elements behind can't be used; **focus moves to the first element in the pane and returns to the trigger when it closes**; if it opened automatically, focus still moves to it and on close goes to the next logical element; it closes when people interact with something behind it. Non-modal floating pane: other parts stay usable; focus can move to and from it; it sits in the logical reading order. Docked panes: same focus rules; focus order matches visual arrangement.

### Grids and spacing: grids (https://m3.material.io/foundations/layout/grids-spacing/grids)

Layout of the page: bullet summary, how to use grids in three steps with figures, rulers and alignment with a numbered rulers figure.

- Layouts sit on a grid that adapts across breakpoints; rails and panes are placed on it; grid structure and spacing give a product personality.
- **Start with grid columns**: count, width and spacing change with breakpoint; more columns show more (figures: 4 columns compact, 8 on an unfolded foldable). No column values are given in the text.
- **Place bars and rails first, in the regions closest to the screen edges**: navigation bar and rail, toolbars and app bars. Figures: bar region with a toolbar; **the rail region on larger screens usually holds a navigation rail**.
- **Then fill the main region with panes.** Figure: 1 primary pane, 2 supporting pane.
- Rulers: recommended global alignment lines for consistent focal points and alignment. Figure: 1 Margin, 2 Bar or safety region, 3 Title, 4 to 7 Content 1 to 4, 8 Bar or safety region, 9 Rail.
- Bar and safety rulers reserve space for system UI so app bars are not covered. Title rulers align the screen title and app bar items. Content rulers: the first emphasises major blocks (hero, headline, primary components); secondary ones set where supplementary text or actions begin; realigning to a content ruler creates hierarchy and rhythm.
- Ruler options: margin rulers can move narrower or wider for more or less negative space; components can use different margins (full-width photo grid, search with wide margins).

### Grids and spacing: spacing (https://m3.material.io/foundations/layout/grids-spacing/spacing)

Layout of the page: bullet summary, three sections (group content, direct attention, expression) each with a figure per principle.

- Spacing groups content, directs attention and shapes personality. **A denser layout feels serious and focused; a more spacious one calm and open.** The spacing system adapts to breakpoints and density. **Desktop layouts can use more generous spacing than mobile** (figure).
- Grouping: **explicit grouping** uses outlines, dividers and shadows, and can show an item is interactive (list items between dividers, a card). **Implicit grouping** uses proximity and open space (carousel items close together).
- Directing attention: **rhythm** (consistent spacing between related elements; cards keep consistent horizontal spacing when heights vary); **similarity** (same spacing and sizes for related elements; **leading elements like icons and thumbnails always aligned**); **proximity** (buttons near the content they affect); **continuity** (related elements in one container, row or column).
- Expression: give the most important content prominence with generous spacing and the brightest surfaces; **consistent placement of key actions builds focal points**; negative space gives emphasis.

### Breakpoints: overview (https://m3.material.io/foundations/layout/breakpoints/overview)

Layout of the page: bullet summary, breakpoint table, height breakpoints, a component-per-breakpoint table, five questions with do/don't figures, a swappable components table.

- Five breakpoints: compact under 600 dp (phone portrait); medium 600 to 839 dp (tablet, foldable portrait); expanded 840 to 1199 dp (phone landscape, tablet landscape, foldable landscape, desktop); **large 1200 to 1599 dp (desktop)**; extra-large 1600 dp and up (desktop, ultra-wide). **A 1440 px window is large.** Large and extra-large are laptops, desktops and external monitors.
- Design for breakpoints, not devices: available space changes with multi-window and folding; orientation changes the class. Height breakpoints exist but are rarely needed because most layouts scroll vertically.
- Layouts move from one pane to two or three as width grows; when crossing a breakpoint decide what to reveal, divide, resize, reposition or swap.
- Per breakpoint, **large: panes 1 or 2 (2 recommended); navigation modal or standard expanded navigation rail; communication simple dialog; action menu.** Expanded is the same. Extra-large: 1 to 3 panes (3 recommended).
- 1 Reveal: larger layouts reveal what smaller ones hide; **at expanded and up the rail can be open by default**; a second pane shows the selected item (inbox beside conversation). "Additional space doesn't just mean making the same thing bigger."
- 2 Divide: compact and medium one pane; **expanded and large two panes recommended**; extra-large consider three. Medium two panes only for low-density content. Single panes suit focused tasks (games, films, calls, creative apps).
- 3 Resize: cards, feeds, lists and panes can grow. **Adjust margins and type to keep text between 40 and 60 characters per line.**
- 4 Reposition: reflow to use space; shift actions from bottom (compact) to the leading edge; anchor internal elements left, right or centre; fixed positions like a FAB in a rail.
- 5 Swap: exchange functionally equal components (navigation bar for rail; collapsed rail for expanded at large and extra-large). Do figures: bar to rail; collapsed rail becomes expanded at large/extra-large. Don't: swap components that aren't equivalent (button for menu); be careful between list items and cards.
- Swappable table: navigation bar / collapsed rail / collapsed rail; modal expanded rail / modal expanded rail / standard expanded rail; dialogs; bottom sheet / menu / menu.

### Desktop (https://m3.material.io/foundations/desktop)

Layout of the page: bullet summary, availability, six design principles each with a figure.

- Apps run on desktop (Chromebook, docked tablet, phone on a monitor). **Design for desktop so it doesn't feel like a stretched mobile app.** **Use the space and longer viewing distance for denser layouts that show more at once.** Use adaptive components and layouts. **Support mice, trackpads and physical keyboards.**
- Adaptive from the start: flexible, modular layout and hierarchy.
- **More screen, more done: show more information in a denser layout; don't scale elements up to fill empty space.** Figure: a document editor with a comments side panel in one window.
- Refine the motion: faster transitions for small elements over short distances; slow or simplify large, long moves. Duration follows distance and size.
- **Multitasking at the core: let people work on more than one thing within an app** (in-app panels and multi-window views).
- **Balance efficiency with simplicity**: fewer steps, clear layouts. Figure: photo app with collapsed rail, a multi-column grid in the primary pane and item details in a supporting pane.
- **All input types are equally important**: support pointer and keyboard for efficient navigation.

### Navigation rail and drawer: shell parts

See nav-bar.md for the rest of these pages.
- The rail sits **outside any panes, on the leading edge; never inside body content**. When it expands (standard), page content adjusts to fit; a modal one overlaps content. Destinations stay fixed while content scrolls; the drawer scrolls on its own while body content stays still.
- At large: standard drawer, 360 dp wide, or a rail that turns into a modal drawer. One navigation component per screen.

## Where they agree

- The window is split into fixed regions: a top bar across the width, navigation on the leading edge, the primary content, and an optional supporting pane on the trailing side.
- At desktop widths, show two panes (content plus a supporting pane for the selected item), not one stretched pane; three at most.
- The supporting pane shows details of the item selected in the content; the selection stays highlighted.
- At least one region (the content) is flexible and takes what the fixed regions leave.
- Use the large screen for more content and a denser layout, not bigger elements; avoid nested levels and modality.
- People can hide and show supporting regions with a button and a keyboard command, and the layout keeps their choice.
- Navigation stays put while content scrolls; navigation and panes scroll on their own.
- Nothing critical at the bottom edge of the window.
- Keyboard and focus order follows the visual order of the regions; a temporary pane takes focus and returns it.
- Group with space, containers or lines; align leading elements; place the most important content top and leading.

## Where they differ

- Divider between panes: Apple prefers a thin 1 point divider people can drag. Material uses drag handles and implicit grouping (panes blend with the background) or explicit (colour or outline). This system follows Apple: a 1 px line where regions meet.
- Supporting pane width: Apple gives min and max sizes but no number. Material recommends a 412 dp fixed pane (or 360 dp snap; side sheets up to 400 dp). This system uses a fixed 360 px side pane (--size-pane), which matches Material's 360 dp snap width.
- Resizing panes: Apple lets people drag dividers to resize within set minimum and maximum sizes. Material uses drag handles that also snap and remember the width. This system follows Apple in having fixed default widths with a minimum and maximum; resizing by dragging the line is allowed for the side pane, remembered between visits.
- Floating panes: Material makes floating the default for temporary panes on large screens. Apple puts an inspector in a split view beside the content. This system follows Apple: the side pane is a region beside the main area that never covers it.
- Navigation at 1440: Apple shows a sidebar that the person can hide. Material prescribes a standard expanded rail (or drawer) at large. These agree in practice; the system's nav bar is the standard, always-shown kind.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Windows (https://developer.apple.com/design/human-interface-guidelines/windows)

Best practices:

- **Make sure that your windows adapt fluidly to different sizes to support multitasking and multiwindow workflows.** → 49
- **Choose the right moment to open a new window.** → 59
- **Consider providing the option to view content in a new window.** → 59
- **Avoid creating custom window UI.** → 57
- **Use the term window in user-facing content.** → 61

Platform considerations > iPadOS:

- **Full screen.** → 76
- **Windowed.** → 76
- **Make sure window controls don’t overlap toolbar items.** → 76
- **Consider letting people use a gesture to open content in a new window.** → 76

Platform considerations > macOS:

- **Main.** → 58
- **Key.** → 58
- **Inactive.** → 58
- **Make sure custom windows use the system-defined appearances.** → 57
- **Avoid putting critical information or actions in a bottom bar, because people often relocate a window in a way that hides its bottom edge.** → 29

Platform considerations > visionOS:

- **Prefer using a window to present a familiar interface and to support familiar tasks.** → 73
- **Retain the window’s glass background.** → 73
- **Choose an initial window size that minimizes empty areas within it.** → 73
- **Aim for an initial shape that suits a window’s content.** → 73
- **Choose a minimum and maximum size for each window to help keep your content looking great.** → 73
- **Minimize the depth of 3D content you display in a window.** → 73
- **Prefer using a volume to display rich, 3D content.** → 73
- **Place 2D content so it looks good from multiple angles.** → 73
- **In general, use dynamic scaling.** → 73
- **Take advantage of the default baseplate appearance to help people discern the edges of a volume.** → 73
- **Consider offering high-value content in an ornament.** → 73
- **Choose an alignment that supports the way people interact with your volume.** → 73

### Split views (https://developer.apple.com/design/human-interface-guidelines/split-views)

Best practices:

- **To support navigation, persistently highlight the current selection in each pane that leads to the detail view.** → 13
- **Consider letting people drag and drop content between panes.** → 77

Platform considerations > iOS:

- **Prefer using a split view in a regular — not a compact — environment.** → 70

Platform considerations > iPadOS:

- **Account for narrow, compact, and intermediate window widths.** → 70

Platform considerations > macOS:

- **Set reasonable defaults for minimum and maximum pane sizes.** → 21
- **Consider letting people hide a pane when it makes sense.** → 19
- **Provide multiple ways to reveal hidden panes.** → 19
- **Prefer the thin divider style.** → 23

Platform considerations > tvOS:

- **Choose a split view layout that keeps the panes looking balanced.** → 74
- **Display a single title above a split view, helping people understand the content as a whole.** → 74
- **Choose the title’s alignment based on the type of content the secondary pane contains.** → 74

Platform considerations > visionOS:

- **To display supplementary information, prefer a split view instead of a new window.** → 73

Platform considerations > watchOS:

- **Automatically display the most relevant detail view.** → 78
- **If your app displays multiple detail pages, place the detail views in a vertical tab view.** → 78

### Layout (https://developer.apple.com/design/human-interface-guidelines/layout)

Visual hierarchy:

- **Order content by relative importance.** → 31
- **Align elements to make them easier to scan, and use indentation to convey hierarchy.** → 46
- **Group related items to clearly express related information or functions.** → 48
- **Use progressive disclosure to make layouts cleaner and easier to interact with.** → 79
- **Differentiate controls from content.** → 80

Adaptability:

- **Design a layout that adapts gracefully and consistently.** → 49
- **Be prepared for text-size changes.** → 81
- **Preview your app on multiple devices, using different size classes, localizations, and text sizes.** → 82
- **When necessary, scale background artwork in response to display changes.** → 83

Adaptability > Size classes:

- **Determine layout based on size classes, not device type or orientation.** → 49
- **Consider all possible combinations of size classes.** → 49
- **Keep functionality the same as size classes change, and keep layout changes recognizable and familiar to the platform.** → 50

Platform considerations > macOS:

- **Avoid placing controls or critical information at the bottom of a window.** → 29
- **Avoid displaying content behind the camera housing at the top edge of the window.** → 69

Platform considerations > tvOS:

- **Adhere to the screen’s safe area.** → 74
- **Include appropriate padding between focusable elements.** → 74
- **Include additional vertical spacing for titled rows.** → 74
- **Use consistent spacing.** → 74
- **Make partially hidden content look symmetrical.** → 74

Platform considerations > visionOS:

- **In general, support resizing.** → 73
- **Use 3D content sparingly in windows.** → 73
- **Display supplemental content in an adjacent window, not in an ornament.** → 73
- **Include enough space around controls for them to be easy to interact with.** → 73

Platform considerations > watchOS:

- **Avoid placing more than two or three controls side by side in your interface.** → 84
- **Support autorotation in views people might want to show others.** → 84

### Designing for macOS (https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)

Introduction:

- **Display.** → 41
- **Ergonomics.** → 39
- **Inputs.** → 38, 39
- **App interactions.** → 58, 62, 63
- **System features.** → 53, 85

### Multitasking (https://developer.apple.com/design/human-interface-guidelines/multitasking)

Best practices:

- **Pause activities that require people’s attention or active participation when they switch away.** → 86
- **Respond smoothly to audio interruptions.** → 75
- **Finish user-initiated tasks in the background.** → 64
- **Use notifications sparingly.** → 64

Platform considerations > visionOS:

- **Avoid interfering with the system-provided multitasking behavior.** → 73
- **Don’t pause a window’s video playback when people look away from it.** → 73
- **Be prepared for situations where your audio can duck.** → 73

### Going full screen (https://developer.apple.com/design/human-interface-guidelines/going-full-screen)

Best practices:

- **Support full-screen mode when it makes sense for your experience.** → 53
- **If necessary, adjust your layout in full-screen mode, but don’t programmatically resize your window.** → 54
- **Continue to provide access to essential features and controls so people can complete their task without exiting full-screen mode.** → 54
- **Except in games, let people reveal the Dock while your iPadOS or macOS app is in full-screen mode.** → 87
- **After people switch away from your full-screen experience, help them resume where they left off when they return.** → 62
- **Let people choose when to exit full-screen mode.** → 55
- **Prioritize content by temporarily hiding toolbars and navigation controls.** → 56

Platform considerations > iOS, iPadOS:

- **Consider deferring system gestures to prevent accidental exits in a full-screen app or game.** → 75

Platform considerations > macOS:

- **Use the system-provided full-screen experience.** → 55
- **In a game, don’t change the display mode when players go full screen.** → 88
- **Always let people choose when to enter full-screen mode.** → 55

### Breakpoints: overview (https://m3.material.io/foundations/layout/breakpoints/overview)

- Do: Swap a navigation bar in a compact layout for a navigation rail in a medium or expanded layout → 70
- Do: A collapsed navigation rail in medium or expanded layouts can become an expanded navigation rail in large or extra-large layouts → 07
- Don't: Don’t arbitrarily swap components that aren’t functionally equivalent, such as swapping a button with a menu → 89

## Page sections

Source page format: Material's layout pages are foundation articles, not tabbed components: each opens with a bullet summary, then numbered part figures (layout parts 1 to 7, rulers 1 to 9), tables (breakpoints, pane totals per breakpoint, components per breakpoint) and do/don't figures for swaps. Accessibility notes come at the end of the panes page. Apple's Windows, Split views and Layout pages are an abstract, best practices, then sections such as macOS window anatomy and states, then platform considerations. The guide page follows the pattern format: usage, anatomy with numbered regions, a regions and widths table in place of Material's tables, variants, behaviour with keyboard order, best practices, do and don't, specs, accessibility.

| Guide section | Rows |
|---|---|
| Usage | 01, 02, 03, 08, 09, 40, 59, 60 |
| Anatomy | 01, 04, 06, 12, 23, 24, 34 |
| Variants | 07, 18, 56, 60 |
| States | none |
| Behaviour | 13, 15, 18-20, 22, 25-28, 35, 51, 53-55, 62-64, 66, 77, 86-88 |
| Best practices | 02, 09, 11, 15-17, 29-31, 40-50, 52, 57, 58, 61, 65, 67-69, 79-83, 85, 89 |
| Do and don't | 06, 09, 11, 15, 27, 29 |
| Specs | 05, 07, 10, 14, 21-24, 66 |
| Accessibility | 32-39 |
| Left out | 70-76, 78, 84 |

### Anatomy

1. **Top bar**: across the full width of the window, fixed height, never scrolls; holds the top bar pattern. Source: Material scaffold bars ("an app bar occupies the top bar region on the web"); Apple's window frame with toolbar.
2. **Nav bar**: down the leading edge below the top bar, fixed width, scrolls on its own; holds the nav bar pattern. Source: Material rails (leading rail region holds the navigation rail; part 7 of the layout figure); Apple's split view leading sidebar pane.
3. **Main area**: the flexible region that takes the remaining width and scrolls with the page; holds the page header and the content. Source: Material panes (part 6, the flexible pane); Apple's split view secondary pane.
4. **Side pane**, optional: on the trailing side, fixed width, opens for the selected item and scrolls on its own. Source: Material fixed pane in a fixed-and-flexible layout and the trailing rail region; Apple's inspector on the trailing side of a split view.
5. **Line between regions**: 1 px, square where regions meet. Source: Apple's thin 1 point divider; Material's drag handle (part 5). Not drawn yet as a numbered part.

### Do and don't

1. **Do:** the side pane is a region beside the main area. **Don't:** a pane drawn over the main area hides the rows it describes. Source: Material "persistent utilities co-planar with primary content", Apple's inspector in a split view; rows 15, 16.
2. **Do:** one nav bar for the section's pages. **Don't:** a second nav column inside the main area. Source: Material "rail should be the only visible navigation element", "never inside body content"; rows 06, 09.
3. **Do:** the main area scrolls while the top bar and nav bar stay put. **Don't:** the whole window scrolls and the top bar and nav bar move off screen. Source: Material rail "destinations remain fixed while content scrolls"; row 27.
4. **Do:** status counts in the main area's header. **Don't:** a bottom bar holding the primary action. Source: Apple "avoid critical information or actions in a bottom bar"; rows 29, 30.
5. **Do:** main area plus one side pane. **Don't:** four panes side by side. Source: Material "don't use more than three panes", two recommended at large; row 11.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| app-shell-01 | Divide the window into fixed regions: top bar, nav bar on the leading edge, main area, optional side pane on the trailing edge | adopt | Anatomy parts 1 to 4 and the region table | app-shell |
| app-shell-02 | Use the same regions on every screen of the app | adopt | Best practice "Use the same regions on every screen" | app-shell |
| app-shell-03 | All content sits in a region (pane); nothing floats loose over the shell | adopt | Usage and anatomy: every element belongs to one of the four regions | app-shell |
| app-shell-04 | Span the top bar across the full width of the window | adopt | Region table: top bar width is the window | app-shell |
| app-shell-05 | Give the top bar a fixed height and keep it at the top | adopt | --size-top-bar, 48 px; never scrolls | app-shell |
| app-shell-06 | Keep the nav bar outside the content, on the leading edge, never inside the main area | adopt | Region table and do/don't "A second nav column inside the main area" | app-shell |
| app-shell-07 | Give the nav bar a fixed width; a rail variant gives it less | adopt | --size-nav, 232 px; --size-rail, 56 px | app-shell |
| app-shell-08 | At desktop widths show navigation open by default (standard, not modal) | adopt | Nav bar shown at 1440 px; Material's standard expanded rail at large | app-shell |
| app-shell-09 | Use one navigation component per screen | adopt | Best practice "Keep one nav bar" | app-shell |
| app-shell-10 | At least one region is flexible and takes the width the fixed regions leave | adopt | Main area: 848 px with the side pane at 1440 px, 1208 px without | app-shell |
| app-shell-11 | Use two panes at desktop widths: the content and a pane for the selected item; never more than three | adopt | Main area plus side pane; no third pane | app-shell |
| app-shell-12 | Show the selected item's details in a supporting pane on the trailing side (inspector) | adopt | Anatomy part 4: side pane on the right | app-shell |
| app-shell-13 | Persistently highlight the selected item in the main area while its pane is open | adopt | Behaviour: the row stays selected; selection look from interaction | interaction |
| app-shell-14 | Give the supporting pane a fixed width | adapt | --size-pane, 360 px; Material recommends 412 dp and a 360 dp snap width | app-shell |
| app-shell-15 | Open the supporting pane beside the content (co-planar), never over it | adopt | Behaviour and do/don't pair "A pane over the main area hides the rows it describes" | app-shell |
| app-shell-16 | Persistent tool panels sit beside the primary content, not floating | adopt | Side pane is a region; the main area narrows | app-shell |
| app-shell-17 | On large screens make temporary panes float, with an optional scrim | adapt | Only dialogs float (popover-dialog); the side pane is always co-planar; Apple's inspector-in-split-view is followed | popover-dialog |
| app-shell-18 | The side pane is temporary: it appears for a selection and closes, and the main area resizes | adopt | Variant "Without side pane" is the default until an item is selected | app-shell |
| app-shell-19 | Let people hide a pane for more room, and reveal it in more than one way (button, menu command, keyboard shortcut) | adopt | Behaviour: the side pane's close button, Escape, and a shortcut to reopen; the nav bar's hide button and shortcut | app-shell |
| app-shell-20 | Remember the person's pane choices (shown, hidden, width) between visits | adopt | Behaviour: shown or hidden state and width are kept; persistent resizing | app-shell |
| app-shell-21 | Set minimum and maximum pane sizes so the dividing line stays visible and usable | adapt | The side pane drags wider than --size-pane up to a maximum, and the main area keeps a minimum width; both are app-shell tokens still to be set (no source gives a value) | app-shell |
| app-shell-22 | Let people drag the line between regions to resize, and toggle sizes by selecting it | adapt | Only the side pane's leading line is draggable; a double-click returns it to --size-pane; the nav bar keeps --size-nav | app-shell |
| app-shell-23 | Separate regions with a thin 1 px line | adopt | Regions meet with a 1 px --rule line and square corners (shape owns the corners) | divider |
| app-shell-24 | Group regions with surface colour: content on one ground, frame regions on another | adopt | Main area --ground; top bar, nav bar and side pane --surface | surface |
| app-shell-25 | Navigation stays fixed while the content scrolls | adopt | Region table: the top bar never scrolls; the nav bar scrolls only on its own | app-shell |
| app-shell-26 | The nav bar and the side pane scroll on their own, and the main area stays still when they do | adopt | Region table, Scrolls column | app-shell |
| app-shell-27 | Only the main area scrolls with the page | adopt | Best practice "Let only the main area scroll the window" | app-shell |
| app-shell-28 | Each region keeps its own scroll position; moving to another page resets the main area | adopt | Behaviour | app-shell |
| app-shell-29 | Avoid placing controls or critical information at the bottom of the window | adopt | Best practice: no bottom bar with actions; a status line, if any, holds counts only | app-shell |
| app-shell-30 | A bottom bar holds only a small amount of information about the window's content or selection; more goes to an inspector | adopt | Optional status line in the main area's foot: item count and selection count; details go to the side pane | app-shell |
| app-shell-31 | Order content by importance: most important at the top and leading side | adopt | Regions follow reading order: top bar, nav bar, main area, side pane | app-shell |
| app-shell-32 | Keyboard and focus order matches the visual arrangement of the regions | adopt | Keyboard order: skip link, top bar, nav bar, main area, side pane; owned by accessibility | accessibility |
| app-shell-33 | Give a skip link as the first stop to jump to the main area | adopt | "Skip to main area", visible on focus | app-shell |
| app-shell-34 | Each region is a named landmark | adopt | header, nav, main, aside, each named | app-shell |
| app-shell-35 | Opening a supporting pane moves focus into it; closing returns focus to the trigger | adopt | Behaviour and accessibility; Escape closes (popover-dialog owns Escape) | popover-dialog |
| app-shell-36 | A modal floating pane blocks what is behind it, takes focus and returns it; one that opened by itself sends focus to the next logical place on close | adopt | Applies to dialogs only, owned by popover-dialog | popover-dialog |
| app-shell-37 | A non-modal pane keeps the rest usable and sits in the reading order | adopt | The side pane is non-modal and last in the Tab order | app-shell |
| app-shell-38 | Handle keyboard shortcuts for showing and hiding regions and for keyboard-only work | adopt | Shortcuts to toggle the nav bar and the side pane, listed in their tooltips | app-shell |
| app-shell-39 | Support pointer and keyboard equally on desktop | adopt | Every region reachable and usable by keyboard; owned by accessibility | accessibility |
| app-shell-40 | Use large displays for more content in fewer nested levels and less modality | adopt | Best practice: details open in the side pane, not a new page or a dialog | app-shell |
| app-shell-41 | Use the space for a denser layout that shows more; don't scale elements up to fill it | adopt | Density from layout; regions keep their widths and the main area takes the rest | layout |
| app-shell-42 | Keep a comfortable density that doesn't strain people | adopt | Density comfortable by default; owned by layout | layout |
| app-shell-43 | Place content on a grid; align bars, rails and panes to it | adopt | Columns inside the main area come from layout; region edges line up with them | layout |
| app-shell-44 | Place the frame regions (bars and rails) first, then fill the rest with panes | adopt | Regions section: fixed regions first, the main area takes the remainder | app-shell |
| app-shell-45 | Use margins between the window or region edge and its content, consistently | adopt | Page margins owned by spacing | spacing |
| app-shell-46 | Align the screen title and leading elements on shared lines (rulers) | adopt | The page header's title and the main area's content share one left edge; owned by layout | layout |
| app-shell-47 | Keep text between 40 and 60 characters per line | adapt | Reading text is held to --measure in the main area; text-styles owns line length | text-styles |
| app-shell-48 | Group with space, containers or lines; align leading elements; indent to show hierarchy | adopt | Owned by spacing and layout; the shell's regions are explicit groups | spacing |
| app-shell-49 | Adapt the layout to the window size; base it on available space, not device | adapt | The system is drawn at 1440 px; narrower windows show less, set on the layout page | layout |
| app-shell-50 | Keep functionality the same as the window changes size; change only how much is visible | adopt | Owned by layout: "narrower windows show less" | layout |
| app-shell-51 | Hide and reveal the nav bar or side pane automatically as the window resizes | adapt | Desktop only at 1440 px; the rules for narrower windows sit on the layout page | layout |
| app-shell-52 | Choose a minimum and maximum window size so nothing overlaps or becomes unusable | adapt | The shell has a minimum window width, an app-shell token still to be set; below it the side pane closes first and the layout page's narrower-windows rule applies | layout |
| app-shell-53 | Let people resize, move, hide and show the window, and support full screen | adopt | The shell fills any window from the minimum up; full screen needs no change to the regions | app-shell |
| app-shell-54 | In full screen, adjust proportions only subtly; keep the same items and essential controls | adopt | Full screen keeps all four regions and their widths; the main area takes the extra width | app-shell |
| app-shell-55 | Let people enter and leave full screen themselves, with the system control | adopt | The shell never enters full screen on its own | app-shell |
| app-shell-56 | Temporarily hide bars for content-first moments, restored by a familiar action; keep essential navigation visible | adopt | A focus mode may hide the nav bar and side pane; the top bar stays, and the toggle restores them | app-shell |
| app-shell-57 | Don't build custom window frames or controls; use the system's | adopt | The shell starts below the system title bar and draws no window controls | app-shell |
| app-shell-58 | The active window's look differs from inactive windows | adopt | Left to the system; the shell draws no window state | app-shell |
| app-shell-59 | Open a new window only when it helps; offer "Open in new window" as a command, not the default | adopt | Best practice: items open in the side pane; a menu command can open one in a new window | app-shell |
| app-shell-60 | An auxiliary window holds one task with no navigation and a button to close it | adopt | A window opened for one item shows the top bar and main area only, no nav bar | app-shell |
| app-shell-61 | Call it a "window" in user-facing text | adopt | Owned by writing | writing |
| app-shell-62 | Save and restore people's context when they switch away and come back | adopt | Behaviour: page, scroll positions, open pane and selection are restored | app-shell |
| app-shell-63 | Let people work on more than one thing in the app (in-app panels) | adopt | The side pane keeps an item open beside the list | app-shell |
| app-shell-64 | Finish started tasks in the background; notify only for important ones | adopt | Long work keeps running when people switch page; a toast only for work they started and asked to hear about | messages |
| app-shell-65 | Let people customise which views the window shows | adopt | Side pane and nav bar on or off are the person's choice and are kept | app-shell |
| app-shell-66 | Desktop transitions can be faster for small elements and short distances | adopt | Side pane opening --d-panel; durations owned by motion | motion |
| app-shell-67 | Design for right-to-left: navigation on the right | adopt | Regions mirror in a right-to-left page: nav bar right, side pane left | app-shell |
| app-shell-68 | Extend background content beneath bars and sidebars (Liquid Glass, scroll edge effect) | adapt | Regions are opaque surfaces; a scrolled main area shows a 1 px line under the page header instead of an edge effect | surface |
| app-shell-69 | Avoid content behind the camera housing at the top of the window | adopt | Left to the system title bar; the top bar sits below it | app-shell |
| app-shell-70 | Panes reflow, stack or swap components at smaller breakpoints | leave | outside the desktop-only scope; compact and medium windows | app-shell |
| app-shell-71 | Bars sit beside system safety regions on phones | leave | outside the desktop-only scope; phone system bars | app-shell |
| app-shell-72 | Docked panes and bottom sheets at the window's bottom edge | leave | outside the desktop-only scope; a phone pattern, and nothing critical goes at the bottom | app-shell |
| app-shell-73 | Spatial panels, volumes and orbiters | leave | outside the desktop-only scope; headsets | app-shell |
| app-shell-74 | TV safe area, focus padding and fixed column grids | leave | outside the desktop-only scope; TV | app-shell |
| app-shell-75 | Picture in Picture, audio interruptions and touch gestures to exit full screen | leave | outside the desktop-only scope; phone, tablet and media | app-shell |
| app-shell-76 | iPadOS window modes: full screen, windowed, window controls beside toolbar items and a gesture to open a window | leave | outside the desktop-only scope; iPadOS windows | app-shell |
| app-shell-77 | Let people drag and drop content between panes | adopt | Rows drag to a saved filter in the nav bar; the table owns the drag rules and an alternative for each | data-table |
| app-shell-78 | watchOS split views: show the most relevant detail and put several detail pages in a vertical tab view | leave | outside the desktop-only scope; watch | app-shell |
| app-shell-79 | Use progressive disclosure to keep layouts clean | adopt | Details open in the side pane and long content sits behind headers; owned by layout | layout |
| app-shell-80 | Differentiate controls from content | adopt | Bars and rails sit on their own surface above the content ground | surface |
| app-shell-81 | Be prepared for text-size changes | adopt | Regions keep their widths and the main area wraps and scrolls when text grows; owned by layout | layout |
| app-shell-82 | Preview the layout at several sizes, localizations and text sizes | adopt | Check the shell at its minimum width, at larger text and in a right-to-left page | layout |
| app-shell-83 | Scale background artwork when the display changes | adapt | The shell uses no background artwork; images in content scale as images describes | images |
| app-shell-84 | watchOS layout: no more than two or three controls side by side, autorotation for showing views to others | leave | outside the desktop-only scope; watch | app-shell |
| app-shell-85 | Offer the app's commands in the menu bar, file management and Dock menus | adapt | The page has no system menu bar or Dock menu: commands sit in the menus the page draws (More actions, row menu) | menu |
| app-shell-86 | Pause activities that need attention or participation when people switch away | adopt | Anything timed or interactive waits while the page is hidden and resumes when it returns | app-shell |
| app-shell-87 | Let people reveal the Dock in full screen | adapt | The browser owns full screen and the Dock; the shell hides nothing at the screen edge | app-shell |
| app-shell-88 | Don't change the display mode when going full screen | adopt | The shell never changes the display mode; the regions only take the extra width | app-shell |
| app-shell-89 | Don't swap components that aren't functionally equivalent when the layout changes | adopt | The nav bar becomes a rail, never a different control; the same destinations stay reachable | layout |

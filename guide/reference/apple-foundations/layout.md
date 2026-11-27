---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Layout
source: https://developer.apple.com/design/human-interface-guidelines/layout
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/layout.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, spacing, app-shell, top-bar, nav-bar, panel, surface, images, accessibility, tool-page, reading-page, dashboard, card, page-header, divider, menu, data-table, form, interaction, popover-dialog, button]
---

# Layout

> A consistent layout that adapts across display sizes, orientations, and multitasking configurations helps people understand and enjoy your app or game on all their devices.

## Page structure

An intro (layout gives structure; familiar control-content relationships; Apple Design Resources templates), then Visual hierarchy, Adaptability (with a list of environment characteristics and a Size classes subsection), Guides and safe areas, and Platform considerations (none for iOS/iPadOS; macOS; tvOS with a Grids subsection of tabbed tables; visionOS; watchOS). Points are bold-lead rules with prose. Figures: one iPad screenshot of a background extension effect under a sidebar, four iPad window illustrations in two side-by-side pairs for the size-class combinations, tvOS safe-area and padding diagrams, eight tabbed tvOS grid illustrations each with a value table, one watch diagram. There are no do and don't pairs on this page, and the current page carries no device-dimension tables (the change log mentions past device specifications, but none are in the page body).

## Rules and best practices

### (Introduction)

- Layout gives people the structure to understand content from the moment the app opens; familiar relationships between controls and content let people use and discover features right away and feel at home on every platform.
- Apple provides templates and layout guides (Apple Design Resources).

### Visual hierarchy

- **Order content by relative importance.** People read top to bottom and leading to trailing, so place the most important items near the top and leading side of the window. For right-to-left languages, prefer standard components that adapt to each language's reading order (see Right to left).
- **Align elements to make them easier to scan, and use indentation to convey hierarchy.** Alignment looks neat and organised and helps people track content while scrolling. People assume aligned items are related and read indented items as subordinate to the item they follow.
- **Group related items to clearly express related information or functions.** Use negative space, container shapes or separator lines to show what is related and what is not.
- **Use progressive disclosure to make layouts cleaner and easier to interact with.** Too much content and too many choices make information hard to find. Use disclosure triangles, menus or nested views to reduce what shows initially, or scrollable sections for additional content (useful for media apps: video, music, books).
- **Differentiate controls from content.** Use the Liquid Glass material to give controls a distinct appearance. Instead of a solid or semi-opaque background colour beneath controls, use a scroll edge effect to elevate controls above content (see Scroll views). Extend full-screen background content underneath sidebars, toolbars and tab bars to fill the whole screen or window.
- If scaling a background image to the full window edge puts sidebars or inspectors over important parts of it, use a background extension effect: flip and blur the image, mirroring it beneath adjacent components so it seems to extend beneath them (backgroundExtensionEffect(), UIBackgroundExtensionView).
- Figure: full-screen iPad app with a leading sidebar; a photo of Mount Fuji fills the top half of the content, blurs toward the top where toolbar items float grouped on the trailing edge, and flips, blurs and extends beneath the sidebar to the screen edge.

### Adaptability

- Apps must adapt to display sizes, orientation changes, window sizes and multitasking states; in iOS, iPadOS, tvOS and visionOS the system defines environment characteristics; use SwiftUI or Auto Layout to adapt.
- Common characteristics to handle: regular and compact horizontal and vertical size classes; device screen sizes; orientations and aspect ratios; system features like the Dynamic Island; external displays, Display Zoom and resizable windows on iPad and Mac; text-size changes; locale features such as left-to-right/right-to-left direction, date/time/number formatting, font variation and text length.
- **Design a layout that adapts gracefully and consistently.** The experience should stay familiar when people rotate, resize a window, add a display or switch device. Respect system-defined safe areas, margins and guides, and use layout modifiers to fine-tune placement. Even an orientation-locked app (a landscape-only game) must resize well across devices and window sizes.
- **Be prepared for text-size changes.** People use Dynamic Type at the system level; apps that don't respond can be hard or impossible to use. Adjust layout for larger text: horizontally adjacent views may need to stack vertically; table rows and containers may need to grow so text isn't cropped or overlapping; single-line rows may need to grow to hold multiple lines. Unity games use Apple's accessibility plug-in.
- **Preview your app on multiple devices, using different size classes, localizations, and text sizes.** Test the largest and the smallest layouts first. Use a simulated device in Device Hub to check clipping and layout issues, for example resizing on iPad or iPhone Mirroring on Mac.
- **When necessary, scale background artwork in response to display changes.** A different aspect ratio can crop, letterbox or pillarbox artwork. Don't change the artwork's aspect ratio; scale it to fill the screen. Windows can be very wide and short or tall and narrow, so background artwork often needs to extend beyond what a standard aspect ratio shows.

#### Size classes

- In iOS and iPadOS, size classes indicate how much horizontal and vertical space is available. Each dimension is *compact* or *regular*: horizontal compact = narrow, regular = wide; vertical compact = short, regular = tall.
- The system sets them from device type, window configuration and multitasking state (full screen, Slide Over, mirrored from iPhone to Mac); apps can exist in every combination.
- Figures: iPad windows in four combinations — compact width, compact height (narrow, short, about a quarter of the screen); compact width, regular height (narrow, tall, about half); regular width, compact height (wide, short, about half); regular width, regular height (wide, tall, most of the screen).
- **Determine layout based on size classes, not device type or orientation.** Size classes describe the actual space available; orientation and device type (*idiom*) say nothing about space. Size classes also let the interface adapt to freely resized windows (iPhone Mirroring in macOS, iPad multitasking, iPad apps on macOS).
- **Consider all possible combinations of size classes.** A layout made only for iPhone landscape (regular width, compact height) may waste iPad landscape's vertical space at regular height; one made only for compact portrait may leave extra space at regular width.
- **Keep functionality the same as size classes change, and keep layout changes recognizable and familiar to the platform.** Don't change functionality based on space; you may change how much is visible. Use larger spaces to switch from a tab bar to a sidebar, or to expose functionality otherwise grouped into an overflow menu. The idiom stays the same when resized, so keep the layout familiar to the platform.

### Guides and safe areas

- A *layout guide* defines a rectangular region to position, align and space content. Predefined guides apply standard margins around content and restrict text width for optimal readability; custom guides are possible (UILayoutGuide, NSLayoutGuide).
- A *safe area* is the area of a window not covered at its edge by a hardware feature or another view such as a toolbar, tab bar or status bar. Respecting it keeps system UI and hardware like the Dynamic Island from obstructing content and controls.

## Platform considerations

### macOS

- **Avoid placing controls or critical information at the bottom of a window.** People often move windows so the bottom edge is below the bottom of the screen.
- **Avoid displaying content behind the camera housing at the top edge of the window.** (NSPrefersDisplaySafeAreaCompatibilityMode.)
- The page gives no macOS margin or sidebar width values. (Note-writer's pointer, not on this page: sidebar and window sizes are on the HIG's Sidebars and Windows pages.)

### Other platforms

- iOS, iPadOS: no additional considerations.
#### tvOS

- **Adhere to the screen's safe area.** Inset primary content 60 points from the top and bottom of the screen, and 80 points from the sides. Providing these margins ensures your content is visible regardless of TV compatibility settings or overscan cropping.
- **Include appropriate padding between focusable elements.** When you use UIKit and the focus APIs, an element gets bigger when it comes into focus. Consider how elements look when they're focused, and make sure you don't let them overlap important information.

##### Grids

- Grids with consistent spacing: all have 40 pt horizontal spacing and 100 pt minimum vertical spacing; unfocused content widths 860 pt (2 columns), 560 (3), 410 (4), 320 (5), 260 (6), 217 (7), 184 (8), 160 (9); UICollectionViewFlowLayout sets column count from width and spacing.
- **Include additional vertical spacing for titled rows.** If a row has a title, provide enough spacing between the bottom of the previous unfocused row and the center of the title to avoid crowding. Also provide spacing between the bottom of the title and the top of the unfocused items in the row.
- **Use consistent spacing.** When content isn't consistently spaced, it no longer looks like a grid and it's harder for people to scan.
- **Make partially hidden content look symmetrical.** To help direct attention to the fully visible content, keep partially hidden offscreen content the same width on each side of the screen.
#### visionOS

- **In general, support resizing.** The ability to resize windows and volumes is standard behavior in visionOS, just as in macOS and iPadOS. When you allow resizing, make sure your layout adapts well as it changes size, and prefer to keep content horizontally centered at very large sizes so people can easily view and interact with it.
- Set minimum and maximum sizes to prevent overlap and unwieldy layouts, never to prevent resizing (Safari's navigation bar ornament has a fixed maximum size).
- **Use 3D content sparingly in windows.** While windows in visionOS can display 3D content at a fixed depth, reserve this for meaningful moments alongside 2D content. For example, an educational app might display an inline 3D model of a rocket next to information about the model. When displaying 3D content inline, place it inset in the window to avoid it colliding with other content or controls, or appearing unpredictably outside the window edge.
- **Display supplemental content in an adjacent window, not in an ornament.** While ornaments are flexible enough to act as custom components, they are best for app-specific interactive controls like toolbars and video playback controls, not supplemental content. To display a supplemental content view, open a new window next to the current one using defaultWindowPlacement(_:) instead of placing the content in an ornament.
- **Include enough space around controls for them to be easy to interact with.** Put enough space around controls to make them clearly identifiable, and to prevent the system-provided hover effect from obscuring other content. For example, place buttons so their centers are at least 60 points apart. For guidance, see Eyes, Spatial layout, and Buttons > visionOS.
#### watchOS

- **Avoid placing more than two or three controls side by side in your interface.** As a general rule, display no more than three buttons that contain glyphs, or two buttons that contain text, in a row. Although it's usually better to let text buttons span the full width of the screen, two side-by-side buttons with short text labels can also work well, as long as the screen doesn't scroll.
- **Support autorotation in views people might want to show others.** When people flip their wrist away, apps typically respond to the motion by sleeping the display, but in some cases it makes sense to autorotate the content. For example, a wearer might want to show an image to a friend or display a QR code to a reader.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-01 | Order content by importance: most important near the top and leading side; support right-to-left through components that follow reading order. | adapt | Use CSS logical properties (`inline-start`, `margin-inline`) so layouts flip under `dir="rtl"`. | layout, page-header |
| layout-02 | Align elements for scanning; indentation conveys subordination. | adopt | Content aligns to the grid's columns; nested items indent by a spacing token. | layout, spacing |
| layout-03 | Group related items with negative space, container shapes or separator lines. | adopt | | layout, panel, card, divider |
| layout-04 | Use progressive disclosure (disclosure controls, menus, nested views, scrollable sections) to cut initial content. | adapt | Use menus, nested views and expandable sections; their expand control must not be a chevron (Dawid's rule: no chevrons for expand and collapse). | layout, panel, menu |
| layout-05 | Differentiate controls from content with a distinct material, using a scroll edge effect rather than a solid or semi-opaque fill beneath controls. | adapt | Top bar and nav bar use the chrome material at its lightest fill; the scroll-edge fade or blur under the bar does the separating, and the bar carries no solid band. | top-bar, nav-bar, surface |
| layout-06 | Extend full-window background content underneath sidebars, toolbars and tab bars. | adopt | Page backgrounds and hero images run under the translucent top bar and nav bar. | app-shell, surface |
| layout-07 | Where sidebars or inspectors would cover a background image, mirror and blur the image beneath them (background extension effect). | adapt | A flipped, blurred copy of the image (CSS `transform: scaleX(-1)` with `filter: blur`) under the nav bar or inspector panel. | images, app-shell |
| layout-08 | Handle size changes, resizable windows, external displays, zoom, text-size changes and locale (direction, date, number, text length). | adapt | Layouts are tested across window widths, browser zoom, 200% text and longer translated strings. | layout, accessibility |
| layout-09 | Adapt gracefully and consistently: respect safe areas, margins and guides; resize well even if locked to one orientation. | adapt | Page margins and max widths are tokens; the app shell reflows when the window resizes. | layout, app-shell |
| layout-10 | Be prepared for text-size changes: stack side-by-side views vertically, let rows and containers grow so text isn't cropped or overlapping, let single-line rows wrap. | adapt | rem-based text to 200%; rows and cells use min-height, not fixed height; Rows wrap to a Stack when text grows. | layout, data-table, accessibility |
| layout-11 | Preview with different sizes, localizations and text sizes, testing the largest and smallest layouts first. | adapt | Check each page at the smallest and largest supported window widths and at 200% text first, then 1440. | layout |
| layout-12 | Scale background artwork to fill rather than changing its aspect ratio; let it extend beyond a standard aspect ratio for very wide or tall windows. | adapt | `object-fit: cover` on background art, with art made wider than the standard frame. | images |
| layout-13 | Base layout on available space (size classes: compact or regular per axis), not device type or orientation. | adapt | Use container queries and width breakpoints on available space, never user-agent or device sniffing. | layout, app-shell |
| layout-14 | Consider every combination of narrow/wide and short/tall. | adapt | Test short-and-wide and tall-and-narrow windows as well as 1440 x 900. | layout |
| layout-15 | Keep functionality the same as space changes; change only how much is visible (e.g. swap a tab bar for a sidebar, or show what was in an overflow menu) and keep the layout familiar. | adapt | Narrow windows collapse the nav bar or move top-bar actions into an overflow menu; no feature disappears. | app-shell, nav-bar, top-bar |
| layout-16 | Use layout guides for standard margins around content and to restrict text width for readability. | adapt | Margin tokens and a reading measure (max-width in `ch`) for text columns. The page gives no margin values: margin tokens are the design language's to set. | layout, reading-page, spacing |
| layout-17 | Respect the safe area: content isn't hidden under bars or hardware features. | adapt | Content is padded by the top bar's height (`scroll-padding-top`) so anchors and focused items are never hidden under it. | app-shell, top-bar |
| layout-18 | Don't put controls or critical information at the bottom of a window, which people often move below the screen edge. | adopt | Primary actions sit in the top bar or page header, not in a footer bar only. | app-shell, tool-page, form |
| layout-19 | Don't display content behind the camera housing at the top edge of the window. | adapt | In a frameless desktop-shell window, keep top-bar content and controls out of the camera-housing area; pad the top bar with `env(safe-area-inset-top)` where the shell provides it. | app-shell, top-bar |
| layout-20 | Inset primary content 60 pt top and bottom, 80 pt at the sides, for TV overscan. (also tvOS: Adhere to the screen's safe area) | leave | outside the desktop-only scope: TV overscan. | - |
| layout-21 | Leave padding between interactive elements so an element that grows on focus or hover doesn't overlap others. (also tvOS: Include appropriate padding between focusable elements) | adopt | Hover and focus states don't scale items into their neighbours. | interaction, card |
| layout-22 | Grids use one consistent horizontal and vertical spacing (tvOS: 40 pt horizontal, 100 pt minimum vertical, column widths 860 to 160 pt for 2 to 9 columns). (also tvOS > Grids: Use consistent spacing) | adapt | Grid gaps come from the 4 px spacing scale and stay constant within a grid; the TV widths themselves are not used. | layout, card, dashboard |
| layout-23 | Titled rows get extra vertical space above the title and between the title and the row's items. (also tvOS > Grids: Include additional vertical spacing for titled rows) | adopt | Section titles in a grid get more space above than below. | layout, dashboard, panel |
| layout-24 | Make partially hidden offscreen content symmetrical, the same width on each side. (also tvOS > Grids: Make partially hidden content look symmetrical) | adopt | Applies to horizontally scrolling carousels if any are used. | layout |
| layout-25 | Support resizing; keep content horizontally centred at very large sizes. (also visionOS: In general, support resizing) | adopt | Content columns have a max width and centre beyond it. | layout, reading-page |
| layout-26 | Set minimum and maximum sizes to avoid overlap and unwieldy layouts, never to block resizing. | adapt | Min and max widths for nav bar, panels and dialogs as tokens. | layout, app-shell, popover-dialog |
| layout-27 | Show supplemental content in an adjacent window or pane, not inside a control bar. (also visionOS: Display supplemental content in an adjacent window, not in an ornament) | adapt | Supplemental content goes in a side panel (Split), not the top bar. | layout, panel |
| layout-28 | Leave enough space around controls to be identifiable and so hover effects don't obscure other content (visionOS: button centres at least 60 pt apart). (also visionOS: Include enough space around controls for them to be easy to interact with) | adapt | Spacing tokens between controls; the 60 pt figure is for eye input and not adopted. | spacing, button |
| layout-29 | Use 3D content sparingly in windows, inset. (also visionOS: Use 3D content sparingly in windows) | leave | outside the desktop-only scope: headset 3D content. | - |
| layout-30 | Avoid placing more than two or three controls side by side: no more than three glyph buttons or two text buttons in a row; two short text buttons side by side only if the screen doesn't scroll (watchOS). | adapt | Keep few controls side by side in a narrow container (card footer, dialog action row, table row actions): at most three icon buttons or two text buttons per row, then move the rest into a menu or stack them. | layout, button, card, popover-dialog |
| layout-31 | Support autorotation for views people show others. (also watchOS: Support autorotation in views people might want to show others) | leave | outside the desktop-only scope: wrist rotation. | - |

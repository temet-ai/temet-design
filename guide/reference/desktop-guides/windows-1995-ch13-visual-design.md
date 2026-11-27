---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: The Windows Interface Guidelines for Software Design: Chapter 13 Visual Design
document: windows-1995
chapters:
  - Chapter 13 Visual Design
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 387-422 (printed pages 365-400)
read: in full
---

# Chapter 13 Visual Design (Windows 1995)

## What it covers
The chapter sets out the visual design principles and the exact visual rules for Windows controls, layout, graphics and feedback. Its sections are: Visual Communication, Composition and Organization (six principles), Color, Fonts, Dimensionality, Design of Visual Elements (border styles, control states), Layout, Design of Graphic Images, Icon Design, Pointer Design, Selection Appearance, Highlighting, Handles, Transfer Appearance, Open Appearance and Animation.

## Principles
- Visual design is a tool for communication, not decoration. How information is organised decides whether the screen communicates or overwhelms.
- Work with a trained graphic designer from early in the project.
- The eye goes to coloured elements before black and white, isolated elements before grouped ones, and graphics before text.
- Six composition principles: hierarchy of information, focus and emphasis, structure and balance, relationship of elements, readability and flow, unity and integration.
- A graphical interface must look the way it works and work the way it looks.
- Use colour as an additive, redundant or enhanced form of information, never the only one.
- Prefer a limited set of muted, complementary colours.
- Let the user change colours; base colours on the system colour settings.
- Use few fonts and styles; use the standard system font.
- Three-dimensional effects show function and give real-world feedback, with the light source at the upper left. Do not overdo them.
- Be consistent in size, spacing and placement; follow reading order (left to right, top to bottom, most important at the upper left in western countries).
- Pointer, animation and sound feedback must inform without distracting or blocking interaction.

## Rules and values

### Visual Communication
- Organisation of information on screen can make the difference between a design that communicates and one that leaves the user puzzled or overwhelmed.
- Even good functionality suffers if its visual presentation does not communicate.
- If you are not trained in visual or information design, work with a designer and include that person in the design team early.
- Designers advise on shape, colour, contrast, focus and composition, and on the effects of fonts and colour on perception.

### Composition and Organization
- People organise what they read by spatial grouping.
- The eye is attracted to coloured elements before black and white, to isolated elements before elements in a group, and to graphics before text. Text is read by scanning the shapes of groups of letters.

### Hierarchy of Information
- Place information by its importance relative to other elements. This ordering affects every other composition principle and decides what the user sees first and is encouraged to do first.
- Ask: what is most important to the user (for example, creating or finding a document)? What does the user want to do first, second, third? What should the user see first, second, third?
- What the user sees first should match the user's priorities where possible, but can be affected by the elements you want to emphasise.

### Focus and Emphasis
- Find the central idea, the focal point of the activity.
- Set emphasis by choosing the element that must be prominent and isolating it or making it stand out in other ways.
- Where the user looks first depends on culture and design. People in western cultures look at the upper left corner of the screen or window for the most important information, so put the top-priority item there.

### Structure and Balance
- Structure and balance is one of the most important visual principles. Without an underlying structure and a balance of elements there is a lack of order and meaning, and the user finds it harder to understand the interface.

### Relationship of Elements
- Placement communicates relationship. If a button in a dialog box affects the content of a list box, there should be a spatial relationship between the two so the user makes the connection by looking at placement.

### Readability and Flow
- Communicate ideas directly and simply, with minimal visual interference.
- When designing a window layout ask: could this idea be presented more simply? Can the user step through the interface as designed? Do all elements have a reason to be there?

### Unity and Integration
- Evaluate a design against its larger environment. An application visually unified with the general Windows interface is easier to use, being consistent and predictable.
- Ask: how do the parts of the screen work together visually? How does the visual design relate to the system's interface and other applications used with it?

### Color
- Use colour to identify elements that need attention, for example the current selection.
- Colour has an associative aspect: users assume items of the same colour are related. It also carries emotional qualities (cool or warm).
- Used indiscriminately, colour distracts and can reduce productivity.
- Considerations: associating a colour with a meaning is not always obvious or learned; colour is subjective; some users have monochrome-only equipment; interpretation varies by culture and by person; about 9 percent of the adult male population have some form of colour confusion.

### Color as a Secondary Form of Information
- Use colour as an additive, redundant or enhanced form of information.
- Avoid relying on colour as the only means of expressing a value or function. Shape, pattern, location and text labels are other ways to distinguish information.
- Design visuals in black and white or monochrome first, then add colour.

### Use of a Limited Set of Colors
- Too many colours cause visual clutter and make the purpose of colour hard to discern.
- Colours should fit their purpose. Muted, subtle, complementary colours are usually better than bright, highly saturated ones.
- Adjacent or background colours change the perceived brightness or shade of a colour. A neutral colour (for example light gray) is often the best background.
- Opposite colours such as red and green make it hard for the eye to focus.
- Dark colours recede in visual space; light colours come forward.

### Options to Change Colors
- Colour is a personal preference, so let the user change colours where possible.
- Windows provides standard system interfaces and colour schemes. Basing your software on the system properties avoids extra controls and makes your elements coordinate when the user changes system colours. This matters most for your own controls or screen elements.
- When you provide your own colour-changing interface, consider the task's complexity and the user's skill. Offer palettes (limited sets that work well together) rather than the whole spectrum. You can supplement the palette with an interface to add or change a colour in it.

### Fonts
- Fonts organise information and set mood. Varying size and weight shows what is more or less important and the reading order.
- At conventional display resolutions fonts are less legible than on a printed page. Avoid italic and serif fonts; they are often hard to read at low resolutions.
- Figure 13.1: effective and ineffective font choices. Jagged-edged text causes eyestrain; smooth, clear text is easier on the eye and allows faster recognition.
- Limit the number of fonts and styles; too many cause clutter.
- Use the standard system font for common interface elements for consistency and easier scaling. Check the system font setting (users can change it) and set your fonts accordingly.

### Dimensionality
- Many Windows elements use perspective, highlighting and shading for a three-dimensional appearance. This emphasises function and gives real-world feedback; for example command buttons look pressable and differ from other information.
- The three-dimensional effects assume one theoretical light source, at the upper left.
- Do not overdo dimensionality. Avoid unnecessary nesting of visual elements and avoid 3-D effects on elements that are not interactive. Add only enough detail for useful cues and blend with the system interface.

### Design of Visual Elements
- All visual elements influence each other; effective design depends on context. A graphic element and its function are interrelated.

### Basic Border Styles
- The basic border styles are based on standard system colour settings (Figure 13.2).

| Border style | Top and left edges | Bottom and right edges |
|---|---|---|
| Raised outer border | button face colour | window frame colour |
| Raised inner border | button highlight colour | button shadow colour |
| Sunken outer border | button shadow colour | button highlight colour |
| Sunken inner border | window frame colour | button face colour |

- Each style is a single-pixel-wide line.
- Standard Windows controls and windows get these borders automatically (the DrawEdge function supplies them with the correct colours).
- If you create your own controls, map their colours to the appropriate system colours so they fit the interface when the user changes the basic system colours.

### Window Border Style
- Borders of primary and secondary windows, except pop-up windows, use the window border style. Menus, scroll arrow buttons and other places where the background colour may vary also use it.
- It is the raised outer plus raised inner basic border styles (Figure 13.3).

### Button Border Styles
- Command buttons use the button border style: the basic styles with the top-left colours of the outer and inner borders swapped (Figure 13.4).

| Button border style | Top and left edges | Bottom and right edges |
|---|---|---|
| Raised outer button border | button highlight colour | window frame colour |
| Raised inner button border | button face colour | button shadow colour |
| Sunken outer button border | window frame colour | button highlight colour |
| Sunken inner button border | button shadow colour | button face colour |

- Normal button appearance is raised outer plus raised inner button borders. A pressed button uses sunken outer plus sunken inner (Figure 13.5: button up and button down).

### Field Border Style
- Text boxes, check boxes, drop-down combo boxes, drop-down list boxes, spin boxes, list boxes and wells use the field border style: sunken outer plus sunken inner basic borders (Figure 13.6). It can also define the work area within a window.
- For most controls the interior of the field uses the button highlight colour. In wells the interior colour may vary with use (a pattern or colour sample).
- For text fields (text boxes, combo boxes) the interior uses the button face colour when the field is read-only or disabled.

### Status Field Border Style
- Status fields use only the sunken outer basic border (Figure 13.7).
- Use it in status bars and other read-only fields whose content changes dynamically.

### Grouping Border Style
- Group boxes and menu separators use the grouping border style: sunken outer plus raised inner basic borders (Figure 13.8).

### Visual States for Controls
- Standard controls get these state appearances automatically. For your own controls, use the border styles above and the state rules below so they match standard controls.

### Pressed Appearance
- A control gives visual feedback on the down transition of the mouse button (pen touching the surface; for the keyboard, the down transition of the key).
- Standard check boxes and option buttons draw the button field background in the button face colour (Figure 13.9: checked and unchecked check box, set and unset option button, pressed).
- Command buttons use the button-down border style, and the label moves down and to the right by one pixel (Figure 13.10).

### Option-Set Appearance
- Option-set appearance shows that the associated value or state applies or is set. It is used on the up transition of the mouse button or pen tip and the down transition of a key, and is visually distinct from the pressed appearance.
- A check box shows a check mark; an option button shows a dot inside the button (Figure 13.11).
- A command button representing a property or state keeps the button-down border style and shows a checkerboard (dither) of button face and button highlight colours on its interior background (Figure 13.12). On configurations with 256 or more colours, if the button highlight colour is not white, the interior is a halftone between button highlight and button face colour. The glyph does not otherwise change from the pressed appearance.
- A well that is set gets a border drawn in the window text colour and the button highlight colour (Figure 13.13).

### Mixed-Value Appearance
- A control representing a property across objects with different values shows mixed-value (indeterminate) appearance (Figure 13.14).
- For most standard controls, leave the field with no indication of a set value; for example a drop-down list field is blank.
- Standard check boxes show the check mark in the button shadow colour against a checkerboard of button highlight and button face colours (halftone on 256-colour configurations when the highlight is not white). The system constants are BS_3STATE and BS_AUTO3STATE.
- Graphical command buttons (such as toolbar buttons) draw the checkerboard (or halftone) on the button face background; the image is converted to monochrome and drawn in the button shadow colour (Figure 13.15).
- For a check box or command button in mixed-value state, the first click sets the value or state and a second click clears it. Optionally support a third click that returns to mixed-value.

### Unavailable Appearance
- An unavailable (disabled) control has no normal functionality (though it can still give contextual Help) because it does not apply or is inappropriate now. Its label gets a special unavailable appearance (Figure 13.16).
- For graphical or text buttons, make an engraved effect: convert the label to monochrome and draw it in the button highlight colour, then overlay it at a small offset with the label drawn in the button shadow colour (Figure 13.17).
- A check box or option button that is set but unavailable shows the unavailable label and draws its mark in the button shadow colour (Figure 13.18).
- A graphical button that is both set and unavailable omits the background checkerboard and combines option-set and unavailable appearance on the label (Figure 13.19).

### Input Focus Appearance
- Show where the input focus is. Text boxes use the blinking cursor (insertion point). Other controls use a dotted outline around the control or its label (Figure 13.20).
- The system draws it for standard controls (DrawFocusRect). For custom controls, specify a rectangle that leaves at least one pixel of space around the control's extent.
- If the indicator would be too intrusive, you can draw it around the control's label instead.
- Show input focus when the mouse button (pen tip) is pressed over a control; for the keyboard, when a navigation or access key for the control is pressed.

### Flat Appearance
- When controls are nested inside a scrollable region or control, avoid the three-dimensional appearance because it may not work against the background. Use the flat appearance style instead (Figure 13.21: flat drop-down list and combo, list items, read-write and read-only text boxes, spin box, slider, static text status area, group box, option buttons, check boxes, default text button).
- The system supports flat appearance for standard controls and drawing the edges of custom controls (DrawFrameControl, DrawEdge).

### Layout
- Size, spacing and placement are critical for a consistent, predictable environment. Visual structure communicates the purpose of elements in a window.
- Follow the layout conventions for how information is read: in western countries left to right, top to bottom, most important information at the upper left.

### Font and Size
- Default system font (U.S. release): MS Sans Serif, 8 point. Menu bar titles, menu items, control labels and other interface text use 8-point MS Sans Serif. Title bar text uses 8-point MS Sans Serif bold (Figure 13.22).
- Figure 13.22: default font usage. Menu item text, menu bar text, status bar text and text in a secondary window are MS Sans Serif 8 point; title bar text is 8 point bold; a default menu item is bold text; a default command button has a bold frame.
- The user can change the system font. Check the setting and adjust the presentation; do not assume fixed font or element sizes. Adjust again when the system notifies the application of a change (WM_SETTINGCHANGE; GetSystemMetrics, SystemParametersInfo, GetStockObject).
- The system also sets font and size for title bar height, menu bar height, border width, title bar button height, icon title text, and scroll bar height and width. Take these into account so the interface scales, and use them to size custom elements.
- The system lays out elements in dialog base units, not pixels. One horizontal dialog base unit is one-fourth of the average character width of the current system font. One vertical dialog base unit is one-eighth of the average character height. (GetDialogBaseUnits returns pixels per unit.)
- The default height for most single-line controls is 14 dialog base units.
- Be careful with pixel-based drawing programs; they may not represent the design accurately in dialog base units.
- A default menu command is bold text; a default command button has a bold outline. In general use nonbold text; use bold only to call attention to an area or create visual hierarchy.
- Avoid any secondary window larger than 263 x 263 dialog base units.
- Recommended property sheet sizes (width x height, dialog base units): 252 x 218, 227 x 215, 212 x 188.
- Make buttons a consistent length. If that greatly expands the space a set of buttons needs, one button may be larger than the rest.
- Keep tabs in the same window (and same dimension) a consistent width. If one label makes that unworkable, size that tab larger and keep the others small and consistent. For variable-text tab labels, size to the label up to a reasonable maximum, then truncate and add an ellipsis.
- Provide toolbar buttons in at least two sizes: 24 pixels wide x 22 pixels high and 32 x 30 pixels, including the border. The button image is 16 x 16 and 24 x 24 pixels respectively. Centre the image on the button face.
- Use the smaller size by default and let users change the size. Include button images for all visual states.
- For larger buttons on very high resolution displays, size the button proportionally to the same height as a text box so it keeps its proportion to other toolbar controls. You can stretch the image when the button is an even multiple of the basic sizes; supplying extra image sizes is preferable.
- Toolbar buttons generally have only graphical labels. Use a tooltip for the name.

### Capitalization
- Text in menus, command buttons and tabs uses conventional book title capitalisation. For U.S. versions, capitalise the first letter of each word unless it is an article or preposition not at the beginning or end of the name, or unless conventional usage is not capitalised. Examples: Insert Object, Paste Link, Save As, Go To, Always on Top, By Name.
- Use the same convention for default filenames, title bar text and icon labels. If the user supplies a name, show it as the user typed it.
- Field labels (option buttons, check boxes, text boxes, group boxes, page tabs) use sentence-style capitalisation: capitalise only the first letter of the first word and words normally capitalised. Examples: Extended (XMS) memory, Working directory, Print to, Find whole words only.

### Grouping and Spacing
- Group related components, with group boxes or spacing. Leave at least 4 dialog base units between controls.
- Colour can group objects but is not a common convention and may misbehave when the user changes colour schemes.
- Keep a consistent margin from the window edge; 7 dialog base units is recommended. Space groups apart within the window.
- Figure 13.23: recommended layout. Related items aligned; 7 dialog base units margin from window edge; 4 dialog base units between all buttons and controls; 14 dialog base units for the group box item (OCR unclear, PDF page 410: the callout reads "14 dialog base box units").
- In a toolbar, keep at least a window's border width from the toolbar edges. Use at least 4 dialog base units between controls, unless aligning a set of related buttons adjacently. Related buttons that act like a set of option buttons are aligned with no space between them.

### Alignment
- When information is stacked vertically, align fields by their left edges (western countries) so users can scan.
- Text labels are usually left-aligned and placed above or to the left of the area they apply to. When a label is to the left of a text box, align the label text height with the text in the box.

### Placement
- Stack the main command buttons of a secondary window in the upper right corner or in a row along the bottom (Figure 13.24).
- A default button is typically the first button in the set. Place OK and Cancel next to each other. The last button is Help (if supported).
- If there is no OK button but there are other command buttons, put Cancel at the end of the action buttons, before Help.
- A command button that applies only to one field is grouped with that field.
- Figure 13.24: examples of button layout; a button beside a group applies to the group (Browse...), a button within a page applies to the page, buttons along the bottom (OK, Cancel, Apply) apply to the window.
- Command buttons placed within a tabbed page imply only that page's transactions. Buttons placed in the window but not on the tabbed page apply to the entire window.

### Design of Graphic Images
- Begin by defining the icon's purpose and use. Brainstorm, considering real-world metaphors.
- Icons for operations or processes (verbs) are hard to design; consider nouns instead (scissors for Cut).
- Draw with an icon editor or pixel drawing package, directly on screen. Start in black and white; add colour as an enhancement. Test on different backgrounds (not only white or gray).
- Assume a light source from the upper left. Keep scale (size) and orientation consistent with related objects.
- Avoid a triangular arrow graphic like the ones in cascading menus, drop-down controls and scroll arrows; on a button it implies more information will be displayed. You can use an arrow to designate a menu button.
- Anti-aliasing smooths jagged edges with coloured pixels, but avoid it on the outside edge of an icon because the pixels look jagged or fuzzy on varying backgrounds.
- Consider cultural impact. Avoid letters or words if possible.

### Icon Design
- Icons represent objects and tasks. Design them as a set, considering their relationship to each other and to user tasks. Do several sketches and test usability.

### Sizes and Types
- Supply icons in all standard sizes: 16 x 16 pixels (16 colour), 32 x 32 pixels (16 colour), 48 x 48 pixels (256 colour) (Figure 13.25).
- Greater colour depth in the smaller sizes costs storage and may not display everywhere; if you provide 256-colour small icons, do so in addition to the standard 16-colour format.
- The system maps icon colours for monochrome configurations. Check the icon in monochrome; if unsatisfactory, supply monochrome icons.
- Define icons for the application executable and for all data file types it supports (Figure 13.26). Document icons must be distinct from the application icon but share a common element of it; make the document icon recognisable and representative of the file content.
- Register icons in the system registry. If none are registered the system generates one from the application icon (Figure 13.27), which is unlikely to be as distinctive.
- Display of 48 x 48 icons needs the registry value Shell Icon Size set to 48; colour above 16 needs Shell Icon BPP set to 8 or more (in HKEY_CURRENT_USER\Desktop\WindowMetrics).

### Icon Style
- Use a common style across all icons. Repeat common characteristics but avoid repeating unrelated elements.
- Black outlines were recommended before Windows 95; that recommendation was dropped.
- An illustrative style communicates metaphors better than abstract symbols. For real-world objects use only the detail needed for recognition and recall. Where appropriate use perspective and dimension (lighting and shadow) (Figure 13.28).
- Recognition: the icon is identifiable and associated with an object; use effective metaphors from real-world objects.
- Recollection: make icons simple and distinct, and apply them consistently. Design small icons to be as similar as possible to their larger counterparts, preserving general shape and distinctive detail.
- 48 x 48 icons can use 256 colours; focus on simplicity and careful colour use.
- If targeting 256-colour computers, use only colours from the system's standard 256-colour palette. If targeting 65,000 or more colours, any combination is allowed.

### Pointer Design
- Use pointer design to identify objects and give feedback on states, but change pointers conservatively to avoid flashing. Use a time-out before noncritical pointer changes.
- Use a feedback pointer only over areas where that state applies. If the hourglass pointer shows a window is temporarily noninteractive and the pointer moves over an interactive window, change it to the appropriate interactive pointer. If a process makes the whole interface noninteractive, show the hourglass wherever the pointer goes.
- Pointer feedback may not be enough. For processes longer than a few seconds, use a progress indicator showing progressive status, elapsed time, estimated completion time, or a combination. Command button states can reinforce feedback (for example when the user chooses a drawing tool).
- Use the pointer that fits the context: I-beam for selecting text; the normal arrow for most drag and drop, modified to indicate copy and link.
- The hot spot must be intuitive; for a cross-hair, the intersection of the lines (Figure 13.29).
- Animated pointers can communicate well but the goal is feedback, not distraction, and animation must not restrict the user's ability to interact.

### Selection Appearance
- When the user selects an item, show it so the user can tell it from unselected items. The appearance depends on the object and context.
- Show selection appearance as the user performs the selection (for example when the mouse button is pressed).
- Show it only for the scope, area or level (window or pane) that is active. Avoid showing selections in inactive windows or panes or at nested levels.
- Simultaneous selection in several contexts can be appropriate: when the user selects an object and then a menu item to apply to it, show selection for both.
- To distinguish a secondary selection from the active one, draw an outline in the selection highlight colour around the secondary selection or use a similar variant.

### Highlighting
- Show an object, its background or a distinguishing part in the system highlight colour (COLOR_HIGHLIGHT) (Figure 13.30: selected text, selected icon, selected menu item, selected chart element).
- In a secondary window, highlighting may also reflect a control's setting (list boxes often do). Then also provide an input focus indication so the user sees when input goes to another control. You can use check marks instead of highlighting to show the setting.

### Handles
- Handles give access to operations on an object and can indicate selection. The typical handle is a solid filled square on the edge of the object (Figure 13.31).
- A handle is hollow when it indicates selection but is not a control point for manipulation (Figure 13.32: selection highlight colour and highlighted text colour).
- Base the default handle size on system window border and edge metrics (GetSystemMetrics) so it fits when the user changes border widths or on high resolutions. Base handle colours on system colour metrics.
- A handle that indicates selection is drawn in the system highlight colour, with a border and edge in the system highlighted text setting. A hollow handle is the opposite: selection highlight colour for the border and highlighted text colour for the fill.
- If you show handles for an unselected object, use a different colour, such as the window text colour, so they are not confused with the active selection.

### Transfer Appearance
- While the user drags an object (move, copy, print), show a representation of it that moves with the pointer. Do not simply change the pointer into the object; it may hide the insertion point at some destinations.
- Use a translucent or outline representation (Figure 13.33).
- Make a translucent representation with a checkerboard mask of 50 percent transparent pixels over the object's normal appearance, so part of the destination shows through.
- An outline representation uses a translucent or transparent interior and a gray or dotted outline.
- The destination defines the presentation. Use a representation that shows how the object will be incorporated: an icon if it will be an icon; an outline or translucent shape for a graphics object; the outline of a rectangular box for a table cell; the first few characters on a transparent background for text.
- Set the pointer to the one the target uses for direct insertion (I-beam over normal text). Add the copy or link image at the bottom right of the pointer if that is the operation.

### Open Appearance
- Used most for an OLE embedded object, and for any object opened into its own window. Show the object in its container's window overlaid with hatched (45 degree) lines drawn every 4 pixels (Figure 13.34).
- If the opened object is selected, draw the lines in the system highlight colour; if not selected, in the system window text colour.

### Animation
- Animation can show how a tool works, reflect a state, or add fun, for objects in a window and for icons, buttons and pointers.
- Considerations resemble those for other graphics, particularly colour and sound. Fluid animation needs 16 (or more) frames per second.
- Animation must not affect interactivity. Do not force the user into a modal state to let it finish. Unless it is part of a process, make it interruptible or independent of the user's primary interaction.
- Avoid gratuitous animation; decorative animation distracts or annoys. Consider an option to turn it off or customise it.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-13-01 | Treat visual design as communication, not decoration; involve a designer early. | adopt | | overview, principles |
| w95-13-02 | Order information by importance: most important first, in the upper-left (leading) position, matching what the user needs to do first, second, third. | adopt | Same as Apple: order content by importance, top to bottom and leading to trailing (reference/apple-foundations/layout.md). | layout, principles |
| w95-13-03 | Make the focal element prominent by isolating it or making it stand out. | adopt | | layout, principles |
| w95-13-04 | Keep an underlying structure and balance in every layout. | adopt | | layout, spacing |
| w95-13-05 | Place related elements next to each other so the relationship is readable from position (a button beside the list it affects). | adopt | | layout, form |
| w95-13-06 | Keep each idea simple, every element with a reason to be there, and the flow steppable. | adopt | | principles, layout |
| w95-13-07 | Unify the app visually with the surrounding system and sibling apps. | adapt | Unity is with this system's own tokens and `c-*` classes, not a host operating system. | principles, overview |
| w95-13-08 | Use colour to draw attention (the current selection) and to relate same-coloured items. | adopt | Colour tokens carry meaning once; selection uses one token. | colour |
| w95-13-09 | Do not use colour indiscriminately; it distracts and costs productivity. | adopt | | colour |
| w95-13-10 | Use colour only as a secondary, redundant channel; add shape, pattern, location or text; design in monochrome first. | adopt | Matches Apple (accessibility.md: convey information with more than colour alone) and the status rule: icon plus word plus colour. | colour, accessibility, status-label |
| w95-13-11 | Plan for the 9 percent of men with colour confusion. | adopt | Check colours as a red-green colour-blind reader sees them; status uses icon plus word plus colour. | colour, accessibility |
| w95-13-12 | Use a limited set of muted, complementary colours; avoid bright saturated ones. | adopt | | colour |
| w95-13-13 | Use a neutral light gray (or neutral) background; avoid opposite colours (red and green) adjacent. | adopt | | colour, surface |
| w95-13-14 | Dark colours recede, light colours come forward: use this for depth. | adapt | Use it for surface layering through surface and elevation tokens, not through bright fills. | colour, elevation |
| w95-13-15 | Let the user change colours; base colours on system colour settings. | leave | outside the desktop-only scope: light theme only and user colour schemes are operating-system plumbing; the guide ships fixed light tokens. | - |
| w95-13-16 | Offer limited palettes rather than the full spectrum when the app lets users pick colours. | adopt | Any colour picker shows a palette of token-compatible swatches first. | colour, chart |
| w95-13-17 | Use fonts to organise information through size and weight. | adopt | Text styles carry the hierarchy. | typography, text-styles |
| w95-13-18 | Avoid italic and serif fonts because they read poorly at low resolution. | leave | outside the desktop-only scope: the guide targets 1440 px high-density screens, where the legibility problem does not apply; italics stay available for emphasis in text styles. | - |
| w95-13-19 | Limit the number of fonts and styles. | adopt | | typography, text-styles |
| w95-13-20 | Use the standard system font for common elements, honouring the system font setting. | adapt | One font family token and rem-based sizes so text scales with the browser setting. | typography |
| w95-13-21 | Use perspective, highlight and shading on interactive elements to show function. | adapt | Use restrained elevation and state tokens (a 1 px border and one shadow level) on interactive elements only, not 3-D bevels. | elevation, button |
| w95-13-22 | Light comes from the upper left for every shading effect. | adopt | One light direction for all shadows. | elevation |
| w95-13-23 | Avoid unnecessary nesting and 3-D effects on non-interactive elements. | adopt | Static content stays flat. | elevation, surface |
| w95-13-24 | Every element looks the way it works and works the way it looks. | adopt | | principles, interaction |
| w95-13-25 | Build borders from a small set of named styles tied to system colours (raised, sunken, window, button, field, status field, grouping). | adapt | A small set of border and surface tokens (default, field, status, divider) instead of bevel pairs; corners are cut, not rounded. | shape, surface, divider |
| w95-13-26 | Map custom controls to the system colours so they follow colour changes. | adapt | Custom controls read only tokens, never literal colours. | colour, principles |
| w95-13-27 | Windows and menus use the raised window border style. | adapt | Windows and menus share one panel border and one elevation token. | surface, elevation, menu |
| w95-13-28 | Command buttons use a raised button style that sinks when pressed. | adapt | A button has a raised look and a pressed state through its state tokens, with no 1 px bevel pairs. | button |
| w95-13-29 | Input fields (text, combo, list, spin, wells) use the sunken field border with a highlight-colour interior; read-only or disabled text fields use the face colour. | adapt | Field token: 1 px border, white interior; read-only and disabled fields use the surface fill token. | text-field, select |
| w95-13-30 | Status fields (status bars) use a single sunken edge and show dynamic read-only content. | adapt | Status bar cells separated by a divider token, no sunken edge. | divider, app-shell |
| w95-13-31 | Group boxes and menu separators use an etched grouping border. | adapt | A 1 px divider token for group edges and menu separators. | divider, menu, panel |
| w95-13-32 | Give pressed feedback on the down transition of the mouse button or key. | adopt | A pressed state token applies on pointer down and key down. | button, interaction |
| w95-13-33 | A pressed command button shifts its label one pixel down and right. | adapt | Pressed state uses a darker fill token; the 1 px label shift is optional and may be used alongside it. | button |
| w95-13-34 | Show the set state of an option with a distinct indicator on the up transition: check mark for a check box, dot for an option button. | adopt | | checkbox-radio |
| w95-13-35 | A command button that represents a property shows its set state with a pressed look and a dither or halftone interior. | adapt | A toggle button in its selected state uses a selected fill token plus an icon or label change, not a dither. | button |
| w95-13-36 | A set well gets a window-text and highlight border. | adapt | A selected swatch gets a 2 px selection ring token. | colour, select |
| w95-13-37 | A mixed-value (indeterminate) control leaves a drop-down blank and shows a distinct indeterminate check box. | adopt | Indeterminate check box shows a dash glyph in the check box component; mixed select shows a "Mixed" placeholder word. | checkbox-radio, select |
| w95-13-38 | A mixed-value check box or button: first click sets, second clears, optionally a third returns to mixed. | adopt | | checkbox-radio, button |
| w95-13-39 | Mixed-value toolbar buttons draw the image monochrome in the shadow colour over a dither. | adapt | Use a mixed-state token and a dash icon, not a dither. | button, icons |
| w95-13-40 | A disabled control can still give contextual Help. | adopt | A disabled control still shows its tooltip explaining why. | tooltip, interaction |
| w95-13-41 | Show disabled labels in a special unavailable look (engraved gray). | adapt | Disabled text token and a lower-contrast fill; never lose legibility below the contrast floor for the label. | button, text-field, accessibility |
| w95-13-42 | A set-but-unavailable check box or option button shows its mark in the shadow colour; a set-but-unavailable graphical button combines both looks without the dither. | adapt | Disabled and selected combine as selected mark in the disabled text token. | checkbox-radio, button |
| w95-13-43 | Show input focus: blinking insertion point in text; a dotted outline around other controls or their labels. | adapt | A 2 px focus ring token on every focusable element, outside the control; the text caret blinks in text fields. | accessibility, interaction |
| w95-13-44 | A focus rectangle leaves at least one pixel around the control; you may draw it around the label if the control outline is intrusive. | adapt | The focus ring offset is a token (2 px gap); the ring surrounds the whole control. | accessibility |
| w95-13-45 | Show focus on mouse press and on a keyboard navigation or access key. | adapt | Focus ring shows on keyboard focus (`:focus-visible`) and on pointer press for text fields. | accessibility, interaction |
| w95-13-46 | Nested controls inside scrollable regions use a flat appearance. | adopt | The default look is flat; no nested 3-D. | surface, data-table |
| w95-13-47 | Follow reading order for layout: left to right, top to bottom, most important at the upper left. | adopt | Same as Apple layout.md; use logical properties. | layout |
| w95-13-48 | Default interface font is 8 pt MS Sans Serif; title bar bold. | adapt | The guide's own type scale applies: body size and title weight tokens, at 1440 px. | typography, text-styles |
| w95-13-49 | Check the system font and metrics; never assume fixed sizes. | adapt | Sizes are rem tokens, so they follow the browser font size. | typography, spacing |
| w95-13-50 | Lay out in device-independent units (dialog base units, 1/4 character width by 1/8 character height). | adapt | Layout in spacing tokens at an 4 px base on a 1440 px canvas; rem where text-relative. | spacing, layout |
| w95-13-51 | Default height of most single-line controls is 14 dialog base units. | adapt | One control-height token shared by buttons, text fields and selects. | spacing, button, text-field |
| w95-13-52 | A default menu command is bold; a default button has a bold outline; otherwise use nonbold text, and bold only for attention or hierarchy. | adapt | Default menu item marked with weight or a word; the default button uses the primary button style. | menu, button, text-styles |
| w95-13-53 | Keep secondary windows at most 263 x 263 dialog base units. | adapt | A dialog max-width token; dialogs stay small and never fill the 1440 px canvas. | popover-dialog |
| w95-13-54 | Property sheets use 252 x 218, 227 x 215 or 212 x 188 dialog base units. | adapt | Use a small set of dialog width tokens (narrow, medium, wide) instead of these sizes. | popover-dialog, tabs |
| w95-13-55 | Keep buttons a consistent length; one may be larger when consistency costs too much space. | adopt | A minimum button width token; a longer label may widen one button. | button |
| w95-13-56 | Keep tabs a consistent width in a window; size an oversized tab larger; truncate variable labels with an ellipsis after a maximum. | adapt | Tabs size to their label with a minimum width token; truncate with an ellipsis above a maximum and show the full label in a tooltip. | tabs |
| w95-13-57 | Toolbar buttons come in two sizes: 24 x 22 and 32 x 30 pixels, with 16 x 16 and 24 x 24 images; default to the smaller, let users change. | adapt | One toolbar button size token and a 16 px icon at 1440 px; a user size option is left out. | icons, button, top-bar |
| w95-13-58 | Centre the toolbar image on the button face and give images for every state. | adopt | | icons, button |
| w95-13-59 | Size large toolbar buttons to the text box height; stretch images only at even multiples, otherwise supply extra sizes. | leave | outside the desktop-only scope: very high resolution and bitmap scaling; the system uses vector icons at the one 1440 px size. | - |
| w95-13-60 | Toolbar buttons are icon only, named by a tooltip. | adapt | Icon buttons carry an accessible name and a tooltip; icon-plus-word is allowed where the command is not obvious. | tooltip, icons, top-bar |
| w95-13-61 | Use title-style capitalisation for menus, command buttons and tabs, and for default filenames, title bar text and icon labels. | adapt | The guide uses sentence case for these (reference/components/button.md: button-11, sentence case); user-supplied names are shown as typed. | writing, button, menu, tabs |
| w95-13-62 | Use sentence-style capitalisation for field labels (option buttons, check boxes, text boxes, group boxes, page tabs). | adopt | | writing, form, checkbox-radio, text-field |
| w95-13-63 | Group related components with group boxes or spacing; leave at least 4 dialog base units between controls. | adapt | A spacing token (8 px) minimum between controls; group by spacing and a heading in preference to a bordered group box. | spacing, form, panel |
| w95-13-64 | Do not group by colour alone. | adopt | | colour, accessibility |
| w95-13-65 | Keep a consistent window margin (7 dialog base units recommended); space groups apart. | adapt | One page-margin token and one group-gap token. | spacing, layout |
| w95-13-66 | Toolbars keep at least a border width from the edges and 4 dialog base units between controls; related toggle buttons sit adjacent with no gap. | adapt | Toolbar padding and gap tokens; a segmented group of related toggles has no gap, divided by 1 px dividers. | top-bar, button, spacing |
| w95-13-67 | Align stacked fields by left edge; place labels above or to the left; align label text height with the box text. | adopt | Label baseline aligns with the field text. | form, layout |
| w95-13-68 | Stack main secondary-window buttons in the upper right or in a row along the bottom; default first; OK and Cancel together; Help last; Cancel before Help when there is no OK. | adapt | Dialog actions sit in a bottom row at the trailing edge; the primary action is the visually primary button; Cancel is next to it; Apple orders buttons with the default at the trailing edge (reference/apple-desktop/1992-dialog-boxes.md). | popover-dialog, button |
| w95-13-69 | A button for one field is grouped with that field; buttons in a tab page apply to that page; buttons outside the tab page apply to the whole window. | adopt | | form, tabs, popover-dialog |
| w95-13-70 | Design icons by purpose, brainstorm real-world metaphors; use nouns for verbs; draw in black and white first; test on several backgrounds. | adopt | | icons |
| w95-13-71 | Light source upper left, consistent scale and orientation across graphics. | adopt | | icons, elevation |
| w95-13-72 | Do not use a triangular arrow graphic on a button unless it opens a menu. | adopt | Where used, a drop-down arrow marks a menu button; expand and collapse use no chevrons or triangles, the header click opens the item. | icons, button, menu |
| w95-13-73 | Avoid anti-aliasing on the outside edge of an icon. | leave | outside the desktop-only scope: bitmap icon production; the system draws vector icons in `sprite.html`. | - |
| w95-13-74 | Avoid letters and words in graphics; consider cultural meaning. | adopt | | icons, writing |
| w95-13-75 | Design icons as a set; test several sketches for usability. | adopt | | icons |
| w95-13-76 | Supply icons at 16, 32 and 48 pixels (16, 16, 256 colour). | leave | outside the desktop-only scope: bitmap icon sizes and colour depths; the guide uses one vector sprite scaled by tokens. | - |
| w95-13-77 | Check icons in monochrome and supply monochrome versions if needed. | adapt | Icons are single-colour vector glyphs coloured by tokens, so they work in one colour by design. | icons |
| w95-13-78 | Define icons for the app and for every file type it supports; document icons are distinct from the app icon but share an element. | adapt | File-type icons share one outline shape plus a glyph; app icon relation kept. | icons |
| w95-13-79 | Register icons in the system registry; a default icon is generated if none is. | leave | outside the desktop-only scope: operating-system registry entries and file associations. | - |
| w95-13-80 | Use a common icon style; repeat shared traits, avoid unrelated elements; black outlines dropped. | adopt | One stroke weight and one corner style across the sprite. | icons |
| w95-13-81 | Prefer an illustrative style with only necessary detail, using perspective and light where useful. | adapt | Simple flat glyphs; no perspective or lighting. | icons |
| w95-13-82 | Make icons recognisable through real-world metaphor and memorable by being simple, distinct, consistent, with small sizes close to large ones. | adopt | | icons |
| w95-13-83 | Use the system's standard 256-colour palette when targeting 256-colour displays. | leave | outside the desktop-only scope: 256-colour display palettes. | - |
| w95-13-84 | Change pointers conservatively; use a time-out before noncritical pointer changes. | adopt | Pointer changes only for resize, text, link, busy; hover changes wait for a short delay token. | interaction |
| w95-13-85 | Show a feedback pointer only where the state applies; a fully busy interface shows the busy pointer everywhere. | adopt | | interaction, progress |
| w95-13-86 | For processes longer than a few seconds use a progress indicator (status, elapsed, or estimated time) beyond the pointer; reinforce with button states. | adopt | | progress, interaction |
| w95-13-87 | Use the pointer that fits the context: I-beam for text, arrow for most drags, modified for copy and link. | adopt | | interaction |
| w95-13-88 | Make the pointer hot spot intuitive (the cross-hair intersection). | adopt | | interaction |
| w95-13-89 | Animated pointers give feedback without blocking interaction. | adapt | Busy cursors use the platform spinner; no custom animated pointers. | interaction, motion |
| w95-13-90 | Show selection appearance as the selection happens (on mouse press). | adopt | | interaction, data-table |
| w95-13-91 | Show selection only in the active scope, window or pane; avoid it in inactive windows, panes and nested levels. | adapt | An inactive pane shows its selection in a quieter inactive-selection token rather than none, so the user keeps their place. | interaction, data-table, surface |
| w95-13-92 | Show simultaneous selection when the target is clear (an object and the menu item applied to it). | adopt | | menu, interaction |
| w95-13-93 | Mark a secondary selection with an outline in the highlight colour. | adapt | Outline of 1 px in the selection token, not a colour alone. | colour, interaction |
| w95-13-94 | Use the system highlight colour for selected objects, backgrounds or parts. | adapt | One selection fill token with a text-on-selection token and a contrast check; never colour alone. | colour, data-table, menu |
| w95-13-95 | A list box highlight that shows a setting also needs an input focus indication; check marks are an alternative. | adopt | Focus ring plus selected fill; a check mark where the setting is a choice. | select, menu, accessibility |
| w95-13-96 | Handles are solid filled squares on the object edge; hollow handles show selection without manipulation; size from system metrics; colours from system colours; handles on unselected objects use another colour. | adapt | Square handles sized by one handle token, filled when manipulable and hollow when not; colours from selection tokens, a neutral token for unselected. | chart, images, interaction |
| w95-13-97 | While dragging, show a translucent or outline representation that moves with the pointer, never the pointer turned into the object. | adopt | A drag ghost at reduced opacity or an outline; opacity token. | interaction |
| w95-13-98 | Make the translucent image with a 50 percent checkerboard mask; outline uses gray or dotted lines. | adapt | 50 percent opacity ghost; a 1 px dashed outline token. | interaction, motion |
| w95-13-99 | The drag representation is set by the destination: an icon becomes an icon, a cell a box outline, text its first few characters. | adopt | | interaction |
| w95-13-100 | Set the pointer to the target's insertion pointer and add copy or link at bottom right if that is the operation. | adopt | | interaction |
| w95-13-101 | Show an open object with 45 degree hatched lines every 4 pixels, in the highlight colour when selected, window text colour otherwise. | leave | outside the desktop-only scope: OLE embedded objects; a card whose item is open elsewhere shows an "Open" status label with icon plus word plus colour instead. | - |
| w95-13-102 | Use animation to show tool operation or state, or for fun. | adapt | Animation only confirms state or progress, within the motion tokens. | motion |
| w95-13-103 | Fluid animation needs at least 16 frames per second. | adapt | Motion uses short transitions on the compositor; no frame-by-frame animation. | motion |
| w95-13-104 | Animation must not change interactivity: no modal waits, interruptible unless part of a process. | adopt | | motion, interaction |
| w95-13-105 | Avoid gratuitous animation; offer to turn it off or customise it. | adopt | Honour `prefers-reduced-motion` (matches reference/apple-foundations/motion.md). | motion, accessibility |

---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines: Application Graphics"
document: java-2001
chapters:
  - Application Graphics
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 7
read: in full
---

# Application Graphics (Java L&F 2001)

## What it covers
Chapter 5 covers cross-platform colour, the three kinds of application graphics (icons, button graphics, symbols) and how to draw each in the flush 3D style, badges in button graphics, and graphics for corporate and product identity (splash screens, login splash screens, About boxes). Sections in order: Working With Cross-Platform Color; Categorizing Application Graphics; Designing Icons; Designing Button Graphics; Using Badges in Button Graphics; Designing Symbols; Designing Graphics for Corporate and Product Identity.

## Principles
- The quality of graphics affects user confidence and even the perceived stability of an application; seek a professional visual designer.
- Colour is a secondary means of representing important information; also use shape, texture, size or intensity contrast that does not need colour vision.
- Keep drawing styles symbolic, not photographic; too much detail hinders recognition.
- Use globally understood graphics.

## Rules and values
### Working With Cross-Platform Color
- You do not control the platform or display; graphics must reproduce legibly and well on all target systems.
- Online graphics are the toolkit-drawn component graphics and the application graphics you supply (icons, splash screens).
- Use themes to control component colours, for example for displays with fewer than 16 colours.
- You supply icons, button graphics, pictures and logos for splash screens and About boxes and need a strategy for high quality across platforms. Make graphics meaningful to colour-blind users; the strategies resemble those for limited display colours.
- Use colour only as a secondary means of representing important information; use shape, texture, size or intensity contrast that does not require colour vision or a colour monitor.

### Working With Available Colors
- Bit depth sets the colours available: 8 bits = 256 colours (the lowest for modern desktop colour monitors); 16 bits = 65,536; 24 bits = 16,777,216. The platform's allocation decides which colours; they can differ per application.
- Predefined palettes exist (216 "web-safe" colours reproduce without dithering in many browsers when at least 256 colours are available). Dithering simulates an unavailable colour with a pattern of two or more palette colours; its drawback is striped (moiré) patterns.
- Outside browsers available colours are less predictable; web-safe colours may dither in a standalone application or an applet. Dithering cannot always be avoided.
- Identify how target platforms handle colour at different bit depths. Test graphics on all target platforms at 8 bits (256 colours).

### Choosing Graphic File Formats
- Two formats on the Java platform: GIF and JPEG.
- GIF is the common format for application graphics: smaller on disk and in memory, a colour table of up to 256 colours, lossless compression that preserves the 8-bit original. On 8-bit systems colours missing from the system palette are dithered; on 16-bit and 24-bit systems different GIFs can use different colour sets, each limited to 256.
- JPEG suits photographs better than the symbolic style of icons, button graphics, corporate type and logos; its compression quality varies with the setting.

### Choosing Colors
- Above 8 bits most reproduction concerns lessen, though monitors and platforms render a colour slightly differently.
- On 256-colour systems it may help to use colours known to be in the target palettes. Reserved colours are always available but are highly saturated (crayon-box hues) and overlap little between platforms, so they are not guaranteed to reproduce.
- Select colours that do not overwhelm the content or distract from tasks. Stay away from saturated hues; choose groups of muted tones for interface elements.
- No lowest-common-denominator colour set exists, so some colours will dither at 8 bits; design images that dither gracefully.

### Maximizing Color Quality
- Images with fine colour detail often reproduce better at 8 bits than images mapped to a palette (web-safe) with large solid areas. Dithering is less noticeable in small areas; for isolated pixels it is just substitution.
- Areas of solid colour often dither with distracting patterns. Avoid coarse dithering by "pre-dithering": overlay a semitransparent checkerboard pattern.
- Figure 43: adding a pattern to avoid coarse dithering.
- To build it: use a graphics application with layers; make a 1 x 1 pixel checkerboard with the default secondary 3 colour (RGB 204-204-204); apply the pattern only to areas that might dither badly and leave borders and detail lines solid; adjust the pattern layer's transparency until it mixes with the colour detail without overwhelming it (25% transparency with the default secondary 2 colour, RGB 153-153-153, works for most graphics); test on target 8-bit platforms; if a pattern does not help, try a gradient.
- Table 4: variations in reproduction of 8-bit colour on Microsoft Windows, Mac OS and CDE for four styles: plain, dithering added, gradient added, dithering added to gradient. The plain graphic (a large area of one web-safe colour) dithers badly on Windows and CDE; adding a gradient bands on Mac OS; adding the dithered pattern with the gradient gives good results on all three. At 16 and 24 bits reproduction is very close or identical.

### Categorizing Application Graphics
- Three categories: icons (objects users can select, open or drag); button graphics (actions, settings, tools, modes); symbols (general identification and labelling, for example indicators of conditions or states).
- Table 5: examples of each type as plain, flush 3D and pre-dithered (with added gradients).
- Use the GIF format for application graphics (smaller than JPEG, lossless).
- Place all application graphics in resource bundles.
- Where possible use globally understood icons, button graphics and symbols; where none exist create them with international input; if no single symbol works in all cultures, define graphics per locale but minimise the task.

### Designing Icons
- Icons typically represent containers, documents, network objects or other data users open or manipulate; usually shown with identifying text.
- Sizes: common are 16 x 16 pixels and 32 x 32 pixels. The 16 x 16 size is used in window title bars (for the window or minimised window) and inside tree components (container and leaf nodes). Use 32 x 32 for the desktop representation of Microsoft Windows applications, for components in applications for users with visual impairments, or for objects in a diagram such as a network topology.
- Design icons to identify the object or concept clearly; keep the style symbolic, not photo-realistic.
- Large and small icons of the same object must have similar shape, colour and detail.
- Specify tool tips for each icon (assistive technology reads accessibleDescription) and an accessibleName for each icon.
- Consider an option to switch from smaller to larger icons.
- Sizes vary by platform; determine the target platform's size requirements.

### Working With Icon Styles
- Icons may be flat or perspective drawings; the flush 3D style applies to either. Flush 3D icons fit best with the Java look and feel. Three visual elements: an interior highlight, a pattern to minimise dithering, and a dark border.
- Figure 44: two families of flush 3D icons (files and folders in perspective and flat styles).
- Use a single style to create a "family" of icons with common elements (similar palette, size, style). Do not mix two- and three-dimensional styles in one family. Use the flush 3D style.
- Icons appear on various backgrounds, so borders must keep a consistent colour. Anti-aliasing (smoothing an edge against a specific colour) is usually not desirable because the background is unknown; inside an icon it can smooth interior lines.
- Use a clear, dark exterior border and no anti-aliasing or other detail around the perimeter.

### Drawing Icons
- Example: a hanging file folder for a directory. Steps: (1) draw a basic outline shape using as much of the available space as possible (icons have no border); centre horizontally; vertically align to the lower edge of other icons or the text baseline; when several sizes are needed, work on them together rather than scaling down a large one. (2) add basic colour (green in the example). (3) draw a highlight on the inside top and left using white or a lighter shade, which creates the flush 3D style. (4) add detail (the fold mark). (5) try a gradient for a "shining" effect; dark green replaces the black border on the right and bottom (black is not required if the border is well defined). (6) add a pattern to prevent coarse dithering. (7) define the empty area around the icon as transparent pixels in the GIF so the background shows through on any background. (8) test on target platforms.

### Designing Button Graphics
- Button graphics appear inside buttons, mostly toolbar buttons, and identify the action, setting, mode or function (an action such as creating a file, or a state such as bold). Appendix B holds a collection and the CD-ROM includes it.
- Two standard sizes: 16 x 16 pixels and 24 x 24 pixels. Use either size, but not both at the same time, in toolbars or tool palettes, depending on space.
- Toolbar buttons may show text in addition to or instead of graphics when usability studies show the graphic is hard to understand. With both text and graphic the button exceeds 16 x 16 or 24 x 24; consider tool tips instead or let users choose between button text and tool tips.
- Use tool tips to clarify the meaning of toolbar buttons (they also set accessibleDescription).
- Clearly show the action, state or mode the button starts. Keep the drawing symbolic.
- Use a flush 3D border to show that a button is clickable.
- Draw a distinct dark border without anti-aliasing or exterior detail (except the flush 3D highlight) around the outside of the graphic.
- Do not include text in button graphics (GIF); use button text kept in a resource bundle.

### Using Button Graphic Styles
- Figure 45: button graphics for a toolbar and an internal utility window.
- Use a single style for a "family" of button graphics with common elements (palette, size, style) across all button groups: toolbar buttons, toggle buttons, command buttons. Review graphics in context before finalising.

### Producing the Flush 3D Effect
- The effect simulates bevelled buttons or shapes inset at the background's level. Create a shadow and a highlight for both background and graphic. In small graphics place highlights along the edges (the darker outline already gives the shadow). In larger 24 x 24 or 32 x 32 graphics a graduated highlight inside can simulate a more rounded edge.
- Add: an exterior white highlight on the outside right and bottom of the graphic; an interior white highlight on the inside left and top; a dark shadow inside the exterior white highlight and outside the interior white highlight (both shadows exist if the graphic has a dark outline).
- Figure 46: flush 3D effect in a button graphic.

### Working With Button Borders
- The graphic's size includes all pixels within the border: 16 or 24 pixels in both directions. The border abuts the graphic with no pixels between.
- Figure 47: button graphics with borders (small and large).

### Determining the Primary Drawing Area
- Leave an apparent 2 pixels between the button border and the graphic. Because white pixels are less visually significant than dark ones, the drawing area is offset: 1 pixel is reserved on the left and top and 2 pixels on the right and bottom (highlights may extend into it).
- Figure 48: primary drawing area for both sizes.
- Figure 49: maximum-size button graphics at 16 x 16 and 24 x 24, with 2 pixels on all four sides between the graphic's dark border and the dark part of the button border.

### Drawing the Button Graphic
- Example: a clipboard for Paste. Steps: (1) choose sizes and identify the primary drawing area; (2) draw a basic outline within it; (3) add basic colour; (4) add the flush 3D effect with highlights on the inside left and top and the outside bottom and right of the outline (highlights may extend beyond the primary drawing area); a large single-colour area lacks interest and may reproduce badly; (5) try a gradient; (6) add a pattern against banding and dithering on 256-colour displays; (7) make empty areas transparent in the GIF so the area matches the canvas if the theme changes; (8) test on target platforms.

### Using Badges in Button Graphics
- Badges are visual shorthand in toolbar button design for: a menu, creating a new object, adding an object to a collection, and reviewing or editing properties and settings.

### Menu Indicators
- An arrow in a button graphic shows that a click or press displays a menu of choices. Figure 50: menu indicator in a volume toolbar button.
- Provide an arrow menu indicator in the lower-right corner of toolbar button graphics.
- Badges may extend up to 1 pixel from the button border and their highlights may touch it. Use a 1-pixel-wide transparent area between a badge and the main graphic; the buffer shows the toolbar button's background, not the graphic's. Figure 51: menu indicator and transparent buffer area.
- Use transparent pixels around the arrow. Add the standard highlight below or to the right of the badge.
- Figure 52: volume toolbar button at actual size (16 x 16).
- Lower-right is the standard position in left-to-right locales. Figure 53: position and space around menu indicators in 16 x 16 and 24 x 24 graphics.

### New Object Indicators
- A twinkle graphic shows that a button creates a new object. In 16 x 16 graphics the twinkle may touch the lower edge of the button border. Figure 54: new object indicator and buffer area.
- Provide a twinkle in the lower-right corner of toolbar button graphics. Figure 55: document button with the indicator. Figure 56: new document button at actual size (16 x 16).

### Add Object Indicators
- An addition symbol shows that a button adds an object to a group. Figure 57: add object indicator and buffer area.
- Provide an addition symbol in the lower-right corner. Figure 58: document button with add object indicator. Figure 59: add document button at actual size (16 x 16).

### Properties Indicators
- A small check mark shows that a button opens a properties or settings window for the object or action. Figure 60: properties indicator and buffer area.
- Provide a small check mark in the lower-right corner. Figure 61: page setup button at actual size (16 x 16).

### Combining Indicators
- As a rule you should not need to combine indicator functions.
- Design toolbar buttons with badges individually rather than adding badges programmatically, so the buffer area is tuned for each indicator.
- Do not use more than one of the Java badges (menu, new object, add object, properties) in one button graphic.
- To show more choices are available, use a menu indicator and a drop-down menu whose items are closely related and parallel.
- Do not overload toolbar buttons with features; the graphic and its tool tip must clearly show the function.

### Designing Symbols
- Symbols are graphics (typically 48 x 48 pixels or smaller) standing for a state or concept with no directly associated action or object; they appear in dialogs, system status alert boxes and event logs.
- Figure 62: symbols (Info and Question alert graphics, and a caution symbol on a folder icon). The style is less narrowly defined than for icons and button graphics: a flush effect for interior detail but not for the border.
- Figure 63: question symbol in an input alert box.
- Ensure adequate contrast between a caution symbol and the icon or background it appears against.

### Designing Graphics for Corporate and Product Identity
- Application graphics heighten corporate or product identity: splash screens, About boxes, login splash screens. The examples (MetalEdit, MetalMail) are not for third-party use.
- Use JPEG for photographic elements in splash screens and About boxes.

### Designing Splash Screens
- A splash screen is a plain window shown briefly between launch and the main window; it disappears when the application is ready. A plain window is blank; you supply the border and contents (the black border in Figure 64 is part of the designer's file).
- Not required but in most commercial products. Typical elements: company logo; product name (trademarked if appropriate); visual identifier or product logo. Ask your legal adviser about copyright or legal notices.
- For the recommended black border include a 1-pixel black border in the image (or use a border object).
- JWindow, not JFrame, implements the plain window.

### Designing Login Splash Screens
- If login is required, consider replacing the splash screen with a login window or a combined login and splash screen (Figure 65: MetalMail).
- Elements: label and text field for user name; label and password field; labels and components (editable combo boxes) for other required information; buttons for logging in and cancelling.
- Combining login and splash increases the chance users view the splash screen.
- Provide a way to exit the login splash without logging in, if users can do anything on the system without logging in.
- JDialog, not JWindow, implements a login splash screen.

### Designing About Boxes
- An About box is a dialog with basic information about the application (Figure 66). Elements: product name (trademarked if appropriate); version number; company logo; product logo or reminder; copyright, trademarks and legal notices; names of contributors.
- Users display it by choosing the About Application item from the Help menu.
- Always include a Close button in About boxes, because the title bar might not have one on every platform; follow the button placement guidelines for dialogs.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-05-01 | Have a professional visual designer review graphics, since quality affects user confidence and perceived stability. | adopt | | icons, images |
| jlf-05-02 | Use colour only as a secondary means of conveying important information; add shape, texture, size or contrast. | adopt | Matches Dawid's status rule: icon plus word plus colour (reference/apple-foundations/color.md color-07). | colour, accessibility, status-label |
| jlf-05-03 | Make graphics meaningful to colour-blind users. | adopt | Checked with the red-green view in design-guide-review. | colour, accessibility |
| jlf-05-04 | Use themes to adapt component colours to displays with fewer than 16 colours. | leave | outside the desktop-only scope: limited-colour display hardware. | - |
| jlf-05-05 | Know the bit depths (8, 16, 24) and test graphics at 8 bits (256 colours) on every target platform. | leave | outside the desktop-only scope: 256-colour displays. | - |
| jlf-05-06 | Use web-safe 216 colours and avoid dithering; design images that dither gracefully; pre-dither with a 1 x 1 checkerboard (secondary 3, 25% secondary 2 layer). | leave | outside the desktop-only scope: 256-colour displays and dithering. | - |
| jlf-05-07 | Use GIF for symbolic application graphics (lossless, 256 colours) and JPEG for photographs. | adapt | SVG for symbolic icons and logos; JPEG or PNG for photographs. | images, icons |
| jlf-05-08 | Choose muted tones for interface elements; avoid saturated hues that overwhelm content. | adopt | Saturated colour only for status and the accent. | colour |
| jlf-05-09 | Avoid the platform's saturated "reserved" colours. | adapt | Graphics use the colour tokens only; no saturated colour from outside the palette. | colour, images |
| jlf-05-10 | Sort graphics into three categories: icons (objects), button graphics (actions and modes), symbols (states). | adopt | | icons |
| jlf-05-11 | Put all graphics in resource bundles and use globally understood images, with per-locale variants where needed. | adapt | Icons are separate symbols in `sprite.html`; a locale swaps one. | icons, images |
| jlf-05-12 | Icon sizes: 16 x 16 in title bars and tree nodes; 32 x 32 for desktop, low-vision and diagram uses. | adapt | A 16 px and a larger icon size token from the icon scale, sized in rem. | icons, typography |
| jlf-05-13 | Keep icon drawing symbolic, not photo-realistic, and not over-detailed. | adopt | Apple also asks for a highly simplified design (reference/apple-foundations/icons.md). | icons |
| jlf-05-14 | Large and small versions of one icon share shape, colour and detail; draw all sizes together. | adopt | | icons |
| jlf-05-15 | Give each icon a tool tip and an accessible name. | adapt | An `aria-label` on every icon-only control and a tooltip for it. | icons, accessibility, tooltip |
| jlf-05-16 | Offer a switch from small to large icons. | adopt | | icons, accessibility |
| jlf-05-17 | Flush 3D icons: interior white highlight top and left, a dark border, and a pattern against dithering. | adapt | Flat line icons on one grid and stroke weight; no highlight, no dither pattern. | icons |
| jlf-05-18 | Make one icon family in a single style; do not mix 2-D and 3-D in a family. | adopt | | icons |
| jlf-05-19 | Icon borders keep a consistent dark colour with no anti-aliasing around the perimeter, so icons suit any background. | adapt | Icons use `currentColor` strokes so they suit any surface token; keep a 1 px stroke minimum. | icons |
| jlf-05-20 | Centre icons horizontally and align them to the lower edge or text baseline; use as much of the space as possible. | adopt | | icons |
| jlf-05-21 | Define the empty area around a graphic as transparent so the background shows through. | adopt | SVG with no background fill. | icons, images |
| jlf-05-22 | Button graphic sizes are 16 x 16 and 24 x 24; use one size at a time in a toolbar. | adapt | One icon size per toolbar, from the icon size tokens. | icons, button, top-bar |
| jlf-05-23 | Toolbar buttons may show text with or instead of a graphic when studies show the graphic is unclear; otherwise use tool tips; or let users choose. | adopt | | button, tooltip |
| jlf-05-24 | Clearly show the action, state or mode the button starts, in a symbolic style. | adopt | | button, icons |
| jlf-05-25 | A flush 3D border shows a button is clickable. | adapt | A 1 px border or a fill token and a hover state show a button is clickable. | button |
| jlf-05-26 | Draw a distinct dark border without anti-aliasing around a button graphic. | adapt | Icons are streamlined shapes (reference/apple-foundations/icons.md); the stroke is the border, no extra dark outline or exterior detail. | icons |
| jlf-05-27 | Do not put text inside button graphics; use button text from resources. | adopt | | icons, button |
| jlf-05-28 | Make one family of button graphics (palette, size, style) across toolbar, toggle and command buttons, and review in context. | adopt | | icons, button |
| jlf-05-29 | Button graphic size includes the border; leave an apparent 2 px between border and graphic (1 px left and top, 2 px right and bottom reserved). | adapt | An equal 2 px inset on all sides of the icon in its button; no bevel offset. | button, icons |
| jlf-05-30 | Highlights on the inside left and top and the outside bottom and right of the outline (flush 3D effect). | adapt | No bevel highlights; surfaces separate by the elevation and border tokens, and button corners are cut (top left, bottom right), not rounded or bevelled. | shape, elevation, button |
| jlf-05-31 | Badge a toolbar graphic with a menu arrow in the lower-right corner to show that a click opens a menu. | adapt | A small caret badge, bottom trailing corner; a button that opens a menu also has a visible label or tooltip. | button, menu, icons |
| jlf-05-32 | Badge with a twinkle for create-new, an addition symbol for add-to-group, and a check mark for properties, each in the lower-right corner. | adapt | A plus badge for create and add; the properties action is a labelled gear or settings icon. | icons, button |
| jlf-05-33 | Separate a badge from the main graphic with a 1 px transparent buffer; badges extend at most 1 px beyond the border. | adopt | Badge sits in a cut-out of the base icon. | icons |
| jlf-05-34 | Lower-right is the badge position in left-to-right locales. | adapt | Badge position uses the trailing-bottom corner and mirrors in right-to-left (reference/apple-foundations/right-to-left.md). | icons |
| jlf-05-35 | Never combine more than one badge in a button graphic; draw badged buttons individually. | adopt | | icons |
| jlf-05-36 | For more choices use a menu indicator and a drop-down of closely related, parallel items. | adopt | | button, menu |
| jlf-05-37 | Do not overload toolbar buttons; the graphic and tool tip must make the function clear. | adopt | | button, tooltip |
| jlf-05-38 | Symbols (up to 48 x 48 px) mark states and concepts in dialogs, status alerts and logs, with a looser style than icons. | adapt | Status symbols are icon plus word plus colour, in the same line style as icons. | status-label, messages, icons |
| jlf-05-39 | Ensure adequate contrast between a caution symbol and the background or icon behind it. | adopt | | colour, accessibility, messages |
| jlf-05-40 | A splash screen is a plain window shown briefly between launch and the main window, with company logo, product name and product logo; check legal notices. | adapt | Shown only where start-up takes time; Apple suggests putting it at the start of onboarding (reference/apple-foundations/launching.md). | app-shell |
| jlf-05-41 | A 1 px black border around a splash screen image. | adapt | A 1 px border token on the splash frame. | app-shell, surface |
| jlf-05-42 | Combine login and splash: user name and password fields, other required fields, and Log in and Cancel buttons; allow exit without logging in. | adopt | | form, popover-dialog |
| jlf-05-43 | An About box shows product name, version, company logo, product logo, legal notices and contributors, opened from Help > About Application, with an always-present Close button. | adapt | Open it from the application menu; one Close button, aligned as in dialog buttons. | popover-dialog, menu |
| jlf-05-44 | Use JPEG for photographs in splash screens and About boxes. | adapt | JPEG or WebP for photographs. | images |

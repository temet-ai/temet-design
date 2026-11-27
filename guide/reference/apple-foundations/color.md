---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Color
source: https://developer.apple.com/design/human-interface-guidelines/color
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/color.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [colour, accessibility, surface, interaction, button, link, status-label, data-table, chart, images, top-bar, nav-bar, text-styles, divider, form, panel, menu, text-field, nav-item, icons, tabs]
---

# Color

> Judicious use of color can enhance communication, evoke your brand, provide visual continuity, communicate status and feedback, and help people understand information.

## Page structure

An intro (system colours adapt to appearance, vibrancy and accessibility settings; custom colours express personality), then Best practices, Inclusive color, System colors, Liquid Glass color, Color management, Platform considerations (iOS/iPadOS, macOS with App accent colors, tvOS, visionOS, watchOS) and Specifications (system colour table and iOS gray table). Points are bold-lead rules with prose; figures are side-by-side screenshot sets with captions (four Notes screenshots across light, dark and increased contrast; two Stocks charts showing green vs red for "up" by culture; three Liquid Glass captions). One don't/do pair (toolbar with every button tinted, marked X in a circle; only Done tinted, marked checkmark). Tables hold the foreground colour semantics and the RGB values.

## Rules and best practices

### (Introduction)

- The system defines colors that look good on various backgrounds and appearance modes, and can automatically adapt to vibrancy and accessibility settings. Using system colors makes the experience feel at home on the device.
- Custom colors can enhance the visual experience and express the app's unique personality; the guidelines apply to system-defined and custom colors alike.

### Best practices

- **Avoid using the same color to mean different things.** Use color consistently, especially when it communicates information like status or interactivity. If the brand color marks a borderless button as interactive, using the same or a similar color on noninteractive text is confusing.
- **Make sure all your app's colors work well in light, dark, and increased contrast contexts.** System colors vary subtly with appearance to keep differentiation and contrast for text, symbols and other elements; with Increase Contrast on, differences become far more apparent. Prefer system colors, which define variants for all these contexts. A custom color needs light and dark variants, and an increased contrast option for each that gives significantly higher visual differentiation. Even an app shipping in a single appearance should provide light and dark colors to support Liquid Glass adaptivity.
- Figure: Notes in four states — Default (light): vibrant yellow Done button with white checkmark; Increased contrast (light): darker yellow with black checkmark for more contrast against white; Default (dark): yellow with white label; Increased contrast (dark): yellow with black label.
- **Test your app's color scheme under a variety of lighting conditions.** In bright surroundings colors look darker and more muted; in dark environments they look bright and saturated. In visionOS, colors vary with the colors of walls and objects around the person. Adjust colors for the majority of use cases.
- **Test your app on different devices.** True Tone (some iPhone, iPad and Mac models) adjusts the display white point to ambient light; reading, photo, video and gaming apps can strengthen or weaken it with a white point adaptivity style (UIWhitePointAdaptivityStyle). Test tvOS apps on multiple brands of HD and 4K TVs and display settings. On a Mac, test with different color profiles such as P3 and Standard RGB (sRGB) via System Settings > Displays.
- **Consider how artwork and translucency affect nearby colors.** Variations in artwork can warrant changes to nearby colors to keep visual continuity and stop elements becoming overpowering or underwhelming. Maps uses a light scheme in map mode and a dark scheme in satellite mode. Colors also look different behind or on a translucent element like a toolbar.
- **If your app lets people choose colors, prefer system-provided color controls where available.** Built-in color pickers give a consistent experience and let people save a set of colors usable from any app (ColorPicker).

### Inclusive color

- **Avoid relying solely on color to differentiate between objects, indicate interactivity, or communicate essential information.** Provide the same information in alternative ways for people with color blindness or other visual disabilities, for example text labels or glyph shapes to identify objects or states.
- **Avoid using colors that make it hard to perceive content in your app.** Insufficient contrast makes icons and text blend with the background; people who are color blind might not distinguish some combinations. See Accessibility.
- **Consider how the colors you use might be perceived in other countries and cultures.** Red means danger in some cultures and is positive in others.
- Figure: Stocks in English shows an upward trend in green; Stocks in Chinese shows the same upward trend in red.

### System colors

- **Avoid hard-coding system color values in your app.** Documented values are for reference while designing; actual values may change from release to release and with environmental variables. Apply system colors through APIs like Color.
- iOS, iPadOS, macOS and visionOS define *dynamic system colors* that match standard UI components and adapt to light and dark. Each is defined by purpose, not appearance or value: some represent view backgrounds at levels of hierarchy, others foreground content such as labels, links and separators.
- **Avoid redefining the semantic meanings of dynamic system colors.** Use them as intended: don't use the separator color as a text color, or the secondary text label color as a background color.

### Liquid Glass color

- By default Liquid Glass has no inherent color and takes on colors from the content behind it. Color can be applied to some Liquid Glass elements (colored or stained glass) to emphasise a specific control such as a primary call to action; this is how the system styles prominent buttons. Symbols or text labels on Liquid Glass controls can also have color.
- Figures: Done button as a checkmark on blue glass (color in the background of a primary action); tab bar with the selected item's symbol and label in blue (color on symbols and text); Share button over a colourful image, the glass infused with the image's colours (default behaviour).
- For smaller elements like toolbars and tab bars, the system adapts Liquid Glass between light and dark in response to the content beneath. Symbols and text on them follow a monochromatic scheme by default, darker over light content and lighter over dark. Liquid Glass is more opaque in larger elements like sidebars, to keep legibility over complex backgrounds and hold richer content.
- **Apply color sparingly to the Liquid Glass material, and to symbols or text on the material.** Reserve color for elements that truly benefit from emphasis, such as status indicators or primary actions. To emphasise primary actions, color the background, not symbols or text: the system puts the app accent color in the background of prominent buttons such as Done. Refrain from adding color to the background of multiple controls.
- Figure (don't): a toolbar where every button has a blue accent background. Figure (do): only the Done button has the blue accent background.
- **Avoid using similar colors in control labels if your app has a colorful background.** Too much color is overwhelming and makes labels harder to read. With colourful backgrounds or rich content, prefer a monochromatic appearance for toolbars and tab bars, or an accent with enough differentiation. In apps with mainly monochromatic content or backgrounds, using the brand color as the app accent color is an effective way to reflect the company's identity.
- **Be aware of the placement of color in the content layer.** Keep sufficient contrast by avoiding overlap of similar colors in content and controls. Colourful content may scroll under controls intermittently, but the default or resting state (such as the top of scrollable content) must keep clear legibility.

### Color management

- A *color space* represents the colors in a *color model* like RGB or CMYK; common color spaces (gamuts) are sRGB and Display P3. Figure: diagram of sRGB inside the larger P3 space.
- A *color profile* describes the colors in a color space (formulas or data tables mapping colors to numbers). An image embeds its profile so a device reproduces its colors correctly.
- **Apply color profiles to your images.** Profiles keep colors as intended across displays; sRGB produces accurate colors on most displays.
- **Use wide color to enhance the visual experience on compatible displays.** Wide color displays support P3, richer and more saturated than sRGB; photos and video are more lifelike and visual data and status indicators can be more meaningful. When appropriate, use the Display P3 profile at 16 bits per pixel (per channel) and export images as PNG. Designing wide color images and picking P3 colors needs a wide color display.
- **Provide color space–specific image and color variations if necessary.** P3 generally looks fine on sRGB, but two very similar P3 colors can be hard to tell apart on sRGB, and P3 gradients can clip. Provide per-color-space versions of images and colors (Xcode asset catalog).

### Specifications: System colors

Values are RGB.

| Name | SwiftUI API | Default (light) | Default (dark) | Increased contrast (light) | Increased contrast (dark) |
|---|---|---|---|---|---|
| Red | red | 255, 56, 60 | 255, 66, 69 | 233, 21, 45 | 255, 97, 101 |
| Orange | orange | 255, 141, 40 | 255, 146, 48 | 197, 83, 0 | 255, 160, 86 |
| Yellow | yellow | 255, 204, 0 | 255, 214, 0 | 161, 106, 0 | 254, 223, 67 |
| Green | green | 52, 199, 89 | 48, 209, 88 | 0, 137, 50 | 74, 217, 104 |
| Mint | mint | 0, 200, 179 | 0, 218, 195 | 0, 133, 117 | 84, 223, 203 |
| Teal | teal | 0, 195, 208 | 0, 210, 224 | 0, 129, 152 | 59, 221, 236 |
| Cyan | cyan | 0, 192, 232 | 60, 211, 254 | 0, 126, 174 | 109, 217, 255 |
| Blue | blue | 0, 136, 255 | 0, 145, 255 | 30, 110, 244 | 92, 184, 255 |
| Indigo | indigo | 97, 85, 245 | 109, 124, 255 | 86, 74, 222 | 167, 170, 255 |
| Purple | purple | 203, 48, 224 | 219, 52, 242 | 176, 47, 194 | 234, 141, 255 |
| Pink | pink | 255, 45, 85 | 255, 55, 95 | 231, 18, 77 | 255, 138, 196 |
| Brown | brown | 172, 127, 94 | 183, 138, 102 | 149, 109, 81 | 219, 166, 121 |

visionOS system colors use the default dark values.

### Specifications: iOS, iPadOS system gray colors

| Name | UIKit API | Default (light) | Default (dark) | Increased contrast (light) | Increased contrast (dark) |
|---|---|---|---|---|---|
| Gray | systemGray | 142, 142, 147 | 142, 142, 147 | 108, 108, 112 | 174, 174, 178 |
| Gray (2) | systemGray2 | 174, 174, 178 | 99, 99, 102 | 142, 142, 147 | 124, 124, 128 |
| Gray (3) | systemGray3 | 199, 199, 204 | 72, 72, 74 | 174, 174, 178 | 84, 84, 86 |
| Gray (4) | systemGray4 | 209, 209, 214 | 58, 58, 60 | 188, 188, 192 | 68, 68, 70 |
| Gray (5) | systemGray5 | 229, 229, 234 | 44, 44, 46 | 216, 216, 220 | 54, 54, 56 |
| Gray (6) | systemGray6 | 242, 242, 247 | 28, 28, 30 | 235, 235, 240 | 36, 36, 38 |

In SwiftUI the equivalent of systemGray is gray.

The page gives no numeric contrast ratios; it defers to Accessibility for contrast.

## Platform considerations

### macOS

- macOS defines these dynamic system colors (also in the Developer palette of the standard Color panel):

| Color | Use for… | AppKit API |
|---|---|---|
| Alternate selected control text color | The text on a selected surface in a list or table. | alternateSelectedControlTextColor |
| Alternating content background colors | The backgrounds of alternating rows or columns in a list, table, or collection view. | alternatingContentBackgroundColors |
| Control accent | The accent color people select in System Settings. | controlAccentColor |
| Control background color | The background of a large interface element, such as a browser or table. | controlBackgroundColor |
| Control color | The surface of a control. | controlColor |
| Control text color | The text of a control that is available. | controlTextColor |
| Current control tint | The system-defined control tint. | currentControlTint |
| Unavailable control text color | The text of a control that's unavailable. | disabledControlTextColor |
| Find highlight color | The color of a find indicator. | findHighlightColor |
| Grid color | The gridlines of an interface element, such as a table. | gridColor |
| Header text color | The text of a header cell in a table. | headerTextColor |
| Highlight color | The virtual light source onscreen. | highlightColor |
| Keyboard focus indicator color | The ring that appears around the currently focused control when using the keyboard for interface navigation. | keyboardFocusIndicatorColor |
| Label color | The text of a label containing primary content. | labelColor |
| Link color | A link to other content. | linkColor |
| Placeholder text color | A placeholder string in a control or text view. | placeholderTextColor |
| Quaternary label color | The text of a label of lesser importance than a tertiary label, such as watermark text. | quaternaryLabelColor |
| Secondary label color | The text of a label of lesser importance than a primary label, such as a label used to represent a subheading or additional information. | secondaryLabelColor |
| Selected content background color | The background for selected content in a key window or view. | selectedContentBackgroundColor |
| Selected control color | The surface of a selected control. | selectedControlColor |
| Selected control text color | The text of a selected control. | selectedControlTextColor |
| Selected menu item text color | The text of a selected menu. | selectedMenuItemTextColor |
| Selected text background color | The background of selected text. | selectedTextBackgroundColor |
| Selected text color | The color for selected text. | selectedTextColor |
| Separator color | A separator between different sections of content. | separatorColor |
| Shadow color | The virtual shadow cast by a raised object onscreen. | shadowColor |
| Tertiary label color | The text of a label of lesser importance than a secondary label. | tertiaryLabelColor |
| Text background color | The background color behind text. | textBackgroundColor |
| Text color | The text in a document. | textColor |
| Under page background color | The background behind a document's content. | underPageBackgroundColor |
| Unemphasized selected content background color | The selected content in a non-key window or view. | unemphasizedSelectedContentBackgroundColor |
| Unemphasized selected text background color | A background for selected text in a non-key window or view. | unemphasizedSelectedTextBackgroundColor |
| Unemphasized selected text color | Selected text in a non-key window or view. | unemphasizedSelectedTextColor |
| Window background color | The background of a window. | windowBackgroundColor |
| Window frame text color | The text in the window's title bar area. | windowFrameTextColor |

- **App accent colors.** Beginning in macOS 11 an app can specify an *accent color* for its buttons, selection highlighting and sidebar icons. The system applies it when General > Accent color is *multicolor*. If people choose another accent, the system applies their color throughout the app, replacing the app's accent, except for a sidebar icon with a fixed color the app specifies: a fixed-color sidebar icon carries meaning, so the system does not override it. Figure: the accent colour picker in System Settings.

### Other platforms

- iOS, iPadOS: two sets of dynamic background colours, *system* (systemBackground, secondarySystemBackground, tertiarySystemBackground) and *grouped* (systemGroupedBackground, secondary..., tertiary...), grouped for grouped table views. Primary for the overall view, secondary for grouping within it, tertiary for grouping within secondary elements. Foreground colours: Label (primary content), Secondary label, Tertiary label, Quaternary label, Placeholder text (in controls or text views), Separator (lets some underlying content show), Opaque separator (shows none), Link (text that functions as a link). The background hierarchy and foreground roles also make sense on desktop; carried into the table.
#### tvOS

- **Consider choosing a limited color palette that coordinates with your app logo.** Subtle use of color can help you communicate your brand while deferring to the content.
- **Avoid using only color to indicate focus.** Subtle scaling and responsive animation are the primary ways to denote interactivity when an element is in focus.
#### visionOS

- **Use color sparingly, especially on glass.** Standard visionOS windows typically use the system-defined glass material, which lets light and objects from people's physical surroundings and their space show through. Because the colors in these physical and virtual objects are visible through the glass, they can affect the legibility of colorful app content in the window. Prefer using color in places where it can help call attention to important information or show the relationship between parts of the interface.
- **Prefer using color in bold text and large areas.** Color in lightweight text or small areas can make them harder to see and understand.
- **In a fully immersive experience, help people maintain visual comfort by keeping brightness levels balanced.** Although using high contrast can help direct people's attention to important content, it can also cause visual discomfort if people's eyes have adjusted to low light or darkness. Consider making content fully bright only when the rest of the visual context is also bright. For example, avoid displaying a bright object on a very dark or black background, especially if the object flashes or moves.
#### watchOS

- **Use background color to support existing content or supply additional information.** Background color can establish a sense of place and help people recognize key content. For example, in Activity, each infographic view for the Move, Exercise, and Stand Activity rings has a background that matches the color of the ring. Use background color when you have something to communicate, rather than as a solely visual flourish. Avoid using full-screen background color in views that are likely to remain onscreen for long periods of time, such as in a workout or audio-playing app.
- **Recognize that people might prefer graphic complications to use tinted mode instead of full color.** The system can use a single color that's based on the wearer's selected color in a graphic complication's images, gauges, and text. For guidance, see Complications.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-01 | Never use the same colour to mean different things; if the accent marks interactive elements, don't put it on noninteractive text. | adopt | Magenta accent means interactive or selected only; never decorative text colour. | colour, link, button |
| color-02 | Every colour works in increased contrast; custom colours supply a significantly more differentiated increased-contrast variant. | adapt | Each colour token gets a `prefers-contrast: more` value with clearly higher contrast. | colour, accessibility |
| color-03 | Test the colour scheme under bright and dim lighting and adjust for the majority of cases. | adopt | | colour |
| color-04 | Test on different displays and colour profiles, including P3 and sRGB. | adopt | Check tokens on an sRGB and a P3 screen. | colour |
| color-05 | Consider how artwork and translucency affect nearby colours; colours change behind or on a translucent bar. | adapt | Check text and icon tokens on the blurred `backdrop-filter` surfaces of the top bar, nav bar and popovers, over images and charts. | surface, colour |
| color-06 | When people pick colours, use the platform's colour control. | adapt | Use the native `<input type="color">` picker rather than a custom one. | form |
| color-07 | Never rely on colour alone to tell objects apart, show interactivity or convey essential information; add text labels or glyph shapes. | adopt | Matches Dawid's rule: status is icon plus word plus colour; charts use labels or shapes as well as colour. | colour, status-label, chart, accessibility |
| color-08 | Avoid colours that make content hard to perceive: insufficient contrast, or combinations colour-blind people can't tell apart. | adopt | Check every pair through the red-green colour-blind simulation. The page gives no contrast ratios; they are on the Accessibility page (accessibility-07). | colour, accessibility |
| color-09 | Consider what colours mean in other cultures (red is danger in some, positive in others; Stocks shows up as green in English, red in Chinese). | adopt | Charts don't encode good/bad by red/green alone. | colour, chart |
| color-10 | Don't hard-code colour values; apply colours through the system API since values change between releases. | adapt | Components reference colour tokens (`var(--...)`), never raw hex. | colour |
| color-11 | Colours are defined by purpose (background levels, labels, links, separators), not by appearance. | adapt | Name colour tokens by role (surface, text, separator, link) over the raw grey scale. | colour |
| color-12 | Never redefine a semantic colour's meaning: no separator colour as text, no secondary label colour as background. | adopt | | colour, divider, text-styles |
| color-13 | Colour on a translucent material is for emphasis on a specific control, such as the primary action's background. | adapt | Glass surfaces stay hueless; only the primary button on them takes the magenta fill. | surface, button |
| color-14 | Small bars (toolbars, tab bars) keep symbols and text monochrome: darker over light content, lighter over dark content; larger elements like sidebars use a more opaque material for legibility. | adapt | Top bar icons and text use grey tokens, switching to the light on-material value over dark images (color-37); the nav bar's blurred surface is more opaque than the top bar's. | top-bar, nav-bar, surface |
| color-15 | Apply colour sparingly to the material and its symbols and text; reserve it for status indicators or primary actions; colour the background of the primary action, not its label; never colour the background of multiple controls. | adopt | One magenta-filled button per bar or group. | button, top-bar, colour |
| color-16 | With colourful backgrounds or rich content, keep bar labels monochrome or pick an accent with enough differentiation; with monochrome content, the brand colour works as the accent. | adopt | Hueless greys with the magenta accent is this case. | colour |
| color-17 | Avoid overlapping similar colours in content and controls; the resting state (top of scrollable content) must stay clearly legible. | adopt | | surface, top-bar |
| color-18 | Embed colour profiles in images; sRGB is accurate on most displays. | adopt | Export images tagged sRGB. | images |
| color-19 | Use wide colour (Display P3, 16 bits per channel, PNG) where it helps, designed on a wide colour display. | adapt | Optionally give tokens a `color(display-p3 ...)` value inside `@media (color-gamut: p3)`; images in P3 PNG where it matters. | colour, images |
| color-20 | Provide colour-space-specific variants when two similar P3 colours merge or P3 gradients clip on sRGB. | adapt | sRGB fallback token value first, P3 override in the gamut query; check charts on sRGB. | colour, chart |
| color-21 | Background colours form a hierarchy: primary for the overall view, secondary for grouping within it, tertiary for grouping within secondary elements. | adopt | Three grey surface tokens for page, panel and inset. | colour, surface, panel |
| color-22 | Foreground text has primary, secondary, tertiary and quaternary label colours, plus placeholder, separator (translucent and opaque) and link roles. | adopt | Text tokens per level; placeholder, separator and link tokens. | colour, text-styles, divider, link |
| color-23 | macOS dynamic colour roles cover control surface and text, unavailable control text, selected content background (emphasised in the key window, unemphasised in a non-key view), selected text and its background, find highlight, grid, header text, alternating row backgrounds, keyboard focus indicator, shadow, window background, under-page background and window frame text. | adapt | One token per role, by group. Text: label (primary), secondary label, tertiary label, quaternary label (watermark), placeholder text, text (document), header text (table header cell), window frame text (top bar title), control text, unavailable control text (disabled), link. Surfaces: window background (page), under-page background (behind a document), text background (field), control (control surface), control background (large element such as a table or list). Selection: selected content background (focused list), unemphasised selected content background (unfocused list), selected control, selected control text, alternate selected control text (text on a selected list or table row), selected menu item text, selected text and its background, unemphasised selected text and its background. Lines and effects: separator, grid, keyboard focus indicator, find highlight, shadow, highlight (virtual light source), control accent (the magenta accent). | colour, interaction, data-table, menu, text-field, nav-item |
| color-24 | An app accent colour customises buttons, selection highlighting and sidebar icons; a user-chosen system accent replaces it (macOS 11+, when the setting is multicolor). | adapt | The magenta accent token drives buttons, selection and nav icons from one place. | colour, nav-item |
| color-25 | A fixed-colour sidebar icon that carries meaning keeps its colour when the accent changes. | adapt | Nav icons that carry meaning use a fixed token, not the accent token. | nav-item, icons |
| color-26 | Don't use only colour to indicate focus; scaling and motion are the main cues (tvOS). (also tvOS: Avoid using only color to indicate focus) | adapt | Focus is a visible outline shape, not a colour change alone. | interaction, accessibility |
| color-27 | Prefer colour in bold text and large areas; colour in lightweight text or small areas is hard to see (visionOS). (also visionOS: Prefer using color in bold text and large areas) | adopt | Accent-coloured text only at medium weight or above. | colour, text-styles |
| color-28 | Use colour sparingly on glass, where what's behind shows through (visionOS). (also visionOS: Use color sparingly, especially on glass) | adopt | Same as color-15 for blurred surfaces. | surface |
| color-29 | Choose a limited palette that coordinates with the logo (tvOS). (also tvOS: Consider choosing a limited color palette that coordinates with your app logo) | adopt | Greys plus one accent plus four status colours. | colour |
| color-30 | Keep brightness balanced in fully immersive experiences. (also visionOS: In a fully immersive experience, help people maintain visual comfort by keeping brightness levels balanced) | leave | outside the desktop-only scope: immersive headset experiences. | - |
| color-31 | Background colour supports content or adds information; avoid full-screen colour in long-lived views (watchOS). (also watchOS: Use background color to support existing content or supply additional information) | adapt | Colour fills behind content only where they add information (a status, a category, a selection); page and panel backgrounds stay hueless grey, never a full-page colour. | colour, surface |
| color-32 | Graphic complications may be shown in tinted mode. (also watchOS: Recognize that people might prefer graphic complications to use tinted mode instead of full color) | leave | outside the desktop-only scope: watch complications. | - |
| color-33 | The system colour palette (red, orange, yellow, green, mint, teal, cyan, blue, indigo, purple, pink, brown) with light values as tabled; increased-contrast light values are darker (e.g. green 0,137,50, red 233,21,45). | adapt | Reference for choosing status colours. Status values start from the increased-contrast light column for 4.5:1 on white, and danger and success are chosen to stay apart under a deuteranopia simulation (color-08); status always carries an icon and a word. Cyan is not used (Dawid's rule: no cyan); teal and brown are not used (both turned down in his taste file); mint is optional. | colour, status-label |
| color-34 | iOS system grays 1 to 6, light 142,142,147 to 242,242,247. | adapt | Reference for the hueless grey scale; this system's greys have no blue tint (Apple's B is +5). | colour |
| color-35 | Dark and dark increased-contrast values of each system colour. | leave | dark theme only: the dark columns. | - |
| color-36 | Make sure colours work in the dark appearance too: dark variants of each colour. | leave | dark theme only: the system has no dark appearance. | - |
| color-37 | Even if an app ships in a single appearance, provide light and dark colour values so text and symbols on glass can adapt: glass goes monochrome, darker over light content and lighter over dark content. | adapt | Text and icon tokens for chrome surfaces get a light on-material value, used when a translucent bar, popover or menu sits over dark images or video. | colour, surface, top-bar |
| color-38 | Symbols and text on the functional (glass) layer can take colour, as in a selected tab bar item. | adapt | The selected nav item and the selected tab show the accent on their icon and label; unselected items stay grey. | nav-item, tabs |

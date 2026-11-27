---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "GNOME Human Interface Guidelines: Guidelines (guidelines)"
document: gnome-current
chapters:
  - Guidelines (guidelines)
  - App Naming (guidelines/app-naming)
  - App Icons (guidelines/app-icons)
  - Pointer & Touch (guidelines/pointer-touch)
  - Keyboard (guidelines/keyboard)
  - UI Icons (guidelines/ui-icons)
  - UI Styling (guidelines/ui-styling)
  - Writing Style (guidelines/writing-style)
  - Typography (guidelines/typography)
  - Navigation (guidelines/navigation)
  - Scaling & Adaptiveness (guidelines/adaptive)
  - Accessibility (guidelines/accessibility)
source: https://developer.gnome.org/hig/
pages: 12
read: in full
---

# Guidelines (guidelines) (GNOME HIG (current))

## What it covers
The guidelines are the conventions that apply to every GNOME app and pattern: naming, icons, input (pointer, touch, keyboard), UI styling, writing, typography, navigation, adaptive sizing and accessibility. The section index lists eleven pages in the order below. Adaptive and touch rules are outside the desktop-only scope here but are recorded as the source gives them.

## Principles
- Good design and accessibility reinforce each other; following the design principles improves accessibility.
- Every action possible with a pointer must be possible with a keyboard, and the reverse.
- Keep custom styling to a minimum; reuse existing style classes and colour variables.
- Use the fewest words that keep the meaning; keep font sizes and weights few.

## Rules and values
### Guidelines (guidelines)
- The section covers standard conventions used in GNOME UX design; they apply to all apps and design patterns.
- Pages, in order: App Naming, App Icons, Pointer & Touch, Keyboard, UI Icons, UI Styling, Writing Style, Typography, Navigation, Scaling & Adaptiveness, Accessibility.

### App Naming (guidelines/app-naming)
#### Intro
- App names communicate what an app does and establish identity and character. Their size and shape have practical and aesthetic consequences.
#### What to Aim For
- A good name consists of one or two simple nouns.
- It relates to the app's domain (example: Celluloid for a video app).
- It is short: less than 15 characters.
- It is easy to pronounce.
- It pairs easily with a good app icon, for example by referencing a physical object.
- It uses header capitalization (Icon Preview, not Icon preview).
- Avoid trademarks or names of other projects (example: GNOME Instant Video).
- Avoid a "G" prefix (example: GMusic).
- Avoid overly complicated names and acronyms.
- Avoid puns and inside jokes.
- Avoid non-standard punctuation or whitespace (example: SuperWriter).
- Avoid made-up words or word combinations.
#### Choosing a Name
- Step 1, Brainstorm: write down all the words from the app's domain (a video player: video, cinema, TV); use a thesaurus for alternatives.
- Step 2, shortlist: as a rule of thumb start with about 20 names and reduce to five.
- Step 3, check names are taken: search the web, app platforms and hosting sites; discard names in use.
- Step 4, pick a winner: refer back to the characteristics above. Also weigh how unique the name is compared with other apps, whether it sounds pleasant spoken aloud, and whether it reflects the app's character.

### App Icons (guidelines/app-icons)
#### Intro
- Every app needs an icon unique to it; reusing existing icons for app identities is strongly discouraged.
- GNOME app icons are deliberately simple so creation is accessible. The App Icon Preview tool is recommended: template generation, previews in context, export.
#### Metaphor
- Use a simple, recognisable metaphor with a clear relationship to the app name: a physical object directly related (speaker for music); a physical object somewhat related or an older analogue version (cassette tape for podcasts); a symbol related to the domain (the "play" triangle for video); a simplified stylised version of a distinctive UI.
- Avoid metaphors unrelated to name or function, such as characters or mascots. Avoid logos that rely on a specific visual style.
#### GNOME App Icon Style
- The style is simple and geometric; often basic shapes suffice. Figure: example app icons.
#### Size & Shape
- Icons are drawn within a 128×128px area but should not fill it. Follow the guides in the app icon template and match the visual weight of other app icons.
- Avoid extreme aspect ratios (very narrow or very wide).
- Align the bottom of the icon to the standard baseline marked in the template.
#### Perspective
- The style is not flat: combine the "top" and "front" of the object so each icon has a profile at the bottom, shaded darker than the top surface.
- The profile is usually not taller than 2 detail units (4 nominal pixels); exceptions exist. Figure: perspective examples, light and dark.
#### Material & Lighting
- Skeuomorphic materials (wood, metal, glass) are allowed if required; otherwise simple colours and textures. Use the standard colour palette as the base.
- Straight surfaces get flat colours; gradients are for curved surfaces.
- Avoid shadows if possible; use them only to give contrast between icon elements, with the light source straight down from above. Do not draw shadows outside the main silhouette (they are generated programmatically).
#### Detail
- Icons are defined at 128×128px, typically viewed at 64×64px, and can scale down to 32×32px. Avoid detail that will be lost at small sizes. Figure: icon at three sizes.
- Follow the 2px grid in the template.
#### Symbolic App Icons
- Each app should also have a symbolic version for smaller sizes and special contexts; style is in UI Icons.
- Draw it in the same SVG as the full-size icon, per the template; App Icon Preview exports both.
- Use the same metaphor as the full-size icon where possible.
#### Nightly Variant
- If you ship a nightly or beta build, create a distinct icon variant so builds can be told apart. App Icon Preview generates one automatically; adjust by hand only if needed.

### Pointer & Touch (guidelines/pointer-touch)
#### Intro
- A pointing device moves a pointer (arrow, often called a cursor): mice, touchpads, graphics tablets, track balls, track points, joysticks. Touchscreens fill the same role without a visible pointer.
#### General Guidelines
- UI should be easy to use with the full range of pointing devices. Exception: apps tied to specialist devices (game controllers, graphics tablets); if an app requires a device, say so clearly.
- Design for contexts where pointer accuracy and control is low.
- Click targets should be large enough to be comfortable with different devices and abilities.
- Do not rely exclusively on buttons and controls that exist only on some pointing devices.
- Avoid physically challenging actions such as double-clicking or chording (pressing several buttons at once).
- Do not reference specific input devices or buttons in UI (do not tell users to "move the mouse").
- Do not rely on pointer hover to reveal actions or essential information.
- All actions possible with a pointing device should also be possible with a keyboard.
#### Primary & Secondary Actions
- The primary action activates, opens or selects. The secondary action displays additional actions for what is pointed at, typically a context menu.
- Secondary actions must not be used for additional alternative actions such as delete or remove.
- Only provide a context menu if there is a set of relevant items to show.
- Secondary actions must be reachable by keyboard.
- Do not use the middle mouse button in app designs.
#### Scrolling, Panning & Zooming
- Scrolling moves along one axis (typically vertical); panning moves along two (image viewers, maps).
- Views that scroll and do not pan:

| Operation | Mouse | Touchpad | Touchscreen |
|---|---|---|---|
| Scroll | Scroll wheel | Two-finger drag | Single-finger drag |
| Zoom | Ctrl+scroll wheel | Pinch | Pinch |

- Views that pan rather than scroll:

| Operation | Mouse | Touchpad | Touchscreen |
|---|---|---|---|
| Pan | Click+drag | Click+drag or tap then drag | Single-finger drag |
| Zoom | Scroll wheel | Two-finger drag / pinch | Pinch |
#### Additional Guidelines
- Esc during a pointer operation (dragging a file, drawing a shape) cancels it.
- Three and four finger gestures (touchpad and touchscreen) and drags from the top and bottom screen edges are reserved by the system; apps avoid them.
- Apps may use two-finger gestures and drags from the left and right screen edge.

### Keyboard (guidelines/keyboard)
#### Intro
- Keyboard interaction runs from text entry and shortcuts to the keyboard as the sole input device (vital for visually impaired and mobility-impaired people). Some people simply prefer it.
- Every action must be possible with the keyboard; drag-and-drop may need extra thought. Test by using the app with only a keyboard.
#### Shortcut Keys
- Use the standard GNOME shortcuts for functions the app supports (consistency, discoverability).
- Assign shortcuts to the most common actions, but not to everything.
- For non-standard shortcuts: try Ctrl plus a letter.
- Shift+Ctrl plus a letter is the pattern for shortcuts that reverse or extend another function (Ctrl+Z undo, Shift+Ctrl+Z redo).
- Be as mnemonic as possible (Ctrl+E for an edit action).
- Do not use Alt for shortcuts (conflicts with access keys).
- Super is reserved for system shortcuts; apps must not use it. Also avoid legacy system shortcuts.
- Do not assign awkward reaches; prefer shortcuts usable with one hand for common operations (also applies to access keys).
- Technical term for shortcut keys: accelerators.
#### Access Keys
- Access keys operate labelled controls by holding Alt plus a key; shown as an underlined letter in the label (displayed when Alt is held). As far as possible all labelled components should have one.
- Choose easy-to-remember keys: normally the first letter; for multi-word labels the first letter of another word; a letter with a better association if one exists ("x" in "Extra Large").
- Avoid "thin" letters (lowercase i, l) and letters with descenders (lowercase g, y) unless unavoidable; the underline is less clear.
- If keys are scarce, give them to the most frequently used controls first. If the first letter is taken, pick an easy consonant ("p" in "Replace"); assign vowels only when no consonants are left.
- Access keys are translated with their strings, so conflicts can appear in translations even if none exist in the source language.
- Technical term: mnemonics.
#### Keyboard Navigation
- Every part of the UI must be reachable and usable by keyboard, mainly with Tab, which moves through elements in sequence.
- Focus order follows the widget tree and is usually logical, but test that it is and that it visits every element.
- When possible play the alert sound when Tab fails to move focus (for example Left arrow at the first character of a text field, or a multiple selection attempted in a single-selection dialog).
- A control's label should immediately precede the control in focus order so the label's access key moves focus to or activates the control.
- Where possible, arrow keys move around the UI directionally.
#### Standard Navigation Keys
- These should work for most GNOME elements automatically; test them. Custom UI must support them.

| Keys | Function |
|---|---|
| Tab | Move keyboard focus to the next control |
| Shift+Tab | Move keyboard focus to the previous control |
| Ctrl+Tab | Move keyboard focus to the next control, when Tab has another function (primarily text entries) |
| Shift+Ctrl+Tab | Move keyboard focus to the previous control, when Tab has another function |
| Return | Activate the focused control or content item |
| Space | Toggle the state of a control |
| F10 | Open primary or secondary menu |
| Menu / Shift+F10 | Open context menu for focused location |
| Esc | Close the current container, if it is transient (menus, popovers, dialogs) |

### UI Icons (guidelines/ui-icons)
#### UI Icon Style
- UI icons use the "symbolic" style: simple, monochrome, good at small sizes. Drawn as 16×16px SVGs; usable at 16, 32×32px, 64×64px and 128×128px. Avoid other sizes (fuzzy rendering).
- All or part of an icon can be recoloured programmatically.
- Full-colour icons are mainly for app icons, and for UI icons shown large and meant as the focus (file and folder icons in a file manager).
#### Finding UI Icons
- GTK ships symbolic icons; the Icon Dev Kit adds more to copy/paste. Both are browsable in Icon Library. Reuse existing icons rather than creating your own.
#### When to Use UI Icons
- Identify a control with a label or an icon, not both, to avoid information overload. Exceptions where both can/should be used: sidebars and view switchers.
- Icons on buttons are often preferable to labels, but only if users will recognise the icon. Commonly recognised icons are few: search, menu, forward, back, share. When in doubt, use only icons that are frequent in other apps.
- Specialist domains may have their own recognised symbols.
- Some icons are only recognised as part of a set: stop is a square and needs play, pause, skip nearby; "remove" is a horizontal line and needs an "add" icon.
- If users will not recognise an icon, use a text label.
#### Symbolic Icon Creation
- Use the Symbolic Preview app to create a missing icon.
- Style: 16×16px nominal size including a margin; no perspective (simple orthogonal view); 2px strokes for main features, 1px strokes avoided where possible; defined in monochrome then recoloured.
- Pick a single property to communicate (for image actions: rotate, tag, align, not an image repeated in each icon).
- Align all shapes to the pixel grid.
- When a metaphor relies on negative space, make sure it works with colours inverted (a lens highlight works only if lighter than the lens). Figure: inversion example.

### UI Styling (guidelines/ui-styling)
#### Intro
- The visual style is called Adwaita, with light and dark options for all components and style options for individual widgets.
#### Light and Dark UI Styles
- Apps pick a default style, may offer a control to switch, and may follow the system-wide setting.
- Most apps should use the standard light style by default. Dark by default is recommended mainly for apps showing rich visual content such as images or video.
- Light-default apps are encouraged to follow the system style setting.
- Per-app style preferences mainly suit text editors and apps used for long periods, as control of contrast and brightness.
- A per-app preference should have three options: light, dark, follow system preference.
#### High Contrast Mode
- Test the app with the system high-contrast setting or GTK Inspector; it must render correctly.
#### Built-In Style Options
- Libadwaita has style options per element: the suggested and destructive styles recolour buttons to show function. Each pattern page lists its options.
#### Custom Styling
- Custom UI elements and customised widgets are possible, but keep custom styling to a minimum (less maintenance, fewer bugs, compatible with accessibility and internationalisation).
- Use existing style classes and colour variables as much as possible; they adjust for light, dark and high-contrast. Do not use them outside their intended uses.
#### Accessibility Considerations
- Do not use colour as the only means to distinguish information; add shape, position or text description.
- Avoid flashing or blinking elements (seizure risk).
- Test custom UI thoroughly, including the accessibility tests.

### Writing Style (guidelines/writing-style)
#### General Style
- UI text should be short and to the point (faster comprehension, less expansion in translation). Find the fewest words that convey the meaning, without losing it: a clear three-word label beats an ambiguous one-word label.
- Use a neutral perspective and tone. Avoid "you" and "my"; if ownership is needed, "your" is preferable to "my" ("Your Records").
#### Terminology
- Use words familiar to the app's users, not system terms (a medical app may say "chart" instead of "patient record").
- For UI parts, use standard GNOME terms such as "pointer" and "window".
#### Translations
- Text is written in US English then translated; it must translate easily.
- Do not build sentences from text across several controls.
- Avoid Latin abbreviations ("i.e.", "e.g."); screen readers cannot read them well; write "for example".
#### Capitalization
- Two styles: header capitalization and sentence capitalization.
#### Header Capitalization
- Use for headings (header bars, tab titles, view titles) and for short control labels that are not sentences: button labels, switch labels, menu items, tooltips.
- Capitalise the first letter of: all words of four or more letters; verbs of any length (Be, Are, Is, See, Add); nouns of any length; the first and last word; hyphenated words (Self-Test, Post-Install).
- Examples: "Create a Document", "Find and Replace", "Document Cannot Be Found".
#### Sentence Capitalization
- Use for labels that form sentences or run into other text: check boxes, radio buttons, sliders, text entry boxes, field labels, combobox labels; and for explanatory or body text in dialogs and notifications.
- Capitalise the first word and normal proper nouns. Examples: "The document cannot be found in this location", "Finding results for London".
#### Heading Style
- Headings are not complete sentences; omit auxiliary verbs (have, is) and articles (a, an, the): "Three Documents Updated", not "Three Documents Have Been Updated". They use header capitalization.
- An informal heading may be a regular sentence: include auxiliary verbs and articles, use sentence capitalization, keep a bold style. Examples: "File has changed on disk", "App is potentially unsafe".
#### Ellipses (…)
- End a label with an ellipsis when further input or confirmation is needed before the action runs: Save As…, Find…, Delete….
- No ellipsis on Properties or Preferences (the label names no action needing more input).
#### Periods (.)
- Text generally does not end with a period, including headings, descriptions and complete sentences.
- Use periods only to separate sentences in a paragraph or within longer multi-paragraph text.

### Typography (guidelines/typography)
#### General Guidelines
- Use the default system fonts. In GNOME the default is Adwaita Sans, a custom variant of Inter (by Rasmus Andersson).
- Do not place text over graphical backgrounds or textures (reduces contrast, hurts visually impaired users).
#### Variants, Sizes & Weights
- Use different weights and colours to distinguish kinds of information, but minimise the number of sizes and weights.
- Smaller or lighter text for less important information; heavier or darker text for important text.
- Avoid italic or oblique faces.
- Do not capitalise every letter (all caps).
- Do not hard-code font styles or sizes (accessibility). Use the standard font styles or relative font sizes.
#### Standard Font Styles
- The Typography app shows the styles and copies the CSS class names. Available in GTK 4, not GTK 3.

| Style name | CSS class | Guidance |
|---|---|---|
| Body | body | Default text style; control labels and descriptive UI text |
| Heading | heading | Standard UI headings, such as window titles and headings for groups of controls |
| Caption & Caption Heading | caption & caption-heading | Small styles for sub-text accompanying body text |
| Title | large-title | Largest style, infrequent; display headings in greeters or assistants; only with lots of white space |
| Title 1–4 | title-1–title-4 | Range of display heading styles, including placeholder and welcome graphics |
#### Take Advantage of Unicode

| Usage | Incorrect | Correct | Unicode to use |
|---|---|---|---|
| Quotation | "quote" | “quote” | U+201C Left double quotation mark, U+201D Right double quotation mark |
| Multiplication | 1024x768 | 1024×768 | U+00D7 Multiplication sign |
| Ellipsis | Introducing... | Introducing… | U+2026 Horizontal ellipsis |
| Apostrophe | The user's preferences | The user’s preferences | U+2019 Right single quotation mark |
| Bullet list | * One | • One | U+2022 Bullet |
| Ranges | June-July 1967 | June–July 1967 | U+2013 En dash |
| Units | 32GB | 32 GB | U+202F Narrow no-break space |

### Navigation (guidelines/navigation)
#### Intro
- Most apps break into several views or windows; navigation and containers patterns give the options; this page says how to combine them.
#### Window-Based Navigation
- Views are shown in one window (moving between views in place) or in secondary windows above it. Decide by: fitting content to an appropriately sized container; general guidelines such as avoiding stacked secondary windows; convention (preferences, about).
- Showing multiple views inside an existing window is generally preferable to new windows (smoother), particularly for content central to the app.
#### Simple Navigation
- Flat navigation: the view switcher holds a small number of equivalent pages in one window; each is equal in importance and reachable from every other. Sidebars are the flat pattern for too many pages for a view switcher. Flat patterns combine with others (view switchers in sidebar locations or secondary windows). Figure: flat structure.
- Hierarchical navigation: a parent view (grid of images, or a list) links to sub-views, which are secondary windows or views in the same window; moving between them is browsing. Suited to an "overview" such as a photo collection or a summary of settings. Figure: hierarchical structure.
#### Complex Navigation
- For varied content combine the types; one common pattern is flat top-level navigation with hierarchical navigation below, to browse categories of items. Figure: combined structure.
#### Guidelines
- Keep the amount of content per view easy to digest.
- Each view has a clear focus or subject.
- Do not combine navigation types in non-standard ways.
- Avoid deeply nested hierarchies; as a rule only one level of depth.
- Support the standard keyboard shortcuts for navigation.

### Scaling & Adaptiveness (guidelines/adaptive)
#### Intro
- GNOME supports desktops, laptops, convertibles and phones; desktop windows vary in size and can be tiled, so apps must look and work at a range of sizes.
#### Adaptive Design
- Adaptive apps scale from phone or split-screen widths to very large desktop sizes with the same functionality.
- Follow GNOME conventions for app structure and progressive disclosure. Windows split into many small panes or panels are hard to make adaptive.
- Design from the most constrained environment (smallest screen, most limited input) upward.
- Use established patterns and widgets (view switchers); they are designed with adaptiveness in mind.
- Use list patterns for content; they scale to very narrow and very wide widths.
- Container width should always feel right without manual resizing; sidebars never look excessively wide or narrow relative to the main area.
- Breakpoints switch layouts by available space (a utility pane becomes a bottom panel when narrow; controls move to a toolbar shown only at narrow widths).
- Resizing must be smooth and glitch-free: widgets do not jump or disappear without an animation.
- Hardware capabilities vary from the form factor's usual: large screens can be touch; small screens can have physical keyboards.
#### Small Size Handling
- The smallest recommended desktop display size is 1024×600px; all apps support it. Phone-appropriate apps scale down to 360×294px.
#### Large Size Handling
- Large windows cause: related controls far apart, uncomfortably long text lines, lost visual structure such as grids.
- Place content in containers with a maximum width, visible (lists) or invisible (a restraining frame).
#### Technical Reference
- Points to Libadwaita: Adaptive Layouts.

### Accessibility (guidelines/accessibility)
#### General Guidelines
- Accessibility guidance runs through the HIG; the keyboard, pointer and UI styling pages are especially relevant. Good design and accessibility reinforce each other.
#### Accessible Names
- All interface elements need descriptive accessible names; they are what screen readers read aloud.
- GTK supplies defaults for many elements; override with more helpful or app-specific descriptions where possible.
- Names should be short and descriptive.
#### Testing for Accessibility
- High-contrast mode (GTK Inspector or the Accessibility settings): every part of the UI renders correctly in the high-contrast style.
- Large text mode (Accessibility settings): does the UI look right, can all labels be read?
- Keyboard navigation: use the app with only the keyboard; reach and operate every part; follow the keyboard guidelines.
- Screen reader (Accessibility settings): is each element read aloud, are names accurate, can you turn the display off and still use the app?
- On-screen keyboard: can every text entry be used with it?

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| gnc-01-01 | App names: one or two simple nouns, related to the domain, under 15 characters, easy to pronounce. | adopt | | writing |
| gnc-01-02 | App names use header capitalization; avoid trademarks, a "G" prefix, acronyms, puns, odd punctuation, made-up words. | adapt | Keep as naming advice for an app in this system; capitalisation follows the system's one-case-per-element rule in writing | writing |
| gnc-01-03 | Choose a name by brainstorming, shortlisting (about 20 to 5), checking availability, then picking. | leave | outside the desktop-only scope: a naming process, not interface design | - |
| gnc-01-04 | Each app has its own unique icon; never reuse another app's icon as identity. | adopt | | icons |
| gnc-01-05 | App icon metaphor: a related physical object, domain symbol or stylised UI; no mascots or style-dependent logos. | adopt | | icons |
| gnc-01-06 | App icon drawn in a 128×128px area without filling it, on a shared baseline, no extreme aspect ratios. | adapt | Use the system's app icon size tokens; keep a common baseline and equal visual weight | icons |
| gnc-01-07 | App icon shows depth with a darker "front" profile no taller than 4 nominal pixels. | adapt | Keep the intent (icons are not flat); take depth from the system's elevation and icon tokens rather than a drawn front profile | icons, elevation |
| gnc-01-08 | App icons: flat colours on straight surfaces, gradients only on curves, shadows avoided, light from straight above, none drawn outside the silhouette. | adapt | Flat fills from colour tokens; no drop shadows on icons; depth from the elevation token only | icons, elevation |
| gnc-01-09 | App icon detail suits 128px definition, 64px typical view and 32px minimum; use a 2px grid. | adapt | Grid and sizes set by the icon tokens; test at the smallest size the system draws | icons |
| gnc-01-10 | Each app also has a symbolic (monochrome) icon with the same metaphor. | adopt | | icons |
| gnc-01-11 | A nightly or beta build gets a distinct icon variant. | leave | outside the desktop-only scope: build-channel packaging, not a UI rule | - |
| gnc-01-12 | Interfaces work with the full range of pointing devices; say so when a specialist device is required. | adopt | | interaction |
| gnc-01-13 | Design for low pointer accuracy; click targets large enough for different devices and abilities. | adopt | | interaction, accessibility |
| gnc-01-14 | Do not rely on controls that exist only on some pointing devices. | adopt | | interaction |
| gnc-01-15 | Avoid double-click and chording as the only way to do something. | adopt | | interaction, accessibility |
| gnc-01-16 | Do not name input devices in UI text ("move the mouse"). | adopt | | writing, interaction |
| gnc-01-17 | Do not rely on hover to reveal actions or essential information. | adopt | | interaction, accessibility |
| gnc-01-18 | Every pointer action is also possible by keyboard, and every action by keyboard. | adopt | | interaction, accessibility |
| gnc-01-19 | Primary action activates, opens or selects; secondary action shows a context menu. | adopt | | interaction, menu |
| gnc-01-20 | Secondary action offers no alternative actions such as delete; shows a menu only when relevant items exist; keyboard reachable. | adopt | | interaction, menu |
| gnc-01-21 | Do not use the middle mouse button. | adopt | | interaction |
| gnc-01-22 | Scroll with wheel, two-finger drag or one-finger drag; zoom with Ctrl+wheel or pinch. | adapt | Wheel scroll and Ctrl+wheel zoom for a 1440px page; touchpad and touchscreen rows left | interaction |
| gnc-01-23 | Panning views: click+drag pans and wheel zooms (touchpad: click+drag or tap then drag, two-finger drag or pinch). | adapt | Click+drag pan, wheel zoom for charts and images; touch rows left | interaction, chart, images |
| gnc-01-24 | Touchscreen single-finger drag and pinch behaviours. | leave | outside the desktop-only scope: touchscreen gestures | - |
| gnc-01-25 | Esc cancels a pointer operation in progress (drag and drop, drawing). | adopt | | interaction |
| gnc-01-26 | Avoid three and four finger gestures and top and bottom screen-edge drags (system reserved); left and right edge drags allowed. | leave | outside the desktop-only scope: operating-system gestures on touchpads and touchscreens | - |
| gnc-01-27 | Use the standard shortcuts for supported functions; give shortcuts to common actions, not to everything. | adopt | | interaction, menu |
| gnc-01-28 | Non-standard shortcuts: Ctrl plus a letter; Shift+Ctrl plus a letter reverses or extends another function. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: Command is the primary modifier and Shift+Command reverses; show the Ctrl form as the GNOME alternative | interaction, menu |
| gnc-01-29 | Shortcuts are mnemonic (Ctrl+E for edit). | adopt | | interaction |
| gnc-01-30 | Do not use Alt for shortcuts (access-key conflict) or Super (system reserved). | adopt | | interaction |
| gnc-01-31 | No awkward reaches; common shortcuts usable with one hand. | adopt | | interaction, accessibility |
| gnc-01-32 | Access keys: Alt plus an underlined letter on labelled controls, shown when Alt is held. | adapt | Access keys are not in Apple's guidelines; underline the letter only if the page offers them, with a token-based underline | interaction, menu |
| gnc-01-33 | Choose access keys: first letter, first letter of another word, or the better association; avoid thin letters and descenders; frequent controls first; consonants before vowels. | adapt | Same as gnc-01-32; rules apply only where access keys exist | interaction |
| gnc-01-34 | Access keys are translated with their strings and can collide in translations. | leave | outside the desktop-only scope: localisation workflow | - |
| gnc-01-35 | Every part of the UI reachable by Tab in a logical focus order; test the order. | adopt | | interaction, accessibility |
| gnc-01-36 | Play the alert sound when Tab or an arrow fails to move focus. | leave | outside the desktop-only scope: system sound is operating-system plumbing | - |
| gnc-01-37 | A control's label immediately precedes it in focus order. | adopt | | form, accessibility |
| gnc-01-38 | Arrow keys move around the UI directionally where possible. | adopt | | interaction |
| gnc-01-39 | Standard navigation keys: Tab, Shift+Tab, Ctrl+Tab, Shift+Ctrl+Tab, Return, Space, F10, Menu or Shift+F10, Esc (table above). | adapt | Tab, Shift+Tab, Return, Space and Esc taken as is; F10 menu and Ctrl+Tab escape follow Apple's keyboard guidance where it differs | interaction, menu |
| gnc-01-40 | Esc closes a transient container (menu, popover, dialog). | adopt | | interaction, popover-dialog |
| gnc-01-41 | UI icons are monochrome symbolic at 16×16px, used at 16, 32, 64 and 128px only. | adapt | Monochrome icons from the sprite at the system's icon sizes; no off-grid sizes | icons |
| gnc-01-42 | Full-colour icons only for app icons and large focal UI icons such as file and folder icons. | adopt | | icons |
| gnc-01-43 | Reuse existing icons rather than creating new ones. | adopt | | icons |
| gnc-01-44 | Identify a control with an icon or a label, not both; exceptions in sidebars and view switchers. | adapt | Icon or label alone in dense toolbars; icon plus label in nav items and where meaning needs both | icons, button, nav-item |
| gnc-01-45 | Use an icon on a button only if users recognise it (search, menu, forward, back, share); otherwise a text label. | adopt | | icons, button |
| gnc-01-46 | Icons recognised only in sets (stop with play and pause; remove with add) need the set present. | adopt | | icons |
| gnc-01-47 | Draw new symbolic icons at 16×16px with margin, orthogonal, 2px strokes, no 1px strokes, monochrome then recoloured. | adapt | Match the sprite's stroke and grid tokens | icons |
| gnc-01-48 | Symbolic icon metaphor shows one property; shapes on the pixel grid; negative-space metaphors work inverted. | adopt | | icons |
| gnc-01-49 | Light default style for most apps; dark default for rich visual content; follow the system setting. | leave | dark theme only: this system is light only at 1440px; the dark-default and follow-system options are not drawn | - |
| gnc-01-50 | Per-app style preference offers light, dark and follow system. | leave | dark theme only: no dark theme in this system | - |
| gnc-01-51 | Test with high-contrast mode. | adapt | Check the pages against a contrast token pair; the operating system's high-contrast mode is not drawn | accessibility, colour |
| gnc-01-52 | Suggested and destructive button styles recolour buttons by function. | adopt | | button |
| gnc-01-53 | Keep custom styling minimal; reuse existing style classes and colour variables. | adopt | | overview |
| gnc-01-54 | Never use colour as the only way to distinguish information; add shape, position or text. | adopt | | accessibility, colour, status-label |
| gnc-01-55 | Avoid flashing or blinking elements. | adopt | | motion, accessibility |
| gnc-01-56 | UI text short and to the point; fewest words without losing meaning. | adopt | | writing |
| gnc-01-57 | Neutral tone; avoid "you" and "my"; use "your" if ownership is needed. | adopt | | writing |
| gnc-01-58 | Use the user's terms, not system terms; use standard GNOME terms for UI parts. | adopt | | writing |
| gnc-01-59 | Do not build sentences across several controls. | adopt | | writing, form |
| gnc-01-60 | Avoid "i.e." and "e.g."; write "for example". | adopt | | writing |
| gnc-01-61 | Header capitalization for headings, tab and view titles and short control labels (buttons, switches, menu items, tooltips); rules: words of 4+ letters, verbs, nouns, first and last, hyphenated. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: menu items and buttons in Apple's desktop guides use title-style capitalisation; the guide fixes one case per element type | writing, text-styles |
| gnc-01-62 | Sentence capitalization for check boxes, radio buttons, sliders, text fields, field labels, combobox labels and body text. | adopt | | writing, checkbox-radio, text-field |
| gnc-01-63 | Headings are not sentences: drop auxiliary verbs and articles ("Three Documents Updated"). | adopt | | writing, text-styles |
| gnc-01-64 | An informal heading may be a bold sentence in sentence case ("File has changed on disk"). | adopt | | writing |
| gnc-01-65 | An ellipsis ends a label when more input or confirmation is needed (Save As…); none on Properties or Preferences. | adopt | | writing, menu |
| gnc-01-66 | Text does not end with a period, except to separate sentences or in multi-paragraph text. | adopt | | writing |
| gnc-01-67 | Use the system font; Adwaita Sans (a variant of Inter) is GNOME's default. | adapt | Use the system's own font token instead of Adwaita Sans | typography |
| gnc-01-68 | No text over graphical backgrounds or textures. | adopt | | typography, accessibility |
| gnc-01-69 | Distinguish information with weight and colour, but keep sizes and weights few; lighter for less important, heavier for important. | adopt | | typography, text-styles |
| gnc-01-70 | Avoid italic and oblique faces. | adopt | | typography |
| gnc-01-71 | Never set text in all capitals. | adopt | | typography, text-styles |
| gnc-01-72 | Do not hard-code font styles or sizes; use standard styles or relative sizes. | adapt | Sizes only through type tokens (rem), never literal pixel values in components | typography, text-styles |
| gnc-01-73 | Standard styles: body, heading, caption and caption-heading, large-title, title-1 to title-4. | adapt | Map to the system's text style tokens; names differ | text-styles |
| gnc-01-74 | Use typographic characters: curly quotes, ×, …, ’, •, en dash for ranges, narrow no-break space before units. | adopt | | writing, typography |
| gnc-01-75 | Prefer showing several views in one window over new windows; avoid stacking secondary windows; follow convention for preferences and about. | adopt | | interaction, popover-dialog, app-shell |
| gnc-01-76 | Flat navigation: view switcher for few equal pages; sidebar when there are too many for a view switcher. | adopt | | tabs, nav-bar, nav-item |
| gnc-01-77 | Hierarchical navigation: a parent overview (grid or list) links to sub-views, reached by browsing. | adopt | | nav-bar, page-header |
| gnc-01-78 | Complex navigation: flat top level with hierarchical navigation below. | adopt | | nav-bar, app-shell |
| gnc-01-79 | Keep views digestible, each with a clear focus; do not mix navigation types in non-standard ways. | adopt | | layout, app-shell |
| gnc-01-80 | Avoid deep hierarchies; usually one level. | adopt | | nav-bar |
| gnc-01-81 | Support the standard navigation shortcuts. | adopt | | interaction |
| gnc-01-82 | Adaptive design: scale from phone widths to very large desktop sizes with the same functionality. | leave | outside the desktop-only scope: the guide draws only at 1440px | - |
| gnc-01-83 | Avoid windows split into many small panes or panels (hard to adapt). | adopt | | layout, app-shell |
| gnc-01-84 | Design from the most constrained environment upward. | leave | outside the desktop-only scope: small-screen-first workflow | - |
| gnc-01-85 | Use list patterns because they scale to narrow and wide widths. | adopt | | data-table, layout |
| gnc-01-86 | Container width always feels right; sidebars never excessively wide or narrow relative to the main area. | adopt | | layout, app-shell |
| gnc-01-87 | Breakpoints swap layouts (utility pane to bottom panel, toolbar controls at narrow widths). | leave | outside the desktop-only scope: widths other than 1440 | - |
| gnc-01-88 | Resizing is smooth; widgets do not jump or vanish without animation. | leave | outside the desktop-only scope: live window resizing, not drawn at 1440 | - |
| gnc-01-89 | Hardware capabilities vary from the form factor's norm (touch on large screens, keyboards on small). | leave | outside the desktop-only scope: device capability assumptions | - |
| gnc-01-90 | Smallest supported desktop display 1024×600px; phone apps scale to 360×294px. | leave | outside the desktop-only scope: widths other than 1440 | - |
| gnc-01-91 | Put content in containers with a maximum width to keep controls close, lines readable, grids intact. | adopt | | layout, reading-page |
| gnc-01-92 | Every element has a short, descriptive accessible name; override defaults with better ones. | adopt | | accessibility |
| gnc-01-93 | Test with high-contrast, large text, keyboard only, screen reader and on-screen keyboard. | adapt | Test keyboard only, screen reader and large text on the pages; on-screen keyboard and operating-system high contrast are not drawn | accessibility |

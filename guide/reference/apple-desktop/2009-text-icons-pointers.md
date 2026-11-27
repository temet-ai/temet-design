---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Apple Human Interface Guidelines (2009): Text, Icons and Pointers"
document: "Apple Human Interface Guidelines (2009)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf
pdf_pages: "129-164"
printed_pages: "129-164"
chapters: [Text, Icons, Pointers]
read: in full
guide_pages: [writing, text-styles, typography, popover-dialog, tooltip, data-table, form, chart, layout, button, menu, checkbox-radio, icons, images, colour, top-bar, status-label, progress, text-field, interaction, link, motion]
---

# Apple Human Interface Guidelines (2009): Text, Icons and Pointers

## Chapter structure

Chapter 10, Text (printed 129-138): Fonts (the system font roles with face and size, Table 10-1 of Carbon and Cocoa
constants); Style (reference works; spaces between sentences; the ellipsis; the colon, with Figures 10-1 to 10-8 of
right and wrong placements; labels for interface elements; capitalization, with Table 10-2 of examples; contractions;
abbreviations and acronyms; developer terms and user terms, Table 10-3).

Chapter 11, Icons (printed 139-160): genres and families; application icons (user application, viewer and player,
utility); document icons; toolbar icons; plug-in, hardware and removable-media icons; perspectives and materials;
creating icons (tips, a six-step process, 10.5 icons and Cover Flow, scaling); designing toolbar icons (icon buttons,
capsule-style and rectangular-style controls); system-provided images (Tables 11-1 to 11-6 and a drag image). Figures
are example icons, with one "Don't do this / Do this" pair for badges.

Chapter 12, Pointers (printed 161-163, 164 blank): hot spot and hot zone; Table 12-1 of standard pointers with their
uses and API names; the spinning wait cursor; designing your own pointers.

## Rules

### Text

Intro: text is everywhere (button names, pop-up labels, dialog messages, help). The team should include a skilled
writer who reviews all onscreen text and the documentation, using the Apple Publications Style Guide.

#### Fonts

Use the system-defined font constants, not a named font and size, so the app follows OS changes.

| Role | Face and size | Used for |
|---|---|---|
| System font | Lucida Grande Regular 13 pt | Menus, dialogs, full-size controls |
| Emphasized system font | Lucida Grande Bold 13 pt | Sparingly; alert message text |
| Small system font | Lucida Grande Regular 11 pt | Alert informative text; list column headings; help tags; small controls; extra information about settings |
| Emphasized small system font | Lucida Grande Bold 11 pt | Sparingly; title of a group of settings without a group box; brief informative text below a text field |
| Mini system font | Lucida Grande Regular 9 pt | Mini controls; panel labels and text |
| Emphasized mini system font | Lucida Grande Bold 9 pt | When emphasized small is too large |
| Application font | Lucida Grande Regular 13 pt | Default for user-created text documents |
| Label font | Lucida Grande Regular 10 pt | Toolbar button labels; tick marks on full-size sliders; rarely needed |
| View font | Lucida Grande Regular 12 pt | Default for text in lists and tables |

- Lucida Grande has monospaced digits and proportional letters.
- All user-visible text is anti-aliased (automatic with system fonts).
- Table 10-1 lists the Carbon constants and NSFont methods (programming detail).

#### Style

- Consult the Apple Publications Style Guide; otherwise The American Heritage Dictionary (spelling wins), The Chicago
  Manual of Style (usage wins) and Words Into Type.
- One space between sentences; check longer help, alert and dialog text for double spaces.

**Ellipsis.** In a button or menu item name, an ellipsis means more information is needed before the action, normally
in a window or dialog. Use it when the action:
- requires specific input (Open, Find, Print, Save As: "Find what?");
- is performed in a separate window or dialog (Preferences, Customize Toolbar, Send Feedback);
- always shows an alert warning of a dangerous outcome with an alternative (Restart, Shut Down, Log Out). Before adding
  such a command, ask whether approval is needed every time; too many alerts dilute them.

Don't use it when the action:
- needs no input (New, Save, Copy);
- is completed by opening a panel (Get Info, About This Application, Show Inspector);
- only sometimes shows an alert (Quit, Close).

- An ellipsis also shows truncated text. Truncate a long name in a menu or list in the middle, keeping the beginning
  and the end, which are most likely unique.
- Type the ellipsis character (Option-;), not three periods: assistive apps read it correctly and it is spaced
  correctly.

**Colon.** Use a colon in text that introduces and gives context to controls.
- Not in text inside a control (push button names, command pop-down titles), menu items (unless user-created), menu
  titles, tabs and segmented controls, list column headings.
- The colon is not a path separator in Mac OS X; show raw paths with "/". Never show a path in a window title.
- Group boxes, separators with titles, tabs or segments can show the relation instead. No colon in a group box title
  or in text on a separator's line.
- Use a colon in introductory text before a control on the same line, before the first of a vertical or horizontal list
  of controls, and above a control.
- A checkbox or radio label that also introduces a second control ends in a colon; disable the second control while
  the first is off. A checkbox or radio label that introduces nothing has no colon.
- In a sentence completed by a control's value, a colon is recommended; when a substantial part of the sentence follows
  the control, it is optional. Judge whether the colon breaks the sentence awkwardly.

**Labels.** Easy to understand, no jargon, as specific as possible for choices (radio buttons, checkboxes, push
buttons). Be concise but don't trade clarity for space. Don't repeat context the label already has (no "File" in the
Save dialog's Format pop-up; no "Edit" in Edit menu items). Items that open a dialog end with an ellipsis; the dialog's
title is the same as the command or button, without the ellipsis.

**Capitalization.** Every label is title style or sentence style.
- Title style: capitalize every word except articles (a, an, the), coordinating conjunctions (and, or) and
  prepositions of four or fewer letters, unless part of a verb phrase ("Starting Up the Computer"). Always capitalize
  the first and last word.
- Sentence style: first word and proper nouns only. Use periods in dialogs only after complete sentences.

| Element | Style | Examples |
|---|---|---|
| Menu titles | Title | Highlight Color, Number of Recent Items, Location, Refresh Rate |
| Menu items | Title | Save as Draft, Save As…, Log Out, Make Alias, Go To…, Go to Page…, Outgoing Mail |
| Push buttons | Title | Add to Favorites, Don't Save, Set Up Printers, Restore Defaults, Set Key Repeat |
| Labels that are not sentences (group box, list headings) | Title | Mouse Speed, Total Connection Time, Account Type |
| Options that are not strictly labels (radio, checkbox text) | Sentence | Enable polling for remote mail; Cache DNS information every ___ minutes; Show displays in menu bar; Maximum number of downloads |
| Dialog messages | Sentence | Are you sure you want to quit? |

**Contractions.** Allowed when space is short if the contracted words aren't critical (Don't Allow Printing). Avoid
one that changes the significant word ("contains"/"does not contain"), noun-verb contractions ("Apple's going to") and
uncommon ones ("it'll", "should've").

**Abbreviations and acronyms.** Judge by the audience and its mental model. Use ones users know (CD for everyone; CMYK
for colour professionals), and ones better known than the spelled-out phrase (Cc, DVD). Define unfamiliar ones at
first use in help, and make help searchable.

**Developer and user terms.** No jargon or programming terms. Table 10-3:

| Developer term | User term |
|---|---|
| Data browser | Scrolling list or multicolumn list |
| Dirty document | Document with unsaved changes |
| Focus ring | Highlighted area; area ready to accept user input |
| User-visible text | Onscreen text |
| Mouse-up event | Mouse click |
| Reboot | Restart |
| String length | Number of characters |

### Icons

Intro: Aqua icons are photo-illustrative, up to 512 x 512 px, anti-aliased, with alpha and translucency. Application
icons must scale well in the Dock, Finder, Quick Look and alerts.

#### Icon Genres and Families

- Genres tell users what an app does before they open it: user applications colourful and inviting, utilities more
  serious.
- A family carries a cue from the app icon into its associated files (iTunes app, device and playlist icons).

#### Application Icons

- User application icons are vibrant, inviting and show the app's purpose at once (TextEdit).
- A media app shows the media; add a tool if it tells the task (Preview's magnifier), closely related to the base
  object. Omit the tool if it is not needed (Stickies).
- "Greeked" text in an icon is real text made unreadable by shrinking or layering, not wavy lines.
- User application icons sit on a desk, with slightly diminishing perspective (wider at the bottom).
- Viewer, player and accessory icons (Calculator, QuickTime Player) show a simplified, idealised object, not a
  screenshot, straight-on.
- Utility icons are desaturated, mostly grey, colour only where needed; one object; straight-on, as on a shelf.

#### Document Icons

- A page with the top-right corner folded; show which app it belongs to (the app's media, not its tool).
- Shown hovering on the desktop with the shadow behind.
- A badge is integrated into the document shape, not placed over it breaking the outline (Figure 11-10).

#### Toolbar Icons

Less detail than other icons: small, streamlined, sketch-like, simple shapes, constrained shading (Keynote).

#### Plug-ins, Hardware and Removable Media

Plug-ins look like stackable components (app identifier left, plug-in image right). Hardware icons show devices as on
a desk, with a region for a connection symbol (FireWire, USB). Removable media are straight-on.

#### Icon Perspectives and Materials

- One light source from directly above for all interface elements; perspective set by an imaginary camera.
- Applications on a desk; utilities on a shelf with a wall behind; three-dimensional objects on a shelf, shadow below;
  toolbar icons straight-on, shadow below.
- Objects look made of real materials (plastic, glass, paper, metal), with weight and feel.
- Use transparency only when convincing and meaningful (no transparent sneaker).

#### Creating Icons

Tips (also for other graphics):
- Have a professional graphic designer make them.
- Perspective and shadows matter most; single light source from above.
- Universal imagery; not a secondary aspect (a stamp, not a rural mailbox, for mail).
- Simplicity: one object, starting from a basic shape.
- Colour only to tell the story; smooth gradients over sharp colour changes.
- No Aqua interface elements in icons; no replicas of Apple hardware; don't reuse system icons for other meanings.

Files: a 128 x 128 image, a 512 x 512 image (10.5 and later), a mask defining the clickable region; hints at 32 x 32 and
16 x 16 for Finder. An icon that never changes size (on a bevel button) needs only its actual size.

Process: 1 sketch on paper; 2 make a software illustration (not a photograph); 3 add detail and colour, checking each
addition adds usability, not clutter; 4 add shadows, light above and slightly in front, icon resting on a surface;
5 refine in an image editor and make the mask; 6 convert to .icns with Icon Composer.

10.5 and later: draw the 512 version as its own resource, not an enlarged 128 (no thick strokes, not "vectorized"):
richer texture, more detail, more realism. Cover Flow shows icons on black above a reflective surface: make drop shadows
fully black; give dark or black-edged icons a slight inner glow; avoid high alpha in important parts, especially the
lower half, which may be clipped.

Scaling: sizes 512, 128, 32 and 16 px. Make the master a multiple of them (1024 x 1024) on an 8 px grid (one block per
pixel at 128), or a 2 px grid for more precision. Redraw 32 and 16 if scaling fails, on a 32 px and 64 px grid of the
1024 master.

#### Designing Toolbar Icons

- Purpose: easy access to frequent commands with small, unambiguous, memorable images. Styles: icon buttons,
  simplified icons in capsule-style controls, streamlined icons in rectangular-style controls, or system images.
- A toolbar may use system icons from elsewhere (Colors, iDisk) only with their meaning kept. Never use a system alert
  icon (the yellow caution) in a toolbar.
- Each item represents one unique object or action directly tied to its command; familiar metaphors from the user's
  mental model (iTunes rewind, play, fast forward).
- Make each icon distinct (shape, colour, image) while the set harmonises in perspective, colour, size and visual
  weight.
- Icon buttons: 32 x 32 px recommended; straight-on, on a shelf. A well-known icon from elsewhere keeps its look and
  perspective; don't redesign it.
- Capsule-style controls: only enough detail to be unambiguous; straight-on, minimal shadow; contrast with the control;
  bright, clear colours; visually centred (not necessarily mathematically).
- Rectangular-style controls: streamlined black images that convey meaning through outline and contour, not inner
  detail; sharp outline; straight-on; full black and a few greys; anti-aliased; visually centred; no more than
  19 x 19 px at regular size. Use the system template images as a guide.

#### System-Provided Images

- Benefits: less work, automatic updates, known meanings. Use each only for its documented meaning; a repurposed image
  confuses users and breaks when Apple redraws it (a "go forward" image used for "play"). If none fits, design your
  own rather than misuse one.
- Template images for rectangular-style controls (Table 11-1): Quick Look, Bluetooth, iChat Theater, slide show,
  Action pop-up menu, create smart item, icon view, list view, column view, Cover Flow, path, unlock (shown when
  locked), lock (shown when unlocked), go right or forward, go left or back, add an item, remove an item, enter full
  screen, exit full screen, stop progress, refresh. They need the control's bounding box.
- Free-standing images for borderless buttons (Table 11-2): invalid data on the left (zip code in a phone field),
  reveal contents or details, follow link in a new window, stop progress (one per download row in Safari's Downloads),
  refresh.
- Toolbar item images: system entities (Table 11-3: Bonjour, Dot Mac, this computer, burnable folder, smart folder,
  network); a plus badge turns an entity into an action. Preferences categories (Table 11-4: Advanced, General, User
  accounts). Standard toolbar items (Table 11-5: show or hide information, Fonts window, Colors window).
- Privileges (Table 11-6: user, user group, everyone): use them instead of Unix strings like rwxr-xrw-. Similar looks
  (user group versus user accounts) don't mean similar meaning.
- Multiple-documents drag image, for dragging several items.
- Constant names (NSImageName...) are programming detail.

### Pointers

- Use standard pointers only for their intended purpose.
- Each pointer has a hot spot (arrow tip, crosshair centre), which should be intuitive; screen objects have a hot zone
  the hot spot must be inside for a click to count.

Table 12-1 (API names omitted):

| Pointer | Use |
|---|---|
| Arrow | Menu bar, desktop, scroll bar, resize control, title bar, close, zoom and minimize buttons, other controls |
| Contextual menu | The item has a contextual menu; shown while Control is held over it |
| Alias | The drop will create an alias; the original is not moved |
| Poof | The dragged proxy object will go away on release, without deleting the original; proxies only |
| Copy | The drop will create a copy; the original is not moved |
| Not allowed | Invalid drag destination |
| I-beam | Selecting and inserting text |
| Crosshair | Precise rectangular selection, especially for graphics |
| Pointing hand | URL links |
| Open hand | The item can be manipulated within its containing view |
| Closed hand | Pushing, sliding or adjusting an object within its view |
| Move left / Move right | Moving or resizing an object, usually a splitter, in that direction only |
| Move left or right | Moving or resizing a splitter left or right |
| Move up / Move down | Moving or resizing a splitter in that direction only |
| Move up or down | Moving or resizing a pane splitter up or down |

- The spinning wait cursor appears automatically when an app doesn't respond for about 2 to 4 seconds. Avoid causing
  it (Spin Control finds the code).
- Custom pointers: 32-bit RGBA up to 64 x 64 px; larger as a window that tracks the pointer. Ask first whether a new
  pointer adds value. Show where the hot spot is; work on hardware without video acceleration; if you customise a
  standard pointer, also make its relatives (copy, move, alias, poof). Use NSCursor.

## What still holds

- Use the platform's type roles, not hard-coded faces and sizes; each size has a job (body, small, label, table).
- Text in tables one step smaller than body text, column headings and help tags smaller again.
- The ellipsis rules: needs input or opens a dialog, yes; completes at once, opens a panel or only sometimes warns, no.
  Use the real character, and truncate in the middle.
- The colon introduces controls and never sits inside a control, a tab, a menu item or a column heading.
- Labels are specific, short, free of jargon and don't repeat context; a dialog's title repeats the command that opened
  it.
- Contractions, abbreviations and user terms (Table 10-3) still hold.
- Icons: simple, universal imagery, one object, distinct yet harmonised in a set, used only for their meaning; never a
  system warning icon as a toolbar icon.
- Pointers: the standard shapes with their meanings, the pointing hand only for links, hot spots where users expect.
- Not taken: Lucida Grande, title-style capitalization (this system writes sentence case), photo-illustrative icons with
  perspective, lighting, materials and Cover Flow, document-page folds, the NSImage template set, and the spinning wait
  cursor.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2009-text-icons-pointers-01 | A skilled writer reviews all onscreen text against a style guide | adapt | The Writing page is the style guide; the prose review checks every guide page | writing |
| 2009-text-icons-pointers-02 | Use system font constants, not a named face and size | adapt | Components use text-style tokens only, never raw font sizes | text-styles, typography |
| 2009-text-icons-pointers-03 | Lucida Grande as the interface face | leave | superseded by the current HIG: reference/apple-foundations/typography.md; this system uses Archivo, IBM Plex Mono and Big Shoulders Display | typography |
| 2009-text-icons-pointers-04 | System font 13 pt for menus, dialogs and full-size controls | adapt | Body and control label style 13 px at 1440 (macOS default per typography-01) | text-styles, typography |
| 2009-text-icons-pointers-05 | Emphasized system font, sparingly, for alert message text | adapt | Alert dialog title in the subsection style (semibold), not body bold | text-styles, popover-dialog |
| 2009-text-icons-pointers-06 | Small 11 pt for alert informative text, column headings, help tags, small controls, setting notes | adapt | Caption style for helper text, tooltips and small controls; column headings use the label style | text-styles, tooltip, data-table |
| 2009-text-icons-pointers-07 | Emphasized small 11 pt to title an unboxed group of settings or brief text below a field | adapt | Group titles in the label style at 600 weight, sentence case, no tracked capitals | text-styles, form |
| 2009-text-icons-pointers-08 | Mini 9 pt for mini controls and panel text | leave | superseded by the current HIG: reference/apple-foundations/typography.md; minimum size is 10 px | typography |
| 2009-text-icons-pointers-09 | Emphasized mini 9 pt bold | leave | superseded by the current HIG: reference/apple-foundations/typography.md; below the 10 px minimum | typography |
| 2009-text-icons-pointers-10 | Application font 13 pt as the default for user-created text | adapt | User content in the reading style; editors default to body | text-styles |
| 2009-text-icons-pointers-11 | Label font 10 pt for toolbar labels and slider ticks, rarely | adapt | Chart tick labels and dense toolbar labels use the caption style, never below 10 px | text-styles, chart |
| 2009-text-icons-pointers-12 | View font 12 pt as the default for lists and tables | adapt | Table text one step below body in compact density, body in comfortable density | data-table, layout |
| 2009-text-icons-pointers-13 | Monospaced digits with proportional letters | adapt | Tabular figures (`font-variant-numeric: tabular-nums`) in tables and numbers | typography |
| 2009-text-icons-pointers-14 | All text anti-aliased | adopt | Default rendering; no `-webkit-font-smoothing: none` | typography |
| 2009-text-icons-pointers-15 | Reference works for usage and spelling (Chicago, American Heritage) | adapt | The Writing page states the rules itself; no external style books | writing |
| 2009-text-icons-pointers-16 | One space between sentences | adopt | | writing |
| 2009-text-icons-pointers-17 | Ellipsis on a command that needs input or opens a window or dialog | adopt | | writing, button, menu |
| 2009-text-icons-pointers-18 | Ellipsis on a command that always warns of danger with an alternative | adopt | | writing, menu |
| 2009-text-icons-pointers-19 | Ask whether a confirmation is needed every time; too many alerts dilute them | adopt | Prefer undo over confirmation | popover-dialog, writing |
| 2009-text-icons-pointers-20 | No ellipsis when no input is needed, when a panel opens, or when a warning shows only sometimes | adopt | | writing, menu |
| 2009-text-icons-pointers-21 | Truncate long names in the middle, keeping start and end | adopt | Middle truncation for file names and paths; end truncation elsewhere with a tooltip of the full text | writing, data-table |
| 2009-text-icons-pointers-22 | Use the ellipsis character, not three periods | adopt | "…" (U+2026) | writing |
| 2009-text-icons-pointers-23 | A colon in text that introduces controls | adapt | Field labels sit above or beside fields without a colon; a colon only in a sentence that a control completes | form, writing |
| 2009-text-icons-pointers-24 | No colon inside a control, menu item or title, tab, segment or column heading | adopt | | writing |
| 2009-text-icons-pointers-25 | Show raw paths with "/"; never a path in a window title | adopt | | writing |
| 2009-text-icons-pointers-26 | Group boxes, titled separators or tabs can replace the colon; no colon in their titles | adopt | Section titles in forms have no colon | form, writing |
| 2009-text-icons-pointers-27 | A checkbox that introduces a second control ends in a colon; disable the second control while the first is off | adapt | No colon; the dependent control is indented under it and disabled while it is off | checkbox-radio, form |
| 2009-text-icons-pointers-28 | A colon is optional before a control in mid-sentence, judged by how the sentence reads | adopt | | writing |
| 2009-text-icons-pointers-29 | Labels easy to understand, specific for choices, concise without losing clarity, no jargon | adopt | | writing |
| 2009-text-icons-pointers-30 | Don't repeat the context in a label | adopt | | writing |
| 2009-text-icons-pointers-31 | A dialog's title is the command or button that opened it, without the ellipsis | adopt | | popover-dialog, writing |
| 2009-text-icons-pointers-32 | Title-style capitalization for menu titles, menu items, push buttons and non-sentence labels | adapt | Sentence case for every element; per reference/components/button.md button-11 and reference/apple-foundations/writing.md writing-08 | writing |
| 2009-text-icons-pointers-33 | Title-style rules: minor words lowercase, first and last word capitalized | leave | superseded by the current HIG: reference/apple-foundations/writing.md; one case per element, and this system picks sentence case | writing |
| 2009-text-icons-pointers-34 | Sentence style for checkbox and radio text and dialog messages | adopt | | writing |
| 2009-text-icons-pointers-35 | Periods in dialogs only after complete sentences | adopt | | writing |
| 2009-text-icons-pointers-36 | Contractions when short of space, if they don't change the operative word | adopt | | writing |
| 2009-text-icons-pointers-37 | Avoid noun-verb and uncommon contractions | adopt | | writing |
| 2009-text-icons-pointers-38 | Use abbreviations the audience knows, or that are better known than the phrase | adopt | | writing |
| 2009-text-icons-pointers-39 | Define unfamiliar abbreviations at first use in help; make help searchable | adopt | | writing |
| 2009-text-icons-pointers-40 | User terms, not developer terms (Table 10-3) | adopt | | writing |
| 2009-text-icons-pointers-41 | Photo-illustrative icons up to 512 px with alpha and translucency | leave | superseded by the current HIG: reference/apple-foundations/icons.md; single-colour line icons from the sprite | icons |
| 2009-text-icons-pointers-42 | Icon genres: colourful user apps, serious grey utilities | leave | superseded by the current HIG: reference/apple-foundations/app-icons.md | icons |
| 2009-text-icons-pointers-43 | Icon families carry an app's cue into its file icons | adapt | File-type icons share the sprite's page shape and differ by centre glyph and short label (icons-14) | icons |
| 2009-text-icons-pointers-44 | An icon shows the app's purpose or the media at once | adopt | | icons |
| 2009-text-icons-pointers-45 | Greeked text is real text made unreadable, not wavy lines | adopt | Placeholder text in illustrations is real text | images |
| 2009-text-icons-pointers-46 | Perspective by genre: desk, shelf, straight-on | leave | superseded by the current HIG: reference/apple-foundations/icons.md; flat straight-on icons only | icons |
| 2009-text-icons-pointers-47 | Show an idealised object, not a screenshot, when the icon could be confused with the interface | adopt | | icons, images |
| 2009-text-icons-pointers-48 | Document icon is a page with a folded top-right corner | leave | superseded by the current HIG: reference/apple-foundations/icons.md; page shape with the system's cuts, no fold (icons-14) | icons |
| 2009-text-icons-pointers-49 | Integrate a badge within the icon shape rather than breaking the outline | adopt | | icons |
| 2009-text-icons-pointers-50 | Toolbar icons have less detail: simple shapes, constrained shading | adopt | | icons |
| 2009-text-icons-pointers-51 | Plug-in, hardware and removable-media icons | leave | outside the desktop-only scope; device and media icons the system's apps do not draw | icons |
| 2009-text-icons-pointers-52 | One light source above; shadows and real materials in icons | leave | superseded by the current HIG: reference/apple-foundations/icons.md; flat single-colour icons, no shadows | icons |
| 2009-text-icons-pointers-53 | Transparency only when convincing and meaningful | leave | superseded by the current HIG: reference/apple-foundations/icons.md; sprite icons have no transparency | icons |
| 2009-text-icons-pointers-54 | Have a professional designer draw icons | adopt | Icons are drawn by the design-language owner into the sprite | icons |
| 2009-text-icons-pointers-55 | Universal imagery; not a secondary aspect of the thing | adopt | | icons |
| 2009-text-icons-pointers-56 | One object, starting from a basic shape | adopt | | icons |
| 2009-text-icons-pointers-57 | Colour only to tell the story; smooth gradients | adapt | Icons take the text colour; no gradients | icons, colour |
| 2009-text-icons-pointers-58 | No interface controls drawn inside icons | adopt | | icons |
| 2009-text-icons-pointers-59 | No replicas of Apple hardware | adopt | Per icons-12 | icons |
| 2009-text-icons-pointers-60 | Don't reuse a system icon for a slightly different meaning | adopt | One meaning per sprite icon | icons |
| 2009-text-icons-pointers-61 | Supply 512, 128, 32, 16 px images, a mask and hints | leave | outside the desktop-only scope; Finder and Dock icon resources | icons |
| 2009-text-icons-pointers-62 | Sketch on paper first, then illustrate, then add detail only where it helps | adopt | | icons |
| 2009-text-icons-pointers-63 | Shadows with light above and in front | leave | superseded by the current HIG: reference/apple-foundations/icons.md | icons |
| 2009-text-icons-pointers-64 | Draw the large size as its own resource, not an enlarged small one | adapt | Simplified 16 px variants drawn separately where the larger drawing is too detailed (icons-17) | icons |
| 2009-text-icons-pointers-65 | Cover Flow: black shadows, inner glow, low alpha at the bottom | leave | outside the desktop-only scope; Finder Cover Flow | icons |
| 2009-text-icons-pointers-66 | Master art at a multiple of the target sizes on a pixel grid | adapt | Sprite drawn on a whole-pixel grid at its base size | icons |
| 2009-text-icons-pointers-67 | Toolbar icons are small, unambiguous and memorable, for frequent commands | adopt | | icons, top-bar |
| 2009-text-icons-pointers-68 | A system icon from elsewhere keeps its meaning and look in a toolbar | adopt | | icons |
| 2009-text-icons-pointers-69 | Never use the caution (alert) icon in a toolbar | adopt | Status icons appear only as status | icons, status-label |
| 2009-text-icons-pointers-70 | Each toolbar icon stands for one unique object or action, using familiar metaphors | adopt | | icons |
| 2009-text-icons-pointers-71 | Icons are distinct yet harmonise in perspective, colour, size and weight | adopt | One stroke width and grid (icons-04) | icons |
| 2009-text-icons-pointers-72 | Toolbar icon buttons 32 x 32 px | adapt | 20 px icon in the top bar inside a 28 px or larger target | icons, top-bar, button |
| 2009-text-icons-pointers-73 | Capsule-style toolbar control icons | leave | Dawid's rule: no pills or fully rounded shapes | button |
| 2009-text-icons-pointers-74 | Bright, clear colours in capsule control icons | leave | superseded by the current HIG: reference/apple-foundations/icons.md; icons take the text colour | icons |
| 2009-text-icons-pointers-75 | Rectangular-control icons convey meaning by outline and contour, sharp, straight-on | adopt | | icons |
| 2009-text-icons-pointers-76 | Full black and a few greys to suggest dimension | adapt | One colour, `currentColor`; no greys within an icon | icons |
| 2009-text-icons-pointers-77 | Icons visually centred, not mathematically | adopt | Optical offset built into the viewBox (icons-06) | icons |
| 2009-text-icons-pointers-78 | Regular rectangular-control icons at most 19 x 19 px | adapt | 16 px icons beside 14-16 px text in controls | icons |
| 2009-text-icons-pointers-79 | Use system images only for their documented meaning; design your own if none fits | adopt | Sprite icons are used only for their named meaning | icons |
| 2009-text-icons-pointers-80 | The standard template image set (add, remove, go back and forward, refresh, stop, lock, views, action, full screen) | adapt | The sprite covers these actions with its own drawings, one icon per meaning | icons |
| 2009-text-icons-pointers-81 | Lock image shows the current state (locked shows unlock action) | adapt | The icon shows the current state and the label says the action ("Unlock") | icons, writing |
| 2009-text-icons-pointers-82 | A stop control per row for several parallel processes; one in the toolbar for the main process | adopt | | progress |
| 2009-text-icons-pointers-83 | An invalid-data image beside a field | adapt | An error icon with a message beside the field: icon plus word plus colour | text-field, status-label |
| 2009-text-icons-pointers-84 | A plus badge turns an entity icon into a create action | adopt | | icons |
| 2009-text-icons-pointers-85 | Show permissions with user, group and everyone images, not rwx strings | adapt | Permission words with icons ("Only you", "Team", "Everyone") | icons, writing |
| 2009-text-icons-pointers-86 | Similar-looking images don't share a meaning | adopt | | icons |
| 2009-text-icons-pointers-87 | A multiple-documents drag image when dragging several items | adapt | Drag image shows a stack with a count, cut corners | interaction |
| 2009-text-icons-pointers-88 | Use standard pointers only for their purpose | adopt | | interaction |
| 2009-text-icons-pointers-89 | Hot spots intuitive; hot zones define where clicks count | adopt | The whole visible shape is the hot zone | interaction |
| 2009-text-icons-pointers-90 | Arrow over controls, menus and chrome | adopt | `cursor: default` on buttons and controls | interaction |
| 2009-text-icons-pointers-91 | Contextual-menu pointer while Control is held | leave | outside the desktop-only scope; no web or cross-platform pointer for it | interaction |
| 2009-text-icons-pointers-92 | Alias, copy, not-allowed and poof pointers during drags | adapt | CSS `alias`, `copy`, `no-drop`; poof has no CSS equivalent | interaction |
| 2009-text-icons-pointers-93 | I-beam for selecting and inserting text | adopt | `cursor: text` | interaction, text-field |
| 2009-text-icons-pointers-94 | Crosshair for precise rectangular selection | adopt | `cursor: crosshair` in charts and canvases | interaction, chart |
| 2009-text-icons-pointers-95 | Pointing hand only for links | adopt | `cursor: pointer` on links, not on buttons | link, interaction |
| 2009-text-icons-pointers-96 | Open hand for draggable-in-view, closed hand while dragging | adopt | `cursor: grab` and `grabbing` | interaction |
| 2009-text-icons-pointers-97 | Directional resize pointers for splitters; single-direction ones at a limit | adopt | `col-resize`, `row-resize`, `w-resize`, `e-resize` and so on | layout, interaction |
| 2009-text-icons-pointers-98 | Avoid work that makes the app unresponsive for 2 to 4 seconds | adapt | Never block the main thread; long work shows progress in place | progress, motion |
| 2009-text-icons-pointers-99 | Custom pointers only when they add value; mark the hot spot; make the whole related set | adopt | | interaction |
| 2009-text-icons-pointers-100 | Custom pointers up to 64 x 64 px RGBA | leave | outside the desktop-only scope; cursor image formats are OS and browser detail | interaction |

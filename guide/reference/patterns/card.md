---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Card: reference note

Guide page: `card` (patterns). A card is a surface that stands for one thing, such as a project or a fleet, and opens it; it holds a title link, a status label, a short body and optional figures.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Boxes | https://developer.apple.com/design/human-interface-guidelines/boxes |
| Apple | Collections | https://developer.apple.com/design/human-interface-guidelines/collections |
| Apple | Widgets | https://developer.apple.com/design/human-interface-guidelines/widgets |
| Apple | Lockups | https://developer.apple.com/design/human-interface-guidelines/lockups |
| Material 3 | Cards: overview | https://m3.material.io/components/cards/overview |
| Material 3 | Cards: specs | https://m3.material.io/components/cards/specs |
| Material 3 | Cards: guidelines | https://m3.material.io/components/cards/guidelines |
| Material 3 | Cards: accessibility | https://m3.material.io/components/cards/accessibility |
| Material 3 | Divider: guidelines (card parts only; see panel.md for the rest of this page) | https://m3.material.io/components/divider/guidelines |
| Material 3 | Lists: guidelines (swap between list and card only; see panel.md for the rest of this page) | https://m3.material.io/components/lists/guidelines |

Apple has no card page. Boxes (a bordered group), collections (a grid of items), widgets (glanceable tiles of one app's content that open the app) and lockups (tvOS image-and-text units, one of which Apple calls a card) are the nearest counterparts. Material's cards are the direct one.

## Apple

### Boxes (https://developer.apple.com/design/human-interface-guidelines/boxes)

- What: a box makes a visually distinct group of logically related information and components. By default it separates its contents with a visible border or a background colour, and it can have a title.
- **Prefer keeping a box relatively small compared with its containing view.** As a box nears the size of its window it stops communicating separation and crowds other content.
- **Use padding and alignment for further grouping inside a box.** A box's border is a distinct element; nested boxes for subgroups make the interface busy and constrained. (So: no box inside a box.)
- **Give a succinct introductory title if it helps clarify the contents.** The look of the box already says the contents are related; a title can say how, and helps VoiceOver users predict what is inside.
- **Write the title as a brief phrase describing the contents.** Sentence-style capitalisation; no ending punctuation, except in a settings pane, where the title ends with a colon.
- macOS: the title appears above the box by default.
- iOS, iPadOS: boxes use the secondary and tertiary background colours. visionOS: no additional considerations. tvOS, watchOS: not supported.
- This page also bears on the panel (a box is the plain grouping surface); see panel.md, which keeps only the grouping rules.

### Collections (https://developer.apple.com/design/human-interface-guidelines/collections)

- What: a collection manages an ordered set of content shown in a customisable, highly visual layout. Ideal for image-based content.
- **Use the standard row or grid layout whenever possible.** People expect a horizontal row or a grid; a custom layout can confuse or draw undue attention to itself.
- **Consider a table instead of a collection for text.** Text is simpler and more efficient to read in a scrollable list.
- **Make it easy to choose an item.** If an item is hard to reach people give up. Leave adequate padding around items so focus and hover effects stay easy to see and content does not overlap.
- **Add custom interactions when necessary.** Defaults: tap to select, touch and hold to edit, swipe to scroll; add more gestures for custom actions if needed.
- **Consider animations as feedback when items are inserted, deleted or reordered.** Standard and custom animations are supported.
- iOS, iPadOS: **use caution with dynamic layout changes**: make changes make sense and easy to track; avoid changing the layout while people are viewing and interacting with it, unless they asked for it. (Bears on any desktop grid too: kept.)
- macOS, tvOS, visionOS: no additional considerations. watchOS: not supported.

### Widgets (https://developer.apple.com/design/human-interface-guidelines/widgets)

What: a widget gives quick access to essential information and focused interactions from an app, in other contexts (home screen, lock screen, Mac desktop and Notification Center, Vision Pro surfaces, watch Smart Stack, HomeView). Timely, glanceable content. The placement is outside scope; the content, layout, interaction and text guidance bears on a card of figures.

Anatomy and sizes
- System family sizes: small, medium (same height as small, twice the width), large (same width as medium, a little over twice the height), extra large (about twice the width of large, a little shorter; iPad, Mac, Vision Pro), extra large portrait (Vision Pro only). Figures: Calendar small shows the date and one event; medium adds tomorrow on the right; large adds time-of-day indicators; extra large shows today plus three days, today's column a little wider.
- Context table: Mac supports small, medium, large and extra large on the desktop and in Notification Center.
- Accessory widgets (circular, corner, inline, rectangular) for lock screen and watch complications show very little information.
- Appearances: full colour, monochrome with a tint, or clear translucent (Liquid Glass); the system may desaturate and tint the widget. Rendering modes: full colour (unchanged), accented (background removed, views split into an accent group and a primary group, each a solid colour), vibrant (desaturated, for lock screen and the macOS desktop). Mac: full colour on desktop and Notification Center, vibrant on desktop; accented not supported.

Best practices
- **Choose simple ideas that relate to the app's main purpose.** Timely content and relevant function; Weather shows current high, low and conditions. Figure: small Weather widget, 70 degrees, Sunny, high 75 and low 59, sun symbol, location indicator.
- **Give quick access to the content people want.** Meaningful content, useful actions, deep links to key areas. Replicating the app icon adds little.
- **Prefer dynamic information that changes through the day.** Content that never changes gets moved out of view.
- **Look for chances to surprise and delight** (e.g. a special treatment on birthdays).
- **Offer multiple sizes only when it adds value.** Small shows one piece of information; larger adds layers. Don't just stretch small content to fill a larger area; one size that best represents the content beats every size.
- **Balance information density.** Sparse looks unnecessary, dense is not glanceable. Essential information at a glance, details on a longer look; if too dense use a larger size or replace text with graphics.
- **Display only information directly related to the main purpose.** Larger sizes show more data or richer visualisations but stay centred on the purpose (Calendar always shows upcoming events).
- **Use brand elements thoughtfully.** Brand colours, type and glyphs, without overpowering information; a logo is seldom needed; if content comes from several sources, a small logo top right is enough.
- **Choose between automatic content and letting people configure it** (Stocks lets people pick symbols; Podcasts shows recent content automatically).
- **Avoid mirroring the widget's look inside the app.** An element that looks like the widget but behaves differently confuses people.
- **Say when signing in adds value** ("Sign in to view reservations").

Updating content
- Widgets refresh periodically, not in real time; the system may limit updates.
- **Keep the widget up to date.** Match frequency to how often data changes and when people need it; if people check more often than it can update, **show when the data was last updated**.
- **Let the system refresh dates and times; show content quickly without hiding stale data behind placeholder content.**
- **Use animated transitions to draw attention to data updates**, up to 2 seconds long.

Interactivity
- Clicking a widget opens its app; it can also hold buttons and toggles that act without opening the app (Reminders toggles, figure: large Reminders widget with a toggle per task, unchecked then two checked). Interaction anywhere that isn't a button or toggle opens the app.
- **Offer simple, relevant function and keep complexity in the app.**
- **Open the app at the right place.** Deep link to the details the widget shows (clicking a Stocks row opens that symbol). Figure: medium Stocks watchlist, each row name left, graph middle, quote and change right.
- **Stay glanceable and uncluttered while interactive.** Several targets can make sense, but avoid app-like layouts; make targets large enough to hit with confidence and without accidental actions. Inline accessory widgets have only one target.

Margins and padding
- Widgets scale to screen sizes; supply content at the right sizes.
- **Use standard margins for legibility: 16 pt for most widgets**; tighter **11 pt** margins work for groupings of graphics, buttons or background shapes. Mac desktop and lock screen use smaller margins.
- **Coordinate the content's corner radius with the widget's.** (Rounded: this system cuts corners instead.)

Text
- **Prefer the system font, text styles and symbols.** A custom font sparingly and readable at a glance; a custom font for the large text and the system font for small text works well.
- **Avoid very small sizes: text at 11 pt or larger.**
- **Don't rasterise text**, so it scales and VoiceOver can speak it.
- Note: Dynamic Type Large to AX5 on iOS, iPadOS, visionOS.

Colour
- **Use colour to enhance without competing with content.**
- **Don't rely on colour alone to carry meaning; use text and icons as well.**
- **Use full-colour images judiciously**; keep them for media content and smaller than the widget.

Rendering modes
- Full colour: **support light and dark appearances**; light backgrounds in light mode, dark in dark; use semantic colours. Figures: small Notes widget, black text on white, then white on black.
- Accented: **group components into an accented and a primary group.**
- Vibrant: **offer enough contrast for legibility**; **render content at full opacity, white or light grey for prominent content and darker greys for secondary, using opaque greys rather than white at reduced opacity.**

Previews and placeholders
- **Design a realistic preview for the gallery**; real or realistic simulated data.
- **Design placeholder content that keeps the widget recognisable while data loads**: static parts plus semi-opaque shapes for dynamic content, rectangles of different widths for lines of text, circles or squares for glyphs and images. Figures: small Tips widget with three bars of different widths, then the same with three short lines of text.
- **Write a succinct description starting with a verb** ("See the current weather conditions..."); no "This widget shows..."; sentence case.
- **Group sizes together with one description.**
- **Consider colouring the Add button** with the brand colour (figures: Notes yellow, Weather blue).

Platform considerations
- macOS: no additional considerations. tvOS: not supported.
- iOS, iPadOS: lock screen widgets follow complication principles; Always-On display, Live Activities for real-time tracking; StandBy and CarPlay scale small widgets with background removed (do/don't figures of StandBy optimisation); low light gives a red monochrome. HomeView: small widgets on the Modular face (up to 4) and Home Screen.
- visionOS: widgets as 3D objects on surfaces; two distance thresholds (simplified, default); scale 75 to 125 percent; elevated and recessed mounting styles; paper and glass treatments; test with all palettes and lighting.
- watchOS: colourful meaningful background in the Smart Stack; relevance hints.
- Specifications: point sizes per device for iOS, iPadOS, visionOS (e.g. small 158x158 pt) and watchOS. None apply to the desktop.

### Lockups (https://developer.apple.com/design/human-interface-guidelines/lockups)

- What (tvOS only): a lockup combines separate views into one interactive unit: a content view, a header above and a footer below; all three grow and shrink together when the lockup gets focus. Four types: cards, caption buttons, monograms, posters.
- **Allow adequate space between lockups.** A focused lockup grows; leave room so it doesn't overlap or push others. Figure: three rows of five equally spaced lockups, the middle one in each row focused and slightly larger.
- **Use consistent lockup sizes within a row or group.** Matching widths and heights look better.
- Cards: header, footer and content showing ratings and reviews for media; figure: an Apple TV screen of cards, one highlighted, with a rating and lines of text.
- Caption buttons: title and subtitle under an image or text button; tilt with the swipe direction when focused.
- Monograms: circular picture and name, initials if no image; **prefer images over initials.**
- Posters: image with an optional title and subtitle hidden until focus; size fits the content.
- Not supported on iOS, iPadOS, macOS, visionOS or watchOS.

## Material 3

Page layout: four tabs. Overview is a bulleted summary, a numbered variant figure, availability table and "differences from M2" bullets. Specs has per-variant numbered container diagrams, colour-role lists, numbered state lists and a measurements table. Guidelines runs Usage, Anatomy (numbered figure, then a subsection per part), Cards in a collection, Adaptive design, Behavior, with do, don't and caution figures. Accessibility runs Use cases, Interaction and style (touch, cursor, keyboard), Focus, Keyboard navigation table, Labeling elements.

### Cards: overview (https://m3.material.io/components/cards/overview)

- Cards display content and actions about a single subject; use them to contain related elements.
- Three variants: elevated (drop shadow; more separation than filled, less than outlined), filled (subtle separation; least emphasis), outlined (visual boundary; can give the greatest emphasis).
- Contents: anything from images to headlines, supporting text, buttons and lists; can contain other components.
- Flexible layouts and dimensions set by contents.
- Figure 1: the three variants, numbered 1 elevated, 2 filled, 3 outlined.
- Differences from M2: new colour mappings; lower elevation and no shadow by default; three official variants.

### Cards: specs (https://m3.material.io/components/cards/specs)

- Elevated card: 1 container. Colour role: surface container low. States: 1 hovered, 2 focused, 3 pressed, 4 dragged, 5 disabled.
- Filled card: 1 container. Colour role: surface container highest. Same five states.
- Outlined card: 1 container, 2 outline. Colour roles: 1 surface, 2 outline variant. Same five states.
- Measurements: shape 12 dp corner radius; left and right padding 16 dp; padding between cards 8 dp maximum; label text start-aligned.

### Cards: guidelines (https://m3.material.io/components/cards/guidelines)

Usage
- Use a card for content and actions on a single topic. Cards should be easy to scan for relevant, actionable information. Place text and images so hierarchy is clear (figures: card with image, title, text, button; world tour card).
- Cards can be entry points into deeper detail or navigation (an album, a trip).
- Cards can be shown together in a grid, vertical list or carousel. Do (figure 5, four cards in a grid): cards can be shown together. **Don't (figure 6, five albums as a vertical list of cards): don't force content into cards when spacing, headlines or dividers would give a simpler hierarchy.**
- The three variants give the same legibility and function; the choice is style alone.

Anatomy (figure 11): 1 container, 2 image, 3 button, 4 supporting text, 5 subhead, 6 headline.
- Container: holds all elements; its size comes from the space they take; elevation is expressed by the container. The container is the only required element.
- Content blocks: contents are grouped into blocks with different emphasis by importance; layouts vary with content (headline, subhead, supporting text, media, actions).
- Dividers: separate regions in a card or mark areas that can expand. Full-width dividers for content that can be expanded; inset dividers (not full width) to separate related content.
- Media: thumbnail (avatar or logo), image (photos, illustrations, weather icons), video.
- Text: headline (the subject, e.g. album or article name); subhead (smaller, a byline or location); supporting text (body, a summary or description).
- Layering text on images is not recommended; if necessary ensure contrast meets accessibility standards, add a translucent scrim or bounding shape. Caution figures: text on an image must meet contrast; use a bounding shape for icons on images.
- Actions: **primary action area: a card can be one large target that opens a detail view** (figure 20). Buttons ("Learn more", "Add to cart"), icon buttons (save, heart, rating), selection controls (chips, sliders, checkboxes), linked text in the supporting text. Figures 21 to 24: multiple action areas; star rating; choice chips; volume slider. Overflow menu: related actions, typically in the upper-right or lower-right corner (figure 25).

Cards in a collection
- Grouped in a grid, list or carousel. By default cards in a collection are coplanar: they share one resting elevation unless picked up or dragged (figure 26: nine cards in a grid).
- Filtering and sorting: a filter must apply to every card in the collection; filter and sort options sit outside the collection (figure 27: sort-by-date above the collection).
- Organise collections so they are easy to use; place cards in a straightforward manner (figure 28: an 8-card layout).
- Grid: default grid; can be customised to staggered or mosaic (figures 29, 30). Vertical list. Carousel: a horizontal row.

Adaptive design
- Position and alignment change as the layout scales; cards and their elements can align left, right or centre (figure 31: 2 cards per row on phone, 4 on tablet).
- Ergonomics: a horizontal card at compact may become a larger vertical card at expanded, with more room for images and text (figure 32); keep content the focus on large screens.
- Visual presentation: begin with spacing; let cards, lists and images fill the region that suits the breakpoint (figures 33, 34: same card in two orientations).
- Column-based layouts: on large screens use multiple columns; avoid stretching elements across the screen; rearrange related cards into rows or carousels (figure 35).
- Small screens: consider swapping cards for lists, keeping their controls and actions.

Behavior
- Expanding: a card can use the container transform to reveal more content; reserve it for expressive hero moments. **Do: expand a card to reveal information. Don't: scroll within a card to reveal information.**
- Navigation: forward and backward transition between consecutive levels of hierarchy; simpler motion, suited to common navigation.
- Swipe: one card at a time, anywhere on it; to dismiss or change state (flag, archive). Do: one swipe action per card. Don't: swipeable content inside a card (carousel, pagination); parts of the card detaching.
- Pick up and move: reorder cards in a collection. Do: raise elevation when moving. Don't: let cards bump other elements; a picked-up card sits in front of everything except app bars and navigation.
- Scrolling (mobile): content taller than the maximum card height is truncated and doesn't scroll, but can be shown by expanding the card; a card taller than the screen scrolls with the screen. Don't: internal scroll on mobile (two scroll bars).
- Scrolling on desktop: card content can expand and scroll within a card.

### Cards: accessibility (https://m3.material.io/components/cards/accessibility)

- Use cases: with assistive technology people can navigate to a card and the elements in it, and get feedback for their input type.
- Interaction and style: **a card is either a non-actionable container that holds buttons and links, or directly actionable with no buttons or links. Don't put an action on an actionable surface** (figure 1: 1 non-actionable card with buttons, 2 directly actionable card with none).
- Touch: a ripple across an actionable card; non-actionable cards don't ripple.
- Dragging and dismissing: every drag or swipe needs a single-pointer alternative, such as a menu with "move" and "delete". Caution: a menu over a draggable card must not cover the card.
- Cursor: an actionable card shows a hover state as a cue that it is interactive; non-actionable cards have no hover state. Click gives a ripple.
- Keyboard: a focus indicator appears around actionable elements when tabbing. Tab moves between actionable cards; with non-actionable cards Tab goes to the buttons and links inside. Space or Enter performs the action or opens a secondary action such as a menu; inside a menu, arrows move, Space or Enter selects, Tab exits.
- Focus: every interactive element has a tab stop; an actionable card is a tab stop; a non-actionable card is not, but all its actionable elements are visited before focus moves to the next card (figure 3). Layouts can change across devices (figure 4).
- Keyboard table: Tab moves to the next actionable element (actionable cards: the next card; non-actionable: the next element). Space or Enter confirms.
- Labeling: informative content is read out; hide purely decorative images; all actionable elements get screen reader and keyboard focus. An actionable card has the button or link role by use; a non-actionable card needs no role. Reading order example (figure 5): 1 heading, 2 image, 3 body text, 4 primary button, 5 secondary button.

### Divider: guidelines (card parts) (https://m3.material.io/components/divider/guidelines)

- Full-width dividers can be used inside cards. Do: use a full-width divider to separate the interactive and non-interactive areas of a card (figure 10: card information above, a "read more" link below). See panel.md for the rest of this page.

### Lists: guidelines (card parts) (https://m3.material.io/components/lists/guidelines)

- Lists, cards and carousels use the same elements; cards take more space. At larger sizes a list can be swapped for cards (list items on phone become cards on desktop). See panel.md for the rest of this page.

## Where they agree

- A card or box groups related content about one thing and is set apart by a border or background (boxes; cards).
- Content needs a clear hierarchy and only what serves the main purpose (widgets "display only related information"; cards "easy to scan", content blocks by importance).
- The whole unit opens the thing it stands for (widgets: click opens the app at the right place; cards: primary action area, entry point to deeper detail).
- Sets sit in a standard grid or row with matching sizes and enough space between items for focus and hover effects (collections, lockups; cards in a collection, coplanar).
- Don't nest boxes in boxes / don't force content into cards when spacing would do.
- Text over images needs contrast; meaning never by colour alone (widgets colour; cards contrast).
- Keep insert, delete and reorder changes trackable (collections) / raise a moving card (cards).

## Where they differ

- Corner shape: Apple coordinates content radius with a rounded container; Material uses a 12 dp radius. This system follows neither: Dawid's rule, cut corners.
- Padding: Apple widgets use 16 pt margins (11 pt for tight groups); Material card padding is 16 dp sides and up to 8 dp between cards. Both say 16; this system takes 16 px padding and follows Apple on the gap (its grid gap, 16 px), not Material's 8 dp maximum.
- Actions on the card: Apple widgets allow buttons and toggles on a tile that also opens the app; Material says a card is either actionable or holds actions, never both. This system follows Apple, with a limit: the card is the link, and a second action may sit above the link area with its own name.
- Variants: Material offers elevated, filled and outlined; Apple's box uses a border or background. This system follows Apple: one card surface with a border and the card level.
- Scrolling: Material allows scrolling inside a card on desktop; Apple says nothing, and keeps widget content short. This system follows Apple's glanceable rule: no scrolling inside a card.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Boxes (https://developer.apple.com/design/human-interface-guidelines/boxes)

Best practices:

- **Prefer keeping a box relatively small in comparison with its containing view.** → 29
- **Consider using padding and alignment to communicate additional grouping within a box.** → 30

Content:

- **Provide a succinct introductory title if it helps clarify the box’s contents.** → 65, 81
- **If you need a title, write a brief phrase that describes the contents.** → 65

### Collections (https://developer.apple.com/design/human-interface-guidelines/collections)

Best practices:

- **Use the standard row or grid layout whenever possible.** → 31
- **Consider using a table instead of a collection for text.** → 28
- **Make it easy to choose an item.** → 07, 34
- **Add custom interactions when necessary.** → 85
- **Consider using animations to provide feedback when people insert, delete, or reorder items.** → 52

Platform considerations > iOS, iPadOS:

- **Use caution when making dynamic layout changes.** → 51

### Lockups (https://developer.apple.com/design/human-interface-guidelines/lockups)

Best practices:

- **Allow adequate space between lockups.** → 34
- **Use consistent lockup sizes within a row or group.** → 33

Monograms:

- **Prefer images over initials.** → 82

### Cards: accessibility (https://m3.material.io/components/cards/accessibility)

- Caution: Ensure that the menu doesn't cover the card → 48

### Cards: guidelines (https://m3.material.io/components/cards/guidelines)

- Do: Cards can be shown together → 31
- Don't: Don't force content into cards when spacing, headlines, or dividers would create a simpler visual hierarchy → 27
- Caution: Ensure that text on images meets accessible contrast standards → 60
- Caution: When placing text or icons on images, consider using a bounding shape to ensure proper contrast → 60
- Do: Expand a card to reveal information → 53
- Don't: Don’t scroll within a card to reveal information → 53
- Do: A card should only have one swipe action assigned to it → 49
- Don't: Cards shouldn’t contain content that can be swiped, such as an image carousel or pagination. Also, swipe gestures shouldn’t cause portions of cards to detach upon swiping. → 50
- Do: When moving a card, increase its elevation → 46
- Don't: Don’t let cards bump other elements out of the way. When a card is picked up, it appears in front of all elements, except app bars and navigation. → 46
- Don't: On a mobile device, cards can't internally scroll, as it could cause two scroll bars to be displayed → 53

## Page sections

Source page format: Material's cards run over four tabs. Overview has summary bullets and a numbered variant figure. Specs has a numbered container diagram, colour roles and a numbered state list per variant, and a measurements table. Guidelines has usage, a numbered six-part anatomy figure with a subsection per part, collections, adaptive design and behaviour, with do, don't and caution figures. Accessibility has use cases, interaction by input type, focus figures, a keyboard table and labeling with a numbered reading order. Apple's boxes, collections, widgets and lockups each open with an abstract, then best practices, content or specifications, and platform considerations. The guide page copies Material's order (usage, anatomy with numbered parts, variants, states, behaviour, best practices, do and don't, specs, accessibility), and states its rules the way Apple's best practices do: a bold lead sentence and its reason.

| Guide section | Rows |
|---|---|
| Usage | 01, 02, 04, 06, 14-17, 22, 24-28, 59, 71 |
| Anatomy | 08, 10-13, 40, 63 |
| Variants | 42, 62 |
| States | 43-46 |
| Behaviour | 03, 18-21, 51-56, 64, 85 |
| Best practices | 05, 07, 09, 23, 29-34, 50, 57, 61, 65-67, 70, 73, 74 |
| Do and don't | 03, 05, 27, 30, 33, 53, 55 |
| Specs | 35-38, 41, 68 |
| Accessibility | 47, 48, 60, 69, 75-81 |
| Left out | 39, 49, 58, 72, 82-84 |

### Anatomy

1. **Container**: a card surface with a 1 px border, the card level and a 9 px cut. Source: Material's part 1 of the anatomy figure (container); Apple's box border or background.
2. **Title**: the thing's name as a link whose area covers the whole card. Source: Material's part 6 (headline) and primary action area.
3. **Status label**: icon, word and colour. Source: Material's part 5 (subhead), whose place it takes.
4. **Body**: one or two muted sentences, clamped with an ellipsis. Source: Material's part 4 (supporting text).
5. **Figures, optional**: a number and its unit. Source: Apple's widgets (glanceable figures, display type for large text).
6. **Second action, optional**: one quiet button, or a "More actions for temet-work" button at the top right, above the link area. Source: Material's part 3 (button) and overflow menu. Not drawn yet.

### Do and don't

1. **Do:** two cards in a row share one height and their figures line up. **Don't:** the same cards with ragged heights. Source: Apple's lockups, consistent sizes in a row; rows 33.
2. **Do:** the whole card opens the project through its title link. **Don't:** a card with an Open button and a "View details" link that both open the same project. Source: Material's accessibility rule, no action on an actionable surface; rows 03, 05.
3. **Do:** a card body cut at two lines with an ellipsis. **Don't:** a card with a scroll bar inside it. Source: Material's do and don't, expand rather than scroll inside a card; rows 53, 55.
4. **Do:** the parts of one project in a panel with sections. **Don't:** a card that holds smaller cards. Source: Apple's boxes, no nested boxes; Material's don't, no forcing content into cards; rows 30, 27.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| card-01 | Use a card for one thing, with content and actions about that thing only | adopt | One project or fleet per card | card |
| card-02 | Make the card an entry point that opens the thing's own page | adopt | The title link opens the project | card |
| card-03 | Make the whole card one target that opens the thing | adopt | The title link's area covers the card; no Open button | card |
| card-04 | Open the thing at the right place, not a general start page | adopt | The link goes to the item's own page, not a list | card |
| card-05 | A card is either the action or holds actions; never put an action on an actionable surface | adapt | Apple's widget allows buttons on a tile that opens; this system allows one second action, above the link area, with its own name; Material forbids both | card |
| card-06 | Keep interaction simple; complexity stays on the thing's page | adopt | At most one second action; no forms or controls on a card | card |
| card-07 | Make every target big enough to hit without triggering the card by accident | adapt | A second action is at least 28 px, per the minimum target | interaction |
| card-08 | Only the container is required; every other part is optional | adapt | Here the title and status are required; body and figures optional | card |
| card-09 | Container size comes from its contents | adapt | Width comes from the grid column; height from the tallest card in the row | layout |
| card-10 | Group content into blocks with emphasis by importance | adopt | Title, status, body, figures, in that order of weight | card |
| card-11 | Headline names the subject | adopt | The title is the thing's name, as a link | card |
| card-12 | Subhead is smaller text such as a byline | adapt | The status label takes the subhead's place | status-label |
| card-13 | Supporting text is a short summary | adopt | Body of one or two sentences, muted | card |
| card-14 | Balance density: essential information at a glance, detail on a longer look | adopt | Title and status first, figures second, detail on the opened page | card |
| card-15 | Show only information directly tied to the card's purpose | adopt | No unrelated figures on a project card | card |
| card-16 | Choose simple content tied to the thing's main purpose; timely content first | adopt | Figures people check: agents, cost, checks | card |
| card-17 | Prefer information that changes through the day | adopt | Figures are live values such as cost today | card |
| card-18 | Show when the data was last updated if it can be stale | adopt | A caption "Updated 13:25" when figures are not live | card |
| card-19 | Don't hide stale data behind placeholders | adopt | Keep old figures until new ones arrive | card |
| card-20 | Placeholders while loading: static parts plus shapes of different widths for text | adapt | Skeleton bars in --ground, title shown; no shimmer; loading per waiting-shows-progress | motion |
| card-21 | Animate data updates to draw attention, up to 2 s | adapt | A changed figure uses the state transition token; nothing longer; durations owned by motion | motion |
| card-22 | Don't stretch a small card's content to fill a larger size; offer a size only when it adds value | adopt | One card size per grid; a wider card adds content, not padding | card |
| card-23 | Use brand elements thoughtfully; no logo unless content mixes sources | adopt | No logos on cards; the accent appears only in its five uses | colour |
| card-24 | Choose between automatic content and letting people configure it | adopt | Dashboard cards show set figures; which cards appear can be chosen on the template | card |
| card-25 | Don't make an element that looks like a card but behaves differently | adopt | Anything drawn as a card opens its thing; static groups use a panel or box | card |
| card-26 | Say when signing in adds content | adopt | A card that needs access says so in its body | writing |
| card-27 | Don't force content into cards when spacing, headings or dividers would do | adopt | Usage: rows to compare go in a data table; parts of one thing in a panel | card |
| card-28 | Prefer a table or list to a collection for text-heavy items | adopt | Many rows to compare: data table | card |
| card-29 | Keep a box small relative to its container | adopt | Cards are grid cells, never the full width of the main area | card |
| card-30 | Don't nest boxes; use padding and alignment for subgroups | adopt | A card never holds another card | card |
| card-31 | Use the standard row or grid layout, not a custom one | adopt | Cards sit in the Grid layout | layout |
| card-32 | Material's staggered and mosaic grids | adapt | Apple's standard grid is followed; Material allows custom grids; no mosaic here | layout |
| card-33 | Cards in a set share one size; every card in a row is as tall as the tallest | adopt | Rows end level; figures and lower edges line up | card |
| card-34 | Leave enough space between items for focus and hover effects not to overlap | adopt | Grid gap 16 px; the 2 px focus ring sits inside the gap | layout |
| card-35 | Gap between cards: Material 8 dp maximum | adapt | Apple's spacing is followed; the grid gap is --s4, 16 px | spacing |
| card-36 | Padding 16 inside the card (16 pt margins; 16 dp sides) | adopt | --s4, 16 px all round | card |
| card-37 | Tighter 11 pt margins for groupings inside | adapt | --s2, 8 px between parts inside the card | spacing |
| card-38 | Start-align text | adopt | All card text left-aligned | card |
| card-39 | Round corners: coordinate content radius with the container; 12 dp radius | leave | Dawid's rule: cut corners; the card takes --cut-m | shape |
| card-40 | Set the card apart with a border or background | adopt | Card surface: --surface, 1 px --rule border | surface |
| card-41 | Elevation is expressed by the container; cards in a collection share one resting level | adopt | All cards rest at --depth-card | elevation |
| card-42 | Three variants (elevated, filled, outlined) differing in style alone | adapt | Apple's single box is followed: one card surface with border and card level; Material's variants are not offered | card |
| card-43 | Give the card a hover state only when it is actionable | adopt | Hover raises to the raised level, border strong; static groups have none | interaction |
| card-44 | A focus indicator surrounds an actionable card | adopt | Focus ring around the whole card | accessibility |
| card-45 | Pressed, dragged and disabled states | adapt | Pressed and disabled from interaction; cards are not dragged | interaction |
| card-46 | Raise a card while it is being moved; it never pushes other items aside | adapt | Cards are not reordered by drag here; if a grid allows reordering it uses the raised level and a menu alternative | elevation |
| card-47 | Every drag or swipe needs a single-pointer alternative such as a menu | adopt | Any move or remove action is also in a menu | accessibility |
| card-48 | A menu over a card must not cover the card | adopt | A card's menu opens beside its button | popover-dialog |
| card-49 | Swipe to dismiss or change a card's state; one swipe action per card | leave | outside the desktop-only scope; touch gesture | card |
| card-50 | No swipeable content (carousels, pages) inside a card | adopt | A card holds no carousel or pager | card |
| card-51 | Keep layout changes trackable; don't change the layout while people use it unless they asked | adopt | Cards don't reorder while the page is open; new cards appear at the end | card |
| card-52 | Animate insert, delete and reorder as feedback | adapt | Uses the build-up order from motion; cards don't move on a state change | motion |
| card-53 | Expand a card to reveal more, not scroll inside it | adapt | Apple's glanceable rule followed: a card never scrolls or expands in place; it opens its page; Material allows desktop scroll | card |
| card-54 | Container transform for hero moments; forward and back transition for navigation | adapt | Opening a card is a page navigation with no special transition | motion |
| card-55 | Truncate content taller than the card | adopt | Body clamps at two lines with an ellipsis | card |
| card-56 | Filters and sorting sit outside the collection and apply to every card | adopt | Filter and sort controls above the grid | card |
| card-57 | On large screens use multiple columns; don't stretch cards across the screen | adopt | Grid columns fill the main area at 1440 | layout |
| card-58 | Reposition and realign cards across breakpoints; swap cards for lists on small screens | leave | outside the desktop-only scope; one layout at 1440 | layout |
| card-59 | Thumbnail, image or video media in a card | adapt | No images on cards; a project card has no media | card |
| card-60 | Avoid text on images; if needed add a scrim or bounding shape for contrast | adopt | No text over images; contrast rules apply | accessibility |
| card-61 | Dividers separate regions in a card; full width for expandable or interactive areas, inset for related content | adapt | Space, not lines, splits the card parts; a second-action row may have a full-width --rule above it | divider |
| card-62 | Buttons, icon buttons, chips, sliders, checkboxes in the action area | adapt | Only one quiet button for a second action; no other controls | card |
| card-63 | Overflow menu in the upper-right or lower-right corner | adopt | A "More actions for temet-work" button sits top right when a card has several second actions | card |
| card-64 | A link may sit in the supporting text | adapt | The title is the card's only link; the body holds no links, so the whole card stays one target | card |
| card-65 | Give a group a short title only if it helps; sentence case; no end punctuation | adopt | A grid of cards has a section heading in sentence case | writing |
| card-66 | The title appears above the box | adopt | The heading sits above the grid | card |
| card-67 | Use system type styles; custom display type for large text, system type for small | adopt | Figures in Big Shoulders Display, everything else Archivo | typography |
| card-68 | No text smaller than 11 pt | adopt | Smallest card text is the 12 px caption | text-styles |
| card-69 | Don't rasterise text | adopt | All card text is live text | accessibility |
| card-70 | Colour enhances without competing; meaning never by colour alone, add text and icons | adopt | Status is an icon, a word and a colour | status-label |
| card-71 | Use full-colour images sparingly | adopt | No images on cards | card |
| card-72 | Support light and dark appearances | leave | dark theme only; this system is light only | colour |
| card-73 | Accent and primary groups; vibrant opaque greys for hierarchy | adapt | Hierarchy by hueless greys: text, muted; accent only in its five uses | colour |
| card-74 | Write descriptions starting with a verb, no "This widget shows" | adopt | Card bodies say what the thing does, never describe the card | writing |
| card-75 | Make the card reachable and every element in it by assistive technology | adopt | The card link is one tab stop; a second action is the next | accessibility |
| card-76 | Tab moves card to card for actionable cards; inside non-actionable cards it visits each element first | adopt | Tab: card link, then its second action, then the next card | accessibility |
| card-77 | Space or Enter performs the card's action or opens its menu | adapt | Enter follows the link (native link behaviour); Space on a menu button opens it | accessibility |
| card-78 | An actionable card has the link or button role; a container has none | adopt | The title is an a element; the card div has no role | card |
| card-79 | Read content in order: heading, image, body, actions | adapt | Title, status, figures, body, second action | card |
| card-80 | Hide decorative images from screen readers | adopt | Decorative icons get aria-hidden | accessibility |
| card-81 | A box title helps screen reader users predict the contents | adopt | The card title is a heading one level below its section | card |
| card-82 | Lockup focus enlarges the item; caption buttons tilt; monograms and posters | leave | outside the desktop-only scope; tvOS focus engine | card |
| card-83 | Widget sizes, placements, rendering modes, StandBy, visionOS and watch specifics | leave | outside the desktop-only scope; home screen and device widgets | card |
| card-84 | Colour the gallery's Add button with the brand colour | leave | outside the desktop-only scope; the widget gallery of a device home screen | card |
| card-85 | Add custom interactions only when necessary; the defaults are enough | adopt | Click, hover and keyboard only; no custom gestures or key chords on a card | interaction |

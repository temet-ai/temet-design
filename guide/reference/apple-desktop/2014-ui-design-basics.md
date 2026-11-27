---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "OS X Human Interface Guidelines (2014): UI Design Basics"
document: "OS X Human Interface Guidelines (2014)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/OS%20X%20Human%20Interface%20Guidelines%20%282014%29.pdf
pdf_pages: "11-59"
printed_pages: "11-59"
chapters: [Designing for Yosemite, App Styles and Anatomy, Starting and Stopping, Modality, Interoperability, Feedback and Assistance, Interaction and Input, Animation, Branding, Color and Typography, Icons and Graphics, Terminology and Wording, Integrating with OS X]
read: in full
guide_pages: [principles, typography, app-shell, elevation, surface, colour, tool-page, menu, layout, form, popover-dialog, messages, interaction, tabs, writing, progress, motion, tooltip, accessibility, text-field, icons, text-styles, images, checkbox-radio, button, data-table]
---

# OS X Human Interface Guidelines (2014): UI Design Basics

## Chapter structure

Part I has thirteen short chapters after a one-page list (PDF 11). "Designing for Yosemite" is a picture essay
(icons before and after, the system font, translucent toolbars, vibrant sidebars, Notification Center) with captions
and no rules. "App Styles and Anatomy" describes three app styles with screenshots and a storyboard. The other
chapters give rules as bold sentences that open each paragraph, followed by an example from an Apple app, with
"Important" and "Note" boxes. "Terminology and Wording" has the only tables: developer terms against user terms
(Table 12-1) and a capitalization table by element. "Use a Colon" uses screenshots of layouts with colons.

## Rules

### Designing for Yosemite

- Yosemite uses simplicity, consistency and depth to give a content-focused experience; it simplifies the UI to
  emphasise core functionality.
- The system font is an optimised Helvetica Neue, so apps and system show text consistently, and match iOS.
- A combined title bar and toolbar removes clutter without losing function.
- Icon styles are rebalanced: realistic icons share level of detail, perspective, light source and rendering;
  round graphic icons share an embossed symbol, shape and colour use.
- Translucency and vibrancy (a blending mode that lets elements absorb colour from content beneath) help people
  focus. Drop shadows, translucency and vibrant colour make the active window stand out.
- A translucent toolbar lets the window UI recede so content is prominent. A navigation sidebar (Finder) shows the
  content behind the window; an overlay with controls for window content (Maps Directions) gives a wider view of it.
- Notification Center uses a vibrant dark appearance that complements the desktop beneath it.

### App Styles and Anatomy

- Three main styles: single-window utility (Calculator, Dictionary; the user stays in the main window even if a
  preferences window opens); single-window "shoebox" (Photos: content managed entirely in the app, not the Finder);
  multiwindow document-based (Pages: one window per document, no main window needed).
- Regardless of style, an app presents content in one or more windows and its commands in the systemwide menu bar.
- UI objects fall into four categories: windows (the frame for content), menus (commands), content views (table
  view, text view, popover: show content and may hold controls), controls (buttons, sliders, checkboxes).
- Controllers, storyboards, scenes and segues: programming detail. OS X apps use fewer presentation segues and more
  containment than iOS because they have more screen space, so they rarely present one view on top of another.

### Starting and Stopping

#### Start Instantly

- Help users accomplish things right away after install.
- Avoid requiring a lot of setup information first; defer setup or configuration until it is actually needed.
- Query system preferences and Contacts to avoid asking for information already supplied; give something in return
  for each piece of information asked.
- Think twice before onboarding. Make features intuitive and discoverable first; onboarding is not a substitute for
  good app design. If used:
  - Give only the information needed to get started; give task help only when the user performs the task.
  - Use animation and interactivity so users learn by doing; add text sparingly; don't expect long passages to be
    read; use transient overlays to describe each step of a complex task; avoid screenshots of the app, which are
    not interactive and can be confused with real UI.
  - Make it easy to dismiss or skip; remember the choice and don't ask every time the app opens.
- Establish intelligent default settings so users rarely need to adjust preferences.
- Make functionality easily discoverable; users should not feel they must read a manual first.
- Don't ask users to restart. If the app relies on a restart, rethink its design.

#### Always Be Prepared to Stop and to Restart

- Most users don't distinguish closing the main window from quitting; respond to both the same way unless there is
  good reason.
- Decide whether users need to quit explicitly; a single-window app can quit when its window closes.
- Reopen in the state users left: preserve window size and location (Resume).
- Support Auto Save and Versions: users expect content saved continuously without their intervention.

### Modality

- Use a mode only when the situation calls for it: when it is critical to get attention, when a task must be
  completed before anything else, or when the task is modal by nature (a drawing tool, a font style).
- Think carefully before requiring frequent mode changes; don't chop up the workflow; reserve modes for small,
  self-contained tasks users will finish at once.
- Balance modelessness with a distraction-free experience: a mode should be discrete and full-featured, so users
  needn't exit it to get information or do a required subtask.
- Scope modality appropriately: choose the least restrictive mode. A sheet (document-modal dialog) blocks only its
  window, not the app.
- Clearly indicate the current mode: different pointers per mode, a segmented control showing the view, a popover
  as a strong sign of a self-contained task.
- Make modes easy to leave; a transient popover can close when users click outside it. Save work done in a mode in
  case users leave it by mistake.
- Use an alert only when necessary; never for information users can't act on. An alert describes the problem, why
  it happened and the options for proceeding, gives a workaround if one exists, and prevents data loss.

### Interoperability

- Be prepared for app extensions (for example Markup editing an image inside TextEdit).
- Incorporate Handoff if appropriate: identify activities users may continue on another device.
- Avoid custom file formats; use standard ones. If custom, provide import and export, and a Quick Look generator.
- Avoid calling attention to file formats; include the right filename extension; respect the user's extension
  display preference when showing file names.
- Use the same file format on all platforms supported.
- Support filename extensions so other platforms can open the files.
- Store preferences in the user defaults system (NSUserDefaults: API detail).
- Use standard protocols for data interchange; XML is preferred.
- Use Bonjour to discover devices and services; don't make users type an IP address or configure DNS.

### Feedback and Assistance

#### Keep Users Informed of Progress

- Instantly acknowledge commands and input: buttons respond visually when clicked; the pointer changes over
  different controls and areas. If a command can't be carried out, say why and what to do instead.
- Don't wait until a long task completes to show results; show partial results as soon as possible.
- Use an indicator to help users gauge how long a process will take; an estimate is enough (Finder: progress
  indicator plus optional explanatory text).
- Warn users when a task can cause unexpected, irreversible data loss. Don't warn when data loss is the expected
  outcome (moving a file to the Trash shows no alert); too many warnings get ignored.
- A faceless background process never shows a dialog or window asking for settings or information; it brings
  forward the foreground app instead.

#### Occasionally, Users Need Help

- Provide help tags (tooltips) that describe what a UI element does; they appear when the pointer rests on the
  element for a few seconds; keep them succinct; not the place to describe a higher-level task.
- Provide a task-based help book that describes control use in the context of a task.
- In most cases avoid constraining user actions; don't be paternalistic (children's apps excepted).

### Interaction and Input

#### Support the Keyboard

- All users need the keyboard sometimes; some prefer it; VoiceOver users often use only the keyboard. Full keyboard
  access mode lets users navigate windows and dialogs by keyboard.
- Provide keyboard-only alternatives: respect the standard shortcuts and create app-specific shortcuts for frequent
  commands; support full keyboard access in all custom UI elements.
- Avoid overriding the standard shortcuts (Table 68-3). Redefining one is acceptable only in rare cases: users spend
  most of their time in the app and the shortcut does not apply to its tasks, or users know the shortcut from the app
  on another platform.
- Don't create a shortcut for every command; give logical shortcuts to the most frequent commands only.

#### Gestures Can Enhance the User Experience

- Respond to the meaning of a gesture ("go to the previous page"), not the physical movement; users can remap the
  movements.
- Respond to gestures consistently with other apps ("go back" works for pages, webpages and images).
- Avoid redefining systemwide gestures (Mission Control, switching desktops), even in games.
- Handle gestures responsively, with immediate live feedback; keep work during the gesture cheap.
- Target gestures at the most specific object or view the user is likely to manipulate; a containing object only if
  it makes sense.
- Smart zoom (two-finger double-tap) magnifies semantic content: API note.
- Define custom gestures cautiously: easy to perform, not too similar to known ones.
- Never rely on a gesture as the only way to perform an action; not all users have or use a trackpad.

#### Make Entering Text Easy

- Automatically fill in text fields as users type when it is correct; if accuracy can't be guaranteed, leave fields
  empty; mark the fields the app filled (perhaps by highlighting) so users can tell them from their own input. A
  password field is always empty.
- Perform edit checks as users type (alert on a nondigit in a digits-only field).
- Defer showing a "required" icon until users leave the context without filling the field; then show an asterisk or
  icon next to the forgotten field. Don't mark every required field in advance.
- Password fields: each typed character shows as a bullet; Delete removes one bullet and moves the insertion point
  back one; double-clicking selects all bullets but they can't be copied; when the user leaves the field (Tab), the
  number of bullets changes so it doesn't reveal the password length.

### Animation

- Use subtle, meaningful animation to give feedback and show the results of actions; custom animation should
  enhance clarity and communication. Example: a duplicated TextEdit document springs from the original.
- Avoid gratuitous animation; it becomes tiresome.
- Don't make animation the focus of the experience (games excepted); the best animation helps without drawing
  attention to itself.
- Use animation to clarify the consequences of actions before commit (Dock items move aside to show where a drop
  lands).
- Animate a window's transition to and from full screen if appropriate; secondary bars below the toolbar move with
  the toolbar.
- Aim for realistic motion (the rubber-band effect at the end of scrolling).
- Animate when an object changes its properties, showing the transition, not just start and end states.
- Animate actions too fast to track so users see where something went (a minimised window flows into the Dock).
- Avoid animating routine actions of system controls (clicking a button, switching tabs).
- Avoid animating everything; most actions are best done quickly with minimal fanfare.

### Branding

- Keep branding subordinate to content and task; unobtrusive (company colours in the UI, brand elements as the
  basis of custom toolbar icons).
- Make the app itself a brand: a subtle design language used consistently for colour, shape, terminology,
  movement and behaviour (Pages, Keynote, Numbers).
- Create a memorable app icon; this is where brand elements may take centre stage.

### Color and Typography

#### Use System Colors to Integrate with System Appearances

- Use system colours: they adapt to vibrant light and dark appearances and to the "Increase contrast" and "Reduce
  transparency" accessibility settings (notification name is API detail).
- Prepare for vibrancy: menus are vibrant by default; in vibrant views use system colours and template images, not
  custom colours and full-colour images; opt out explicitly for nonvibrant content. Template images can be vibrant;
  full-colour images can't, so think before using full-colour images in a toolbar or sidebar.
- Use the four label colours to show relative importance: labelColor, secondaryLabelColor, tertiaryLabelColor,
  quaternaryLabelColor. They also apply to nontext elements (Mail: labelColor for sender and subject,
  quaternaryLabelColor for the lines between messages).
- Use system colours by their semantic meaning (controlTextColor, selectedTextColor), not just literal ones
  (redColor, blueColor), so the UI stays right when OS X updates its appearance.
- Pay attention to contrast in different contexts. Viewing in different light (including direct sunlight) is a
  quick, unscientific check; measure the luminance ratio with the WCAG 2.0 formula. Ideally the ratio is 4.5:1 or
  higher.

#### Text Should Always Be Legible

- The system font is an optimised Helvetica Neue, tuned for legibility and layout compatibility; Auto Layout lets
  apps follow slight metric changes.
- Always designate the system font by name (systemFontOfSize:); naming "Helvetica Neue" gives the nonoptimised
  version, suitable only for document content.

### Icons and Graphics

- Make graphics look professionally designed; low-quality graphics harm the perception of the whole app.
- Make graphics look great in full screen: don't just scale up; start with larger artwork and scale down.
- Make a great first impression with the app icon; decide between a realistic and a graphic style.
- Aim for realism if you depict real materials (wood, leather, metal, paper): authentic, good at all resolutions,
  coordinated with the app, enhancing understanding.
- Depict a real-world task only if it helps understanding and usability (Mail doesn't make users fold a letter or
  affix a stamp).
- Feel free to modify a real-world depiction; leave out details that don't help.
- Don't sacrifice clarity for artistic expression (a cork board in a floor-plan app confuses).

### Terminology and Wording

- Use text consistently and clearly; work with a professional writer.
- References: Apple Style Guide; then The American Heritage Dictionary (spelling wins), The Chicago Manual of Style
  (usage wins) and Words Into Type.

#### Use User-Oriented Terminology

- Avoid jargon; use terms the audience is comfortable with; specialist terms only for specialist audiences.
- Avoid developer terms. Table 12-1:

| Developer term | Equivalent user term |
|---|---|
| Cursor | Pointer |
| Data browser | Scrolling list or multicolumn list |
| Dirty document | Document with unsaved changes; unsaved document |
| Error message | Alert message; message |
| Focus ring | Highlighted area; area ready to accept user input |
| Control | Button, checkbox, slider, menu, and so forth |
| Launch | Start |
| Mouse-up event | Click |
| Override | Take the place of; take precedence over |
| Reboot | Restart |
| Sheet | Dialog |
| String | Text |
| String length | Number of characters |

- Use proper Apple terminology: users "select" a checkbox (not check, click or turn on); capitalise "Dock".

#### Create Succinct Labels for UI Elements

- Labels are concise but don't sacrifice clarity for space.
- Don't repeat clear context in a label (no "File" or "Document" in a sheet's Format pop-up; Edit menu items don't
  say what they act on).
- Use the correct capitalization style per element.
- Use an ellipsis in a menu item or button that opens a dialog; the dialog title matches the command label without
  the ellipsis.

#### Use the Right Capitalization Style in Labels and Text

- Every label uses title style or sentence style.
- Title style: capitalise every word except articles (a, an, the), coordinating conjunctions (and, or) and
  prepositions of four or fewer letters (unless part of a verb phrase: "Starting Up the Computer"); always capitalise
  the first and last word.
- Sentence style: capitalise the first word and proper nouns and adjectives only.

| Element | Style | Examples |
|---|---|---|
| Menu titles | Title | Highlight Color, Number of Recent Items, Location, Refresh Rate |
| Menu items | Title | Save a Version, Add Sender to Contacts, Log Out, Make Alias, Go To…, Go to Page…, Outgoing Mail |
| Push buttons | Title | Add to Favorites, Don't Save, Set Up Printers, Restore Defaults, Set Key Repeat |
| Toolbar item labels | Title | Reading List, Zoom to Fit, New Folder, Reply All, Get Mail |
| Labels that are not full sentences (group box or list headings) | Title | Mouse Speed, Total Connection Time, Account Type |
| Options that are not strictly labels (radio button or checkbox text) | Sentence | Enable polling for remote mail; Cache DNS information every ___ minutes; Show displays in menu bar; Maximum number of downloads |
| Dialog messages | Sentence | Checking for new software…; Are you sure you want to quit? |

#### Use Contractions Cautiously

- Contractions are fine where space is short if they don't alter the operative word (Don't Allow Printing, Don't
  Allow Modifying, Don't Allow Copying). Avoid them when they change the key word ("contains" / "does not contain").
- Avoid noun-plus-verb contractions ("Apple's going to") and uncommon ones ("it'll", "should've").

#### Use Abbreviations and Acronyms That Users Understand

- Judge each abbreviation by the intended users: CD for everyone; CMYK for colour specialists.
- Prefer the abbreviation when it is better known than the spelled-out form (Cc, DVD).
- Define a potentially unfamiliar abbreviation at first use in help.

#### Use an Ellipsis When More Input Is Required

- Use an ellipsis when the action requires specific input (Open…, Find…, Print…), is done in a separate window or
  dialog (Preferences…, Customize Toolbar…, App Store…), or always shows an alert warning of a dangerous outcome with
  an alternative (Restart…, Shut Down…, Log Out…). Check whether an always-alert command really needs confirmation.
- Don't use an ellipsis when no input is needed (New, Save a Version, Duplicate), when the action is completed by
  opening a panel (Get Info, About This App, Show Inspector), or when an alert appears only sometimes (Close).
- An ellipsis also marks truncated text; truncate in the middle to keep the beginning and end.
- Type the real ellipsis character (Option-;), never three periods; assistive apps can't read three periods and
  they space differently.

#### Use a Colon to Connect a Label with Controls

- Use a colon in text that introduces controls; it forms a visual group.
- No colon in a control's own label (push button, command pop-down title), menu items and titles (unless
  user-created), tab and segmented controls, or table column headings.
- Don't show a colon as a path separator; use "/" for a raw pathname (almost never needed); never put a pathname in
  a window title.
- No colon in a group box title; the box does the colon's job.
- Use a colon in text before a control on the same line, before the first control of a vertical or horizontal
  list, above a control, and in checkbox or radio text that introduces a second control. Disable the second control
  while the checkbox or radio is unselected.
- A colon is optional before a control inside a sentence: recommended when the control's value ends the sentence
  ("Minimize windows using: Genie effect"); optional when text follows; decide by whether it breaks the phrase
  awkwardly.

#### Remove Extraneous Space Between Sentences

- Use a single space between sentences.

### Integrating with OS X

#### Use Standard UI Elements Correctly

- Standard elements are familiar, consistent, work in vibrant contexts and update automatically.
- Don't assign new behaviours to built-in elements.
- Don't create a custom element that looks or behaves like a standard one.
- If you need a new behaviour, design a new element that gives a unique benefit.
- Avoid replicating an element from another platform.
- A custom element gets no automatic updates; you own revising it.
- Standard elements don't make an app indistinguishable; differentiate where it matters.

#### Reach as Many Users as Possible

- Plan for accessibility and internationalization from the start (VoiceOver, zoom, full keyboard access).
- Internationalize: separate user-visible text and images from code.
- Plan to localize visible UI; use Auto Layout so localizers needn't redesign for longer text.
- Make graphics and symbols unambiguous and inoffensive, or localize them (holiday imagery for seasons).
- Respect locale preferences for dates, times, numbers and money.
- Support different address formats.
- Make text easy to translate; avoid colloquialisms; U.S. English text can grow up to 50 percent when translated.
- Use complete sentences in string resources; don't concatenate fragments.
- Allow for text size, location and direction (right-to-left); lay out by logical, not visual, position, mirroring
  for right-to-left.

#### Provide an OS X Experience

- Embrace vibrancy (NSVisualEffectView for custom views).
- Respect the single menu bar; don't put menu bars in windows.
- Integrate Spotlight (importer for custom formats).
- Cooperate with the Dock; never interfere with its position.
- Create high-quality icons.
- Respect the multilayered window environment.
- Support modelessness: use sheets and popovers; make modes clear and easy to enter and leave.
- Put files in the proper locations.
- Support the multiuser environment and fast user switching; don't assume exclusive access to resources.
- Support gestures.
- Use display names for files, folders and apps.
- Don't override system-reserved shortcuts; respect Apple-recommended ones.
- Support drag and drop, with keyboard alternatives.
- Support the Clipboard; implement cut, copy and paste; don't change the Clipboard on app switch.

## What still holds

- Let people start at once: defer setup, use good defaults, never require a restart; onboarding is a last resort,
  short, interactive and skippable.
- Reopen where the person left off; save continuously.
- Use modes sparingly, choose the least restrictive one, show the current mode, make it easy to leave.
- Acknowledge every input at once, show partial results, give progress estimates, warn only on unexpected data loss.
- Keyboard alternatives for everything; keep standard shortcuts; shortcuts only for frequent commands.
- Never rely on one input method (a gesture) alone.
- Text entry: autofill only when correct and marked; validate as people type; flag missing required fields on leave.
- Animation with a purpose only; never on routine control actions.
- Use colour by semantic role, with a hierarchy of four text levels and contrast of at least 4.5:1.
- User words, not developer words; one capitalization style per element type; real ellipsis for "more input";
  colon rules for introductory text.
- Standard elements used for their standard meaning; internationalize from the start (50 percent growth, whole
  sentences, logical layout).
- Not taken: Yosemite's vibrancy, translucency and drop-shadow look, Helvetica Neue, realistic textures, and the
  title case for menus and buttons (the system uses sentence case). OS X services (Handoff, Bonjour, Spotlight,
  Dock, fast user switching) are outside the scope.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2014-ui-design-basics-01 | Simplify the UI to emphasise core function and keep a content-focused experience. | adopt | | principles |
| 2014-ui-design-basics-02 | Use the optimised system font so app and system text match. | leave | superseded by the current HIG: reference/apple-foundations/typography.md; the system uses its own faces. | typography |
| 2014-ui-design-basics-03 | Combine title bar and toolbar into one area to remove clutter. | adapt | One top bar holds title and actions; see app-shell regions. | app-shell |
| 2014-ui-design-basics-04 | Translucency, vibrancy and drop shadows make the active window stand out and let toolbars and sidebars recede. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; the system uses opaque surfaces and its elevation levels. | elevation, surface |
| 2014-ui-design-basics-05 | Vibrant dark appearance for Notification Center. | leave | dark theme only; light theme only. | colour |
| 2014-ui-design-basics-06 | Choose one app style: single-window utility, shoebox, or multiwindow document-based. | adapt | Map to the guide's templates: tool page, dashboard, reading page. | app-shell, tool-page |
| 2014-ui-design-basics-07 | Present content in windows and commands in the systemwide menu bar. | adapt | A web app has no system menu bar; commands sit in the top bar and menus. | app-shell, menu |
| 2014-ui-design-basics-08 | Desktop apps have room for containment; avoid presenting one view on top of another. | adopt | Prefer panes and split layouts to stacked overlays. | app-shell, layout |
| 2014-ui-design-basics-09 | Let users get started right away; defer setup until it is needed. | adopt | | app-shell, form |
| 2014-ui-design-basics-10 | Don't ask for information already available; give something back for each piece asked. | adopt | | form |
| 2014-ui-design-basics-11 | Onboarding is not a substitute for good design; think twice before adding it. | adopt | | principles |
| 2014-ui-design-basics-12 | Onboarding gives only what is needed to start; task help only during the task. | adopt | | popover-dialog, messages |
| 2014-ui-design-basics-13 | Onboarding teaches by doing; little text; transient step overlays; no screenshots of the app. | adopt | | popover-dialog |
| 2014-ui-design-basics-14 | Onboarding is easy to skip; remember the choice. | adopt | | popover-dialog |
| 2014-ui-design-basics-15 | Establish intelligent defaults so settings rarely need changing. | adopt | | form |
| 2014-ui-design-basics-16 | Make functionality discoverable without a manual. | adopt | | principles |
| 2014-ui-design-basics-17 | Never ask users to restart. | adopt | | app-shell |
| 2014-ui-design-basics-18 | Treat closing the main window and quitting alike; a single-window app may quit on close. | leave | outside the desktop-only scope; app lifecycle belongs to the host OS, not the drawn UI. | app-shell |
| 2014-ui-design-basics-19 | Reopen in the state the user left, including size and position of windows and panes. | adopt | Restore pane widths, scroll and selection. | app-shell |
| 2014-ui-design-basics-20 | Save content continuously without user intervention. | adopt | | form |
| 2014-ui-design-basics-21 | Use a mode only when attention is critical, a task must finish first, or the task is modal by nature. | adopt | | popover-dialog |
| 2014-ui-design-basics-22 | Avoid frequent mode changes; reserve modes for small, self-contained tasks. | adopt | | popover-dialog |
| 2014-ui-design-basics-23 | A mode is full-featured: no need to leave it for information or a subtask. | adopt | | popover-dialog |
| 2014-ui-design-basics-24 | Choose the least restrictive mode; a sheet blocks only its window. | adapt | Prefer a popover or a dialog scoped to its area over an app-wide modal; see reference/apple-foundations/modality.md. | popover-dialog |
| 2014-ui-design-basics-25 | Clearly show the current mode (pointer, segmented control, popover). | adopt | Selected state of the mode control. | interaction, tabs |
| 2014-ui-design-basics-26 | Make modes easy to leave; a transient popover closes on an outside click. | adopt | Escape and outside click close; focus returns. | popover-dialog |
| 2014-ui-design-basics-27 | Save work done in a mode in case users leave by mistake. | adopt | | popover-dialog, form |
| 2014-ui-design-basics-28 | Use an alert only when necessary; never for information users can't act on. | adopt | | popover-dialog, messages |
| 2014-ui-design-basics-29 | An alert says the problem, why, and the options; gives a workaround; prevents data loss. | adopt | | writing, popover-dialog |
| 2014-ui-design-basics-30 | Be prepared for app extensions and Handoff. | leave | outside the desktop-only scope; OS services. | principles |
| 2014-ui-design-basics-31 | Prefer standard file formats; provide import and export for custom ones. | adopt | | principles |
| 2014-ui-design-basics-32 | Don't call attention to file formats; respect the extension display preference. | leave | outside the desktop-only scope; Finder preference. | writing |
| 2014-ui-design-basics-33 | Same file format on all platforms; support filename extensions. | adopt | | principles |
| 2014-ui-design-basics-34 | Store preferences with user defaults; exchange data in XML. | leave | outside the desktop-only scope; implementation detail. | principles |
| 2014-ui-design-basics-35 | Discover devices with Bonjour; never make users type an IP address or configure DNS. | leave | outside the desktop-only scope; network service. | form |
| 2014-ui-design-basics-36 | Instantly acknowledge every command and input; controls respond visually; the pointer changes over controls. | adopt | Pressed and hover states. | interaction |
| 2014-ui-design-basics-37 | If a command can't run, say why and what to do instead. | adopt | | writing, messages |
| 2014-ui-design-basics-38 | Show partial results as soon as possible during a long task. | adopt | | progress, motion |
| 2014-ui-design-basics-39 | Use an indicator, optionally with text, to estimate how long a process takes. | adopt | | progress |
| 2014-ui-design-basics-40 | Warn before unexpected irreversible data loss; don't warn when loss is the intended result. | adopt | | popover-dialog, messages |
| 2014-ui-design-basics-41 | A background process never shows its own dialog; it brings the foreground app forward. | leave | outside the desktop-only scope; process model. | popover-dialog |
| 2014-ui-design-basics-42 | Help tags describe what an element does, appear after the pointer rests, are succinct, and never describe a higher-level task. | adapt | Tooltip delay comes from the motion token, not "a few seconds"; see reference/components/tooltip.md. | tooltip |
| 2014-ui-design-basics-43 | Provide task-based help. | adopt | | writing |
| 2014-ui-design-basics-44 | Avoid constraining user actions; don't be paternalistic. | adopt | | principles |
| 2014-ui-design-basics-45 | Provide keyboard-only alternatives for every action. | adopt | | accessibility |
| 2014-ui-design-basics-46 | Support full keyboard navigation in every custom element. | adopt | | accessibility, interaction |
| 2014-ui-design-basics-47 | Don't override standard shortcuts; redefine only in rare, stated cases. | adopt | | accessibility, menu |
| 2014-ui-design-basics-48 | Give shortcuts only to the most frequent commands. | adopt | | menu |
| 2014-ui-design-basics-49 | Respond to a gesture's meaning, consistently with other apps; don't redefine system gestures. | leave | outside the desktop-only scope; trackpad gestures belong to the OS and browser. | interaction |
| 2014-ui-design-basics-50 | Handle direct manipulation with immediate live feedback. | adopt | | interaction |
| 2014-ui-design-basics-51 | Target an interaction at the most specific object the user means to manipulate. | adopt | | interaction |
| 2014-ui-design-basics-52 | Define custom gestures cautiously. | leave | outside the desktop-only scope; no custom trackpad gestures. | interaction |
| 2014-ui-design-basics-53 | Never make a gesture the only way to perform an action. | adopt | Every drag or gesture has a button or menu command. | interaction, accessibility |
| 2014-ui-design-basics-54 | Autofill only when correct; mark the fields the app filled; never prefill a password. | adopt | | text-field, form |
| 2014-ui-design-basics-55 | Check input as it is typed. | adapt | Validate on leaving the field, per reference/apple-foundations/entering-data.md, not on each keystroke. | text-field, form |
| 2014-ui-design-basics-56 | Don't mark required fields in advance; flag a forgotten field when the user leaves the context. | leave | superseded by the current HIG: reference/apple-foundations/entering-data.md; required data is made clear before proceeding. | form |
| 2014-ui-design-basics-57 | Password field: bullets per character; can't be copied; bullet count changes on leaving the field. | adapt | Use the platform password input; bullets, no copy. | text-field |
| 2014-ui-design-basics-58 | Use subtle, meaningful animation for feedback and results. | adopt | | motion |
| 2014-ui-design-basics-59 | Avoid gratuitous animation; animation is never the focus. | adopt | | motion |
| 2014-ui-design-basics-60 | Animate to preview the consequence of an action before commit (items move aside for a drop). | adopt | | motion, interaction |
| 2014-ui-design-basics-61 | Animate the transition to and from full screen, with secondary bars moving with the toolbar. | leave | outside the desktop-only scope; full-screen windows belong to the OS. | motion |
| 2014-ui-design-basics-62 | Aim for realistic motion (rubber band at the scroll end). | adapt | Use the motion tokens' easing; no bounce. | motion |
| 2014-ui-design-basics-63 | Animate a change of an object's properties and actions too fast to follow. | adopt | | motion |
| 2014-ui-design-basics-64 | Don't animate routine control actions (button clicks, tab switches); don't animate everything. | adopt | | motion |
| 2014-ui-design-basics-65 | Keep branding subordinate to content and task. | adopt | | principles |
| 2014-ui-design-basics-66 | Make the app a brand through one subtle design language for colour, shape, words, motion and behaviour. | adopt | That is the design system itself. | principles |
| 2014-ui-design-basics-67 | Brand elements take centre stage in the app icon. | adopt | | icons |
| 2014-ui-design-basics-68 | Use system colours so the UI adapts to increased contrast and reduced transparency. | adapt | Use the colour role tokens; provide an increased-contrast set. | colour, accessibility |
| 2014-ui-design-basics-69 | Prepare for vibrancy: template images and system colours in vibrant views. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; no vibrant views. | colour |
| 2014-ui-design-basics-70 | Use four label colours (primary to quaternary) for relative importance, also for nontext elements. | adapt | Text tokens step down by contrast; the faintest is for rules only, as Mail does. | colour, text-styles |
| 2014-ui-design-basics-71 | Use colours by semantic meaning, not literal value. | adopt | Roles, not hex values. | colour |
| 2014-ui-design-basics-72 | Contrast ratio 4.5:1 or higher by the WCAG formula, not by eye. | adopt | | colour, accessibility |
| 2014-ui-design-basics-73 | Designate the system font by name, not "Helvetica Neue". | leave | superseded by the current HIG: reference/apple-foundations/typography.md; the system names its own faces in tokens. | typography |
| 2014-ui-design-basics-74 | Make graphics look professionally designed. | adopt | | images, icons |
| 2014-ui-design-basics-75 | Start with large artwork and scale down; don't scale up for full screen. | adopt | | images |
| 2014-ui-design-basics-76 | Realistic textures (wood, leather, metal, paper) when depicting real materials. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; no textures. | surface |
| 2014-ui-design-basics-77 | Depict a real task only when it helps understanding and usability; simplify freely. | adopt | | principles |
| 2014-ui-design-basics-78 | Don't sacrifice clarity for artistic expression. | adopt | | principles, images |
| 2014-ui-design-basics-79 | Work with a professional writer; follow a style guide (Chicago for usage, American Heritage for spelling). | adapt | The guide's Writing page is the style guide. | writing |
| 2014-ui-design-basics-80 | Avoid jargon; specialist terms only for specialist users. | adopt | | writing |
| 2014-ui-design-basics-81 | Replace developer terms with user terms (Table 12-1: pointer, not cursor; text, not string). | adopt | | writing |
| 2014-ui-design-basics-82 | Use standard terms for standard parts ("select" a checkbox). | adopt | | writing, checkbox-radio |
| 2014-ui-design-basics-83 | Concise labels; don't repeat context the label already has. | adopt | | writing |
| 2014-ui-design-basics-84 | Every label uses either title or sentence style, chosen by element type. | adapt | One style for all: sentence case; see reference/apple-foundations/writing.md. | writing |
| 2014-ui-design-basics-85 | Title style for menu titles, menu items, push buttons, toolbar labels and headings. | leave | superseded by the current HIG: reference/apple-foundations/writing.md; sentence case everywhere. | writing, menu, button |
| 2014-ui-design-basics-86 | Sentence style for checkbox and radio text and dialog messages. | adopt | | writing, checkbox-radio |
| 2014-ui-design-basics-87 | Use contractions only where they don't change the operative word; avoid noun-verb and uncommon ones. | adopt | | writing |
| 2014-ui-design-basics-88 | Use abbreviations the users know; prefer ones better known than the full form; define at first use in help. | adopt | | writing |
| 2014-ui-design-basics-89 | Ellipsis on a command that needs input, opens a dialog, or always alerts; the dialog title matches the command. | adopt | | writing, menu, button |
| 2014-ui-design-basics-90 | No ellipsis when no input is needed, a panel opens, or an alert appears only sometimes. | adopt | | writing, menu, button |
| 2014-ui-design-basics-91 | Truncate long names in the middle with an ellipsis to keep the start and end. | adopt | | writing, data-table |
| 2014-ui-design-basics-92 | Use the real ellipsis character, never three periods. | adopt | | writing |
| 2014-ui-design-basics-93 | Colon after text that introduces controls; none in control labels, menus, tabs, segments, column headings or group titles. | adapt | Field labels follow the guide's form pattern; keep the rule of no colons in control labels, menus, tabs and headings. | writing, form |
| 2014-ui-design-basics-94 | Disable a dependent control while its checkbox or radio is unselected. | adopt | | checkbox-radio, form |
| 2014-ui-design-basics-95 | Use "/" for a raw path; never put a path in a window title. | adopt | | writing |
| 2014-ui-design-basics-96 | One space between sentences. | adopt | | writing |
| 2014-ui-design-basics-97 | Don't assign new behaviours to standard elements or make custom ones that look like standard ones. | adopt | | principles, interaction |
| 2014-ui-design-basics-98 | A new behaviour gets a new element with a unique benefit; don't copy another platform's elements. | adopt | | principles |
| 2014-ui-design-basics-99 | Plan accessibility and internationalization from the start. | adopt | | accessibility |
| 2014-ui-design-basics-100 | Separate text and images from code; localize visible UI; let layout absorb longer text. | adopt | | writing, layout |
| 2014-ui-design-basics-101 | Allow up to 50 percent growth of U.S. English text in translation. | adopt | | writing, layout |
| 2014-ui-design-basics-102 | Use complete sentences in strings; never concatenate fragments. | adopt | | writing |
| 2014-ui-design-basics-103 | Make symbols unambiguous and inoffensive, or localize them. | adopt | | icons |
| 2014-ui-design-basics-104 | Respect locale formats for dates, times, numbers and addresses. | adopt | | writing |
| 2014-ui-design-basics-105 | Lay out by logical position so the layout mirrors for right-to-left. | adopt | | layout |
| 2014-ui-design-basics-106 | Respect the single menu bar; no menu bars in windows. | leave | outside the desktop-only scope; a web app has no system menu bar. | app-shell |
| 2014-ui-design-basics-107 | Integrate Spotlight, cooperate with the Dock, use proper file locations, support fast user switching, use display names. | leave | outside the desktop-only scope; OS services. | app-shell |
| 2014-ui-design-basics-108 | Support modelessness; use sheets and popovers over app-modal dialogs. | adopt | | popover-dialog |
| 2014-ui-design-basics-109 | Don't override system-reserved shortcuts; respect recommended ones. | adopt | | accessibility, menu |
| 2014-ui-design-basics-110 | Support drag and drop with keyboard alternatives. | adopt | See reference/apple-foundations/drag-and-drop.md. | interaction |
| 2014-ui-design-basics-111 | Support cut, copy and paste. | adopt | | interaction |

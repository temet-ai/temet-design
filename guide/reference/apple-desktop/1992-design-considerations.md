---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): General Design Considerations"
document: Macintosh Human Interface Guidelines (1992)
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "39-56"
printed_pages: "15-32"
chapters: [General Design Considerations]
read: in full
guide_pages: [principles, accessibility, writing, images, icons, data-table, layout, button, text-field, text-styles, typography, form, popover-dialog, menu, colour, status-label, chart, messages, motion, interaction, tooltip, inline-message]
---

# Macintosh Human Interface Guidelines (1992): General Design Considerations

## Chapter structure

Chapter 2 covers three areas to plan for from the start: worldwide compatibility (script systems and cultural
sensitivity), universal access (people with disabilities using alternative input and output devices), and
collaborative computing (people working in groups on networks). Sections in order: Worldwide Compatibility (Cultural
Values, Resources, Language Differences, Text Display and Text Editing, Default Alignment of Interface Elements,
Keyboards, Fonts); Universal Access (People With a Physical, Visual, Hearing, Speech or Language Disability, People
With a Seizure Disorder); Collaborative Computing (Concern for Other Users, User Identification, Access Privileges,
Passwords, Data Encryption for Security, Clear Communications, Displaying the Current State of Data, Communicating
With Other Environments, Network Transparency). Nine figures: Finder menu bars in six languages (2-1), English and
Arabic dialogs (2-2), dialog item rectangles of different and equal sizes (2-3) and reversed (2-4), the Keyboard menu
(2-5), font boundaries (2-6), the Sound control panel (2-7), a file server shutdown message (2-8), and the AppleShare
connect dialog with a bulleted password (2-9). Rules are prose imperatives with two bulleted lists (four
assumptions to avoid; password guidelines). Implementation detail is referred to Inside Macintosh.

## Rules

### General Design Considerations

- Plan for worldwide compatibility, universal access and collaborative computing from the beginning of development;
  it saves time, money and problems.

#### Worldwide Compatibility

- Include worldwide compatibility from the start; adding script support after the product is complete is much
  harder. Make the application easy to localise. Localising means translating menus, dialog boxes, alert boxes and
  content areas into a language or regional dialect.
- The Script Manager and text-handling managers, and Inside Macintosh: Text, Overview and the Guide to Macintosh
  Software Localization, carry the implementation (Toolbox detail).

#### Cultural Values

- Make sure visible interface elements can be localised. Colour, graphics, calendars, text and the representation of
  time differ between regions (US file folders are flat with tabs; European ones are like narrow cardboard boxes).
  You may localise graphics or text colours per region.
- Graphics can offend: cultures give different values to creatures, plants and objects (the owl means wisdom in the
  US, witchcraft in Central America).
- Avoid seasons, holidays or calendar events in software for worldwide distribution, and graphics of holidays or
  seasons (Christmas trees, pumpkins, snow), or make sure they can be localised.
- Calendars differ (Gregorian; Arabic, Jewish and Chinese lunar calendars; business and religious calendars side by
  side). Be flexible with dates; you may let the user change the representation of time. Use the text utilities to
  handle numbers, dates and sorting.

#### Resources

- Store region-dependent information in resources so text the user sees can be translated without changing code.
- Consider text size, location and direction: text size varies by language; most Middle Eastern languages read right
  to left; text location in a window should be easy to change. Use the script management system.

#### Language Differences

- Be wary of colloquial phrases and nonstandard usage and syntax. Choose words carefully for menu command names and
  for messages in dialog boxes, alert boxes and help balloons.
- Translated text can become up to 50 percent larger than U.S. English. Text needs room to grow up, down and sideways
  (Figure 2-1).
- Use complete sentences whenever possible. Don't build sentences by concatenating phrases: word order changes in
  translation (German usually puts the verb last).

#### Text Display and Text Editing

- Several scripts may be shown at once; writing systems differ in character and line direction, character set size,
  and context-dependent characters. With a non-Roman script installed, at least two scripts are available.
- Avoid four assumptions: characters aren't always 1 byte (they can be 2); text isn't always left-aligned and read
  left to right; text isn't always read by a person (it may be spoken by text-to-speech); system and application fonts
  aren't always Chicago and Geneva.

#### Default Alignment of Interface Elements

- Localised dialog text may get longer or shorter, and control alignment may change: Arabic and Hebrew dialogs align
  right to left (Figure 2-2).
- When alignment is reversed, elements must still line up vertically: make the display rectangles of dialog items the
  same size (Figures 2-3, 2-4).
- Make dialog items shorter than the width of the dialog box, or reversed text falls outside the box.

#### Keyboards

- A script system can hold several keyboard layouts and support several physical keyboards; double-byte scripts add
  input methods.
- The OS adds a Keyboard menu when more than one script system is present or a localizable resource flag is set. Its
  icon sits between the Help menu and the Application menu icons; each layout has a small keyboard icon, and the
  active layout's icon shows in the menu bar. Layouts and input methods are grouped by script, separated by dotted
  lines (black-and-white) or gray lines (colour). One layout or input method and one physical keyboard are active at a
  time, marked with a checkmark (Figure 2-5).
- If you develop keyboards, keyboard resources or input methods, provide custom keyboard icons (see "Keyboard Icons",
  printed page 252).

#### Fonts

- With non-Roman scripts, don't assume font sizes; let the user choose them. System or application fonts may be
  preset to 12 or 18 points; font resource ID 0 isn't always Chicago.
- Use system and application fonts when the user can't choose the font, but don't hard-code Roman values. If you must
  assign sizes, get the script's fonts and sizes from the Script Manager.
- Use proper font names as defined by worldwide system software; where possible show font names in their own script
  and font in the Font menu.
- Diacritics may extend above the ascent line; some fonts (Japanese) reach the edges of the font rectangle. Leave
  room between lines and between the top and bottom lines and any enclosing rectangle (Figure 2-6).

#### Universal Access

- Universal access means products everyone can use, including people with a disability (about 43 million people in
  the US). US law requires access for employees of agencies that buy office equipment. Plan it in from the start.
- Increase productivity for the whole audience; don't overcompensate. Don't add disability-access features that get
  in the way of other users: they should be additional ways in, not the primary input and output.
- Following the Chapter 1 principles meets most users' needs. Contact Apple's Worldwide Disability Solutions Group
  for more.

#### People With a Physical Disability

- Hardware: no physical barriers to storage media (a disk drive latch is hard to open with a mouth-held pencil).
- Give a mouse method and an alternative keyboard method for tasks. This doesn't mean a keyboard equivalent for every
  menu item.

#### People With a Visual Disability

- Handling different text sizes helps; you can provide a "zoom" feature that enlarges characters or graphics.
- Don't use only colour coding for important information. Colour coding is always redundant to other cues: text,
  position or highlighting.
- Letting users choose the colours that convey information lets them pick colours that suit their needs.

#### People With a Hearing Disability

- Important sound cues are also visible. Never rely solely on sound for important information.
- If you don't supplement all audible messages with visual ones automatically, let the user choose visible messages
  instead. Example: system beep volume 0 flashes the menu bar (Figure 2-7).
- Hardware: visible activity lights besides mechanism sound; support external amplification (a speaker or headphone
  jack).

#### People With a Speech or Language Disability

- Augmentative and assistive communication software emulates keyboard and mouse input to drive applications,
  windows, dialogs and the desktop. Don't block it: don't talk directly to the keyboard and mouse hardware.

#### People With a Seizure Disorder

- Some flicker frequencies can trigger seizures. Avoid refresh rates from 10 to 50 Hz; 15 to 30 Hz is the most
  problematic.

#### Collaborative Computing

- Group products follow all the standard guidelines; the main concern is a good experience for the group.

#### Concern for Other Users

- The user who controls a shared resource (document, application, storage) needs to know the consequences for its
  other users, especially before ending sharing or disconnecting them. Build clear communication about the shared
  resource between users. Example: a message to connected users that a file server is closing so they can finish and
  disconnect without losing data (Figure 2-8).

#### User Identification

- Let the owner of a shared resource find out as much as possible (name, location, access privileges) about the people
  using it. "Guest" tells the owner nothing and prevents follow-up.

#### Access Privileges

- Products give different people different rights (change, read only, no view).
- Provide a simple, clear way to assign access privileges and show users clearly what they are. Avoid interfaces that
  make it easy to give access unintentionally without showing the mistake: make clear what is shared and with whom.

#### Passwords

- Make the password interface as clear as possible.
- Allow letters and numbers in passwords.
- Allow passwords as long as is practical.
- Never show the password in clear text, not even while typing; show a bullet for each character. Delete erases one
  character.
- Provide a way to verify the password when entered or changed: ask for it twice to catch typing errors (Figure 2-9).

#### Data Encryption for Security

- Encrypt sensitive data such as passwords stored on shared servers or sent across networks.
- Tell the user whether their data is encrypted.

#### Clear Communications

- Networked communication loses voice, gesture and expression; support contextual clues (font styles and sizes,
  punctuation, colours, graphics, sounds, animation).

#### Displaying the Current State of Data

- When many people work on the same data, make clear to everyone what is happening at all times. Give a visual clue
  to the current state of data visible to several people but editable by one; make the clue accessible to people with
  a visual disability and their assistive software.
- If one person is editing, others can't edit at the same time.
- Make clear to all users which information they may change and which not; say why something can't be changed now.
- Display a change to shared data immediately in every view of it (a new document appears at once in every open
  window of an AppleShare volume).

#### Communicating With Other Environments

- Software should follow the platform's guidelines and stay consistent with other applications on it, even when
  talking to other systems.
- Messages may lose context across systems (missing fonts). Preserve the integrity of communication as far as
  possible; if data will be lost in migration, notify the receiving user.

#### Network Transparency

- Make the product as self-configuring as possible so users don't face network details; make remote resources as
  simple to use as local ones.

## What still holds

- Design for localisation from the start: external strings, room for 50 percent longer text, no concatenated
  sentences, no colloquialisms.
- Don't assume text direction, byte length, a human reader or a particular font; layouts mirror cleanly.
- Culturally neutral graphics; flexible dates, numbers and sorting per locale.
- Every task works by pointer and by keyboard.
- Colour is never the only carrier of meaning; sound is never the only carrier.
- Let users enlarge text; don't hard-code font sizes.
- No flashing in the seizure range.
- Don't block assistive software that emulates keyboard and mouse.
- Sharing: show who uses a shared item, what access each person has and what is shared; show live state and why an
  item can't be edited; warn before cutting others off.
- Passwords masked with a bullet per character; letters and numbers; long; confirm on set or change.
- Not taken: the Keyboard menu, Chicago and Geneva, Script Manager details, disk-drive latches, activity lights and
  speaker jacks, AppleShare specifics.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-design-considerations-01 | Plan worldwide, accessibility and collaboration support from the start of development. | adopt | | principles, accessibility |
| 1992-design-considerations-02 | Make the product easy to localise: menus, dialogs, alerts and content translatable. | adopt | | writing |
| 1992-design-considerations-03 | Script Manager and text-handling managers carry the implementation. | leave | outside the desktop-only scope: Macintosh Toolbox | - |
| 1992-design-considerations-04 | Visible elements can be localised; colour, graphics, calendars and time differ by region. | adopt | | images, writing |
| 1992-design-considerations-05 | Graphics may offend; meanings of creatures, plants and objects differ by culture. | adopt | Prefer abstract icons from the system set; review illustrations for worldwide use. | images, icons |
| 1992-design-considerations-06 | Avoid seasons, holidays and calendar events and their graphics, or make them localisable. | adopt | | images |
| 1992-design-considerations-07 | Be flexible with dates and calendars; let the user change the representation of time. | adapt | Format dates, times, numbers and sorting with the locale (`Intl`), per reference/apple-foundations/right-to-left.md. | writing, data-table |
| 1992-design-considerations-08 | Store user-visible text outside code so it can be translated without code changes. | adapt | Strings in message catalogues, not inline in components. | writing |
| 1992-design-considerations-09 | Plan for text size, location and direction changes; text location easy to change. | adapt | CSS logical properties and flex or grid order so `dir="rtl"` mirrors layout (reference/apple-foundations/right-to-left.md). | layout |
| 1992-design-considerations-10 | Avoid colloquial phrases and nonstandard usage; choose command names and messages carefully. | adopt | | writing |
| 1992-design-considerations-11 | Translated text can grow up to 50 percent; leave room to grow up, down and sideways. | adapt | No fixed widths on labels or buttons; layouts tested with 50 percent longer strings. | layout, button |
| 1992-design-considerations-12 | Use complete sentences; don't concatenate phrases into sentences. | adopt | Whole-sentence strings with placeholders. | writing |
| 1992-design-considerations-13 | Don't assume 1-byte characters. | adopt | Count and truncate by grapheme, not byte. | text-field |
| 1992-design-considerations-14 | Don't assume left-aligned, left-to-right text. | adapt | `text-align: start`, never `left` (right-to-left-02). | text-styles, layout |
| 1992-design-considerations-15 | Don't assume text is read by a person; it may be spoken. | adopt | Accessible names and reading order make sense when spoken. | accessibility |
| 1992-design-considerations-16 | Don't assume the system fonts. | adapt | Font stacks with fallbacks per script; metrics from tokens, not hard-coded per face. | typography |
| 1992-design-considerations-17 | Mirrored dialog items stay aligned: give items equal-width boxes. | adapt | Form fields in a column share one width so mirroring keeps edges aligned. | form, layout |
| 1992-design-considerations-18 | Make dialog items shorter than the dialog width. | adopt | Content wraps inside the dialog; nothing overflows its frame. | popover-dialog |
| 1992-design-considerations-19 | Keyboard menu for script systems, layouts and input methods. | leave | outside the desktop-only scope: OS input-method service | - |
| 1992-design-considerations-20 | Provide custom keyboard icons for keyboard layouts and input methods. | leave | outside the desktop-only scope: OS keyboard resources | - |
| 1992-design-considerations-21 | Don't assume font sizes; let the user choose them. | adapt | Sizes in rem so the user's text size and zoom apply (accessibility-04 in reference/apple-foundations/accessibility.md). | typography, accessibility |
| 1992-design-considerations-22 | Get fonts and sizes from the Script Manager; show font names in their own script. | leave | outside the desktop-only scope: Macintosh Toolbox and Font menu | - |
| 1992-design-considerations-23 | Leave room for diacritics and tall glyphs between lines and inside enclosing boxes. | adopt | Line heights and control padding never clip ascenders or diacritics. | typography, text-field |
| 1992-design-considerations-24 | Universal access is planned in from the start. | adopt | | accessibility |
| 1992-design-considerations-25 | Access features are additional ways in; they don't get in the way of other users. | adopt | | accessibility |
| 1992-design-considerations-26 | No physical barriers to storage media. | leave | outside the desktop-only scope: hardware | - |
| 1992-design-considerations-27 | Every task has a mouse method and a keyboard method; not every menu item needs a shortcut. | adopt | | accessibility, menu |
| 1992-design-considerations-28 | Support larger text or a zoom feature. | adapt | Layouts hold at 200 percent zoom and text size (accessibility-04). | accessibility |
| 1992-design-considerations-29 | Never use colour coding alone; it is redundant to text, position or highlighting. | adopt | Status is icon plus word plus colour. | colour, status-label, accessibility |
| 1992-design-considerations-30 | Let users choose the colours that convey information. | adapt | Chart palette swappable by tokens; status keeps icon and word so colour choice never carries meaning alone (accessibility-12). | chart, colour |
| 1992-design-considerations-31 | Never rely solely on sound; important sound cues are also visible. | adopt | Any sound has a toast, banner or focus move. | messages, accessibility |
| 1992-design-considerations-32 | Let the user choose visible messages instead of sounds (beep at 0 flashes the menu bar). | adapt | The system shows visual messages by default; sound is optional. | messages |
| 1992-design-considerations-33 | Hardware activity lights and external sound amplification. | leave | outside the desktop-only scope: hardware | - |
| 1992-design-considerations-34 | Don't block assistive software that emulates keyboard and mouse input. | adopt | Native elements and standard events; no input that only raw hardware events can reach. | accessibility |
| 1992-design-considerations-35 | Avoid flicker from 10 to 50 Hz; 15 to 30 Hz is worst. | adapt | Nothing flashes more than three times per second (WCAG 2.3.1); no blinking UI. | motion, accessibility |
| 1992-design-considerations-36 | Group products follow all standard guidelines. | adopt | | principles |
| 1992-design-considerations-37 | The owner of a shared resource sees the consequences for other users before ending sharing or disconnecting them. | adopt | Confirmation names the people affected. | popover-dialog |
| 1992-design-considerations-38 | Tell connected users ahead of a shutdown so they can finish without losing data. | adopt | Banner with time and what to do. | messages |
| 1992-design-considerations-39 | Identify everyone using a shared resource (name, location, privileges); "guest" tells nothing. | adopt | | data-table |
| 1992-design-considerations-40 | Simple, clear way to assign access privileges, and show what each person can do. | adopt | | form, data-table |
| 1992-design-considerations-41 | Make clear what is shared and with whom; avoid unintended access. | adopt | | form, messages |
| 1992-design-considerations-42 | Password interface as clear as possible. | adopt | | text-field, form |
| 1992-design-considerations-43 | Allow letters and numbers in passwords, as long as is practical. | adopt | No arbitrary maximum length. | text-field |
| 1992-design-considerations-44 | Never show a password in clear text, even while typing; a bullet per character. | adapt | Masked with a filled circle per character (entering-data-05); an optional Show control the user presses is allowed by current practice. | text-field |
| 1992-design-considerations-45 | Verify a password on entry or change by asking for it twice. | adopt | New-password forms have a confirm field. | form, text-field |
| 1992-design-considerations-46 | Encrypt sensitive data stored or sent over networks. | leave | outside the desktop-only scope: back-end security, not drawn in the interface | - |
| 1992-design-considerations-47 | Tell users whether their data is encrypted. | adopt | | messages, status-label |
| 1992-design-considerations-48 | Support contextual clues in person-to-person communication (styles, punctuation, graphics). | adopt | | text-field |
| 1992-design-considerations-49 | Make clear to everyone the current state of shared data, with an accessible clue. | adopt | Status label (icon, word, colour) with an accessible name. | status-label, accessibility |
| 1992-design-considerations-50 | One editor at a time; others can't edit while someone is editing. | adopt | | interaction |
| 1992-design-considerations-51 | Show which information each user may change and why something can't be changed now. | adopt | Disabled control with the reason in a tooltip or inline message. | interaction, tooltip, inline-message |
| 1992-design-considerations-52 | Display a change to shared data immediately in every view. | adopt | | data-table |
| 1992-design-considerations-53 | Follow the platform's guidelines even when talking to other systems. | adopt | | principles |
| 1992-design-considerations-54 | Preserve the integrity of messages across systems; notify the receiver if data will be lost. | adopt | | messages |
| 1992-design-considerations-55 | Self-configuring products; remote resources as simple as local ones. | adopt | | principles |

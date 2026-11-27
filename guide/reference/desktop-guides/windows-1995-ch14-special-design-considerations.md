---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: The Windows Interface Guidelines for Software Design: Chapter 14 Special Design Considerations
document: windows-1995
chapters:
  - Chapter 14 Special Design Considerations
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 423-447 (printed pages 401-425)
read: in full
---

# Chapter 14 Special Design Considerations (Windows 1995)

## What it covers
The chapter covers design factors that widen an application's audience: sound, accessibility, internationalisation and network computing, plus telephony and Microsoft Exchange. Sections in order: Sound; Accessibility (disability types, accessibility aids, screen review compatibility, colour, scalability, keyboard and mouse, documentation and support, usability testing); Internationalization (text, graphics, keyboards, character sets, formats, layout, unsupported features); Network Computing (system support, client-server, shared data files, record processing); Telephony; Microsoft Exchange.

## Principles
- Never rely on sound alone, or colour alone, to convey information; use them as redundant or secondary channels.
- Let users customise sound, colour, size and timing.
- Include accessibility and international needs in planning and design from the start, not after the fact.
- Use standard system conventions and controls; accessibility aids work best with them.
- Every basic operation must work from a simple keyboard and mouse interface and not depend on one device.
- Translation expands text; leave room and keep text out of images.
- The network is an extension of the user's local space; reaching network objects should be no harder than the desktop.

## Rules and values

### Sound
- Sound can be primary information (music, a voice message), an optional enhancement, or a notification or alert.
- Avoid using sound as the only means of conveying information: users may be hard-of-hearing or deaf, work in noisy places, or need sound off or low. Sound is also subjective, like colour.
- Use sound as a redundant or secondary form of information, or supplement it with alternatives. If the user turns sound off, consider flashing the window title bar or taskbar button, or showing a message box.
- Where sound is the primary information, supplement it visually with captioning or animation.
- Always let the user customise sound: support the standard system interfaces for volume and for associating sounds with application sound events. You can register your own sound events.
- The system setting ShowSounds says the user wants a visual representation of audio. Query it and caption speech and sound output with as much information as the audio carries. Ornamental sounds that carry no useful information need no caption.
- ShowSounds is not SoundSentry. SoundSentry makes the system flash the display or screen border when a sound plays; it cannot convey meaning. Do not rely on SoundSentry alone when ShowSounds is set. It is provided for applications that do not support ShowSounds (in Windows 95 it works only for audio sent to the internal PC speaker). Users set either option in the Windows Accessibility Options.

### Accessibility
- Accessibility means usable by a wide range of users, including those with temporary or permanent disabilities.
- Reasons given: nearly one in five Americans has some form of disability (about 30 million in the U.S.); seven to nine in ten major corporations employ people with disabilities; the population is ageing; the Americans with Disabilities Act and Section 508 of the Rehabilitation Act apply.
- Accessible design need not be slow or costly if planned from the start. Conservative use of colour or sound benefits all users.
- Three objectives: provide a customisable interface for a wide variety of needs and preferences; stay compatible with accessibility utilities that users install; avoid unnecessary barriers.

### Types of Disabilities
- Broad categories: visual, hearing, physical movement, speech or language impairments, cognitive and seizure disorders.

### Visual Disabilities
- Reduced acuity needs larger text and graphics; the system provides scalable fonts and controls.
- For blind or severely impaired users, be compatible with speech or Braille utilities.
- Colour blindness makes some colour combinations hard to tell apart, so colour is not recommended as the only means of conveying information; always use it as an additive or enhancing property.

### Hearing Disabilities
- Users who are deaf or hard-of-hearing cannot detect auditory output at normal or maximum volume. Do not use audio as the only means of communication; use it as a redundant, additive property or provide visual output as an option.

### Physical Movement Disabilities
- Some users cannot move a mouse or press two keys at once; some strike several keys when aiming at one. Beginning users also need time to master motor skills.
- Support all basic operations through simple keyboard and mouse interfaces.

### Speech or Language Disabilities
- Language disabilities such as dyslexia make reading or writing hard. Spell and grammar checkers help children, users with writing impairments and users with a different first language.
- Support accessibility tools designed for blind users; they also help reading impairments.

### Cognitive Disabilities
- Let users modify or simplify the interface (menu or dialog customisation). Icons and graphics that illustrate objects and choices help some users.

### Seizure Disorders
- Some users are sensitive to visual information that alternates or flashes at particular rates, often worse at higher frequency. There is no perfect flash rate.
- Base all modulating interfaces on the system cursor blink rate (GetCaretBlinkTime) so users can avoid a frequency. If that is not practical, provide your own interface for changing the flash rate.

### Types of Accessibility Aids
- Use standard Windows conventions wherever possible; most accessibility aids work best with software that follows them.

### Screen Enlargement Utilities
- Screen enlargers turn the monitor into a viewport on an enlarged virtual display and move it with mouse or keyboard. They follow the input focus and the activation of windows, menus and secondary windows.

### Screen Review Utilities
- Screen readers send screen information to synthesised speech or a refreshable Braille display. Both present only text, so graphical elements need appropriate text labels or descriptions. The utilities track user activity and build an off-screen database of objects, properties and spatial relationships; some support configuration files (set files or profiles) per application.

### Voice Input Systems
- Users speak the label that identifies an object to activate it. Many simulate keyboard input, so a keyboard interface can be adapted to voice input.

### On-Screen Keyboards
- Switching devices show groups of commands on screen; the user selects a group and then a command with one or more switches. A special mouse or headpointer can point at on-screen keys.

### Keyboard Filters
- Windows Accessibility Options filters keystrokes for erratic motion, tremors or slow response. It needs no application support beyond the standard system keyboard interfaces, though these users may type slowly.

### Compatibility with Screen Review Utilities
- The system lets an application detect that a screen review utility is set up (SM_SCREENREADER via GetSystemMetrics) and enable or disable capabilities.

### Controls
- Use standard Windows controls wherever possible; custom controls may not work with screen review.
- Always include a label for every control, visible or not, including owner-drawn and custom controls. If the control has no label, create one with a static text control.
- Place the static text label before the control (above or to the left). Set the TAB order so tabbing to a label moves to the control it names.
- End the label text with a colon, unless labelling a button, tab or group box.
- Where a label is not needed or would distract, provide it but make it invisible; screen review utilities still read it.
- Text labels also help choices within a control; menus or lists that show colours or line widths should include a text representation (Figure 14.1: a colour list in which every swatch has its name: Maroon, Green, Olive, Navy, Purple, Teal, Gray, Silver, Red, Yellow, Black).
- If a combined presentation is too hard, offer a choice between text and graphics, or pick one based on the screen review setting.

### Text Output
- Text drawn through standard system interfaces, including font, size and face, is readable by screen review. Text drawn as graphics (bitmapped text) is not.
- To make it accessible, create an invisible text label and draw the text over the graphic with a null operator (NOP), or use metafiles instead of bitmaps for graphics that include text.

### Graphics Output
- A screen review utility must tell the components of a map or chart apart. Any of these methods can be omitted when the screen review setting is off.
- For bitmaps, draw each component that needs identification separately; for speed, combine in an off-screen bitmap with separate drawing operations and show it in one operation; or draw several bitmaps with one metafile.
- Or redraw each component separately, or draw a separate image with a null operator to identify each region or attach a text label.
- Use standard Windows drawing functions. Changing an image directly in memory prevents a screen review utility from noticing the change.

### Icons and Windows
- Accompany icons that stand for objects with a text label (title) of the object's name, in the system font and colour, placed per system convention.
- Give all windows titles, even if invisible. The more unique the titles, the easier users tell windows apart. Unique window class names also help, but titles are preferred.

### The User's Point of Focus
- Aids must follow where the user works: a reader announces input focus, an enlarger pans to keep it visible. Moving the viewport manually is laborious.
- Aids track focus moves the system makes (menu selection, dialog navigation, window activation) but may miss focus moved inside the application's own window. Use standard system functions to place focus, such as the text insertion point (SetCaretPos). With your own focus implementation, you can still call them to indicate the location without showing the standard focus indicator.

### Timing and Navigational Interfaces
- Some users read or press keys slowly. Avoid showing critical feedback or messages briefly and then removing them automatically.
- Limit time-out interfaces. If you include one, let users configure the time-out.
- Avoid showing or hiding information based on pointer movement unless it is a standard system interface such as tooltips. If you provide it, make it optional when a screen review utility is installed.
- Avoid using general navigation to trigger operations: TAB navigation in a dialog must not set a check box or carry out a command button. Navigation may facilitate further interaction, such as validating input or opening a drop-down control.

### Color
- Base colours of interface elements on system colours for window components, not specific colours. Use proper foreground and background pairs: if the foreground uses the button text colour, use the button face colour as background, not the window background.
- If the system has no standard colour setting for an element, provide your own interface for customising colours. You can offer graphical patterns as an optional substitute for colours.
- High Contrast Mode (SM_HIGHCONTRAST) is a global setting that gives contrasting foreground and background colours. Check it at start and whenever a setting-change notice arrives, and adjust your colours to the high contrast scheme.
- When High Contrast Mode is set, hide images drawn behind text (watermarks, logos). You can show monochrome versions of bitmaps and icons in the foreground colour.

### Scalability
- Allow scaling of screen elements. The system lets users change size and font of standard components; use the same metrics to size your other visual information. For custom elements, provide scaling with a TrueType font or metafiles.
- Provide scaling inside the application too, such as a "Zoom" command or other commands that make information easier to read. Add scroll bars if the scaled content exceeds the window.

### Keyboard and Mouse Interface
- A good keyboard interface helps many users: it may be the only option for blind users, voice input users and those who cannot use a mouse. Accessibility Options compensate better for keyboard problems than for pointing problems.
- Follow the keyboard navigation conventions in this guide; for specialised interfaces model the keyboard interface on familiar, appropriate conventions. Support TAB, SHIFT+TAB and access keys to reach controls.
- The user must be able to navigate to all objects. Avoid navigation that depends on understanding spatial relationships, which aids may not convey.
- Pointing devices can be more efficient for some users. Avoid making basic functions available only through multiple clicking, drag and drop, or keyboard-modified mouse actions; these are shortcuts for advanced users. Make basic functions available through single clicks.
- You can detect that the user relies on the keyboard (SM_KEYBOARDPREF) and show special keyboard interfaces that are otherwise hidden.
- Where possible, do not make basic functions depend on a particular device.

### Documentation, Packaging, and Support
- Provide online documentation for users who have trouble with printed material; or provide alternative formats (ASCII text, large print, Braille, audio tape).
- Choose a documentation format and binding that is accessible; colour in documentation is redundant; bindings that lie flat suit limited dexterity.
- Make packaging easy to open (an easy-opening overlap or tab for shrink-wrap).
- Make support available to hearing-impaired users by text telephone (TT or TDD), and by public bulletin boards or other network services.

### Usability Testing
- Test accessibility: include users with disabilities in prerelease or usability tests; work with accessibility vendors (see the Bibliography).
- Test ideas: set a high contrast scheme (for example white text on black) and look for portions that become invisible or hard to use; use the software for a week without a mouse; enlarge the default system fonts and check that fonts adjust and the software still looks good.

### Internationalization
- The software must accommodate differences in language, culture and hardware. Localisation (translating and adapting) belongs early in design. Help files, scenarios, templates, models and sample files are part of localisation planning.
- Countries sharing a language may have different information conventions or keyboard conventions.
- Cultural differences are subtle: a rounded mailbox with a flag may not be recognised outside the U.S.; sound meanings also vary.
- Give the localisation team a supplementary document listing terms and translatable elements and where they occur; record changes between versions. Appendix E gives recommended translations.

### Text
- Store interface text (title bars, menus, controls, messages, some registry entries) as resources, not in source code. Translate menu commands stored for file types in the registry.
- Do not assume a word is always at the same place in a sentence, that word order is fixed, that sentences or words keep the same length, or that nouns, adjectives and verbs keep the same form.
- Avoid vague words with several meanings; avoid colloquialisms, jargon, acronyms and abbreviations; use good grammar.
- Avoid run-time concatenation of strings to form new strings (exception: filenames and paths). Avoid hard-coding filenames in a binary file. Avoid text in images and icons.
- Translation often lengthens text by 30 percent or more; sometimes more than 100 percent ("move" becomes "verschieben" in German).
- Where space is strictly limited (a status bar), keep English text to about half the available space. In dialog boxes and property sheets allow 30 percent expansion. In message boxes allow about 100 percent.
- Do not rely on the position of text in a control or window, since translation may move it.
- Expansion affects file sizes and may change installation disk layout.
- Translation is not one to one: one English word may have several translations; adjectives and articles change with the gender of nouns; several English words may map to one word. Take care reusing a string in several places, and when making Help index keywords.

### Graphics
- Review graphics for international applicability early; localising graphics is slow.
- Icons and toolbar images may need revising (a magic wand for a wizard means nothing in many European countries).
- Choose generic images and glyphs; different images per language confuse multilingual users.
- Many symbols (U.S. holidays and seasons) are not shared; some are offensive (an open palm in U.S. crosswalk signals). Some metaphors do not apply in all languages.

### Keyboards
- Avoid punctuation keys as shortcuts; they may be missing from international keyboards.
- A mnemonic shortcut (CTRL+B for Bold) may need changing for a language. Macros that invoke commands through access keys will not work in other languages.
- Keys differ in position and unmodified meaning (SHIFT+8 is an asterisk on U.S. keyboards, the number 8 on French ones).
- Avoid CTRL+ALT combinations (read as ALTGR in some languages). Avoid ALT as a modifier (primary access to menus and controls). ALT+~ invokes special input editors in Far East versions; ALT+number enters upper-range characters in text fields.
- Avoid these characters in shortcut assignments: @ £ $ { } [ ] \ ~ | ` < > (OCR partly unclear, PDF page 441).

### Character Sets
- Use the system interface for multiple character sets (code pages) and sort tables, for sorting and case conversion. Do not assume U.S. ANSI (the Russian Windows 95 uses Cyrillic ANSI). Use system functions for font selection (the common font dialog). Always save the character set with font names in documents.

### Formats
- Dates, time, money, measurements and telephone numbers differ by country; this set of preferences is a locale. Query the default formats; let the user change formats, but limit changes to your application or document type, not system defaults.

Table 14.1 Formats for International Software

| Category | Format considerations |
|---|---|
| Date | Order, separator, long or short formats, and leading zero |
| Time | Separator and cycle (12-hour vs. 24-hour), leading zero |
| Physical quantity | Metric vs. English measurement system |
| Currency | Symbol and format (for example, trailing vs. preceding symbol) |
| Separators | List, decimal, and thousandths separator |
| Telephone numbers | Separators for area codes and exchanges |
| Calendar | Calendar used and starting day of the week |
| Addresses | Order and postal code format |
| Paper sizes | U.S. vs. European paper and envelope sizes |

### Layout
- Consider alignment as well as label expansion. Hebrew and Arabic are written right to left; reverse the U.S. presentation for them.
- Diacritical marks may need extra font spacing.
- Do not put information or controls in the title bar area; Windows places special controls for multi-language configurations there.

### References to Unsupported Features
- Remove references to features missing in a language version (a grammar checker, bar codes on envelopes), including menus, dialogs and Help files named in the installation program.

### Network Computing
- Conceptually the network extends the user's local space. Network access should not differ much from, or be more complex than, the desktop.

### Leverage System Support
- Use UNC paths for objects in the file system. Use system-supported user identification instead of your own password interface. Adjust window sizes and positions to the user's local screen. Do not assume a local hard disk (diskless workstations).

### Client-Server Applications
- Applications that store no state need no special support. If yours stores state, split into server components (main executables, DLLs, shared files) and client components (user-specific local registry information and local files giving access to the server components).

### Shared Data Files
- Files in shared space should be openable multiple times. Granularity of concurrent access depends on file type (word, paragraph, section, page). Show clear visual cues for what can and cannot be changed. If multiple access is hard, offer to open a copy when the original is open.

### Record Processing
- Record-processing apps present data as records through multiple views, forms and reports; defining record structure is a key design aspect. The guide's design principles, input, navigation and layout conventions still apply.
- Data-entry guidance: provide reasonable default values for fields; use appropriate controls (a drop-down list box instead of a long list of option buttons); distinguish text entry fields from read-only text fields; order fields as the user moves through them; auto-exit text boxes suit predefined formats (time, currency); validate as close to the site of entry as possible, with input masks or list boxes to restrict input.

### Telephony
- Windows provides Assisted Telephony and the full Telephony API (TAPI).
- Provide separate fields for country code, area code and local number; auto-exit navigation may help; a drop-down list can select the country code (the system lists codes).
- Provide access to the TAPI Dialing Properties property sheet wherever a phone number is entered.
- Use the system's modem configuration; if no modem is installed, run the Windows TAPI modem installation wizard.

### Microsoft Exchange
- Microsoft Exchange is the standard interface for email, voice mail, fax and other media; applications use MAPI. An information service lets messaging applications send and receive messages and files, store items, get address information.

### Coexisting with Other Information Services
- Avoid initiating lengthy operations; avoid assuming exclusive use of communications (COMM) ports and modems; avoid menu commands incompatible with other services.

### Adding Menu Items and Toolbar Buttons
- Menu items and toolbar buttons can be added to the Exchange main viewer window. Follow this guide's menu and toolbar recommendations, and let the user associate each entry with a specific information service (in the label or tooltip).

### Supporting Connections
- When the user selects a service you support, show a dialog to confirm the choice and give access to configuration properties. Identify the service clearly at the top of the window with its icon and name. You can include an option to not show the dialog.

### Installing Information Services
- Support the Exchange installation wizard. When installed, ask which profile the user wants the service in (such as their default profile).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-14-01 | Never use sound as the only means of conveying information; sound is redundant or secondary. | adopt | The system has no sound; any alert also shows text and an icon. Matches Apple (reference/apple-foundations/accessibility.md: dialogue and crucial information never through audio alone). | accessibility, messages |
| w95-14-02 | If sound is turned off, flash the title bar or taskbar button or show a message box. | adapt | Alerts go to inline messages and a status label; a title or tab-title change marks background attention. | messages, inline-message |
| w95-14-03 | Caption sound primary information; supplement with captioning or animation. | adopt | Any audio or video content carries a caption or transcript (Apple accessibility.md). | accessibility |
| w95-14-04 | Let the user customise sound: volume and per-event sounds. | leave | outside the desktop-only scope: system sound settings and sound events are operating-system plumbing. | - |
| w95-14-05 | Query ShowSounds and caption speech and sound output; no caption for ornamental sounds. | adapt | Captions on by default for informative audio; ornamental sounds are not captioned. | accessibility |
| w95-14-06 | Do not rely on SoundSentry alone when ShowSounds is set. | leave | outside the desktop-only scope: Windows SoundSentry and ShowSounds settings. | - |
| w95-14-07 | Plan accessibility from the start, not after completion; customisable interface, compatibility with installed aids, no needless barriers. | adopt | | accessibility, principles |
| w95-14-08 | Support larger text and graphics for reduced acuity. | adapt | Sizes are rem tokens and layouts hold at 200 percent browser zoom. | accessibility, typography |
| w95-14-09 | Be compatible with speech or Braille utilities for blind users. | adapt | Semantic HTML, names for every control and landmarks so screen readers work. | accessibility |
| w95-14-10 | Never use colour as the only means of information; always additive. | adopt | Status always icon plus word plus colour; matches Apple accessibility.md (more than colour alone). | colour, accessibility, status-label |
| w95-14-11 | Use audio only as a redundant, additive property or give a visual option. | adopt | | accessibility, messages |
| w95-14-12 | Support all basic operations through simple keyboard and mouse interfaces; account for users who cannot press two keys or who strike several keys. | adopt | No chorded shortcut is the only way to do a common action (reference/apple-foundations/accessibility.md, accessibility-19). | accessibility, interaction |
| w95-14-13 | Support spell and grammar checkers and tools for blind users to help language disabilities. | adapt | Text fields keep the browser spellcheck on where writing prose; semantic markup serves tools. | text-field, accessibility |
| w95-14-14 | Let users modify or simplify the interface; use icons to illustrate choices for cognitive impairments. | adapt | Icons always paired with words; customisation limited to density and column choices where a tool needs it. | accessibility, icons |
| w95-14-15 | Base flashing and modulating on the system blink rate; provide your own rate control otherwise. | adapt | Nothing flashes more than three times per second; the caret uses the browser rate; no auto-flashing content. | accessibility, motion |
| w95-14-16 | Use standard system conventions and controls so aids work. | adopt | Native or ARIA-correct controls built from the `c-*` classes. | accessibility, interaction |
| w95-14-17 | Support screen enlargers: they follow input focus and active windows. | adapt | Focus is always visible and scrolled into view so magnifiers follow it. | accessibility |
| w95-14-18 | Give screen readers text labels or descriptions for graphical elements. | adopt | Every icon-only control has an accessible name; charts have a text summary or table. | accessibility, icons, chart |
| w95-14-19 | Keep voice input working: label objects, keep a keyboard interface. | adopt | Visible label text matches the accessible name so spoken labels work. | accessibility |
| w95-14-20 | Support on-screen keyboards and switch devices; keyboard filters need only standard keyboard input. | adopt | All controls reachable and operable by key; no custom key capture beyond standard. | accessibility, interaction |
| w95-14-21 | Detect a screen review utility (SM_SCREENREADER) to enable or disable capabilities. | leave | outside the desktop-only scope: Windows system metric lookups; the system serves one markup for all users. | - |
| w95-14-22 | Use standard controls; custom controls may not work with screen readers. | adopt | | accessibility, interaction |
| w95-14-23 | Give every control a label, visible or not; if it has none, add a static text label. | adopt | | accessibility, form |
| w95-14-24 | Put the label before the control (above or left) and set TAB order so tabbing to a label reaches its control. | adapt | Label above or leading, tied to its control with `for`/`id`; the label itself is not a tab stop. | form, text-field, accessibility |
| w95-14-25 | End a field label with a colon, except on buttons, tabs and group boxes. | adapt | Colon on field labels follows Apple's introductory-label convention (reference/patterns/form.md); not on buttons, tabs or group headings. | form, writing |
| w95-14-26 | A label that would distract is provided but not shown. | adapt | A visually hidden label class, used sparingly. | accessibility, form |
| w95-14-27 | Pair colour and line-width choices with text names (Figure 14.1). | adopt | Colour swatch lists always show the colour name. | select, colour, accessibility |
| w95-14-28 | Offer text or graphical presentation when a combined one is too hard. | adopt | | accessibility |
| w95-14-29 | Text drawn as graphics is unreadable by screen readers; add an invisible text label (null operator) or use metafiles. | adapt | Use live text or SVG `<text>` and `aria-label` instead of text in raster images. | images, accessibility |
| w95-14-30 | Make graphics components identifiable separately (separate drawing operations, null-operator regions). | adapt | Chart marks are separate SVG elements with names and values, with a data table alternative. | chart, accessibility |
| w95-14-31 | Use standard drawing functions so readers see content changes. | leave | outside the desktop-only scope: Windows drawing programming interfaces. | - |
| w95-14-32 | Give icons a text label of the object's name in the system font and colour, placed by convention. | adopt | | icons, nav-item |
| w95-14-33 | Give all windows titles (visible or not), unique where possible. | adopt | Every page and dialog has a unique title (`<title>` and heading). | app-shell, popover-dialog, accessibility |
| w95-14-34 | Use standard functions to place input focus so aids can track it. | adapt | Move focus with real DOM focus, not a drawn fake focus. | accessibility, interaction |
| w95-14-35 | Do not show critical feedback briefly and remove it automatically. | adopt | Errors and confirmations stay until dismissed or resolved. | messages, inline-message |
| w95-14-36 | Limit time-outs; make any configurable. | adopt | | interaction, accessibility |
| w95-14-37 | Do not show or hide information based on pointer movement, except tooltips; make such features optional. | adapt | Hover-only content is also reachable by focus and key; tooltips open on focus too. | tooltip, interaction |
| w95-14-38 | Do not let general navigation (TAB) trigger operations; navigation may open a drop-down or validate. | adopt | Focus never activates a control. | interaction, button |
| w95-14-39 | Base colour on system colours with proper foreground and background pairs. | adapt | Foreground tokens always paired with their own background token; contrast checked per pair. | colour, accessibility |
| w95-14-40 | Offer graphical patterns as an optional substitute for colours. | adapt | Chart series add pattern or marker shapes and direct labels as well as colour. | chart, colour |
| w95-14-41 | Honour High Contrast Mode; hide images behind text when set; use monochrome icons. | adapt | Support `forced-colors: active`: no text over background images, icons in current colour. | accessibility, colour |
| w95-14-42 | Allow scaling of elements; use system metrics for sizing; scalable fonts or metafiles for custom elements. | adapt | Rem tokens and vector icons scale with the browser size. | typography, spacing, icons |
| w95-14-43 | Provide in-app scaling such as Zoom, adding scroll bars when content overflows. | adapt | Zoom control where content is a document, chart or image; overflow scrolls. | reading-page, chart, images |
| w95-14-44 | Provide a good keyboard interface; follow keyboard conventions; support TAB, SHIFT+TAB and access keys. | adopt | | interaction, accessibility |
| w95-14-45 | Make every object reachable by navigation without depending on spatial relationships. | adopt | A logical tab order that follows reading order. | accessibility, interaction |
| w95-14-46 | Avoid making basic functions available only through multiple clicks, drag and drop or modified mouse actions; single click for basics. | adopt | Matches Apple accessibility-19. | interaction, accessibility |
| w95-14-47 | Detect keyboard reliance (SM_KEYBOARDPREF) to show hidden keyboard interfaces. | adapt | Show keyboard hints and the focus ring on keyboard use (`:focus-visible`); do not hide them behind a setting. | interaction, accessibility |
| w95-14-48 | Do not tie basic functions to one device. | adopt | | interaction |
| w95-14-49 | Provide online documentation and alternative formats (ASCII, large print, Braille, audio). | adapt | Help is online, in HTML, resizable, with plain text export. | writing, accessibility |
| w95-14-50 | Choose documentation formats and bindings that are accessible; colour in documentation redundant. | leave | outside the desktop-only scope: printed documentation and binding. | - |
| w95-14-51 | Make packaging easy to open. | leave | outside the desktop-only scope: physical product packaging. | - |
| w95-14-52 | Provide support by text telephone, bulletin boards or networking services. | leave | outside the desktop-only scope: support-line and product-support services. | - |
| w95-14-53 | Test accessibility with users with disabilities and accessibility vendors. | adopt | | accessibility |
| w95-14-54 | Test with a high contrast scheme, without a mouse for a week, and with larger system fonts. | adapt | Test with forced colours, keyboard only, 200 percent zoom and larger default font. | accessibility |
| w95-14-55 | Include international considerations early; plan Help files, templates and samples for localisation. | adopt | | writing, principles |
| w95-14-56 | Allow for different conventions among countries sharing a language, including keyboard differences. | adopt | | writing |
| w95-14-57 | Avoid icons and sounds whose meanings differ across cultures. | adopt | | icons, writing |
| w95-14-58 | Give the localisation team a document of translatable terms and where they occur; record changes between versions. | adopt | UI strings kept in one string file with context notes. | writing |
| w95-14-59 | Store interface text as resources, not in code; translate registry menu commands. | adapt | UI text lives in one string file; registry commands are left. | writing |
| w95-14-60 | Do not assume word order, length, position or form in translated text. | adopt | | writing |
| w95-14-61 | Avoid vague words, colloquialisms, jargon, acronyms and abbreviations; use good grammar. | adopt | | writing |
| w95-14-62 | Avoid run-time concatenation of strings (except filenames and paths); avoid hard-coded filenames; avoid text in images and icons. | adopt | Whole-sentence strings with named placeholders. | writing, icons, images |
| w95-14-63 | Allow for text expansion: 30 percent in dialogs and property sheets, about 100 percent in message boxes, half the space in limited places such as a status bar. | adapt | Layouts take longer labels without truncation: 30 percent spare width in dialogs, 100 percent in messages, status bar text at most half of its width. | writing, popover-dialog, messages, layout |
| w95-14-64 | Do not rely on text position in a control; translation may move it. | adopt | | layout |
| w95-14-65 | Take care reusing strings given gender and multiple translations; mind Help index keywords. | adopt | Strings reused only where the meaning is identical. | writing |
| w95-14-66 | Review graphics for international use early; choose generic images and glyphs; avoid per-language images. | adopt | | icons, images |
| w95-14-67 | Avoid symbols that are culture-specific or offensive. | adopt | | icons, images |
| w95-14-68 | Avoid punctuation keys as shortcuts; avoid CTRL+ALT and ALT modifiers; consider language-specific mnemonics; avoid the listed characters. | adapt | Shortcut keys use letters, digits and function keys with Ctrl; Alt is not used as a modifier. | interaction, menu |
| w95-14-69 | Use system character sets, sorting and case conversion; do not assume U.S. ANSI; save the character set with font names. | adapt | UTF-8 everywhere; locale-aware sort and case conversion. | writing |
| w95-14-70 | Support locale formats for date, time, physical quantity, currency, separators, telephone numbers, calendar, addresses and paper sizes; changes apply to the app only. | adapt | Format with `Intl` using the user's locale, with a per-app override. | writing, data-table |
| w95-14-71 | Reverse the layout for right-to-left languages (Hebrew, Arabic); leave room for diacritical marks. | adopt | Logical properties; matches Apple right-to-left (reference/apple-foundations/right-to-left.md). | layout, typography |
| w95-14-72 | Do not place information or controls in the title bar area. | leave | outside the desktop-only scope: Windows title bar areas hold system controls; the app shell defines its own top bar. | - |
| w95-14-73 | Remove references to features absent in a language version (menus, dialogs, Help). | adopt | | writing |
| w95-14-74 | Make network objects as easy as local ones; use UNC paths; use system identification, not your own password interface. | leave | outside the desktop-only scope: UNC paths and operating-system identification. | - |
| w95-14-75 | Adjust window size and position to the local screen; do not assume a local hard disk. | leave | outside the desktop-only scope: window positioning by the operating system, widths other than 1440, diskless workstations. | - |
| w95-14-76 | Split stateful applications into server and client components. | leave | outside the desktop-only scope: installation and application deployment plumbing. | - |
| w95-14-77 | Make shared files openable several times; show clearly what can and cannot be changed; offer to open a copy. | adapt | Show read-only fields distinctly (inline message "Locked by another user" with icon, word and colour); offer "Open a copy". | form, inline-message, status-label |
| w95-14-78 | For record processing, apply the guide's principles to forms and reports. | adopt | | form, data-table |
| w95-14-79 | Provide reasonable default values for fields. | adopt | | form |
| w95-14-80 | Use appropriate controls: a drop-down list instead of a long list of option buttons. | adopt | | select, checkbox-radio, form |
| w95-14-81 | Distinguish text entry fields from read-only text fields. | adopt | Read-only fields use the surface fill token and no field border. | text-field, form |
| w95-14-82 | Order fields as the user moves through them; auto-exit text boxes for predefined formats. | adapt | Field order follows task order; auto-advance only for segmented fixed-format input such as time. | form, text-field |
| w95-14-83 | Validate as close as possible to the site of entry; use input masks or list controls to restrict input. | adopt | Inline validation message beside the field. | form, inline-message, text-field |
| w95-14-84 | Provide separate country code, area code and local number fields; a country code drop-down. | adopt | | form, select |
| w95-14-85 | Provide access to the TAPI Dialing Properties sheet wherever a phone number is entered; use system modem configuration and wizard. | leave | outside the desktop-only scope: Windows Telephony API and modem installation. | - |
| w95-14-86 | Exchange information services: avoid lengthy operations, exclusive use of COMM ports and modems, and incompatible menu commands. | leave | outside the desktop-only scope: Microsoft Exchange and MAPI programming interfaces. | - |
| w95-14-87 | Name the service associated with added menu items and toolbar entries, in the label or tooltip. | adapt | Where a command comes from an integration, its label or tooltip names the integration. | menu, tooltip |
| w95-14-88 | Confirm the choice of a service in a dialog with its icon and name at the top; allow hiding the dialog. | adapt | A confirmation dialog titled with the service icon and name, with a "Don't show again" option. | popover-dialog |
| w95-14-89 | Support the Exchange installation wizard and ask which profile to include the service in. | leave | outside the desktop-only scope: Exchange installation wizard and logon profiles. | - |

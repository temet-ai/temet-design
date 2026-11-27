---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: Microsoft Windows User Experience: Chapter 15 Special Design Considerations
document: windows-1999
chapters:
  - Chapter 15 Special Design Considerations
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 498-533 (printed pages 477-509; PDF pages 498 and 532 are blank, 533 is the Part 4 divider)
read: in full
---

# Chapter 15 Special Design Considerations (Windows 1999)

## What it covers
Chapter 15 covers factors that widen the audience of an application: sound, accessibility and localisation. Its sections in order are Sound; Accessibility (types of disabilities, types of accessibility aids, compatibility with screen-review utilities, colour, scalability, keyboard and mouse interface, accessible HTML pages, documentation, packaging and support, usability testing); and Localization (text, layout, graphics, keyboards, character sets, formats, access key definition, references to unsupported features, other issues).

## Principles
- Sound is useful information but is never the only means of conveying it; treat it as redundant or secondary, like colour.
- Design for accessibility during planning, not after; it is cheaper, and most recommendations (conservative colour and sound) help all users.
- Keep three aims for accessibility: a customisable interface, compatibility with installed accessibility utilities, and no unnecessary barriers.
- Following standard system conventions is the best route to accessibility, since aids work best with standard behaviour.
- Plan for international use from the start, even if you do not localise; it cuts cost and time.

## Rules and values

### Sound
- Sound can inform (music, a voice message), enhance written or graphic information, or notify of a condition.
- Avoid sound as the only means of conveying information: users may have hearing loss, work in noise, or have sound off or low. Its benefit, like colour, is subjective.
- Use sound as a redundant or secondary form of information. When sound is off, consider flashing the window title bar or taskbar button, showing a message box, or other ways to get attention. When sound is the primary form, add a visual form such as captions or animation to show that audio is playing.
- Always let the user customise sound: support the system volume interface and association of sounds with application-specific sound events; you may register your own sound events (Chapter 11).
- The ShowSounds setting ("Use ShowSounds" check box in Accessibility Options) means the user wants a visual form of audio information. Query it (GetSystemMetrics) and caption all speech and sound output. Captions carry as much information as the audio. Ornamental sounds that carry no useful information need no caption.
- Windows Media Player supports closed captions with the Synchronized Accessible Media Interchange (SAMI) standard (captions for deaf and hard-of-hearing users, descriptive narration for blind users).
- Do not confuse ShowSounds with SoundSentry, which automatically shows a visual cue (flashing the display or screen border) when any sound plays. Avoid relying on SoundSentry alone when ShowSounds is set; it gives rudimentary cues and not the meaning. It is meant for applications that do not support ShowSounds. In Windows 98 SoundSentry works only for audio through the internal PC speaker, not multimedia audio.

### Accessibility
- Accessibility means usable by a wide range of users, including those with disabilities, temporary or permanent, the effects of ageing, or a difficult work environment.
- Facts cited: nearly one in five Americans has some disability; more than 30 million people in the US have disabilities that the design of software can affect; between seven and nine of every ten major corporations employ people with disabilities; the Americans with Disabilities Act and Section 508 of the Rehabilitation Act drive requirements.
- Accessible design need not be slow or costly if done in planning and design.
- Keep three objectives: provide a customisable interface for a wide variety of needs and preferences; be compatible with accessibility utilities users install; avoid unnecessary barriers.

### Types of Disabilities
- Categories: visual, hearing, physical movement, speech or language impairments, cognitive and seizure disorders.

### Visual Disabilities
- Reduced acuity may need only larger text and graphics (the system gives scalable fonts and controls). For blind or severely impaired users make the software compatible with speech or Braille utilities.
- Colour blindness and other impairments make some colour combinations hard to tell apart; hence never use colour as the only way to convey information. Always use colour as an additive or enhancing property.

### Hearing Disabilities
- Do not use auditory output as the only way to communicate; use audio only in addition to visual output.

### Physical Movement Disabilities
- Some users cannot move a mouse or press two keys at once, or hit several keys when aiming at one. Beginners also need time to master motor skills.
- Support all basic operations with simple keyboard and mouse interfaces.

### Speech or Language Disabilities
- Users with dyslexia find reading or writing hard. Spell-check and grammar-check help children, users with writing impairments and users whose first language is not English (including deaf users whose first language is American Sign Language). Tools for blind users can also help those with reading impairments.
- Most design issues for oral communication difficulties apply only to utilities designed for speech input.

### Cognitive Disabilities
- Forms include perceptual differences and memory impairments. Let users modify or simplify the interface (customise menus and dialog boxes, hide graphics). Icons and graphics that illustrate objects and choices can help some users.

### Seizure Disorders
- Some users are sensitive to visuals that alternate or flash at certain rates, often worse at higher frequency. There is no safe flash rate, so base any modulating interface on the system cursor blink rate (GetCaretBlinkTime), which users can set. If that is not practical, give your own interface to change the flash rate.

### Types of Accessibility Aids
- Make the application compatible with accessibility utilities. Use standard Windows conventions; aids work best with them.

### Screen Enlargement Utilities
- Screen enlargers show a viewport on an enlarged virtual display; the user moves the viewport by mouse or keyboard. Enlargers track the input focus and the activation of windows, menus and secondary windows and can move the viewport to the active area.
- Windows 98 and Windows 2000 include a low-end enlarger, Magnifier, for slight impairments; most users with visual impairments need a fuller utility for daily use.

### Screen-Review Utilities
- Screen readers or speech-access utilities send screen information to synthesised speech or a refreshable Braille display. Both show only text, so the utility must find text labels or descriptions for graphical elements and track user activity.
- They monitor the system drawing interfaces, build an off-screen database of screen objects, properties and spatial relationships, and use Microsoft Active Accessibility, a standard programming interface through which applications cooperate with aids. Some information is spoken as the screen changes, some is kept until requested. They often support configuration files (set files or profiles) per application.

### Voice-Input Systems
- Users who cannot type well control software by voice. Like screen readers, these systems identify objects on screen; users activate an object by speaking its label. Many simulate the keyboard interface, so an application with a keyboard interface can usually be adapted for them.

### On-Screen Keyboards
- Users who cannot use a standard keyboard use switching devices that show groups of commands on screen and choose a group and then a command with one or more switches, or a special mouse or headpointer to generate keystrokes. Windows 2000 includes a low-end on-screen keyboard; most users need a fuller utility.

### Keyboard Filters
- Filtering keystrokes helps users with erratic motion, tremors or slow response. The Accessibility Options in Control Panel provide them. They need no explicit support beyond the standard keyboard input interfaces, but users relying on them may type slowly.

### Compatibility with Screen-Review Utilities
- The system lets an application check whether a screen-review utility is configured (SM_SCREENREADER via GetSystemMetrics), so it can enable or disable capabilities.

### Controls
- Use standard Windows controls wherever possible; they already support screen-review and voice-input utilities. Custom controls may not.
- Include a label for every control, visible or not, standard or custom (owner-drawn or custom controls). If a control has no label, create one with a static text control defined as hidden.
- Put the static text label before the control (above or to the left). Set the tab order so that tabbing to a label moves on to the control it names.
- End a label's text with a colon (:) unless labelling a button, tab or group box, so screen readers recognise it (Figure 15.1: "Days to keep pages in history:"). Where a visible label would distract, provide it but make it invisible.
- Text labels also help choices within a control: menus or lists of colours or line widths should include a text form (Figure 15.2: text labels identify colour choices). If a combined presentation is too hard, offer text or graphics by user choice or by the screen-review setting.

### Text Output
- Screen readers read text shown through the standard system interfaces, including font, size and face. Text drawn as graphics (bitmap text) is not readable. Use Microsoft Active Accessibility to expose it. Or create an invisible text label associated with the graphic by drawing the text over it with a null operator (NOP). Active Accessibility is strongly recommended; invisible text is a last resort.
- Screen readers can read standard text in a metafile, so use metafiles instead of bitmaps for graphics that contain text.

### Graphics Output
- A screen reader must tell the components of a graphic (map, chart) apart. Any method may be dropped when the screen-review setting is off. Label images (and parts of images) like controls.
- Microsoft Active Accessibility has interfaces to identify graphics or parts; they are the best method.
- Alternatively draw separately identifiable components as separate bitmaps. For performance, combine them off-screen with separate drawing operations and show the result with one operation, or draw several bitmaps with one metafile. The reader will then know the image has components (important when the user interacts with areas), though not what each is.
- Or redraw each component separately, or draw a separate image per region with a null operator (no visible effect), also to associate a text label with a graphic element.
- Use standard Windows drawing functions. Changing an image directly (clearing a bitmap by writing to memory) means a screen reader cannot see the change and describes it wrongly; avoid this while a screen reader runs.

### Icons and Windows
- Accompany every icon for an object with a text label (the object's name), in the system font and colour, placed by system convention, so a screen reader can identify the object.
- Give every window a title, even if not visible. More specific titles help users tell windows apart. Unique window class names also help, but titles are preferred.

### The User's Point of Focus
- Aids follow where the user is working: readers announce focus; enlargers pan to keep focus visible. Manual panning is laborious if repeated at each focus move.
- When the system moves focus (menu, dialog navigation, window activation) the aid tracks it. It may not detect focus moves within an application's own window. So use Active Accessibility or the standard system functions (such as SetCaretPos) to place focus, such as the text insertion point. Even with your own focus drawing, use system functions to report the focus location without showing the standard focus indicator.

### Timing and Navigational Interfaces
- Some users read or press keys slowly. Avoid showing critical feedback or messages briefly and removing them automatically. Limit time-based interfaces, and if you have one let users configure the time-out length.
- Avoid showing or hiding information based on pointer movement unless it is a standard system interface (ToolTips). If provided, make it optional so users can turn it on or off when a screen reader is installed.
- Avoid using general navigation to trigger operations, since aid users may need to tab through every control. Do not use tab navigation in a dialog box to activate actions such as selecting a check box or clicking a button. Navigation may support further interaction, such as validating input or opening a drop-down control.

### Color
- Base interface element colours on the system colours for window components, not specific colours. Use proper foreground and background pairs: if the foreground is the button text colour, use the button face colour as background, not the window background.
- Where the system has no standard colour setting for an element, include your own colour customisation interface. You may offer graphical patterns as an optional substitute for colours to distinguish information.
- The High Contrast global setting (Accessibility Options in Control Panel; SM_HIGHCONTRAST) gives contrasting foreground and background colours. Check it at start and whenever a settings-change notification arrives. When set, use the high-contrast scheme's colours and hide images drawn behind text (watermarks, logos). You may show monochrome versions of bitmaps and icons in the proper foreground colour.

### Scalability
- Allow scalability of screen elements: let users change the font, use the system's metrics for size and font of standard components to size your other visuals, and for custom elements provide scaling with a TrueType font or metafiles.
- Consider scaling features inside the application (a Zoom command that scales the display, or other commands that make information easier to read). Add scroll bars if the scaled content exceeds the window.

### Keyboard and Mouse Interface
- A keyboard interface helps many users (blind users, voice-input users, those who cannot use a mouse). Accessibility Options often compensate for keyboard problems; pointing problems are harder to compensate.
- Follow the keyboard conventions in this guide. For specialised interfaces model the keyboard interface on familiar conventions. Support tab, shift+tab and access keys for reaching controls.
- Make sure users can reach all objects. Avoid navigation that depends on understanding spatial relationships between objects; aids may not convey them.
- Provide a good mouse interface too, since pointing may be better for some users. Do not make basic functions available only through multiple clicks, drag and drop or keyboard-modified mouse actions: treat these as shortcuts for advanced users. Make basic functions available by single click.
- The system reports when the user relies on the keyboard rather than a pointing device (SM_KEYBOARDPREF); use it to show keyboard interfaces that are otherwise hidden.
- Avoid basic functions that need the user to install a particular device.

### Accessible HTML Pages
- Use the ALT attribute for a short text description of every image or audio file. For a .jpg also put the description in the file's comment field. Illustrative images get descriptions that carry the relevant information; bullet images use simple text such as "*". Because descriptions can wrap, preview the page with images off. Avoid layouts that put descriptions in multiple columns.
- If an image needs a long description, link to a separate page with the full description (and for a jpg also in the comment field).
- Provide equivalent text menus for all image maps; provide alternative ways to reach items in a table, since tables are hard to navigate with a screen reader.
- For audio files provide text transcriptions or description files, linked on a separate page if long.
- If online forms cannot be read by screen readers provide alternatives (instructions to supply the information by phone, mail or e-mail).
- Avoid proprietary file formats, or offer them as alternatives rather than replacements for ASCII or HTML.
- Follow the World Wide Web Consortium accessibility standards for Web content, so the application is accessible and works with automation tools.

### Documentation, Packaging, and Support
- Offer documentation online for users who have trouble with printed material. If documentation or installation instructions are not online, offer alternative formats (ASCII text, large print, Braille, audiotape).
- Choose a format and binding that is accessible; information in colour is redundant; bindings that lie flat help users with limited dexterity.
- Package for users with limited dexterity: an easy-opening overlap or tab to remove shrink-wrap.
- Offer support by text telephone (TT or TDD) for hearing-impaired users, or via public bulletin boards or other networks.

### Usability Testing
- Test accessibility as you test usability: include users with disabilities in prerelease or usability tests; work with accessibility-aid vendors. Run the software the way a person with disabilities would.
- Test against the accessibility recommendations checklist in The Microsoft Windows Guidelines for Accessible Software Design (formal checks of major features plus informal tests).
- Test with large, high-contrast schemes: Control Panel, Accessibility Options, Display tab, Use High Contrast, Settings, White on black; then use the software. Look for parts that become invisible or hard to use, areas still black on white, elements wrongly sized or truncated. Repeat with Black on white.
- Test the keyboard interface: use the computer for a week without a mouse. Look for operations you cannot do, awkward ones, undocumented keys, and controls and menu items without underlined access keys.
- Test how elements are exposed: use the Inspect Objects tool in the Active Accessibility SDK or the Narrator accessory in Windows 2000; hover over parts and check for proper descriptions; compare with standard windows and controls.
- Test focus exposure with Magnifier (Windows 98 and 2000): work by keyboard and make sure the working place appears magnified in the Magnifier window.
- Try accessibility aids with your application; many are free or trial versions.
- Test large fonts (Control Panel, Display, Appearance): does it still look good, and can you make all application fonts at least as large as the system font?
- Test custom font sizes in the same dialog: are all elements proportionate, or are some disproportionately large or small?

### Localization
- Software must handle differences in language, culture and hardware. Consider international needs early; it cuts cost and speeds localisation. Plan Help files, scenarios, templates, models and sample files too (a gourmet dog food example would be inappropriate in many countries).
- Even if you will not localise, consider other language configurations: using US English names and locations for standard system directories may stop the application installing or running.
- Countries sharing a language can differ in conventions and keyboards.
- Cultural differences: a rounded mailbox with a flag may not read as mail elsewhere; sounds' meanings vary; an untranslated trademarked US term may sound vulgar in another language; some colours or colour combinations bring unwanted associations.

### Text
- Translating interface text covers title bars, menus, controls, messages and some registry entries. Store interface text in the application's resource file, not in source code. Also translate the menu commands your application stores in the registry for its file types.
- Translation is not one-to-one: one English word can have several translations, and adjectives and articles change with the gender of nouns, so take care re-using a string in several places. Several English words may map to one word in another language, which matters for Help index keywords.
- Translated text usually expands (see Layout).
- Be consistent in terminology (use only one of "traveling" and "travelling"; the first dictionary spelling is preferable), especially with automatic translation tools.
- Use consistent phrasing for text that repeats, such as messages.
- Avoid words with several meanings in different contexts (time as time of day or duration; map as noun or verb).
- Avoid technical jargon such as "Strip the leading character and remove the last quote character.", "Unable to fork daemon.", "Receives discarded.", "Unable to close all users."
- When naming a feature avoid idioms, colloquialisms and metaphors. Correct: "Your design is finished in minutes." Incorrect: "Now how's that for instant design!" Correct: "These simple steps complete the task." Incorrect: "That's all there is to it."
- Do not give an existing term a new or broader meaning. Avoid joining words to create new words.
- Avoid compound nouns: "Last member query interval" has four possible readings (last interval for the query "member"; interval for the query "last member"; interval for the last query "member"; query interval for the "last member").
- Use articles or personal pronouns with product or feature names only if they clarify. "Remove Remote Storage program files only" is unclear; "Remove the Remote Storage program files" is clear.

### Layout
- Translation can lengthen interface text, change the layout of controls and enlarge files (affecting installation disks and setup).

### Text Expansion
- Do not size text to content. Allow 30 percent or more extra space compared with English (Figure 15.3: make a text box an extra line longer, leave extra space so localisers need not resize).
- Some languages need twice the space (German "move" becomes "verschieben"; "prompt" becomes "Eingabeaufforderung"). Where space is strictly limited, such as a status bar, limit the English text to half the available space.
- For message boxes and explanatory text include an extra blank line (Figure 15.4: leave extra space between label and text box so text can grow without resizing the dialog box).
- For text box labels leave space so the label can expand (Figure 15.5: controls sized larger than the displayed text).
- For option button labels allow room both horizontally and for an extra line (Figure 15.6): leave space below the set of option buttons, make labels multi-line and top-aligned, use even spacing.
- For resizable controls with text in a frame, allow the control to grow without resizing the window. Drop-down lists have no horizontal scroll bar, so text may be hidden; leave room to widen the list (Figure 15.7: not good versus better).
- When a text box label is already long, put it above the text box instead of in front, so the text box need not shrink (Figure 15.8). Consider this also when a button is next to the text box.
- Replace long phrases for text box labels with descriptive text plus a word or short phrase as the label (Figure 15.9: "Header:").
- Avoid text dynamically linked from a string table (Figure 15.10), since controls such as buttons are sized from their labels and linked strings make layout hard when localised.
- Avoid run-time concatenation of strings to make new strings (composing messages from common strings). Exception: file names and path names.

### Placement
- Do not depend on the position of text in a control or window; translation can move text. Word forms, length, order and number differ by language.
- Avoid placing controls within a sentence (Figure 15.11: "Allow [30] concurrent connections" becomes German "[30] gleichzeitige Verbindungen zulassen"); better put the control at the end of the label: "Number of concurrent connections allowed: [30]".
- Avoid placing text or controls on top of other controls (Figure 15.12): overlapped or hidden controls cause access key or sizing problems. Use two different dialog boxes instead. Example: "Save As" sits on top of Cancel; German "Speichern unter" would force Cancel and OK to widen.
- In Hebrew and Arabic countries text runs right to left; support reversing the US presentation.
- Some languages have diacritical marks whose fonts need extra spacing.

### Graphics
- Review graphics early for international use. Images, idioms, metaphors or symbols meaningful in one culture may mean nothing in another: US holiday and season symbols; a "wizard" may not imply magic, so a magic wand may not point to a wizard; a "dog-eared" book fails where other animals are used; the open palm of US crosswalk signals is offensive in some countries.
- Use neutral images and avoid text in them. Localising graphics is time-consuming, and different images per language version can confuse users of several versions.

### Keyboards
- Avoid punctuation character keys as shortcut keys; they are not on all international keyboards. An apt mnemonic (ctrl+b for Bold) may need changing per language. Macros that invoke menus by access keys will fail in international versions because command names differ.
- Keys sit in different positions, and unmodified keys can mean different things (shift+8 gives an asterisk on a US keyboard but the number 8 on a French one).
- Avoid ctrl+alt combinations: some language versions read them as the AltGr key, which makes alphanumeric characters.
- Avoid alt as a modifier: it is the primary keyboard interface for menus and controls, and the system uses many special versions (alt+~ opens special input editors in Far East Windows; alt+number enters upper-range characters in text fields).
- Do not use these characters as shortcut keys: @ £ $ { } [ ] \ ~ | < >.

### Character Sets
- The system has a standard interface for multiple character sets (code pages) and sort tables; use it for sorting and case conversion (SystemParametersInfo shows the keyboard configuration).
- Do not assume US ANSI: the Russian Windows 98 uses the Cyrillic ANSI set; Windows 2000 uses UNICODE.
- Use system functions for font selection (the common font dialog box).
- Always save the character set with font names in documents. The system rich text control preserves them.

### Formats
- Dates, time, money, measurements and telephone numbers differ by country; a set of such preferences is a locale. Use the standard system way to read the default format for a locale; users can set different formats within a locale. You may allow users to change formats, but change only those affecting your application or document type, not system defaults.

| Category | Format considerations |
|---|---|
| Date | Order, separator, long or short format, leading zero |
| Time | Separator and cycle (12-hour vs. 24-hour), leading zero |
| Physical quantity | Metric vs. U.S. measurement system |
| Currency | Symbol and format (for example, trailing vs. preceding symbol) |
| Separators | List, decimal, thousandths |
| Telephone numbers | Separator for area codes and exchanges |
| Calendar | Calendar used, starting day of the week |
| Addresses | Order, postal code format |
| Paper sizes | U.S. vs. European paper and envelope size |

### Access Key Definition
- In double-byte languages (Japanese, Chinese, Korean), do not mark an access key with an underline. Show the character in parentheses at the end of the text, typically a Roman character reachable on foreign keyboards.

### References to Unsupported Features
- Do not leave references to features missing in a language version (no grammar checker, no bar-code support on envelopes). Adapt the interface and remove references to menus, dialog boxes and Help files from the installation program.

### Other Issues
- Account for differences in names and addresses: middle names are not used in some countries; many countries have no equivalent of US states.
- Do not hard-code file names in a binary; they may need translating. Use the system interface to locate common system directories such as Program Files.
- Geopolitical issues (national borders, disputes) can get a product banned. For maps, country names, international or political organisations and leaders, or other sensitive subjects, consult an expert.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-15-01 | Use sound to inform, enhance or notify, never as the only means of conveying information | adopt | There is no sound in the guide's pages; any future cue has a visual equal | accessibility, interaction |
| w99-15-02 | Treat sound as redundant; when sound is off, flash the title bar or taskbar button or show a message | adapt | Every alert is visible in the page and a notification badge; no taskbar flashing | accessibility, messages |
| w99-15-03 | Pair primary sound with a visual form (captions, animation) showing that audio plays | adopt | Media shows captions and a playing indicator | accessibility, progress |
| w99-15-04 | Let users customise sound: system volume and per-event sounds | leave | outside the desktop-only scope: operating-system sound events and registry | - |
| w99-15-05 | Query ShowSounds and caption all speech and meaningful sounds; ornamental sounds need no caption | adopt | Captions for any speech or meaningful audio | accessibility |
| w99-15-06 | Support SAMI closed captions in Windows Media Player | leave | outside the desktop-only scope: Windows Media Player programming interface | - |
| w99-15-07 | Do not rely on SoundSentry alone when ShowSounds is set | leave | outside the desktop-only scope: operating-system accessibility option | - |
| w99-15-08 | Accessibility serves a wide range of users: disability, ageing, environment | adopt |  | accessibility, principles |
| w99-15-09 | Consider accessibility in planning and design, not after | adopt | Accessibility is checked before a page is finished | accessibility, principles |
| w99-15-10 | Offer a customisable interface for varied needs | adapt | Respect browser and system settings (zoom, reduced motion, contrast); few in-app controls | accessibility |
| w99-15-11 | Stay compatible with accessibility utilities users install | adopt | Semantic markup that assistive tools read | accessibility |
| w99-15-12 | Avoid unnecessary barriers for any type of user | adopt |  | accessibility |
| w99-15-13 | Support larger text and graphics for reduced acuity through scalable fonts and controls | adopt | Type in rem; layouts that survive zoom | accessibility, typography |
| w99-15-14 | Make software compatible with speech and Braille utilities | adopt | Semantic structure and labels | accessibility |
| w99-15-15 | Never use colour as the only means of conveying information; use it as additive | adopt | Status is icon plus word plus colour, for a red-green colour-blind reader | accessibility, colour, status-label |
| w99-15-16 | Do not use sound alone; audio only in addition to visual output | adopt |  | accessibility |
| w99-15-17 | Support all basic operations with simple keyboard and mouse interfaces for users with movement difficulty | adopt |  | accessibility, interaction |
| w99-15-18 | Spell-check and grammar-check help users with language disabilities | adopt | Native spellcheck stays on in text fields | text-field, accessibility |
| w99-15-19 | Let users modify or simplify the interface, and use icons and graphics to illustrate choices (cognitive disabilities) | adapt | Icons beside labels, never instead of them; no hide-graphics option | accessibility, icons |
| w99-15-20 | Base flashing on the system cursor blink rate; offer a way to change the rate | adapt | Nothing flashes faster than 3 times a second; no blinking beyond the caret | accessibility, motion |
| w99-15-21 | Use standard Windows conventions so accessibility aids work | adapt | Use standard HTML elements and ARIA patterns | accessibility |
| w99-15-22 | Screen enlargers track input focus and window activation; keep the focus visible and moving predictably | adopt | Focus always visible; scroll the focused element into view | accessibility, interaction |
| w99-15-23 | Screen readers need text labels and descriptions for graphical elements; use Active Accessibility to expose them | adapt | Accessible names on every interactive element; ARIA instead of Active Accessibility | accessibility |
| w99-15-24 | Support voice input by having visible labels that can be spoken and a keyboard interface | adopt | Visible text labels equal the accessible name (label in name) | accessibility, button |
| w99-15-25 | On-screen keyboards and switch devices work through the keyboard interface; provide one | adopt |  | accessibility, interaction |
| w99-15-26 | Keyboard filters need no support beyond standard keyboard input | leave | outside the desktop-only scope: operating-system accessibility options | - |
| w99-15-27 | Check whether a screen-review utility is on and adapt capabilities | leave | outside the desktop-only scope: SM_SCREENREADER programming interface; no reader sniffing on the web | - |
| w99-15-28 | Use standard controls wherever possible; custom controls may not work with readers | adopt | Use the c-* components; custom ones copy their roles and states | accessibility, form |
| w99-15-29 | Give every control a label, hidden if needed, including custom controls | adopt | Every control has a visible label or an aria-label | accessibility, form, text-field |
| w99-15-30 | Put the label before the control (above or left) and order tabbing so a label leads to its control | adopt | Labels before controls in the DOM, linked by for and id | form, text-field, accessibility |
| w99-15-31 | End a label with a colon, except for buttons, tabs and group boxes, so readers recognise it | adapt | Labels in forms follow the guide's writing rule; a colon is added only in text-box labels in dense tools | form, writing |
| w99-15-32 | Use text labels with graphical choices (colour or line-width lists) | adopt | A colour swatch always carries its name | select, colour, accessibility |
| w99-15-33 | Offer text or graphical presentation by user choice if a combined view is hard | leave | outside the desktop-only scope: switching on a screen-reader setting | - |
| w99-15-34 | Text drawn as graphics is unreadable; expose it with Active Accessibility, invisible labels as a last resort; use metafiles over bitmaps for text graphics | adapt | Use real text or SVG text, with alt or aria-label on images and charts | images, chart, accessibility |
| w99-15-35 | Label images and the parts of graphics (charts, maps); expose components | adapt | A chart has a text summary and a data table alternative | chart, images, accessibility |
| w99-15-36 | Draw separate identifiable components as separate images or off-screen composites | leave | outside the desktop-only scope: bitmap and metafile drawing technique | - |
| w99-15-37 | Use standard drawing functions; do not write bitmap memory directly while a screen reader runs | leave | outside the desktop-only scope: Windows drawing programming interface | - |
| w99-15-38 | Give every icon for an object a text label with the object's name | adopt | Icons for objects carry a text label | icons, data-table |
| w99-15-39 | Give every window a title, even if hidden; make titles specific | adopt | Every dialog, panel and page has a title | accessibility, popover-dialog, page-header |
| w99-15-40 | Use unique window class names for identification | leave | outside the desktop-only scope: Win32 window classes | - |
| w99-15-41 | Report the focus location to assistive tools using system calls; place the insertion point with system functions | adapt | Use the browser's real focus; never fake focus with a styled div | accessibility, interaction |
| w99-15-42 | Do not show critical feedback briefly and remove it automatically | adopt | Errors and confirmations stay until dismissed or replaced | messages, inline-message, accessibility |
| w99-15-43 | Limit time-based interfaces; if present, let users set the time-out | adopt | Nothing critical disappears by itself; tooltips use the long hide token (--d-tooltip-hide) | tooltip, messages, motion |
| w99-15-44 | Do not show or hide information based on pointer movement, except standard tooltips; make it optional | adopt | Hover-only content has a keyboard and focus equivalent | tooltip, interaction, accessibility |
| w99-15-45 | Do not use tab navigation to trigger actions such as selecting a check box; navigation may validate input or open a drop-down | adopt | Focus never activates a control; only Enter or Space does | interaction, accessibility |
| w99-15-46 | Base element colours on system colours with correct foreground and background pairs | adapt | Use colour tokens in paired surface and on-surface roles | colour |
| w99-15-47 | Offer a colour customisation interface where the system has none; patterns as an optional substitute for colour | adapt | Patterns or icons back every colour-coded series in charts | chart, colour, accessibility |
| w99-15-48 | Respect High Contrast: use its colours and hide images behind text | adapt | Support forced-colors mode with system colour keywords and drop decorative images behind text | accessibility, colour |
| w99-15-49 | Allow scalability: let users change font, use system metrics for custom sizes, TrueType or metafile graphics | adapt | Type and spacing in rem; icons as SVG | typography, icons, accessibility |
| w99-15-50 | Offer scaling inside the application (Zoom); add scroll bars if scaled content exceeds the window | adapt | Tools with a canvas offer zoom; scroll containers use overflow | tool-page, chart |
| w99-15-51 | Provide a keyboard interface, modelled on familiar conventions; support tab, shift+tab and access keys | adopt | Tab order and shortcuts as in interaction | interaction, accessibility |
| w99-15-52 | Make sure users can reach every object by keyboard; do not require spatial reasoning to navigate | adopt | All content in the tab order or reachable by arrow keys | interaction, accessibility |
| w99-15-53 | Basic functions by single click; multiple click, drag and drop and modified clicks are shortcuts only | adopt |  | interaction, accessibility |
| w99-15-54 | Use keyboard-preference detection to show hidden keyboard interfaces | adapt | Show keyboard hints on focus-visible | interaction |
| w99-15-55 | Do not make basic functions depend on installing a particular device | adopt |  | interaction |
| w99-15-56 | Use the ALT attribute for a short description of every image and audio file; bullets "*" | adapt | Every informative image has alt text; decorative images have empty alt | images, accessibility |
| w99-15-57 | Add jpg comment fields and preview with images off | leave | outside the desktop-only scope: image metadata fields and HTML-page workflow | - |
| w99-15-58 | Link long descriptions on a separate page | adapt | Long descriptions in a details region or linked page | images, chart |
| w99-15-59 | Equivalent text menus for image maps; alternative access to table items | adapt | Data tables are real tables; charts offer a table view | data-table, chart, accessibility |
| w99-15-60 | Text transcriptions or description files for audio | adopt |  | accessibility |
| w99-15-61 | Alternative channels where forms cannot be read by screen readers | leave | outside the desktop-only scope: offline contact channels | - |
| w99-15-62 | Avoid proprietary formats or offer them as alternatives to ASCII or HTML | adopt | Open formats for exports | accessibility |
| w99-15-63 | Follow W3C accessibility standards for Web content | adopt | WCAG as the accessibility floor | accessibility |
| w99-15-64 | Provide online documentation; alternative formats on request | leave | outside the desktop-only scope: documentation formats | - |
| w99-15-65 | Choose accessible binding, colour redundancy in documents | leave | outside the desktop-only scope: print documentation | - |
| w99-15-66 | Easy-open packaging; text telephone support | leave | outside the desktop-only scope: packaging and support services | - |
| w99-15-67 | Test accessibility with disabled users and with aid vendors | adapt | Stated as process guidance on the accessibility page: test with people who use assistive technology and with the tools themselves. | accessibility |
| w99-15-68 | Test against the accessibility checklist | adopt | The guide's accessibility page is the checklist | accessibility |
| w99-15-69 | Test with high-contrast schemes, white on black and black on white | adapt | Test in a forced-colours mode for invisible or truncated parts | accessibility |
| w99-15-70 | Test the keyboard interface for a week without a mouse; check that all controls show access keys | adopt | Every page is operable without a mouse | interaction, accessibility |
| w99-15-71 | Test with Inspect Objects or Narrator and compare with standard controls | adapt | Test with a screen reader and the browser accessibility tree | accessibility |
| w99-15-72 | Test focus exposure with a magnifier | adapt | Test at 200 percent zoom that focus stays visible | accessibility |
| w99-15-73 | Test with assistive tools that users have | adopt |  | accessibility |
| w99-15-74 | Test with large system fonts; all fonts at least as large as the system font | adapt | Test with browser text size raised; no clipped text | typography, accessibility |
| w99-15-75 | Test with custom font sizes; elements stay proportionate | adapt | Same test at several sizes | typography, accessibility |
| w99-15-76 | Plan localisation of Help, scenarios, templates and samples; avoid examples that fail in other countries | adopt | Examples in the guide are culture-neutral | writing |
| w99-15-77 | Consider other language configurations even without localising: do not depend on US names for system directories | leave | outside the desktop-only scope: operating-system directories and installation | - |
| w99-15-78 | Account for shared-language countries with different conventions and keyboards | adopt |  | writing |
| w99-15-79 | Account for cultural differences in images, sounds, trademarks and colour | adopt |  | writing, icons, colour |
| w99-15-80 | Store interface text in resource files, not in source; translate registry menu commands | leave | outside the desktop-only scope: resource files and registry entries; the guide keeps copy out of component markup | - |
| w99-15-81 | Do not assume one-to-one translation; take care re-using strings; mind gender forms and Help index keywords | adopt | Strings are reused only where the context is identical | writing |
| w99-15-82 | Expect translated text to expand | adopt |  | writing, spacing |
| w99-15-83 | Use one spelling variant and consistent terminology for translation | adopt |  | writing |
| w99-15-84 | Use consistent phrasing for repeated text such as messages | adopt |  | writing, messages |
| w99-15-85 | Avoid words with several meanings (time, map) | adopt |  | writing |
| w99-15-86 | Avoid technical jargon that cannot be translated | adopt |  | writing |
| w99-15-87 | Avoid idioms, colloquialisms and metaphors in feature names and text | adopt |  | writing |
| w99-15-88 | Do not give existing terms new or broader meanings; do not join words into new words | adopt |  | writing |
| w99-15-89 | Avoid compound nouns that have several readings | adopt |  | writing |
| w99-15-90 | Use articles and pronouns with product names only if they clarify; prefer "Remove the Remote Storage program files" | adopt |  | writing |
| w99-15-91 | Translation may lengthen text, change control layout and change file size | adopt |  | writing, layout |
| w99-15-92 | Do not size text to content; allow 30 percent or more extra space | adapt | Fields and labels flex; no fixed widths below 130 percent of the English text | form, layout, spacing |
| w99-15-93 | Allow up to twice the space; in tight areas like a status bar limit English to half the space | adopt | Status text truncates with a tooltip and has at least double the room needed | app-shell, tooltip |
| w99-15-94 | Add an extra blank line in message boxes and explanatory text | adapt | Message containers grow with their text | messages, popover-dialog |
| w99-15-95 | Leave space so text box labels can expand | adopt |  | form, text-field |
| w99-15-96 | Option button labels may wrap: leave vertical space, multi-line labels top-aligned, even spacing | adopt | Radio labels wrap and the glyph aligns to the first line | checkbox-radio |
| w99-15-97 | Let resizable controls grow without resizing the window; widen drop-down lists to avoid truncated text | adapt | Select menus size to their longest item up to a maximum | select, menu |
| w99-15-98 | Put a long label above the text box instead of in front | adopt |  | form, text-field |
| w99-15-99 | Split long labels into descriptive text and a short label | adopt |  | form, writing |
| w99-15-100 | Avoid dynamically linked string-table text in controls | leave | outside the desktop-only scope: Windows resource linking | - |
| w99-15-101 | Avoid run-time concatenation of strings, except file and path names | adopt | Messages are whole templates with named slots, not glued fragments | writing, messages |
| w99-15-102 | Do not rely on the position of text; word form, length and order differ by language | adopt |  | writing, layout |
| w99-15-103 | Do not put controls inside a sentence; put them at the end of the label | adopt |  | form, writing |
| w99-15-104 | Do not overlap or hide controls; use a second dialog | adopt |  | layout, popover-dialog |
| w99-15-105 | Support right-to-left reversal for Hebrew and Arabic | leave | outside the desktop-only scope: right-to-left layout; the guide is drawn left to right | - |
| w99-15-106 | Allow extra spacing for fonts with diacritical marks | adopt | Line height tokens leave room for diacritics | typography |
| w99-15-107 | Review graphics early for international fit; avoid culture-bound symbols (holiday symbols, wand for wizard, dog-ear, open palm) | adopt |  | icons, images |
| w99-15-108 | Use neutral images with no text; avoid per-language image sets | adopt |  | icons, images |
| w99-15-109 | Avoid punctuation keys as shortcuts; mnemonics can change by language; access-key macros fail internationally | adapt | Shortcuts use letters, digits and named keys with a modifier; no punctuation keys | menu, interaction |
| w99-15-110 | Do not rely on the same key producing the same character on all keyboards | adopt | Match on key position (code) only where the layout matters | interaction |
| w99-15-111 | Avoid ctrl+alt combinations (AltGr) | adopt |  | interaction |
| w99-15-112 | Avoid alt as a modifier (menu access, special input editors) | adapt | Use Ctrl or Cmd as the shortcut modifier; Alt is not used | interaction, menu |
| w99-15-113 | Do not use @ £ $ { } [ ] \ ~ \| < > as shortcut keys | adopt |  | interaction, menu |
| w99-15-114 | Use the system's character-set and sort-table functions; do not assume US ANSI; use the system font dialog; save the character set with font names | leave | outside the desktop-only scope: Windows code pages and font programming interfaces; web text is Unicode | - |
| w99-15-115 | Use system locale formats for date, time, quantity, currency, separators, telephone, calendar, addresses and paper size; change only formats your document needs | adapt | Format dates, numbers and currency with the browser's locale formatter, not literal patterns | writing, data-table, form |
| w99-15-116 | In double-byte languages show the access key as a Roman letter in parentheses, not an underline | leave | outside the desktop-only scope: Japanese, Chinese and Korean localisation | - |
| w99-15-117 | Remove references to features and Help files not in a language version | adopt |  | writing |
| w99-15-118 | Allow for name and address differences (middle names, no states) | adopt | Forms do not demand middle names or states | form |
| w99-15-119 | Do not hard-code file names; locate system directories through the system | leave | outside the desktop-only scope: file system programming | - |
| w99-15-120 | Consult an expert for geopolitical content (borders, country names, leaders) | adopt |  | writing, chart |

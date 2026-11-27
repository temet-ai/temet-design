---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines: Design Considerations"
document: java-2001
chapters:
  - Design Considerations
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 3
read: in full
---

# Design Considerations (Java L&F 2001)

## What it covers
Chapter 3 poses three questions at project start: how to deliver the software, how to make it accessible to all users, and how to suit a global audience with little localisation effort. Sections in order: Choosing an Application or an Applet (Distribution, Security Issues, Placement of Applets); Designing for Accessibility (Benefits of Accessibility, Accessible Design); Planning for Internationalization and Localization (Benefits of Global Planning, Global Design).

## Principles
- Ask three questions at the start: how do I want to deliver my software; how can I make it accessible to all potential users; how can I suit a global audience with minimal localisation effort.
- Accessibility features make everyone more productive ("electronic curb cuts").
- A well-designed application works the same way in all locales.

## Rules and values
### Choosing an Application or an Applet
- Decide early between a standalone application and a browser applet. The main issues are distribution and security (read and write permissions). For an applet also decide between the user's current browser window and a separate one. A program can ship as both with moderate effort.
- Figure 16: environments for applications and applets.

### Distribution
- Weigh the needs of end users and administrators. Consider ease of use for initial distribution and installation, maintenance, updates and regular access.
- A standalone application (CD-ROM or floppy, installed on the local disk) is easy to open once installed, but in an enterprise maintenance is complicated because each computer holds a copy and updates must be shipped and installed per user.
- An applet is simpler to distribute and maintain (one central web server, latest version from anywhere on the intranet or Internet) but is downloaded each time it starts.
- For an applet, make sure users have a browser that contains the JFC or use the Java Plug-In, so the JFC is not downloaded on every run. The HTML differs for plug-in and non-plug-in; consider offering both.

### Security Issues
- Standalone applications read and write the user's disk (MetalEdit reads and writes documents). Applets usually cannot access the disk, because the user does not know an applet's source; so applets suit tasks that need no disk access (a bank's mortgage calculator that prints results).
- An applet can be a front end to a central database (Retirement Savings Calculator updates the company database).

### Placement of Applets
- Applets in the User's Current Browser Window: suit single-task applets; users do the task then resume browsing. An applet in the current window should not include a menu bar, because a menu bar in both applet and browser confuses users.
- Applets cannot predict which mnemonics the browser uses. Determine the top-level mnemonics in expected browsers (menu titles such as File and Edit) and avoid them.
- Applets in Separate Browser Windows: use when the applet involves more than one task or users may visit other pages before finishing. Users can keep the original window for other work and open several windows. Navigating the original window does not affect the applet window.
- Designing for a separate window is simpler if the browser's normal menu and navigation controls are removed, which avoids confusion between the two sets of controls and between mnemonics.

### Designing for Accessibility
- Accessibility is the removal of barriers that prevent people with disabilities from taking part in social, professional and practical life. In software it means allowing for users who cannot operate a conventional mouse or keyboard or cannot process information through traditional output.
- Java Accessibility Helper (v. 0.3, on the CD-ROM) checks how well an application supports people with disabilities, including accessibleName and other API information.

### Benefits of Accessibility
- Competitive advantage: more sales and more employment, independence and productivity for about 750 million people worldwide with disabilities.
- Mnemonics and keyboard shortcuts are significantly faster than the mouse and make all users more productive.
- Keyboard navigation is preferred by many users and helps users with even minor repetitive stress injury (RSI).
- Customisable fonts reduce eye strain and suit widely varying monitors.
- Customisable colours let applications fit the desktop and work on systems with limited colours.
- Legislation (the Americans With Disabilities Act; Section 508 of the Federal Rehabilitation Act for US federal contracts) makes access mandatory in many countries.

### Accessible Design
- Five steps: follow the standards in this book; provide accessible names and descriptions for components; use mnemonics and keyboard shortcuts throughout; provide proper keyboard navigation and activation; test with disabled users.
- Java look and feel standards cover colours, fonts, animation and graphics and take functional limitations into account; they meet the needs of most users.
- Accessible Names and Descriptions: give each component an accessible name and description so assistive technology such as a screen reader can work with it. They are usually picked up from a component's label or tool tip. Use tool tips and labels rather than setting the properties directly, so the information is easy to extract and localise. Strings set directly go in the resource bundle.
- accessibleName names the component and distinguishes it from others of its type; it lets assistive technology say which component has focus. For labels, buttons and menu items with noneditable text it is set automatically to the text. Other components should have a matching label tied with JLabel.setLabelFor.
- All components should have tool tips; they set accessibleDescription, which says how a component works.
- Mnemonics and Keyboard Shortcuts: provide both throughout. A mnemonic is an underlined alphanumeric character showing which key to press with Alt to activate a command or reach a component. Figure 17: mnemonics in a dialog (text field, checkboxes, radio buttons, command buttons); with focus in the dialog, Alt-W moves focus to the Whole Word checkbox and selects it.
- Where a mnemonic cannot go on the component (a text field), put it in the component's label. Always use the labelFor property to link a label to a component, so the component becomes active when the label's mnemonic is used; then no accessibleName needs setting.
- Keyboard shortcuts are keystroke combinations (usually a modifier plus a character, like Control-C) that activate menu items when the menu is not displayed.
- Keyboard Focus and Tab Traversal: assign initial keyboard focus and specify a tab traversal order. Focus shows where the next keystrokes take effect. Tab traversal order is the sequence in which components get focus on successive Tab presses; usually it follows the reading order of the user's locale.
- Test that all functions and interactive components are reachable from the keyboard: unplug the mouse and use only the keyboard.
- Usability Studies: try the application with a variety of users. Low-vision users are sensitive to font size, colour, layout and context; blind users to interface flow, tab order, layout and terminology; users with mobility impairments to tasks with excessive steps or a wide range of movement.

### Planning for Internationalization and Localization
- Internationalisation is writing an application for the global market, allowing for regions, languages and cultures. Localisation is customising for one language or region.
- Data that can vary by locale: colours, currency formats, date and time formats, graphics, icons, labels, messages, number formats, online help, page layouts, personal titles, phone numbers, postal addresses, reading order, sounds, units of measurement.
- Figure 18: a notification dialog in English and Japanese. The Japanese dialog is larger because strings are longer. The mnemonic for the Sound File text field is S in English; in Japanese the same S sits at the end of the label.

### Benefits of Global Planning
- More customers; many countries require applications in their language and culture; easier translation and maintenance; the application works the same in all locales.

### Global Design
- Use JFC layout managers and resource bundles. Allow for differences in reading order, word order, mnemonics, graphics, formats, sort orders and fonts.
- Layout Managers: they control component size and location. In Figure 18 the Sound File label grows in Japanese, yet the spacing between label and text field is the same in both dialogs.
- Resource Bundles: store locale-specific data (text, colours, graphics, fonts, mnemonics) in resource bundles so it can be translated without changing source code. Figure 19: Cancel buttons in English, German and Chinese.
- Reading Order: place components in the user's reading order. English is left to right and top to bottom; Middle Eastern languages are right to left and top to bottom. Rules like "put labels before the component they describe" mean "before" in the user's reading order (left of the component in English). Component orientation features adapt to reading order; FlowLayout and BorderLayout follow the locale's reading order.
- Word Order: word order differs between languages. A noneditable combo box in the middle of an English sentence does not translate to French ("Utilisez une Flèche Rouge", adjective after noun). Figure 20: incorrect adaptation. Figure 21: the fix, a label before the noneditable combo box, which works in both languages.
- Mnemonics: they may change by language. Keep them in resource bundles and check that the characters exist on keyboards in the target countries.
- Graphics: use globally understood graphics; those depicting everyday objects, holidays, seasons or containing text are hard to localise (a mailbox for email varies by locale). Avoid graphics that may offend: images with text (must be localised), with numbers (13 unlucky in the United States, 4 means death in Japan and Hong Kong), hand gestures, plays on words, animals (a cow can offend in India), people or faces (facial expressions, nontraditional gender dynamics, uncovered skin). An airplane for an airport works in all cultures. Graphics can sit in resource bundles. Test graphics with users in target locales; a cheap test is asking salespeople in different locales.
- Formats: use formatting classes to format numbers, currencies, dates and times for a locale. English: July 26, 1987 and 3:17 p.m.; German: 26. Juli 1987 and 15:17 Uhr. Classes: NumberFormat (numbers, currencies), DateFormat (dates, times), MessageFormat (strings with variable data), all in java.text.
- Sort Order: use collator classes for locale sorting. Roman languages sort alphabetically (varies by language); others by phonetics, character radicals or stroke count. Collator in java.text.
- Fonts: fonts can sit in resource bundles for localisers to change. The Lucida font (cross-platform) is available in the Java 2 SDK. Provide user control over font size, since many users have visual limitations ("anyone over the age of thirty").
- Usability Studies: early in design, send draft designs to translators and try the application with users from target locales (a Japanese version with Japanese users) to learn whether they understand it, perceive graphics and colours as intended, and find anything offensive.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-03-01 | Decide at the start how the software is delivered (application or applet), weighing distribution, maintenance, updates and access. | leave | outside the desktop-only scope: installation and distribution (operating-system plumbing, applets in browsers). | - |
| jlf-03-02 | Applets in the user's browser window should not carry a menu bar; a second menu bar confuses users. | leave | outside the desktop-only scope: applets in a browser window. | - |
| jlf-03-03 | Avoid mnemonics (menu title letters) that the host browser already uses. | leave | outside the desktop-only scope: applets in a browser window. | - |
| jlf-03-04 | A multi-task applet opens in its own window with the browser menu and navigation removed. | leave | outside the desktop-only scope: applets in a browser window. | - |
| jlf-03-05 | Design so users who cannot use a mouse or keyboard, or cannot read conventional output, can still work. | adopt | | accessibility |
| jlf-03-06 | Give every component an accessible name and description; take them from its label and tool tip. | adapt | Every control has a visible label or an `aria-label`; the tooltip text feeds `aria-describedby`. | accessibility, tooltip, form |
| jlf-03-07 | Tie a label to its control so activating the label's access key focuses the control (labelFor). | adapt | A `<label for>` on every field. | text-field, form |
| jlf-03-08 | Store accessibility strings in the locale resources so they are translated with the rest. | adopt | | accessibility, writing |
| jlf-03-09 | Give every component a tool tip that states how it works. | adapt | Tooltips only on icon-only controls and truncated text; a labelled button needs none. | tooltip |
| jlf-03-10 | Provide mnemonics and keyboard shortcuts throughout. | adapt | Shortcuts shown in menus and tooltips; a single access key per command, never a clash with browser shortcuts. | menu, interaction |
| jlf-03-11 | Put the mnemonic in the label when the control (a text field) cannot carry one. | adapt | The access key sits on the field's label. | text-field, form |
| jlf-03-12 | Assign initial keyboard focus and a tab traversal order that follows the locale's reading order. | adopt | | interaction, accessibility |
| jlf-03-13 | Test that every function is reachable from the keyboard alone, with the mouse unplugged. | adopt | | accessibility |
| jlf-03-14 | Test with low-vision, blind and mobility-impaired users; watch font size, colour, tab order, terminology and the number of steps. | adopt | | accessibility |
| jlf-03-15 | Customisable fonts and colours reduce eye strain and fit the desktop. | adapt | Type sizes are rem-based tokens so browser zoom and text-size settings scale them; the colour tokens are swappable. | typography, colour, accessibility |
| jlf-03-16 | Let the layout adapt to longer translated strings while keeping spacing constant (the Sound File label). | adopt | | layout, spacing |
| jlf-03-17 | Keep locale-specific text, colours, graphics, fonts and mnemonics in resource bundles. | adapt | A string table keyed by id; no text in component markup. | writing |
| jlf-03-18 | Place components in the user's reading order; "before" means before in that order (labels left of the control in English, right in right-to-left). | adapt | Logical properties (`inline-start`) so a label precedes its field in either direction. | layout, form |
| jlf-03-19 | Do not build sentences from controls in the middle of the text; use a label before the control instead. | adopt | | form, writing |
| jlf-03-20 | Choose mnemonics per language and make sure the letter exists on target keyboards. | adopt | | interaction |
| jlf-03-21 | Use graphics understood worldwide; avoid text, numbers, gestures, puns, animals and faces in icons. | adopt | | icons, images |
| jlf-03-22 | Keep graphics in resource bundles and test them with users or salespeople in target locales. | adapt | Icons are separate files in `sprite.html` so a locale can swap one. | icons |
| jlf-03-23 | Format numbers, currencies, dates and times by locale (July 26, 1987 and 3:17 p.m.; 26. Juli 1987 and 15:17 Uhr). | adopt | | writing, data-table |
| jlf-03-24 | Sort strings by locale rules (alphabet, phonetics, radicals, strokes). | adopt | | data-table |
| jlf-03-25 | Provide user control over font size, and allow fonts to change per locale. | adopt | | typography, accessibility |
| jlf-03-26 | Study the design early with translators and target-locale users. | adopt | | principles |

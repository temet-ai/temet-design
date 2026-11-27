---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: Microsoft Windows User Experience: Chapter 14 Visual Design
document: windows-1999
chapters:
  - Chapter 14 Visual Design
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 430-497 (printed pages 408-475; PDF page 430 is the tail of Chapter 13)
read: in full
---

# Chapter 14 Visual Design (Windows 1999)

## What it covers
Chapter 14 gives presentation rules for graphics and text in a Windows interface: how to compose a screen, use colour, fonts and depth, draw borders and control states, write interface text, lay out windows in dialog units, and design icons, toolbar images, pointers, selection and transfer feedback, links and animation. Its sections in order are Visual Communication, Composition and Organization, colour, Fonts, Dimensionality, Design of Visual Elements, Visual States for Controls, User Interface Text, Layout, and Design of Graphic Images. PDF page 430 (the last page of Chapter 13) is also in this slice and is noted first.

## Principles
- Visual design is a tool for communication, not decoration. How information is organised can decide whether a message is understood or overwhelms.
- Visual design complements the structural design; it must not be the only carrier of important information (users with visual impairments).
- A graphical interface must look the way it works and work the way it looks.
- Visual elements influence each other; effective design depends on context.
- Colour is secondary information, used sparingly, and always changeable.
- Use system fonts, system colours and system metrics so the interface follows the user's settings.
- Use depth (three dimensions) only to give useful cues about interaction, not for decoration.
- Interface text is brief, positive, consistent, active voice and easy to localise.
- Graphics support or illustrate the task; they must not compete with it.
- Feedback (pointer, selection, transfer, animation) must inform without distracting and must not block interaction.

## Rules and values

### Guidelines for Writing Text for Wizard Pages (tail of Chapter 13, PDF page 430)
- Write wizard text in a conversational, not instructional, style.
- Use "you" and "your".
- Start most questions with phrases like "Which option do you want..." or "Would you like to...". Users respond better to questions that let them do a task than to commands. "Which layout do you want?" works better than "Choose a layout."
- Use contractions and short, common words. Slang may be acceptable in some cases but consider localisation.
- Avoid technical terms that may confuse novice users.
- Use as few words as possible: "Which style do you want for this newsletter?" becomes "Which style do you want?"
- Keep writing clear, concise and simple, but not condescending.

### Visual Communication
- Involve a designer trained in visual or information design in the team early. Designers know how to use shape, colour, contrast, focus and composition, and how fonts and colours affect perception.
- Visual design complements, does not replace, structural design. Do not rely on it alone to convey important information. Controls must have labels that say how they relate to other items, not only where they are on screen.

### Composition and Organization
- The eye is drawn to coloured elements before black-and-white, to isolated elements before grouped ones, and to graphics before text. Text is read by scanning the shapes of groups of letters.
- Consider six principles: hierarchy of information, focus and emphasis, structure and balance, relationship of elements, readability and flow, unity of integration.

### Hierarchy of Information
- Place information by its importance relative to other elements; this ordering affects all other composition principles and decides what the user sees and does first.
- Ask: which information matters most; what are the user's priorities at start; what does the user want or need first, second, third; does the order support or hamper progress; what should the user see first, second, third.
- Where possible the display should match the user's priorities, though it may also be shaped by what you want to emphasise.

### Focus and Emphasis
- Pick the central idea, then the focal point for activity. Create emphasis by choosing the prominent element and isolating it, or by making it stand out in other ways.
- Culture decides where users look first. Western users look at the upper left of the screen or window for the most important information, so put the top-priority item there.

### Structure and Balance
- Structure and balance are two of the most important principles. Without an underlying structure and balance of elements, order and meaning are lost and the interface is harder to understand.

### Relationship of Elements
- Placement communicates relationship. If a button in a dialog box affects a list box, put them in a spatial relationship.
- The spatial layout should agree with the interactive relationship of elements, such as keyboard navigation order.

### Readability and Flow
- Communicate directly and simply with minimal visual interference.
- Ask: could the idea be shown more simply; can the user easily step through the interface; does every element have a reason to be there.

### Unity and Integration
- Users find an application easier when it is visually unified with the Windows interface.
- Ask: how do the parts of the screen work together visually; how does the design relate to the system interface and to other applications used with it.

### Color
- Use colour to identify elements that need attention (for example the current selection). Colour also implies relationship between items of the same colour and carries emotional qualities (cool, warm).
- Indiscriminate colour distracts, can provoke an unfavourable reaction and hinders focus.
- Colour meaning is not always obvious to the user; colour appeal is subjective; some users have monochrome monitors; interpretation varies by culture and by individual; about 9 percent of adult males have some form of colour confusion.
- Some users run utilities that alter or replace the screen (Magnifier in Windows 98 alters colours; screen readers read the contents aloud).

### Color as a Secondary Form of Information
- Use colour as an additional, reiterative or enhanced form of information. Avoid colour as the only means of expressing a value or function.
- Also convey information by text labels and by the shape, pattern and location of items.
- Design visuals in black and white or monochrome first, then add colour.

### Use of a Limited Set of Colors
- Too many colours cause clutter and hide the purpose of colour information. Colours should fit their purpose.
- Muted, subtle, complementary colours are often better than bright, highly saturated ones, unless a carnival-like appearance is wanted.
- One colour affects another: adjacent or background colours change the perceived brightness or shade. A neutral colour (for example light gray) is often the best background.
- Opposite colours such as red and green make it hard for the eye to focus. Dark colours recede; light colours come forward.

### Options to Change Colors
- Colour choice is subjective; let the user change colours where possible.
- Use the Windows standard system interfaces and colour schemes so that you need no extra controls and your elements coordinate when the user changes system colours. This matters most for custom controls and elements that match the system style.
- Support High Contrast Mode (see Chapter 15).
- When you provide your own colour-change interface, weigh the task's complexity and the user's skill. Offer palettes (limited sets of colours that work together) rather than the full spectrum, and optionally let users add or change a palette colour.

### Fonts
- Fonts organise information and set mood. Varying size and weight tells the user which text is more important and the reading order.
- At conventional display resolutions fonts are less legible than on paper. Avoid italic and serif fonts, which are hard to read at low resolutions.
- Figure 14.1: effective and ineffective font choices. Jagged edges cause eyestrain; smoothness and clarity are easier on the eye and allow faster recognition.
- Limit the number of fonts and styles; too many fonts cause clutter, like too many colours.
- Use bold sparingly (titles, headings, key items). Overuse distracts and weakens its impact.
- Limit italic; it may attract attention in isolation but generally lowers emphasis and readability.
- Use the standard system font for common interface elements (consistency, scalability). Check the system's default font settings, set your fonts from them, and see "Layout" for system font settings.
- For other elements, such as window content, make fonts adjustable: a font selection dialog box (like the system one) or commands that scale the presentation.

### Dimensionality
- Many Windows elements use perspective, highlighting and shading for a three-dimensional look. This emphasises function and gives real-world feedback (for example command buttons look pressable and differ from other information).
- The common light source is at the upper left.
- Do not overdo it: avoid unnecessary nesting of visual elements and avoid 3-D effects on elements that are not interactive. Add only enough detail to give useful cues, and blend with the system interface.

### Design of Visual Elements
- A graphic element and its function are completely interrelated. The interface should look the way it works and work the way it looks.

### Basic Border Styles
Figure 14.2 shows four basic border styles, each one line wide.

| Border style | Top and left edges | Bottom and right edges |
|---|---|---|
| Raised outer | button face colour | window frame colour |
| Raised inner | button highlight colour | button shadow colour |
| Sunken outer | button shadow colour | button highlight colour |
| Sunken inner | window frame colour | button face colour |

- Standard windows and controls supply these automatically (the DrawEdge function). If you build your own controls, map their colours to the right system colours so they fit when the user changes the basic system colours.
- Do not fix border widths on custom controls. Use GetSystemMetrics to get the line thickness, which is set for the display resolution.

### Window Border Style
- Borders of primary and secondary windows (except pop-up windows) use this style. Menus, scroll arrows and other elements whose background colour may vary also use it.
- It is the raised outer border plus the raised inner border (Figure 14.3).

### Button Border Style
- Command buttons use a variation of the basic styles in which the top and left colours of the outer and inner borders are swapped when combining (Figure 14.4).
- Figure 14.4 values: raised outer button border: top and left = button highlight, bottom and right = window frame. Raised inner button border: top and left = button face, bottom and right = button shadow. Sunken outer button border: top and left = window frame, bottom and right = button highlight. Sunken inner button border: top and left = button shadow, bottom and right = button face.
- Normal button = raised outer + raised inner button borders. Pressed button = sunken outer + sunken inner button borders (Figure 14.5, button up and button down).
- Toolbar buttons differ: no visible border unless the pointer is over them. Button up: the raised inner border but with button highlight on top and left and button shadow on bottom and right. Button down: button shadow on top and left, button highlight on bottom and right. Toolbar buttons have no secondary edge border.

### Field Border Style
- Text boxes, check boxes, drop-down combo boxes, drop-down list boxes, spin boxes and list boxes use the field border style, which is sunken outer + sunken inner (Figure 14.6). It can also define the work area within a window.
- For most controls the interior uses the button highlight colour. For text fields (text boxes, combo boxes) the interior uses the button face colour when the field is read-only or disabled.

### Status Field Border Style
- Status fields use only the sunken outer border (Figure 14.7). Use it in status bars and other read-only fields whose content can change dynamically.

### Grouping Border Style
- Group boxes and menu separators use the sunken outer plus raised inner borders (Figure 14.8).

### Visual States for Controls
- If you use standard controls Windows draws the states. For custom controls use the border styles above and the following sections to match standard controls.

### Pressed Appearance
- Give feedback on the downward stroke of the primary mouse button (for the keyboard, the downward stroke of the key).
- Standard check boxes and option buttons: the background of the button field is drawn in the button face colour (Figure 14.9: selected and cleared check boxes, set and unset option buttons).
- Command buttons: use the button-down border style and move the label down and to the right by one pixel (Figure 14.10).
- Toolbar buttons: similar but adapted to their border design (Figure 14.11).

### Option-Set Appearance
- Show when a button's value or state applies or is set. It is applied on the up transition (release of the primary button) and on the downward stroke of a key, and is usually distinct from pressed appearance.
- Check boxes use a check mark; option buttons use a dot inside the button (Figure 14.12).
- Toolbar buttons that represent properties or state: use the button-down border style with a checkerboard (dither) of button face colour and button highlight colour as background (Figure 14.13).
- On configurations with 256 or more colours, if the button highlight colour is not white, use a halftone between button highlight and button face colours as the background. The image does not otherwise change from the pressed appearance.

### Mixed-Value Appearance
- When a control represents a property across objects with different values, show the mixed-value (indeterminate) appearance (Figure 14.14).
- For most standard controls leave the field with no indication of a current value; a drop-down list field is blank.
- Check boxes have a special mixed-value look: the check mark in button shadow colour on a checkerboard of button highlight and button face colours. On 256+ colours, if highlight is not white, draw the interior as a halftone of highlight and face colours. System constants: BS_3STATE and BS_AUTO3STATE.
- Toolbar-style buttons: checkerboard or halftone of button highlight and button face colours on the button face; the image is converted to monochrome and drawn in button shadow colour (Figure 14.15).
- For check box and command button controls in the mixed-value state, one click sets the value, a second click clears it. Optionally a third click returns to the mixed-value state.

### Unavailable Appearance
- An unavailable (disabled) control cannot perform its function because it does not apply or is inappropriate now, although it can still give contextual Help. Its label has a special appearance (Figure 14.16).
- Graphical or text buttons: make the engraved effect by converting the label to monochrome, drawing it in button highlight colour, then overlaying it at a small offset with the label in button shadow colour (Figure 14.17).
- A set but unavailable check box or option button: the label is unavailable and the mark is in button shadow colour (Figure 14.18).
- A graphical button that is both set and unavailable: omit the checkerboard background and combine option-set and unavailable looks for the label (Figure 14.19).

### Input Focus Appearance
- Show where input focus is. Text boxes use the blinking cursor (insertion point). Other controls use a dotted outline drawn around the control or its label (Figure 14.20).
- For custom controls draw the dotted rectangle (DrawFocusRect) with at least one border width of space around the control's border. If that is intrusive, draw it around the text label instead.
- Show focus when the mouse button is pressed with the pointer over a control. For the keyboard, show it when a navigation or access key for the control is pressed.
- Expose the focus location to other software such as Magnifier.

### Hot-Tracked Appearance
- Controls such as toolbar buttons give feedback when the pointer moves over them. The system does this for menus and toolbars.
- Convention for toolbar images: show a border one border width thick and change the image from neutral or grayscale to colour. If the image is already coloured, show only the border (Figure 14.21).
- If the button represents a settable option, the hot-tracked look has no border; the background changes from the button set colour to the normal button face colour.
- The menu bar uses the same single-pixel border hot-tracked look as toolbar buttons. Items in drop-down menus and context menus use the same look as selection highlighting.

### Flat Appearance
- Check boxes and option buttons inside a list box use the control's flat (not three-dimensional) look (Figure 14.22).

### User Interface Text
- Interface text appears in primary and secondary windows, dialog boxes, property sheets, wizards, message boxes and controls. It must be clear, consistent, informative and well written.

### Font and Size
- Default interface font in US Windows 98 and NT 4.0: MS Sans Serif 8 point. For applications that run on Windows 2000, use Tahoma 8 point; it is not the default in Windows 2000 for compatibility, so you must select it explicitly. Tahoma 8 improves readability and globalisation support and is the default for most Windows 2000 interface elements.
- Menu bar titles, menu items, control labels and other interface text use one of these two fonts. Title bar text uses the bold setting of the font (Figure 14.23: menu item text Tahoma 8; title bar text Tahoma 8 bold; menu bar text Tahoma 8; status bar text Tahoma 8; text in a secondary window Tahoma 8; the default command button is drawn with a bold frame).
- The user can change the system font, so check the setting (GetSystemMetrics for standard window elements, SystemParametersInfo for primary window fonts, GetStockObject for secondary window fonts) and adjust, rather than assuming a size. Adjust when WM_SETTINGCHANGE arrives.
- The system provides font and size settings for title bar height, menu bar height, border width, title bar button height, icon title text, and scroll bar height and width. Use them when laying out windows and sizing custom elements so the interface scales.
- Except for title bars, avoid bold or italic interface text. In menus, bold means the default command.

### Abbreviations
- Avoid abbreviations unless as familiar to users as the full term.
- Spell out the term the first time it appears in the interface and give the abbreviation in parentheses; use the abbreviation alone afterwards on the same screen, on later wizard pages, or in nested dialog boxes reached only after that screen.
- Avoid abbreviations in headings.
- Do not abbreviate product or feature names without approval from legal and marketing.

### Access Keys
- Always define an access key for the label of every control or menu item. The only exceptions are OK and Cancel (Enter and Esc usually act as their access keys).
- Avoid the same access key on more than one control in a context or more than one item on the same menu.

### Acronyms
- An acronym is allowed for a term that is not trademarked or for a well-known industry standard.
- For an industry-standard acronym (for example HTTP) there is no need to spell it out at first mention. For most others, spell out the term with the acronym in parentheses at first mention (Internet Control Message Protocol (ICMP)), then use the acronym alone as for abbreviations.
- In a heading do not spell out an acronym; spell it out in the first sentence after the heading if not already done. A separate glossary link or the status bar may be used instead.
- Check with marketing and legal before creating product-specific acronyms. Search the intranet and Internet to see if it is used for something else in your customers' industry.

### Capitalization
- Two styles: book title capitalisation (title caps) and sentence-style capitalisation (sentence caps). Figure 14.24 shows both with punctuation: title caps for title bar, tab label, column heading and command button label; sentence caps for introductory text, check box label (phrases, no closing punctuation), group box label (no closing punctuation), option button label (phrases, no closing punctuation), text box label (sentence caps and colon), column entry, and list box options.
- Book title capitalisation: capitalise the first letter of the first and last words and all words between, except articles (a, an, the), coordinate conjunctions (and, but, for, not, or, so, yet) and prepositions of four letters or fewer (at, for, with, into). Examples: Insert Object, Paste Link, Save As, Go To, Always on Top, By Name.
- Use book title capitalisation for: column headings, command button labels, icon labels, menu names and menu commands, palette titles, tab titles, title bar text, toolbars and toolbar button labels, ToolTips, Web page titles and Web navigational elements (unless the page design defines otherwise).
- Sentence-style capitalisation: capitalise only the first letter of the first word and words normally capitalised in sentences, such as proper nouns. Examples: Working folder, Print to, Use Postscript driver.
- Use sentence-style capitalisation for: alternate text (alt text) for Web images, check box labels, file names, group box labels, list box entries, messages, option (radio) button labels, status bar text, text box labels.
- If the user supplies a name for an object, always show it as the user typed it, regardless of case, wherever it appears, including the title bar.

### Contractions
- Contractions give an informal tone and save space. Never form a contraction from a subject and its verb.
- Correct: "Windows 2000 Professional is the latest version of the operating system." Incorrect: "Windows 2000 Professional's the latest version". Correct: "The company will develop a new product line." Incorrect: "The company'll develop a new product line."

### Ellipses
- Follow a command with an ellipsis (...) when it needs more information to finish its action and a dialog box asks for it. Examples that take one: Save As (not complete until the user supplies or confirms a file name), Browse, Open, Find, Add, Customize, and Print when it opens the Print dialog box for the user to confirm settings.
- Do not use an ellipsis for commands that only display a window or view or change the view, or that show a collection of objects or options (unless the action needs the user to select or confirm elements), or that may result in a confirming message box.
- Examples of no ellipsis: Cut, Copy, Paste, Undo, Refresh (direct actions); viewing commands such as Details, Outline, Print Preview, Show Toolbar; Help commands such as Index or Contents; About; Properties and similar (Options, Settings, Advanced, Preferences); Macros, Help Topics, Fonts; Toolbox and other palette commands; Close (even if it may prompt to save).
- The decision depends on context: the command's intended action, its wording, or for menu items the wording of the parent menu item. A Print command that prints without showing the Print dialog box takes no ellipsis. A Font command on a Format menu takes one because the user must define font settings in a dialog box.
- If the object of the action is already defined, Open takes no ellipsis (a selected file icon in a folder window); in Notepad's File menu the user must choose the file, so it takes one.
- General rule: include an ellipsis if the command needs the user to supply "what", "where" or "how" information to finish.
- Ellipses may also shorten path names or other text that overflows a field. Do not put an ellipsis in a window's title bar text just because the command that opened it had one; use it in title bar text only to truncate. When abbreviating with an ellipsis show as much as needed to identify the item, and use ToolTips to show the full text.

### Introductory or Instructional Text
- It reduces the need for online Help. Use it in dialog boxes, Web views and wizard pages to add information about the user's task.
- Write brief text to the point; complement and expand on control labels but do not duplicate them; position it so its relationship to a control is clear; use sentence-style capitalisation and ending punctuation.

### Numbers
- Align numbers at the decimal point (or imaginary decimal point). Right-align a block or column of whole numbers, or of whole numbers and text (Figure 14.25: a table with Incoming and Outgoing columns, e.g. Bytes 62711 and 253358, Frames 733 and 490, % Frame errors 0.02 and 0.01, right-aligned, with n/a where not applicable).

### Punctuation
- Use normal punctuation. End a question with a question mark, but avoid phrasing control labels as questions. Separate sentences with one space, not two.
- A bulleted or numbered list is introduced by a sentence or fragment ending with a colon. Begin each entry with a capital letter. End each entry with ending punctuation if all entries are complete sentences or complete the introductory phrase (Figure 14.26). Entries must be parallel.

### Writing Style
- Research the audience first (a novice program reads differently from a network administrators' program). Style covers brevity, language, parallel construction, sentence structure and voice.

### Brevity
- Keep text as short as possible; users read short blocks more. Keep text short without losing clarity or ease of localisation.
- Focus on what the user must know; leave out extraneous and optional information.
- Use simple direct words, especially for prominent, often-used elements; introduce more specific technical terms in dialog boxes.
- Use specific verbs; watch for helping verbs such as "make" and "be". "To display the window", not "to make the window appear".
- Limit instructions for correcting an error to three simple steps.
- Replace several words with one:

| Replace | With |
|---|---|
| By means of | By |
| For the purposes of | For |
| In many cases | Often |
| In the event that | If |
| Is able to | Can |
| On the basis of | Based on |
| The way in which | The way, how |
| In order to | To |
| Prior to | Before |
| Is required to | Must |

- Eliminate words that add no value, for example: actually, basically, more or less, to a certain degree, various.

### Language
- Use good standard grammar; it gives clues to meaning and eases localisation.
- Write positive statements. Avoid negative words such as problem, bad, wrong, fail, error, fatal, terminate, trouble. Tell the user what the problem is, what to do and why.
- Avoid redundancy. Examples: surrounding environment, absolutely complete, exactly identical, repeat again, final conclusion, basic and fundamental, knowledge and awareness, each and every, complete overview, advance planning, full and complete, informative message.
- If you state the correct condition, do not also state the incorrect one ("The computer must be running" without "It must not be shut off").
- Use consistent phrasing for similar situations, so a change in wording does not suggest a changed meaning.
- Use the plural rather than "(s)": "File names", not "File name(s)" (or use both singular and plural).

### Parallel Construction
- Use the same grammatical structure for elements giving the same kind of information, such as list items and groups of check box or option button labels. Correct examples are all active-voice imperatives: "Get up-to-date information about upgrades and new products.", "Use Windows Update to download product updates.", "Receive the best possible customer support.", "Gain access to the latest files and drivers." Incorrect: a mix such as "Up-to-date information about upgrades and new products will be sent to you." and "You can gain access to the latest files and drivers."

### Sentence Construction
- Write short, simple sentences; split long ones. Use lists or tables to break up text.
- Use the present tense: "Windows cannot find the file." not "Windows could not find the file."
- Write affirmative statements that say what to do: "To restart your computer, click Restart." not "Do not use CTRL+ALT+DEL to restart your computer." (unless there is a reason not to do an action).
- Describe a sequence of actions in the order the user performs them: "Reinstall the program and then restart your computer."
- Avoid putting a control inside a sentence if the text will be localised; put it at the end: "Number of concurrent connections per server: [control]".

### Voice
- Use active voice to make clear who or what acts: "Windows cannot find the configuration file." not "The configuration file cannot be found."

### Terminology
- Use terms familiar to users and the same term for a concept throughout. If the product will be localised, keep a list of defined terms.
- Use familiar wording on menus, commands, control labels and toolbars; avoid jargon; write for the least skilled user: "Send and receive sound at the same time." not "Use full-duplex audio."
- Define unfamiliar terms or terms used more narrowly or broadly than usual; descriptors help ("the parameter InfID when the option Detect is set to "No"").
- Use "click" for command buttons, option buttons, hyperlinks, tabs, menus and menu items ("Click OK." not "Press OK."; "On the Edit menu, click Copy."; "click Remove"). Use "select" for items in a list box or gallery.
- Use "press" for keyboard keys ("press ENTER") and "type" for typing words.
- Use "select" and "clear" for check boxes ("select its check box", "clear the check box"). For a check mark on a menu item, use "click to remove the check mark" instead of "clear".
- Avoid words and phrases that may offend. Consider the person first: "a person with [kind of disability]", not "the disabled person".
- For interface elements use "unavailable" or "make unavailable", not "disabled" or "disable". "Disable" is acceptable in technical documentation for the programmer setting guidelines.
- Terms for disabilities:

| Use these terms | Instead of |
|---|---|
| Blind, has low vision, visually impaired | Sight-impaired, vision impaired |
| Deaf or hard-of-hearing | Hearing-impaired |
| Has limited dexterity, has motion disabilities | Crippled, lame |
| Without disabilities | Normal, able-bodied, healthy |
| One-handed, people who type with one hand | Single-handed |
| People with disabilities | The disabled, disabled people, people with handicaps, the handicapped |
| Cognitive disabilities, developmental disabilities | Slow learner, retarded, mentally handicapped |
| TTY/TDD (the telecommunication device) | TT/TTD |

### Title Bars
- Give every primary and secondary window a title. Exceptions: windows that remove themselves at start-up (title or splash screens); windows that time out to avoid obscuring interaction (balloon tips, pop-up windows for context-sensitive Help); the volume control window opened from the taskbar notification area.
- Use book title capitalisation unless showing a user-defined name; then use the user's capitalisation.

| Title bar in a | Use this style | Example |
|---|---|---|
| Dialog box | Name of the related command (or slight modification) | Browse for Folder |
| Document window | Document title | Letter to Bill |
| Message box | Name of document or program | Letter to Bill - WordPad |
| Palette window | Name of objects displayed on palette | Color |
| Program window | Product or program name* | Calculator |
| Property sheet | Feature or object name Properties | Recycle Bin Properties |
| Toolbar | Toolbar name | Formatting |
| Web page | Page title - browser name | Web Directory - Microsoft Internet Explorer |
| Wizard | Full wizard name | Maintenance Wizard |

- *If the application does not explicitly store user data (such as Calculator), use just the product name. If it is not the primary viewer of user data (such as QuickView) or the object presents itself as a tool rather than a representation of user data (such as Find File), show the program name followed by the data file.

### Layout
- Size, spacing and placement make the environment consistent and predictable and show the purpose of elements. Follow reading order: in western countries left to right, top to bottom, with the most important information at the upper left.
- The system sizes and places elements in dialog units (DLUs), not pixels. One horizontal DLU = one-fourth of the average character width of the current system font. One vertical DLU = one-eighth of the average character height. GetDialogBaseUnits returns the pixels per base unit.
- The default height for most single-line controls is 14 DLUs.
- Pixel-based drawing tools can misrepresent dialog units; take screen snapshots from a development tool that supports dialog units instead.

### Size
Size of common dialog box controls:

| Control | Height (DLUs) | Width (DLUs) |
|---|---|---|
| Dialog boxes and property sheets | 263 max. (for 640 x 480 screen resolution); typical heights 218, 215, 188 (property sheet heights include 25 DLUs for the property sheet button bar) | 263 max. (for 640 x 480); typical widths 252, 227, 212 |
| Command buttons | 14 | 50 |
| Check boxes | 10 | As wide as needed |
| Drop-down combo box and drop-down list | 10 | Size to match other drop-down combo boxes and text boxes |
| Option buttons | 10 | As wide as needed |
| Text boxes | 14 | Size to match other drop-down combo boxes and text boxes |
| Text labels | 8 per line of text | As wide as needed |
| Other screen text | 8 per line of text | As wide as needed |

(The source's dialog and property sheet sizes read as three rows: 218 x 252, 215 x 227, 188 x 212. OCR page 448.)

- Make controls wider than just enough for the labels, to support localisation.
- Toolbars and their buttons use pixels:

| Control | Height (pixels) | Width (pixels) |
|---|---|---|
| Toolbars in small button mode | 23 | Width of toolbar area or window |
| Toolbars in large button mode | 28 | Width of toolbar area or window |
| Small toolbar buttons | 21 | Depends on content; 22 if the button has only an image |
| Large toolbar buttons | 26 | Depends on content; 28 if the button has only an image |

- When size guidelines cannot be applied to secondary windows, keep a consistent width within a task for a smooth transition.
- Check that the window fits the minimum screen resolution your users set, typically 640 x 480, allowing for the task bar and other desktop toolbars.
- Make buttons a consistent length. If that greatly expands the space, one larger button is acceptable.
- Keep a consistent width for all tabs in a window (and dimension). If one label makes that unworkable, size that tab larger and keep the others small and consistent. For variable tab labels, size to fit up to a reasonable maximum, then truncate and add an ellipsis.
- Keep a consistent width between text boxes and nearby list boxes, using only one or two widths per group or window.
- If you localise, extend text, option button labels and check box labels to the width of the group or window where possible.

### Spacing and Positioning
- Keep a consistent margin from the window edge; seven dialog units is recommended. Space between groups (Figure 14.27: align related items; 4 dialog units between all buttons and controls; 14 dialog units between the OK button group and other control; 7 dialog units from window edge).

Spacing between interface items:

| Interface items | Spacing (DLUs) |
|---|---|
| Dialog box margins | 7 on all sides |
| Between paragraphs of text | 7 |
| Between text labels and their associated controls (text boxes, list boxes) | 3 |
| Between related controls | 4 |
| Between unrelated controls | 7 |
| First control in a group box | 11 down from the top of the group box; align vertically to the group box title |
| Between controls in a group box | 4; align vertically to the group box title |
| Between horizontally or vertically arranged buttons | 4; align vertically to the group box title |
| From the left edge of a group box | 9; if the group box is left-aligned, controls are 16 from the left edge of the dialog box or property page |
| Last control in a group box | 7 above the bottom of the group box |
| Smallest space between controls | 2 |
| Text label beside a button | 3 down from the top of the button |
| Check box, list box or option button beside a button | 2 down from the top of the button |

Spacing for toolbar buttons (pixels):

| Button size | Spacing |
|---|---|
| Small (16 x 16 pixel image) | 3 pixels between a button and its text label; 2 pixels above the toolbar image; 3 pixels below the toolbar image |
| Large (20 x 20 pixel image) | 3 pixels between a button and its text label; 2 pixels above the toolbar image; 2 pixels below the toolbar image |

- For controls without their own labels, put the label to the left or above the control.
- When a text box is the first item in a group box use a smaller measurement so the visual spacing above and to the right looks equal. For controls below a group box, align to the group box edge and use 7 DLUs between the group box bottom and the control or text. Figure 14.28: group box spacing, 7 DLUs (11 pixels) and 7 DLUs between group box and OK and Cancel.
- Position toolbar controls at least a window border width from the toolbar edges. Use at least 4 DLUs between controls except between a set of related toolbar buttons. No space between adjacent toolbar buttons such as related option buttons.
- Figure 14.29 (wizard): normal margin 21 DLUs; small (outer) margin 7 DLUs ("use outer margin when maximum horizontal space is needed"); wizard page width 317 DLUs; a 143 DLU dimension is also marked at the right of the figure (OCR unclear, PDF page 476); 1 DLU text spacing and 21 DLU label offsets; Back, Next and Cancel buttons at the bottom.

### Grouping
- Group related components with group boxes, separator lines or spacing. Colour can group but is uncommon and risky when the user changes colour schemes.
- A group box is a strong visual element. Avoid it for only one set of related items, or where it takes too much space or adds clutter. Use separators instead (property sheets for files and folders use separators).
- Stack the main command buttons of a secondary window in the upper right or in a row along the bottom (Figure 14.30). The default button, if any, is typically first. Put OK and Cancel next to each other. With no OK but with action buttons, put Cancel at the end of the buttons before Help. A command button that applies to one field is grouped with that field.
- Place controls so location shows scope. On tabbed pages: buttons and controls that apply only to that page go inside the tabbed page border; those that apply to the whole window go outside it.

### Alignment
- When information is stacked vertically, align fields by left edges (in western countries). Text labels are usually left-aligned, above or to the left of what they label. When a label is left of a text box, align the top of the text with the text in the box.
- In group boxes align controls with the group's text label, but right-align command buttons in the group.
- Align command buttons in most secondary windows at the top right, or right-align with the bottom. Message box buttons are centred. In toolbars, buttons and controls are typically left- or top-aligned depending on the area's layout.

### Required and Optional Input
- Distinguish required from optional input visually. Best: put them in separate windows, panes or groups with labels. Next best: label individual fields "required" or "optional" in parentheses. Fonts, symbols or graphics need learning; where users cannot be trained use something more obvious.
- Do not use colour unless another form of feedback is also used.

### Preview and Sample Boxes
- A sample represents what might show up on screen but not the user's actual data; a preview shows the user's actual data (Figure 14.31).
- Include text, graphics or both. A preview can be illustrative and interactive; if interactive, give instructions or a visual cue.
- Label it briefly; one or two words (often Preview or Sample) usually suffice unless the user interacts to update it. Sentence-style capitalisation; no ending punctuation unless interactive, in which case end the label with a colon.

### Design of Graphic Images
- Start from the graphic's purpose and use: how does it help the user finish a task? Graphics support or illustrate the task, not compete with it.
- Keep scale, orientation and colour consistent with related objects and fit them into the surrounding environment. Give images enough contrast to tell elements and details apart.
- Symbolic graphics (icons, toolbar images) work best with real-world metaphors. Verbs are hard to draw; consider nouns (scissors for cut).
- Avoid a triangular arrow like those in cascading menus, drop-down controls and scroll arrows, except where interaction shows more information (an arrow on a button implies a menu).
- For interactive graphics, give a visual cue that it is interactive and a text description of what it does (change the pointer, show a ToolTip or text label).
- Consider cultural meaning; avoid letters or words in graphics where possible.
- Users with visual impairments may not see an image, so use images only to reinforce information already given in text.
- Hire a graphic designer, ideally one with screen experience.

### Icon Design
- Icons represent objects or tasks; the system uses your icons for your software's objects. Design them as a set, consider their relation to each other and to tasks, make several sketches and test them for usability.

### Sizes and Types
- Supply icons in 16-colour and 256-colour versions and three sizes: 16 x 16, 32 x 32 and 48 x 48 pixels (Figure 14.32). The 256-colour icons are used in 16- and 24-bit colour display modes. To show 48 x 48 icons, registry value Shell Icon Size must be 48; to show more than 16 colours Shell Icon BPP must be 8 or more (HKEY_CURRENT_USER\Desktop\WindowMetrics).
- Use colours from the system palette so icons look right in all colour configurations.
- The system maps icon colours for monochrome configurations; check the result and add monochrome icons if unsatisfactory.
- Define icons for the executable and for every data file type the application supports (Figure 14.33). Document icons must differ from the application icon but share a common element; make them recognisable for file content.
- Register icons in the system registry (Chapter 11). If none is registered the system supplies one (Figure 14.34), less distinctive.

### Icon Style
- Use one design style across all icons. Repeat common characteristics but not unrelated elements.
- An illustrative style communicates metaphors better than abstract symbols. For real-world objects use only the detail needed for recognition and recall. Use perspective and dimension (light and shadow) where appropriate (Figure 14.35).
- Light source from the upper left. Use a black edge on the bottom and right and a dark gray edge on the left and top (or a dark colour in place of dark gray).
- Support recognition (identify the icon and link it to an object) with effective metaphors from real-world objects.
- Support recollection with simple, distinct icons applied consistently. Small icons should look as much like larger ones as possible, keeping general shape and distinctive detail. 48 x 48 icons in 256 colours can be very realistic but favour simplicity and careful colour. For 256-colour-only targets use only colours from the system 256-colour palette; for 65,000 or more colours any combination.
- Avoid people, stereotypes, faces, gender or body parts as icons (translation, offence). Where people must appear depict them generically, not realistically.
- Consider overlays such as shortcut, offline or sharing (Figure 14.36); do not cover the most important parts. One fix is to flip the icon horizontally (then adjust the light source).
- Reuse established concepts where possible and extend them with details; check copyright before duplicating images.
- Draw with an icon editor or pixel drawing package for immediate feedback. Begin in black and white; treat colour as enhancement. Test on different backgrounds, not only white or gray.

### Icon Usage
- Icons mainly represent objects the user can interact with. Use an icon: as the representation of an object (folder icon in a folder's properties); to reinforce important information (warning icon in a message dialog box); as a visual anchor for navigating a task.
- Avoid icons in lower-level dialog boxes; they clutter.

### Toolbar Button Image Design
- Create 16 x 16 and 20 x 20 pixel images in 16 and 256 colours. If you support extra tracking feedback when the pointer is over the button, add 16-colour grayscale and 256-colour grayscale monochrome versions (Figure 14.37: 256-colour large and small icons, 16-colour large and small icons).
- General: use the system's common toolbar images for consistency; use the same hue and colour saturation as the existing set; make the transition between default and hot-tracked state smooth.
- 16-colour images: Windows 16-colour palette; black border around the image for both default and active states (except arrows and X's); fairly flat, little dimension or shading.
- 256-colour images: Windows halftone palette; for default and pointer-over states use icon-style borders with gray or colour for top and left and black for bottom and right; more dimensional, upper-left light source, shading where appropriate.

### Common Toolbar Buttons
Each function has a 16 x 16 and a 24 x 24 button image. Use the images only for these functions so users transfer learning; a standard image for another function confuses. Licensing: Microsoft Copyright Permission Web site.

| Function |
|---|
| New |
| Open |
| Save |
| Print |
| Print Preview |
| Undo |
| Redo |
| Cut |
| Copy |
| Paste |
| Delete |
| Find |
| Replace |
| Properties |
| Bold |
| Underline |
| What's This? (context-sensitive Help mode) |
| Show Help Topics |
| Back (previous document) |
| Forward (next document) |
| Stop |
| Refresh |
| Home |
| Search |
| Favorites |
| History |
| Full screen |
| Mail |
| Edit |
| Open parent folder |
| View as large icons |
| View as small icons |
| View as list |
| View as details |
| Region selection tool |

### Pointer Design
- Use pointer design to identify objects and give feedback on conditions. Use pointer changes conservatively; use a time-out before a non-critical change. Turn the pointer off while typing in a text field so it does not cover text, but do not turn it back on when typing stops (flicker); restore it only after the pointer moves.
- Give pointer feedback only over areas where the state applies: the hourglass means a window is temporarily non-interactive; over an interactive window show the interactive pointer; if the whole interface is non-interactive show the hourglass everywhere.
- For processes longer than a few seconds, use a progress indicator (progressive status, elapsed time, estimated completion, or a mix). Also use command button states to reinforce feedback (for example choosing a drawing tool).
- Use the pointer that fits the activity: I-beam for selecting text; standard arrow for most drag-and-drop, modified for copy and link.
- The hot spot must be intuitive (a cross-hair's hot spot is the intersection) (Figure 14.38).
- Pointer animation can inform but must not distract or restrict interaction. Always supply non-animated pointers the user can choose.

### Selection Appearance
- Give visual feedback on selection to tell selected from unselected items; it depends on object and context. Show it as the selection happens (on primary-button click).
- Show selection appearance only in the active scope, area or level (window or pane). Avoid it in inactive windows or panes, or at nested levels.
- Show it simultaneously in several contexts where the target is clear, for example an object and the menu item chosen for it. If you must show a secondary selection, draw an outline in the selection highlight colour around it or use a similar variant.

### Highlighting
- For many objects, use the system highlight foreground and background colours for the object, its background or a distinguishing part (Figure 14.39: selected text, selected icon, selected menu item, check box and option button items).
- Always use the two system colours (COLOR_HIGHLIGHTTEXT and COLOR_HIGHLIGHT via GetSysColor) together as foreground and background.
- In a secondary window, selection highlight may also show a control's setting (list boxes). Then also show input focus so the user can tell where input goes. A check mark can show the setting instead of highlight.

### Handles
- Handles give access to operations and can show selection. The typical handle is a solid filled square on the edge of the object (Figure 14.40). A handle is hollow when it shows selection but is not a control point (Figure 14.41).
- Base the default handle size on the system resizable window border thickness and line thickness for an edge, so it stays visible and targetable (GetSystemMetrics). Base handle colours on system colour metrics.
- Selection handle: system highlight colour, with a border in the highlighted text colour. Hollow handle: the opposite, selection highlight colour border and highlighted text colour fill. For handles shown when an object is not selected use a different colour, such as the window text colour.

### Transfer Appearance
- When dragging to move, copy or print, show a representation moving with the pointer. Do not simply turn the pointer into the object (it may hide the insertion point). Use a translucent or outline representation (Figure 14.42).
- Translucent: a checkerboard mask with 50 percent transparent pixels, or alpha blending in Windows 2000. Outline: translucent or transparent interior and a gray or dotted outline.
- The destination defines the presentation. If the object will become an icon, show an icon. If it becomes native content, show an appropriate form: a graphic as an outline or translucent shape, a table cell as an outline rectangle, text as the first few characters on a transparent background.
- Set the pointer to the one the target uses for direct insertion (I-beam over normal text). Add the copy or link image at the bottom right of the pointer if that is the operation.

### Open Appearance
- Used mainly for an embedded object, or where an object is opened into its own window. Show the object in its container window overlaid with 45-degree hatched lines drawn every four pixels (Figure 14.43).
- If the open object is selected, hatch in the system highlight colour; if not selected, in the system window text colour.

### Link Appearance
- A shortcut link to a file is a small arrow overlaid on the original icon automatically; design file icons with this overlay in mind.
- A hyperlink may be text, graphics or both, blends into context, deleting it disrupts the context, and it may or may not have a name. A shortcut appears as an icon, is not tied to context, always has a name, and shows only an icon of its object.
- Text hyperlinks are typically underlined and in colour. Use the system link colours for new and visited links. Avoid bold (readability).
- Use descriptive link text; avoid "Click here". Correct: "For more information about choosing the right product for your needs, see Selecting a Product." Also avoid unnecessary navigation information: "The tutorial provides more information." not "You can read more about this in the tutorial, which is linked to the home page."
- Make graphic hyperlinks visually distinct (users confuse them with content). Always show the hand pointer over a graphic link, as for text links. Consider a redundant text hyperlink.
- For links outside the local context, give a visual cue (a unique graphic in a consistent place, or built into a text link).
- A data link is visually indistinguishable unless the user clicks it or chooses a command to display links (Chapter 12).

### Animation
- Animation can inform (show how a tool works, reflect a state) or add fun, for objects in a window and for icons, buttons and pointers. Do not use it as the only way to convey essential information.
- Fluid animation needs 16 or more frames per second.
- It must not affect interactivity. Do not force the user to stay in a mode until it finishes. Unless it is part of a process, let the user interrupt it or keep it independent of the primary interaction.
- Avoid gratuitous animation; use it for a specific purpose or condition. Do not repeat it unless the condition persists or recurs. Let users turn it off or customise it.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-14-01 | Wizard text is conversational: "you" and "your", questions like "Which option do you want...", not commands | adopt |  | writing, form |
| w99-14-02 | Wizard text uses contractions, short common words and no technical terms for novices; as few words as possible; clear, concise, not condescending | adopt |  | writing |
| w99-14-03 | Involve a visual or information designer early in the team | adapt | Stated as process guidance on the principles page: visual design is involved from the start, not added at the end. | principles |
| w99-14-04 | Do not rely on visual design alone for important information; labels state a control's relationship, not only its position | adopt |  | accessibility, form |
| w99-14-05 | The eye goes to colour before black and white, isolated before grouped, graphics before text; design the composition with this in mind | adopt |  | principles, layout |
| w99-14-06 | Compose with six principles: hierarchy, focus and emphasis, structure and balance, relationship, readability and flow, unity | adopt |  | principles, layout |
| w99-14-07 | Place information by importance and match the display to the user's priorities and task order | adopt |  | principles, layout |
| w99-14-08 | Create emphasis with one focal point, isolated or made prominent | adopt |  | principles, layout |
| w99-14-09 | Put the top-priority item at the upper left (western reading order) | adapt | Apple wins on content order; use top to bottom and leading to trailing as in reference/apple-foundations/layout.md; most important content first in reading order | layout |
| w99-14-10 | Keep an underlying structure and balance of elements | adopt |  | layout, principles |
| w99-14-11 | Place related elements next to each other (button beside the list it changes); layout agrees with keyboard order | adopt |  | layout, interaction |
| w99-14-12 | Communicate simply with minimal visual interference; every element has a reason | adopt |  | principles |
| w99-14-13 | Make the interface visually unified with the platform and with sibling applications | adapt | Unity applies to this system's own tokens and c-* classes, not to Windows | principles, overview |
| w99-14-14 | Use colour to mark what needs attention (current selection); avoid indiscriminate colour | adopt | One accent for interactive and selected state only | colour |
| w99-14-15 | Colour is subjective, culture-bound and unreliable for about 9 percent of men; do not depend on it | adopt |  | colour, accessibility |
| w99-14-16 | Use colour only as an additional form of information; also use text, shape, pattern and position | adopt |  | colour, accessibility, status-label |
| w99-14-17 | Design in black and white first, then add colour | adopt | Check pages in greyscale before colour | colour |
| w99-14-18 | Use a limited colour set; muted, complementary colours over saturated ones | adopt |  | colour |
| w99-14-19 | Use a neutral light grey as the usual background; red beside green is hard to focus on | adapt | Neutral light surfaces; never rely on red against green: status is icon plus word plus colour (Dawid's rule) | colour, surface, status-label |
| w99-14-20 | Dark recedes and light comes forward | adopt | Use as a depth cue in surface and elevation | colour, elevation |
| w99-14-21 | Let users change colours through system schemes; custom controls follow system colours | adapt | Components read colour tokens only, never hard-coded values; a user colour option is not needed in a 1440 px light-only guide | colour |
| w99-14-22 | Provide palettes of limited colours that work together, not the whole spectrum, for colour choosers | adopt | Colour pickers offer a curated swatch set | colour, form |
| w99-14-23 | Vary font size and weight to show importance and reading order | adopt |  | typography, text-styles |
| w99-14-24 | Avoid italic and serif fonts because they read badly at low resolution | adapt | At 1440 px on modern screens the rule does not hold for serif; keep italic rare and set the font family by token (see typography) | typography |
| w99-14-25 | Limit the number of fonts and styles | adopt |  | typography |
| w99-14-26 | Use bold sparingly, for titles, headings and key items | adopt | One semibold weight for headings and key labels | typography, text-styles |
| w99-14-27 | Limit italic text | adopt |  | typography |
| w99-14-28 | Use the system font for common interface elements and honour the system font setting | adapt | Use the font-family token for all interface text; no system-font lookup on the web | typography, text-styles |
| w99-14-29 | Make fonts of content (not chrome) adjustable by the user | adapt | Content text sizes are in rem, so they follow the reader's browser text size; chrome stays at its token sizes. | typography, accessibility |
| w99-14-30 | Use perspective, highlight and shading to show function and give real-world feedback | adapt | Use the elevation tokens and state layers; no bevel shading | elevation, interaction |
| w99-14-31 | Light source at the upper left | adapt | Shadows fall to the lower right from one consistent light direction in the elevation tokens | elevation |
| w99-14-32 | Do not overuse depth: no needless nesting, no 3-D on non-interactive elements | adopt | Raised surfaces only where interactive or layered | elevation, surface |
| w99-14-33 | Graphics look the way they work and work the way they look | adopt |  | principles |
| w99-14-34 | Raised outer border: face colour top and left, frame colour bottom and right | adapt | A flat 1 px border token; no bevel pairs | shape, elevation |
| w99-14-35 | Raised inner border: highlight colour top and left, shadow colour bottom and right | adapt | Replace with an elevation token on raised surfaces | elevation |
| w99-14-36 | Sunken outer border: shadow colour top and left, highlight bottom and right | adapt | Inset fields use a 1 px border and a recessed fill token | shape, text-field |
| w99-14-37 | Sunken inner border: frame colour top and left, face colour bottom and right | adapt | Same as the sunken outer border: one 1 px border | shape |
| w99-14-38 | Map custom control colours to system colours so they follow scheme changes | adopt | Custom components use semantic tokens only | colour |
| w99-14-39 | Do not fix border widths; read thickness from the system | adapt | Border width comes from a shape token, not a literal | shape |
| w99-14-40 | Window borders (primary and secondary, not pop-ups), menus and scroll arrows use raised outer plus raised inner | adapt | Window and menu edges use one border token plus the elevation of their layer | surface, elevation, menu |
| w99-14-41 | Command button border: top and left outer highlight, inner face; bottom and right outer frame, inner shadow | adapt | Buttons are flat with a 1 px border and a state layer; no bevel | button |
| w99-14-42 | Normal button raised, pressed button sunken | adapt | Pressed state uses the pressed state layer token, not an inverted bevel | button, interaction |
| w99-14-43 | Toolbar buttons show no border until hovered; up and down states use shifted highlight and shadow | adapt | Toolbar buttons are borderless at rest; hover adds the hover state layer, pressed adds the pressed layer | button, top-bar |
| w99-14-44 | Field border style (sunken outer plus inner) for text boxes, check boxes, combo boxes, list boxes, spin boxes, work areas | adapt | One field border token, 1 px | text-field, checkbox-radio, select |
| w99-14-45 | Field interior in highlight colour; read-only or disabled text fields interior in face colour | adopt | Editable fields use the field fill token; read-only and disabled use the disabled fill token | text-field |
| w99-14-46 | Status fields use only the sunken outer border, for read-only dynamic content (status bars) | adapt | Status text sits in a flat bar with a top divider, no border box | divider, app-shell |
| w99-14-47 | Group boxes and menu separators use sunken outer plus raised inner (an etched line) | adapt | Group with a 1 px divider token or spacing; an etched pair is not needed | divider, panel |
| w99-14-48 | Standard controls draw all states; custom controls copy them | adopt | Custom components reuse the shared state tokens | interaction |
| w99-14-49 | Give pressed feedback on the downward stroke of the primary mouse button or key | adopt | Pressed state on mousedown and keydown | interaction, button |
| w99-14-50 | Check boxes and option buttons draw the field background in face colour when pressed | adapt | Pressed fill from the pressed state layer token | checkbox-radio |
| w99-14-51 | Command button pressed: sunken border and label moves one pixel down and right | adapt | Pressed state layer; the 1 px label shift is optional | button |
| w99-14-52 | Pressed look for toolbar buttons follows their own border design | adapt | Same pressed state layer on toolbar buttons | button, top-bar |
| w99-14-53 | Option-set appearance is shown on release of the mouse or on keydown and differs from pressed | adopt | Selected state is separate from the pressed state | interaction, checkbox-radio |
| w99-14-54 | Check boxes show a check mark; option buttons show a dot | adopt |  | checkbox-radio |
| w99-14-55 | Set toolbar toggle buttons use the down border and a dithered or halftone background | adapt | Selected toggle uses a selected fill token, with the icon weight or an indicator changing too, not colour alone | button, top-bar |
| w99-14-56 | Mixed-value (indeterminate) appearance for controls over objects with differing values | adopt |  | checkbox-radio, select |
| w99-14-57 | A mixed drop-down list shows a blank field | adopt | Show a placeholder such as "Mixed" in the field | select |
| w99-14-58 | Mixed check box: check mark in shadow colour on a checkerboard | adapt | Show a dash glyph in the box, as in checkbox-radio | checkbox-radio |
| w99-14-59 | Mixed toolbar button: checkerboard background and a monochrome shadow-colour image | adapt | Show the mixed state with a dash badge or label, not a pattern | button |
| w99-14-60 | Mixed check box or button: click sets the value, a second click clears it, optional third click returns to mixed | adopt |  | checkbox-radio |
| w99-14-61 | Unavailable control keeps contextual help but its normal function is off | adopt | A disabled control still shows a tooltip explaining why | interaction, tooltip |
| w99-14-62 | Unavailable label look: engraved (highlight offset plus shadow colour) | adapt | Disabled text and icon use the disabled colour tokens at the stated contrast; no engraving | interaction, colour |
| w99-14-63 | A set but unavailable check box or option button shows its mark in the shadow colour | adapt | The mark uses the disabled foreground token | checkbox-radio |
| w99-14-64 | A set but unavailable graphic button drops the checkerboard and combines both looks on the label | adapt | Disabled selected token | button |
| w99-14-65 | Show input focus: blinking insertion point in text boxes, dotted outline on other controls or their labels | adapt | A 2 px focus ring token outside the control instead of a dotted rectangle | interaction, accessibility |
| w99-14-66 | Custom focus rectangle at least one border width outside the control; may surround the label if intrusive | adapt | Focus ring offset token of 2 px outside the border; around the label for link-like controls | accessibility, interaction |
| w99-14-67 | Show focus on mouse press over a control and on keyboard navigation or access key press | adapt | Focus ring appears for keyboard focus (focus-visible); a mouse press shows the pressed state | interaction, accessibility |
| w99-14-68 | Expose the focus location to other software such as Magnifier | adapt | Use real focusable elements so assistive technology tracks focus | accessibility |
| w99-14-69 | Hot-tracked toolbar buttons show a one-border-width border and change image from grey to colour | adapt | Hover state layer on toolbar buttons; icon stays one colour | button, top-bar, icons |
| w99-14-70 | A hot-tracked settable toolbar button changes background from set colour to face colour, without a border | adapt | Hover on a selected toggle uses the selected-hover token | button |
| w99-14-71 | Menu bar items use the same hot-tracked look as toolbar buttons | adapt | Menu bar titles take the hover state layer | menu, top-bar |
| w99-14-72 | Items in drop-down and context menus hot-track with the selection highlight | adopt | Hovered menu item uses the selection fill token | menu |
| w99-14-73 | Check boxes and option buttons in a list box use the flat look | adopt | Nested controls in a list or table row are flat, same as everywhere | data-table, checkbox-radio |
| w99-14-74 | Interface text must be clear, consistent, informative and well written | adopt |  | writing |
| w99-14-75 | Default interface font Tahoma 8 point (MS Sans Serif 8 point in Windows 98 and NT 4.0); title bar bold | leave | Apple says otherwise: reference/apple-foundations/typography.md: macOS default text 13 pt, minimum 10 pt; the guide's body text is 13 px at 1440 | typography, text-styles |
| w99-14-76 | Read the font and metrics from the system and adjust when settings change (GetSystemMetrics, SystemParametersInfo, WM_SETTINGCHANGE) | leave | outside the desktop-only scope: Win32 API for reading system font settings | - |
| w99-14-77 | Use system settings for title bar, menu bar, border, scroll bar and icon text sizes when laying out | adapt | Size from spacing and type tokens, never literals | spacing, typography |
| w99-14-78 | Avoid bold and italic in interface text except title bars; bold in a menu means the default command | adapt | Bold or semibold only for headings and key labels; a default menu command is marked by its place and, if needed, a word, not bold | typography, menu |
| w99-14-79 | Avoid abbreviations unless as familiar as the full term | adopt |  | writing |
| w99-14-80 | Spell out a term at first use with the abbreviation in parentheses, then use the abbreviation on the same screen and in nested dialogs | adopt |  | writing |
| w99-14-81 | No abbreviations in headings | adopt |  | writing, text-styles |
| w99-14-82 | Do not abbreviate product or feature names without legal and marketing approval | adapt | Writing rule: product and feature names are never abbreviated. | writing |
| w99-14-83 | Define an access key for every control and menu item label, except OK and Cancel | adapt | Use keyboard shortcuts on commands; underlined access keys are shown only in menus and buttons where the platform shows them, no underlines in the web page chrome | menu, button, interaction |
| w99-14-84 | No duplicate access keys in a context or on one menu | adopt | No duplicate shortcuts in a screen or menu | menu, interaction |
| w99-14-85 | Acronyms allowed for non-trademarked terms and industry standards; industry standards need no spell-out | adopt |  | writing |
| w99-14-86 | Spell out other acronyms at first mention with the acronym in parentheses; use the acronym after | adopt |  | writing |
| w99-14-87 | Do not spell out an acronym in a heading; spell it out in the first sentence, in a glossary link or in the status bar | adopt |  | writing, text-styles |
| w99-14-88 | Check product acronyms with marketing and legal and search for existing use | adapt | Writing rule: spell out an acronym on first use unless it is better known than its expansion. | writing |
| w99-14-89 | Two capitalisation styles exist: title caps and sentence caps; choose per element type | adopt | One style per element type, as writing-08 | writing |
| w99-14-90 | Book title capitalisation rule (capitalise first and last words, all others except articles, short conjunctions, prepositions of four letters or fewer) | leave | Apple says otherwise: reference/apple-foundations/writing.md: pick one capitalisation per UI element type and apply it everywhere; this guide chooses sentence case (writing-08, menu-08) | writing |
| w99-14-91 | Title caps for column headings, command buttons, icon labels, menu names and commands, palette titles, tab titles, title bars, toolbars and labels, ToolTips, Web page titles | leave | Apple says otherwise: reference/apple-foundations/writing.md: one style per element type; this guide uses sentence case for all of these | writing, button, menu, tabs, tooltip |
| w99-14-92 | Sentence caps for alt text, check box labels, file names, group box labels, list entries, messages, option button labels, status bar text, text box labels | adopt | Matches the guide's sentence case | writing, checkbox-radio, text-field, messages |
| w99-14-93 | Show a user-supplied object name exactly as typed, whatever its case, including the title bar | adopt |  | writing, data-table |
| w99-14-94 | Use contractions for tone and space but never contract a subject and its verb | adopt |  | writing |
| w99-14-95 | Put an ellipsis after a command that needs more information through a dialog (Save As, Browse, Open, Find, Add, Customize, Print with a dialog) | adopt | Menu and button labels that open a dialog end with an ellipsis; Apple agrees (reference/apple-desktop/1992-controls.md) | menu, button, writing |
| w99-14-96 | No ellipsis for commands that only show or change a view, show a collection, or may show a confirming message | adopt |  | menu, writing |
| w99-14-97 | No ellipsis for direct actions (Cut, Copy, Paste, Undo, Refresh), view commands, Help commands, About, Properties-type commands, Macros, Toolbox, Close | adopt |  | menu, writing |
| w99-14-98 | Decide on an ellipsis from the command's action, wording and parent menu wording | adopt |  | menu, writing |
| w99-14-99 | No ellipsis on Open when the object is already chosen; ellipsis when the user must choose it | adopt |  | menu, writing |
| w99-14-100 | Include an ellipsis when the command needs what, where or how information | adopt |  | menu, writing |
| w99-14-101 | Use an ellipsis to truncate overlong text, with enough left to identify it and a tooltip for the full text; none in a title bar merely because the command had one | adapt | Truncate in the middle for names and identifiers (as Apple 1992-controls-79); tooltip shows the full text | tooltip, data-table, writing |
| w99-14-102 | Introductory text is brief, adds to control labels, sits clearly next to its control, sentence case with end punctuation | adopt |  | form, writing |
| w99-14-103 | Align numbers at the decimal point; right-align columns of whole numbers | adopt | Numbers right-aligned in tables, tabular figures | data-table, typography |
| w99-14-104 | Normal punctuation; questions end with a question mark but control labels are not questions; one space between sentences | adopt |  | writing |
| w99-14-105 | Introduce a list with a colon; each entry starts with a capital; end punctuation when entries are sentences; entries are parallel | adopt |  | writing |
| w99-14-106 | Research the audience before choosing a writing style | adopt |  | writing |
| w99-14-107 | Keep text short; focus on what the user must know; simple direct words | adopt |  | writing |
| w99-14-108 | Use specific verbs, not helping verbs such as make and be | adopt |  | writing |
| w99-14-109 | Limit error-correction instructions to three simple steps | adopt |  | writing, inline-message |
| w99-14-110 | Replace phrases with single words (By means of to By, In order to to To, Prior to to Before, and the rest of the table) | adopt |  | writing |
| w99-14-111 | Delete empty words (actually, basically, more or less, to a certain degree, various) | adopt |  | writing |
| w99-14-112 | Use standard grammar | adopt |  | writing |
| w99-14-113 | Write positive statements; avoid problem, bad, wrong, fail, error, fatal, terminate, trouble; say what, what to do and why | adopt | Error messages state the cause and the next step | writing, inline-message, messages |
| w99-14-114 | Avoid redundant phrases | adopt |  | writing |
| w99-14-115 | State the correct condition only, not its opposite as well | adopt |  | writing |
| w99-14-116 | Use consistent phrasing for similar situations | adopt |  | writing |
| w99-14-117 | Use plural forms, not "(s)" | adopt |  | writing |
| w99-14-118 | Use parallel grammar for list items and groups of labels | adopt |  | writing, checkbox-radio, form |
| w99-14-119 | Short simple sentences; lists or tables to break up text | adopt |  | writing |
| w99-14-120 | Use the present tense | adopt |  | writing |
| w99-14-121 | Write affirmative statements that say what to do | adopt |  | writing |
| w99-14-122 | Describe actions in the order the user performs them | adopt |  | writing |
| w99-14-123 | Do not put a control inside a sentence if the text will be localised; put it at the end | adopt | Controls sit after their label, never mid-sentence | form, writing |
| w99-14-124 | Use active voice | adopt |  | writing |
| w99-14-125 | Use familiar, consistent terminology; keep a list of defined terms for localisation | adopt |  | writing |
| w99-14-126 | Use plain wording on menus, commands, labels and toolbars; write for the least skilled user | adopt |  | writing |
| w99-14-127 | Define unfamiliar or specially used terms | adopt |  | writing |
| w99-14-128 | Use "click" for buttons, option buttons, links, tabs, menus and menu items; "select" for list and gallery items | adopt |  | writing, interaction |
| w99-14-129 | Use "press" for keys and "type" for typing words | adopt |  | writing |
| w99-14-130 | Use "select" and "clear" for check boxes | adopt |  | writing, checkbox-radio |
| w99-14-131 | Avoid offensive wording; put the person first | adopt |  | writing, accessibility |
| w99-14-132 | Say "unavailable", not "disabled", for interface elements | adopt | Call the state "unavailable" in copy; the token may stay disabled | writing, accessibility |
| w99-14-133 | Use the listed terms for disabilities (blind, deaf or hard-of-hearing, limited dexterity, people with disabilities and so on) in place of the listed alternatives | adopt |  | writing, accessibility |
| w99-14-134 | Every primary and secondary window has a title, except splash screens, timed pop-ups and the volume control | adopt | Every window, panel and dialog has a visible title | app-shell, popover-dialog, panel |
| w99-14-135 | Title bar text uses title caps unless it is a user-defined name | leave | Apple says otherwise: reference/apple-foundations/writing.md: one capitalisation per element type; this guide uses sentence case; user names stay as typed | writing, page-header |
| w99-14-136 | Title bar content by window type: dialog names its command, document window the document title, message box the document or program, palette the objects, program the product name, property sheet "<object> Properties", toolbar its name, Web page "page - browser", wizard its full name | adapt | Dialog title names its command; page header carries the document or object name; sentence case | popover-dialog, page-header, app-shell |
| w99-14-137 | Program name alone for apps that hold no user data; program name plus data file for tools and secondary viewers | adapt | Window title shows the app name, then the open item when one exists | app-shell, page-header |
| w99-14-138 | Follow reading order for layout; most important at upper left | adapt | Order content by importance top to bottom and leading to trailing, as reference/apple-foundations/layout.md | layout |
| w99-14-139 | Lay out in dialog units tied to the system font, not pixels | adapt | Lay out in spacing tokens at 1440 px; 1 DLU is about 1.5 px at 8 pt (7 DLUs are 11 px in Figure 14.28) | spacing, layout |
| w99-14-140 | Default height of single-line controls is 14 DLUs | adapt | A control height token; a single-line control is about 21 px in the old unit; the guide sets its own control height | spacing, text-field, button |
| w99-14-141 | Dialog and property sheet size 263 by 263 DLUs maximum at 640 x 480, typical 252 x 218, 227 x 215, 212 x 188; 25 DLUs property sheet button bar | leave | outside the desktop-only scope: 640 x 480 screen size; dialogs size to content at 1440 px | - |
| w99-14-142 | Command buttons 14 DLUs high by 50 DLUs wide | adapt | A standard button height and minimum width token; about 21 by 75 px in the old unit | button |
| w99-14-143 | Check boxes and option buttons 10 DLUs high, as wide as needed | adapt | Control height token for checkbox-radio | checkbox-radio |
| w99-14-144 | Drop-down combo and list boxes 10 DLUs high, width matched to other combos and text boxes | adapt | Select and text field share one height and width token in a form | select, form |
| w99-14-145 | Text boxes 14 DLUs high, width matched to combo boxes | adapt | Text field height token; widths matched in a form | text-field, form |
| w99-14-146 | Text labels and other text 8 DLUs per line, as wide as needed | adapt | Line height from the text style | text-styles |
| w99-14-147 | Make controls wider than the label to allow localisation | adapt | Leave width room for longer labels; no fixed-width labels | form, spacing |
| w99-14-148 | Toolbars 23 px high (small buttons) or 28 px (large), full width of the area | adapt | Top bar height token; one density at 1440 px | top-bar |
| w99-14-149 | Toolbar buttons 21 px high (22 if image only) small, 26 px (28 if image only) large | adapt | One toolbar button size token | button, top-bar |
| w99-14-150 | Keep a consistent width within a task when secondary windows cannot follow the size guide | adopt | Dialogs in one flow share one width | popover-dialog |
| w99-14-151 | Check the window fits the minimum screen resolution (640 x 480) and allows for the task bar | leave | outside the desktop-only scope: 640 x 480 and other widths than 1440 | - |
| w99-14-152 | Buttons are one consistent length; one may be larger if needed | adopt |  | button |
| w99-14-153 | Tabs share one width; an oversized label gets a larger tab; variable labels size to fit up to a maximum then truncate with an ellipsis | adapt | Tabs size to label with a maximum width and an ellipsis; equal widths not required | tabs |
| w99-14-154 | Keep a consistent width between text boxes and nearby list boxes (one or two widths per group) | adopt |  | form, spacing |
| w99-14-155 | Extend text, option and check box labels to the width of the group for easier localisation | leave | outside the desktop-only scope: localisation workflow | - |
| w99-14-156 | Window margin is 7 DLUs, with space between groups | leave | Apple says otherwise: reference/apple-desktop/2009-layout.md: 20 px margins at window left, right and bottom | spacing, layout, popover-dialog |
| w99-14-157 | Dialog margins 7 DLUs on all sides | leave | Apple says otherwise: reference/apple-desktop/2009-layout.md: 20 px window margins | spacing, popover-dialog |
| w99-14-158 | Space between paragraphs of text is 7 DLUs | adapt | A paragraph spacing token from the text styles | spacing, text-styles |
| w99-14-159 | Space between a label and its control is 3 DLUs | adapt | A label-to-control gap token of about 4 px | spacing, form |
| w99-14-160 | Space between related controls is 4 DLUs | adapt | A tight gap token of about 6 px | spacing, form |
| w99-14-161 | Space between unrelated controls is 7 DLUs | adapt | A group gap token of about 11 px | spacing, form |
| w99-14-162 | First control in a group box 11 DLUs below the top, aligned to the group title | adapt | A panel header-to-content gap token | panel, spacing |
| w99-14-163 | Controls in a group box 4 DLUs apart and aligned to the title | adapt | Same tight gap token | panel, spacing |
| w99-14-164 | Buttons arranged horizontally or vertically 4 DLUs apart | adapt | Button gap token | button, spacing |
| w99-14-165 | Group box left edge 9 DLUs in; 16 DLUs from the dialog edge when left-aligned | adapt | Panel inner padding token | panel, spacing |
| w99-14-166 | Last control in a group box 7 DLUs above its bottom | adapt | Panel padding token | panel, spacing |
| w99-14-167 | Smallest space between controls is 2 DLUs | adapt | The smallest spacing token, about 3 px | spacing |
| w99-14-168 | Text label beside a button sits 3 DLUs below its top; check box, list box or option button beside a button 2 DLUs below its top | adapt | Align baselines of label and button text | form, spacing |
| w99-14-169 | Toolbar button spacing: 3 px between button and label; 2 px above and 3 px below a 16 px image (2 px below a 20 px image) | adapt | Toolbar button padding tokens | button, top-bar, spacing |
| w99-14-170 | Put a label to the left of or above a control that has no label of its own | adopt | Labels above fields at 1440 px for forms; left only in dense tables | form, text-field |
| w99-14-171 | Use a smaller gap when a text box is the first item in a group box; below a group box align to its edge with 7 DLUs gap | adapt | Same gap token below a panel | panel, spacing |
| w99-14-172 | Toolbar controls sit at least a window border width from the toolbar edge; at least 4 DLUs between controls; no gap between related toolbar buttons | adapt | Toolbar padding token; grouped toggle buttons touch with a shared divider | top-bar, button |
| w99-14-173 | Wizard layout: 21 DLU normal margin, 7 DLU outer margin, 317 DLU page width, Back, Next and Cancel at the bottom | adapt | Wizard pages use the dialog margin token and a bottom button row | popover-dialog, form |
| w99-14-174 | Group related items with group boxes, separators or spacing; colour grouping is not common | adapt | Group with spacing and dividers; a panel border only when a group needs its own title | panel, divider, layout |
| w99-14-175 | Avoid a group box when there is one group or it adds clutter; use separators | adopt |  | panel, divider |
| w99-14-176 | Stack main command buttons at the upper right or in a row at the bottom; default first; OK and Cancel together; Cancel before Help when no OK | adapt | Button row at the bottom trailing edge, default button first as the source says | popover-dialog, button |
| w99-14-177 | A command button that applies to one field is grouped with that field | adopt |  | form, button |
| w99-14-178 | Controls inside a tabbed page apply to that page; controls outside apply to the whole window | adopt |  | tabs, panel |
| w99-14-179 | Align stacked fields by left edges; labels left-aligned above or left of the field; top of label text aligned with text in the box | adopt |  | form, layout |
| w99-14-180 | In group boxes left-align controls with the group title; right-align command buttons in the group | adapt | Buttons at the trailing edge of the panel | panel, button |
| w99-14-181 | Command buttons at top right or right-aligned at the bottom; centred in message boxes; toolbars left or top aligned | adapt | Dialog buttons at the trailing edge; message box buttons centred | popover-dialog, messages, top-bar |
| w99-14-182 | Separate required from optional input into separate groups and label each; else mark fields "required" or "optional" in parentheses | adapt | Mark required fields with an asterisk explained once (Material), or the word "optional" on optional ones | form, text-field |
| w99-14-183 | Do not mark required fields by colour alone | adopt |  | form, colour, accessibility |
| w99-14-184 | A sample shows a representation; a preview shows the user's actual data | adopt |  | form, panel |
| w99-14-185 | Preview boxes hold text, graphics or both, can be interactive with a cue if so | adopt |  | form, panel |
| w99-14-186 | Preview label is one or two words in sentence case, no end punctuation unless interactive (then a colon) | adopt |  | form, writing |
| w99-14-187 | Define a graphic's purpose and let it support the task, not compete | adopt |  | images, icons |
| w99-14-188 | Keep scale, orientation and colour of graphics consistent; give enough contrast | adopt |  | images, icons, colour |
| w99-14-189 | Use real-world metaphors; draw nouns for verbs (scissors for cut) | adopt |  | icons |
| w99-14-190 | Avoid a triangle arrow like cascade, drop-down or scroll arrows unless it opens more information | adapt | Chevrons are excluded from this system; use no triangle glyph to expand; a menu indicator on a button is allowed only where a menu opens | icons, button, menu |
| w99-14-191 | Give interactive graphics a visual cue and a text description (pointer, ToolTip or label) | adopt |  | icons, tooltip, interaction |
| w99-14-192 | Consider cultural meaning; avoid letters and words in graphics | adopt |  | icons, images |
| w99-14-193 | Use images only to reinforce information given in text | adopt | Alt text and a visible label for informational images | images, accessibility |
| w99-14-194 | Hire a graphic designer experienced in screens | adapt | Stated as process guidance on the principles page: icons and images are drawn by someone skilled in screen graphics, to the icons page's rules. | principles, icons |
| w99-14-195 | Design icons as a set; sketch several and test them | adopt |  | icons |
| w99-14-196 | Supply icons in 16 px, 32 px and 48 px, in 16-colour and 256-colour versions | adapt | One SVG sprite scaled on a pixel grid; 16 px and larger sizes by token; colour depth does not apply | icons |
| w99-14-197 | Use colours from the system palette so icons look right in all colour schemes | adapt | Icons use currentColor and colour tokens | icons, colour |
| w99-14-198 | Check icons in monochrome; add monochrome versions if needed | adapt | Icons are monochrome by default in this system | icons |
| w99-14-199 | Define icons for the executable and for each data file type; documents distinct from the app icon but sharing a common element | adapt | Object type icons for each item type, sharing the app's drawing style | icons, data-table |
| w99-14-200 | Register icons in the system registry; the system makes a default icon if none | leave | outside the desktop-only scope: operating-system registry | - |
| w99-14-201 | Use one common style across icons; repeat common traits, not unrelated elements | adopt |  | icons |
| w99-14-202 | Illustrative style over abstract symbols, with only the detail needed; use perspective and dimension where fitting | adapt | Simple glyph style at one stroke weight; no perspective or lighting | icons |
| w99-14-203 | Icons lit from the upper left, with black edge bottom and right and dark grey top and left | leave | Apple says otherwise: reference/apple-foundations/icons.md: simple glyph symbols (SF Symbols style), no shaded icon edges | icons |
| w99-14-204 | Support recognition with real-world metaphors | adopt |  | icons |
| w99-14-205 | Support recollection: simple, distinct, consistent; small icons look like large ones | adopt |  | icons |
| w99-14-206 | Use only system 256-colour palette on 256-colour targets; any colours at 65,000 or more | leave | outside the desktop-only scope: 256-colour display palettes | - |
| w99-14-207 | Avoid people, faces, gender or body parts as icons; depict users generically | adopt |  | icons |
| w99-14-208 | Plan overlays (shortcut, offline, sharing) so they do not cover key parts; flip the icon and adjust light if needed | adapt | Overlay badges sit at a fixed corner token and leave the core glyph visible | icons, data-table |
| w99-14-209 | Reuse established concepts, extended with details; check copyright | adopt |  | icons |
| w99-14-210 | Draw icons in a pixel editor, start black and white, test on varied backgrounds | adapt | Check icons on every surface token | icons, surface |
| w99-14-211 | Use icons for objects, to reinforce important information (warning icon) and as visual anchors | adopt | Status uses icon plus word plus colour | icons, status-label, inline-message |
| w99-14-212 | Avoid icons in lower-level dialog boxes | adopt |  | icons, popover-dialog |
| w99-14-213 | Toolbar images at 16 x 16 and 20 x 20, 16 and 256 colours, plus grayscale versions for tracking feedback | adapt | One toolbar icon size in the sprite; no colour or grayscale variants | icons, top-bar |
| w99-14-214 | Reuse the system's common toolbar images, the same hue and saturation, and a smooth default to hover transition | adapt | Use the shared icon set; hover changes the state layer only | icons, top-bar |
| w99-14-215 | 16-colour toolbar images: Windows 16-colour palette, black border except arrows and X's, flat | leave | outside the desktop-only scope: 16-colour palette | - |
| w99-14-216 | 256-colour toolbar images: halftone palette, icon-style borders (gray or colour top and left, black bottom and right), dimensional, upper-left light | leave | outside the desktop-only scope: 256-colour palette; shaded images are not used here | - |
| w99-14-217 | Use the common toolbar images (New, Open, Save, Print, Print Preview, Undo, Redo, Cut, Copy, Paste, Delete, Find, Replace, Properties, Bold, Underline, What's This?, Show Help Topics, Back, Forward, Stop, Refresh, Home, Search, Favorites, History, Full screen, Mail, Edit, Open parent folder, view as large icons, small icons, list, details, Region selection) only for those functions | adapt | Keep a fixed function-to-icon mapping in the icon set; the Windows artwork itself is not copied (licence) | icons, button, top-bar |
| w99-14-218 | Use pointer changes sparingly; time-out before a non-critical change; hide the pointer while typing and restore only after it moves | leave | outside the desktop-only scope: operating-system pointer control; a web page cannot hide the pointer | - |
| w99-14-219 | Show pointer feedback only over the area where the state applies; hourglass only over non-interactive windows | adapt | Show busy cursor only over the blocked region | interaction, progress |
| w99-14-220 | Use a progress indicator for operations longer than a few seconds; reinforce with button state | adopt |  | progress, button |
| w99-14-221 | Use the I-beam for text selection and the arrow for most drag and drop, with copy and link variants | adopt | Cursor tokens: text, default, copy and link variants during drag | interaction, text-field |
| w99-14-222 | Pointer hot spot must be intuitive | leave | outside the desktop-only scope: custom pointer artwork | - |
| w99-14-223 | Pointer animation must not distract; always supply a non-animated pointer | leave | outside the desktop-only scope: operating-system pointer scheme | - |
| w99-14-224 | Show selection appearance as the selection happens, distinct from unselected items | adopt |  | interaction, data-table |
| w99-14-225 | Show selection only in the active scope; avoid it in inactive windows, panes and nested levels | adapt | Inactive panes show a muted selection token so the selection is not lost on focus change | interaction, data-table |
| w99-14-226 | Allow simultaneous selection when it is clear where input goes (object and its menu item); mark a secondary selection with an outline in the highlight colour | adapt | Secondary selection uses a muted fill, not a coloured border highlight rule; outline allowed only all round | interaction, data-table |
| w99-14-227 | Highlight with the system highlight foreground and background colours used together | adopt | A paired selection fill and selection text token | colour, data-table, interaction |
| w99-14-228 | When highlight shows a control's setting (list box) also show input focus; a check mark may replace highlight | adopt | Selected row plus a visible focus ring; a check mark in menus | data-table, menu, interaction |
| w99-14-229 | Handles: solid filled squares on the edge of an object; hollow when selection only | adapt | Square resize handles with a 1 px outline, hollow for non-resizing selection | chart, images |
| w99-14-230 | Size handles from the system border thickness and colours from system colour metrics | adapt | Handle size and colour from tokens, at least large enough to target | chart, spacing |
| w99-14-231 | Selection handle uses the highlight colour with a highlighted-text-colour border; hollow handle the reverse; unselected handles use window text colour | adapt | Selected handles in the selection token with a contrasting outline; shown unselected handles in a neutral token | chart, images |
| w99-14-232 | Show a translucent or outline representation while dragging, not the pointer as the object | adopt | A ghost of the dragged item follows the pointer | interaction, data-table |
| w99-14-233 | Translucent drag image uses a 50 percent transparent checkerboard or alpha blending; outline has a transparent interior and a grey or dotted outline | adapt | A semi-transparent ghost at a stated opacity; an outline form with a 1 px border | interaction |
| w99-14-234 | The destination decides how the dragged object looks: icon, outline of a graphic, rectangle for a table cell, first characters of text | adopt |  | interaction |
| w99-14-235 | Set the pointer to that of the drop target; add a copy or link image at the bottom right | adopt | Drop target cursor; copy or link badge at the pointer's lower right | interaction |
| w99-14-236 | Open appearance: 45-degree hatching every four pixels over an embedded object, in highlight colour if selected, else window text colour | leave | outside the desktop-only scope: OLE embedded objects | - |
| w99-14-237 | Design file icons with the shortcut arrow overlay in mind; a hyperlink differs from a shortcut | adapt | Alias and link badges follow the icon overlay rule | icons, link |
| w99-14-238 | Text hyperlinks underlined and in colour; use link colours for new and visited; avoid bold | adapt | Link colour token and underline; visited colour token; no bold | link |
| w99-14-239 | Use descriptive link text, not "Click here"; no needless navigation talk | adopt | Apple agrees (reference/apple-foundations/writing.md) | link, writing |
| w99-14-240 | Make graphic hyperlinks visually distinct; show the hand pointer; consider a redundant text link | adopt | Pointer cursor on links; a text link beside an image link | link, images |
| w99-14-241 | Give a visual cue for links that leave the local context | adopt | An external-link icon next to the label | link, icons |
| w99-14-242 | A data link is invisible unless requested | leave | outside the desktop-only scope: OLE data links | - |
| w99-14-243 | Animation may inform or delight but never carries essential information alone | adopt |  | motion, accessibility |
| w99-14-244 | Fluid animation needs 16 or more frames per second | adapt | Motion tokens set duration and curve; frame rate is the browser's | motion |
| w99-14-245 | Animation must not block interaction or force a mode; the user can interrupt it unless it is part of a process | adopt |  | motion, interaction |
| w99-14-246 | Avoid gratuitous animation; do not repeat it unless the condition recurs; let users turn it off | adopt | Honour prefers-reduced-motion | motion, accessibility |

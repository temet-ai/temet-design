---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "The Windows Interface Guidelines for Software Design: Chapter 12 User Assistance"
document: windows-1995
chapters:
  - "Chapter 12 User Assistance"
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 361-386 (printed pages 339-363; PDF 386 is a blank page)
read: in full
---

# Chapter 12 User Assistance (Windows 1995)

## What it covers
Online help in its forms: contextual help (What's This?, tooltips, status bar messages, a Help button), task-oriented help topics, reference help, the Help Topics browser (Contents, Index, Find), and wizards. Sections in order: Contextual User Assistance (Context-Sensitive Help, Guidelines for Writing Context-Sensitive Help, Tooltips, Status Bar Messages, Guidelines for Writing Status Bar Messages, The Help Command Button); Task-Oriented Help (task topic windows, writing guidelines, shortcut buttons); Reference Help (window, writing, menus and toolbar buttons, topic titles, nonscrolling regions, jumps); The Help Topics Browser (tabs, Contents, Index, Find); Wizards (when to use, design, text). The real chapter title is "User Assistance".

## Principles
- Online assistance is part of a product's design: from automatic, context-based information to commands the user selects.
- Assistance should be simple, efficient and relevant, so users get it without getting lost in the interface.
- Its content can be contextual, procedural, explanatory, reference or tutorial.
- Contextual help answers "What is this?" and "Why would I use it?"
- Task help focuses on "how", not "what" or "why".
- The forms of help are not exclusive; combining them often works best.
- Wizards automate complex or infrequent tasks on real data; they do not teach and are no cure for a poor design.
- Wizard text is conversational: it asks questions and avoids jargon.

## Rules and values
### Contextual User Assistance
- A contextual form of help gives information about one object and its context and answers "What is this?" and "Why would I use it?".

### Context-Sensitive Help
- The What's This? command lets users get information about any object on screen, including controls in property sheets and dialog boxes (context-sensitive Help). Offer access as (Figure 12.1): a What's This? command on the Help drop-down menu of a primary window; a What's This? button on a toolbar; a What's This? button on the title bar of a secondary window; a What's This? command on the pop-up menu of the specific object.
- When the user chooses What's This? from the Help menu or clicks a What's This? button, put the system in a temporary mode and change the pointer shape to show it (Figure 12.2: a help pointer, an arrow with a question mark, over a slider). SHIFT+F1 is the shortcut for this mode.
- Show the help pointer only over the window that supplies context-sensitive Help: the active window from which What's This? was chosen.
- In this mode a click with mouse button 1 (for pens, a tap) on an object shows a context-sensitive Help pop-up window for that object: a brief explanation of the object and how to use it (Figure 12.3: a pop-up text "Adjusts the speed at which the pointer moves on your screen." beside the slider). Afterwards return the pointer and its operation to normal.
- If the user presses a shortcut key that applies to a window in contextual Help mode, you can show a help pop-up for the command tied to that key.
- Exceptions: if the user chooses a menu title (menu bar or cascading menu), keep the mode until a menu item is chosen, then show the help window. If the user clicks with button 2 and the object has a pop-up menu, keep the mode until an item is chosen or the menu is cancelled; if it has no pop-up menu, act as for button 1. If the chosen object or place does not support context-sensitive Help or is otherwise a poor target, cancel the mode.
- If the user chooses What's This? a second time, clicks outside the window, or presses ESC, cancel the mode and restore the pointer and its operation in that context.
- When the user chooses What's This? from an object's pop-up menu (Figure 12.4), do not enter the mode: the object is already identified by the button-2 click, so show the help pop-up window for it at once.
- F1 is the shortcut for this form: pressing F1 shows a context-sensitive Help window for the object that has input focus.

### Guidelines for Writing Context-Sensitive Help
- You are answering "What is this?". State the action tied to the item. In English begin the description with a verb: "Adjusts the speed of your mouse." or "Provides a place for you to type in a name for your document." For command buttons you may use an imperative: "Click this to close the window."
- Explain a function or object in common terms, not technical terms or jargon: say "Reverses the last action." instead of "Undoes the last action."
- You may include "why" information, and "how to" information; for a multi-step procedure consider task-oriented Help instead. Keep it brief but as complete as possible so the Help window reads quickly.
- Optionally register a What's This? command for your file types so the file icon's pop-up menu offers it (Figure 12.5: "Microsoft WordPad document. You can open this document to view or edit it."). Include the type name and a brief description of its function.

### Tooltips
- Tooltips are small pop-up windows that show the name of a control when the control has no text label. The most common use is toolbar buttons with graphic labels (Figure 12.6), but they can be used for any control.
- Show a tooltip after the pointer (or pointing device) stays over the button for a short period. It stays until the user presses the button or moves off, or after another time-out. If the user moves straight to another control with a tooltip, ignore the time-out and show the new tooltip at once, replacing the old one. (No delay value is given.)
- The standard toolbar control gives tooltips automatically; a tooltip control exists for other uses. If you build your own tooltip, make it consistent with the system ones. (See Chapter 7.)

### Status Bar Messages
- A status bar can give contextual help. If users can choose to show a status bar, avoid putting information or access to functions essential to basic operation there that are not elsewhere in the interface. The status bar may be far from the user's focus, so a message may be missed: treat status bar messages as secondary or supplemental.
- Besides state information about the window's activity, you can show descriptive messages for menu and toolbar buttons (Figure 12.7: the status bar reads "Assigns a drive letter to a network drive." for a selected Map Network Drive menu item). As with tooltips, the window typically must be active for these messages. When the pointer is over a toolbar button, or the mouse button is pressed on a menu or button, show a short message that describes the use of the command.
- A status bar message can include a progress indicator or other feedback about a running process the user started in the window, such as printing or saving. Progress can go in a message box, but for background processes use the status bar so a message box does not cover the window.

### Guidelines for Writing Status Bar Messages
- Begin with a verb in the present tense and use familiar words, not jargon: "Cuts the selection and puts it on the Clipboard." Be as brief as possible so it reads easily, but avoid truncation.
- Be constructive, not only descriptive: tell the user the purpose of the command. For a command with a specific function use words specific to it. For a command with several functions, summarise: "Contains commands for editing and formatting your document."
- Write messages for the unavailable (disabled) state of menu items and toolbar buttons, explaining why the item is unavailable: for a disabled Cut, "This command is not available because no text is selected."

### The Help Command Button
- Give a property sheet, dialog box or message box contextual Help with a Help button in that window (Figure 12.8: OK, Cancel, Help). When the user chooses it, show the Help in a Help secondary window, not a context-sensitive Help pop-up.
- Command button Help differs from What's This?: it gives an overview, summary help or explanatory information about the window; for a message box it can give more on the causes and remedies. It is an optional, secondary form, not a replacement for What's This? Help, and not a substitute for a clear, understandable secondary window design.

### Task-Oriented Help
- Task-oriented Help gives the steps to do a task, possibly several procedures, in task Help topic windows.

### Task Topic Windows
- Task topic windows are primary windows; the user can size them like any primary window. (The style is called a primary window by its look and behaviour; technical documentation sometimes calls it a Help secondary window.)
- Give main access through the Help Topics browser (below). You may add access to specific topics from other places, such as navigation links in other Help topics.
- Task topic windows have a row of command buttons at the top (Figure 12.9: a window "Windows Help" with Help Topics, Back, Options, then a title "To view documents waiting to be printed", numbered steps and a Tip). The buttons give access to the Help Topics browser, the previously chosen topic, and other commands such as copy and print. Which buttons appear is defined in your Help files.
- You can set the window's size and position for your application, but it is best to size and place it to cover the minimum space while large enough to read the topic, preferably without scrolling. This helps novices who may not know scrolling.
- The window's title bar text identifies the context supplying the topic; consider naming the Help file to match. Include a topic title in the body of the topic. Make the topic title correspond to the entries in the Help Topics browser that give direct access to it: not the same wording, but similar enough to see the link.
- Like tooltips, the default interior colour of a task topic window should use the system colour setting for Help windows, so users can tell help from their other windows. For specialised topics you may set the colour.

### Guidelines for Writing Task Help Topics
- Buttons at the top are defined by the Help file. At a minimum provide a button for the Help Topics browser dialog, a Back button to the previous topic, and buttons for other functions such as Copy and Print.
- Provide a Help Topics button for access to the browser; it shows the browser on the tabbed page the user last viewed. Or add Contents and Index buttons matching the tabbed pages for direct access.
- As with context-sensitive help, be complete but brief. Focus on "how", not "what" or "why". Help the user finish a task; do not document everything about a topic.
- With several alternatives, pick one method, usually the simplest and most common; give other methods through other choices or commands.
- Keep a procedure to four or fewer steps so the user does not need to scroll. Avoid introductory, conceptual or reference material in the procedure.
- Use the context: for a property sheet slider labelled "Slow" and "Fast", say "Move the slider to adjust the speed" instead of "To increase the speed, move the slider to the right. To decrease the speed, move the slider to the left."
- When you refer to a control by its label, capitalise each word of the label even if the label itself has only the first word capitalised, to set the label apart from the text.
- Optionally add a Related Topics button for other topics; it shows the Topics Found dialog (Figure 12.14).

### Shortcut Buttons
- A task topic window can have a shortcut or "do it" button that automates a step, for example opening a dialog box, property sheet or other object so the user need not look for it (Figure 12.10: a "To set up a new printer" topic with step 1 "Click here [button] to start installing a printer.").
- Shortcut buttons make work faster and reduce the information to present and read. But do not use them in place of doing the task or a step, particularly if users should be able to do the task without Help. For common tasks balance: text saying how to do it plus a shortcut button that eases the steps, for example text "Click here to display the Display properties" and a shortcut button.

### Reference Help
- Reference Help is more like online documentation: use it to document a product's features or as a user's guide. The use sets the balance of text and graphics. Reference documentation has more text and a consistent presentation; user's guide documentation is organised by tasks and may have more illustrations.

### The Reference Help Window
- Use a Help primary window style (a "main" Help window; Figure 12.11), not context-sensitive pop-ups or task topic windows. Figure 12.11: a "Common Controls" help window with File, Edit, Bookmark, Options, Help menus; toolbar Contents, Index, Back, Print, ">>", Up; a topic "About Toolbars" with body text and an inline picture.
- Offer access as a Help drop-down menu command (most common), a toolbar button, or a file object (icon).
- A reference Help window has a menu bar with File, Edit, Bookmark, Options and Help entries and a toolbar with Contents, Index, Back and Print buttons, provided by default. They support opening a Help file (through the Help Topics browser), copying and printing topics, annotations and bookmarks, and window properties. You can add other buttons.
- Reference help can overlap contextual and task help; the forms are not exclusive, and a combination plus other forms of assistance is often best.

### Guidelines for Writing Reference Help
- Topics can contain text, graphics, animations, video and audio. Follow the guide's recommendations for those; the system adds special support for Help topics.

### Adding Menus and Toolbar Buttons
- You may add menus and buttons to the reference Help window but cannot remove existing menus.
- Because reference topics are related, add Previous Topic and Next Topic browse buttons to the toolbar. A See Also button shows a pop-up window or the Topics Found dialog (Figure 12.14) of related topics. Other common buttons: Up (to the parent or overview topic) and History (a list of viewed topics to go straight back to one).
- Make toolbar buttons contextual to the current topic: if it is the last in the browse chain, disable Next Topic. To decide between disabling and removing a button, follow this guide's menu rules.

### Topic Titles
- Always give the current topic a title; it identifies the topic and is a landmark. It should match the entries in the Help Topics browser. Use the window title bar text for the context and supplier of the topic. The Help filename should match.

### Nonscrolling Regions
- For very long topics, add a nonscrolling region that keeps the title and other information visible while scrolling. It has a line at its bottom edge to separate it from the scrolling area. The scroll bar for the scrolling area starts below the nonscrolling region, not overlapping it.

### Jumps
- A jump is a button or interactive area that triggers an event on click. Use it as a one-way link from one topic to another (same window, another topic window, or a topic in another Help file).
- Jumps can show a pop-up window with a definition or explanation of the word or object clicked, as with context-sensitive pop-ups.
- Jumps can run commands; the shortcut buttons in task topics are jumps of this kind.
- Make a jump visibly different from non-interactive areas: show it as a button, change the pointer image over it, use colour or font, or combine these. The default system look for text jumps is green underlined text.

### The Help Topics Browser
- The Help Topics browser dialog gives access to Help information. Open it with a Help Topics item on the Help drop-down menu, or with commands that open it on a specific tab (Contents, Index, Find Topic).
- Give task and reference topic windows a Help Topics button in the toolbar; it shows the browser on the page the user last used. You may give Contents, Index and Find Topic buttons for direct access; by default reference Help windows have Contents and Index buttons.

### The Help Topics Tabs
- The browser shows tabbed pages; the defaults are Contents, Index and Find. You can author more tabs.

### The Contents Page
- The Contents page lists topics by category (Figure 12.12: the Help Topics: Windows Help dialog; text "Click a topic, and then click Display. Or click another tab, such as Index."; an outline with books and pages; buttons Display, Print..., Cancel). A book icon is a category or group of topics; a page icon is one topic. Topics can nest, but avoid more than three levels, which makes access cumbersome.
- Buttons below let the user open or close a "book" and display a topic. Print prints a book of topics or one topic, depending on the selection. The outline supports direct interaction such as double-clicking to open the outline or a topic.

### Guidelines for Writing Help Contents Entries
- Entries come from your Help files. Make them show the organisational relationship between topics. Keep topic titles brief but descriptive and matching the actual topic titles.

### The Index Page
- The Index page lists topics by keywords you define (Figure 12.13: "Type the first few letters of the word you're looking for." text box; "Click the index entry you want, and then click Display."; a list of entries such as "12-hour clock, changing to"; Display and Cancel).
- The user types a keyword or picks one. Display shows the topic for the keyword. If several topics share the keyword, show another secondary window listing them (Figure 12.14: Topics Found: "Click a topic, then click Display." with a list such as "Cancelling printing a document", "Changing the order of documents in a print queue", "Pausing your printer"). You can use this dialog for related topics through a See Also or Related Topics button in a topic window.

### Guidelines for Writing Help Index Keywords
- Provide an effective keyword list. Consider these categories: words for a novice user; words for an advanced user; common synonyms of words in the list; words that describe the topic generally; words that describe the topic discretely.

### The Find Page
- The Find page does full-text search for any word or phrase in the Help file (Figure 12.15: "Type the word(s) you want to find" box; "Select some matching words to narrow your search" list; Clear, Options..., Find Now, Rebuild... buttons; a topics list and a count line such as "18 Topics Found"; Display, Print..., Cancel). It needs a full-text index file, made when building the Help file or by the user on the Find page.

### Wizards
- A wizard is user assistance that automates a task through a dialog with the user. It helps with complex tasks that need experience, and can automate nearly any task, including creating new objects and formatting a set of objects (a table or paragraph). It suits complex or infrequent tasks that are hard to learn or do. The system supports wizards through the standard property sheet control (Chapter 7).
- Wizards do not teach; they should hide many steps and much complexity. They are not tutorials; they work on real data. For instruction, use task Help or tutorial-style interfaces.
- Do not use wizards to fix an ineffective design: heavy reliance may mean the interface is too complicated.
- Use a wizard to supplement, not replace, the user's direct way of doing the task. Unless the task is simple or infrequent, experienced users may find a wizard slow or lacking access to all functions.
- Wizards need not be part of the Help interface. Access can be by toolbar buttons or by icons such as templates (see Chapter 5).

### Guidelines for Designing Wizards
- A wizard is a series of pages in one secondary window that takes the user through a task. Pages hold controls you define to gather input; the input is used to complete the task. A series of separate secondary windows is allowed but raises modality and clutter, so one secondary window is recommended.
- At the bottom put navigation command buttons:

| Command | Action |
|---|---|
| < Back | Returns to the previous page. (Remove or disable the button on the first page.) |
| Next > | Moves to the next page, keeping the settings from previous pages. |
| Finish | Applies user-supplied or default settings from all pages and completes the task. |
| Cancel | Discards user-supplied settings, ends the process and closes the wizard window. |

- Use the title bar text to say clearly what the wizard is for. Because wizards are secondary windows they do not appear in the taskbar. You may add a What's This? title bar button.
- First page: put a graphic on the left (Figure 12.16: "Add New Hardware Wizard", picture at left; text "This wizard will help you quickly install a new piece of hardware. To begin installing your new hardware, click Next."). The graphic sets a reference point or theme: a conceptual drawing, a snapshot of the part of the display affected, or a preview of the result. At the top right put a short paragraph that welcomes the user and says what the wizard does. If space allows, add controls for input, but avoid too many choices or choices that are hard to tell apart or understand without context.
- Later pages can keep the graphic for consistency or, if space is tight, use the full width for instructions and input controls. When you use graphics, use pictures that illustrate the process (Figure 12.17: "Add Printer Wizard" input page: instruction text, a "Network path or queue name:" box with `\\netprint\building7`, a "Do you print from MS-DOS-based programs?" question with Yes and No options, and < Back, Next >, Cancel). Give default values for all controls where possible.
- Finish may appear on any page where the wizard can complete the task. If you can give reasonable defaults, even the first page may have Finish. Put Finish to the right of and next to Next, so users can step through all pages or only the page they need. If users must go through every page, replace Next with Finish on the last page. On the last page, tell the user the wizard is ready to complete the task and to click Finish.
- Make pages easy to grasp so users know at once what a wizard is about and need not read closely to know what to answer. Prefer more simple pages with fewer choices over fewer complex pages with too many options or text.
- Also follow the guide's conventions and these:
  - minimise the number of pages that need a secondary window; novices are confused by the extra complexity;
  - do not make users leave the wizard to complete a task; they may lose context; let them do everything inside the wizard;
  - make clear that UI elements drawn as part of an illustration on a wizard page are not interactive, by varying their normal sizes or drawing them more abstractly;
  - do not advance pages automatically; users may not finish reading, and wizards should leave the user in control;
  - show the wizard window so users see it as the main point of input; for example when it comes from a control in a secondary window, place it so it partly covers that window;
  - make sure the alternatives the wizard offers give positive results, using context such as the selection to decide what is reasonable to offer;
  - make it obvious how to go on when the wizard has finished, for example in the text on the last page.

### Guidelines for Writing Text for Wizard Pages
- Write conversationally, not as instructions:
  - use words like "you" and "your";
  - start most questions with phrases like "Which option do you want..." or "Would you like...": users respond better to questions that let them do a task than to commands. "Which layout do you want?" works better than "Choose a layout.";
  - use contractions and short, common words; slang may be acceptable sometimes, but consider localisation (Chapter 14);
  - avoid technical terms that may confuse a novice;
  - use as few words as possible: "Which style do you want for this newsletter?" can be "Which style do you want?";
  - keep the writing clear, concise and simple, but not condescending.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-12-01 | User assistance is part of the design: simple, efficient and relevant, available without getting lost; contextual, procedural, explanatory, reference or tutorial. | adopt | Help sits next to the thing it explains. | principles, writing |
| w95-12-02 | What's This? mode: a command, toolbar button, title bar button or context menu item turns the pointer into a help pointer; click an object to get a help pop-up; shortcut SHIFT+F1. | adapt | A Help button that, when on, shows a help tip on click for any control; no pointer swap; Apple: reference/apple-foundations/offering-help.md prefers tooltips and tips. | tooltip, popover-dialog |
| w95-12-03 | Show the help pointer only over the active window that started the mode. | leave | outside the desktop-only scope: a changed pointer shape for a system help mode. | - |
| w95-12-04 | Clicking in the mode (button 1) shows a pop-up window with a brief explanation, then the pointer returns to normal. | adapt | A popover with a short explanation that closes on click elsewhere. | popover-dialog, tooltip |
| w95-12-05 | A shortcut key pressed in help mode can show a help pop-up for its command. | adapt | Shortcut hints appear in the tooltip and menu. | tooltip, menu |
| w95-12-06 | Mode exceptions: menu titles keep the mode until an item is chosen; button 2 on an object with a pop-up menu waits for an item; an unsupported target cancels the mode. | adapt | The help mode survives a menu open; an item with no help ends the mode. | menu, interaction |
| w95-12-07 | Choosing What's This? again, clicking outside, or ESC cancels the mode and restores the pointer. | adopt | Escape or a second click on Help ends the mode. | interaction |
| w95-12-08 | What's This? from an object's pop-up menu shows the help pop-up at once, without a mode. | adopt | Context menu item opens the tip directly. | menu, popover-dialog |
| w95-12-09 | F1 shows context-sensitive help for the focused object. | adapt | F1 opens the help for the focused control; Apple: reference/apple-desktop/2009-menus.md puts Help last with Command-? for app help. | accessibility, interaction |
| w95-12-10 | Write context help as the answer to "What is this?", starting with a verb ("Adjusts the speed of your mouse."), imperative for buttons. | adopt | Tips begin with a verb. | writing, tooltip |
| w95-12-11 | Explain in common terms, no jargon ("Reverses the last action." not "Undoes the last action."). | adopt | Plain words. | writing |
| w95-12-12 | Include "why" and brief "how to"; move multi-step procedures to task help; keep it short and complete. | adopt | Short tip, link to a task page for steps. | writing |
| w95-12-13 | Register a What's This? command for file types with the type name and a brief description. | adopt | File type rows offer a help tip with type name and use. | menu, tooltip |
| w95-12-14 | A tooltip names a control that has no text label, usually an icon toolbar button; usable on any control. | adapt | Tooltips name icon-only controls; Apple: reference/apple-foundations/offering-help.md says avoid repeating a control's name in its tooltip when it has a label, and add what it does. | tooltip |
| w95-12-15 | Show a tooltip after a short rest over the control; keep it until a press, a move away or a time-out; moving to another tooltip control shows its tooltip at once. | adopt | Delay on first show, no delay when moving between controls; show on keyboard focus too. | tooltip |
| w95-12-16 | Custom tooltips match the system tooltip. | adopt | One tooltip component. | tooltip |
| w95-12-17 | A status bar is secondary help; do not put essential information or functions only there; it may be missed. | adopt | Nothing essential lives only in the status bar. | inline-message, app-shell |
| w95-12-18 | The status bar describes the menu item or toolbar button under the pointer or pressed. | adapt | A hint line shows the description of the menu item or button that is hovered or focused. | inline-message, menu |
| w95-12-19 | The status bar may carry progress or feedback for a background process the user started (printing, saving), instead of a message box. | adopt | Progress in the status bar for background tasks. | progress, inline-message |
| w95-12-20 | Status messages start with a present-tense verb, use familiar words, are brief and not truncated. | adopt | One sentence, present tense. | writing |
| w95-12-21 | Be constructive: state purpose; use specific words for a specific command; summarise multi-function commands ("Contains commands for editing and formatting your document."). | adopt | Hints state purpose. | writing |
| w95-12-22 | Write a message for disabled items that says why ("This command is not available because no text is selected."). | adopt | Disabled items give a reason in the hint or tooltip. | menu, writing, tooltip |
| w95-12-23 | A Help button in a property sheet, dialog or message box opens help in a Help secondary window, not a pop-up. | adapt | A Help link in the dialog footer opens the help page in a side panel or new tab. | popover-dialog, link |
| w95-12-24 | Button Help gives an overview, summary or causes and remedies; it is optional and no substitute for What's This? or a clear dialog design. | adopt | Optional Help link; do not hide unclear design behind it. | popover-dialog |
| w95-12-25 | Task topics open in a resizable primary window with top buttons (Help Topics, Back, Options); buttons are defined by the Help file. | adapt | A help panel or page with Back and Contents controls at the top. | panel, reading-page |
| w95-12-26 | Task topic windows cover the minimum space but are large enough to read without scrolling. | adopt | Compact help panel sized to the topic. | panel |
| w95-12-27 | The window title identifies the context supplying the topic; give the topic a title in the body matching the browser entry. | adopt | Panel title is the product area; heading matches the contents entry. | page-header, reading-page |
| w95-12-28 | Task topic windows use the system Help window colour, so they stand apart from other windows. | adapt | Help panel uses one token surface colour distinct from content. | surface, colour |
| w95-12-29 | Task help includes at least a Help Topics button, a Back button, and Copy and Print buttons. | adapt | Back, contents link, print. | button, reading-page |
| w95-12-30 | Provide a Help Topics button that opens the browser on the last page, or Contents and Index buttons. | adopt | A contents button opens the last tab used. | button, tabs |
| w95-12-31 | Task help is brief and focuses on "how"; one method (the simplest, most common); alternatives elsewhere. | adopt | One path per task. | writing |
| w95-12-32 | Keep a procedure to four or fewer steps; no introductory, conceptual or reference material in it. | adopt | Four steps or fewer. | writing, reading-page |
| w95-12-33 | Use context to be concise ("Move the slider to adjust the speed"). | adopt | No restating of visible labels. | writing |
| w95-12-34 | Refer to a control by its label with each word capitalised, to set it apart from the text. | adapt | Refer to controls by their exact label, in the label style (the guide sets sentence case, so quote the label as shown). | writing, text-styles |
| w95-12-35 | Optional Related Topics button opens the Topics Found dialog. | adopt | A Related topics link opens a short list. | link, popover-dialog |
| w95-12-36 | Shortcut "do it" buttons in a step open the dialog or object for the user. | adopt | Inline button in the step that opens the target. | button |
| w95-12-37 | Do not let shortcut buttons replace teaching the step; balance text and button for common tasks. | adopt | Step text plus button. | button, writing |
| w95-12-38 | Reference help documents features or acts as a user's guide: more text and consistent form for reference; task-organised and more illustrations for a user's guide. | adopt | Reference pages and task pages are different page types. | reading-page |
| w95-12-39 | Reference help uses a Help primary window ("main" window), not pop-ups or task topic windows; reachable from the Help menu, a toolbar button or a file icon. | adapt | A full help page with a Help menu entry and a toolbar button. | reading-page, menu |
| w95-12-40 | The reference help window has menus File, Edit, Bookmark, Options, Help and toolbar buttons Contents, Index, Back, Print; supports copying, printing, annotations, bookmarks. | adapt | Toolbar Contents, Index, Back, Print; bookmarks and annotations are optional. | top-bar, reading-page |
| w95-12-41 | The three forms of help (contextual, task, reference) combine and are not exclusive. | adopt | Tips, task pages and reference together. | writing |
| w95-12-42 | Reference help topics may include text, graphics, animation, video and audio under the guide's rules. | adopt | Media in help follows the images page. | images, reading-page |
| w95-12-43 | Add Previous Topic, Next Topic, See Also, Up and History buttons to reference help; disable Next on the last topic. | adopt | Previous and Next links, a breadcrumb for Up, a history list. | reading-page, button, nav-item |
| w95-12-44 | Always give a topic a title matching the browser entry; the help file name matches too. | adopt | Heading matches contents entry. | reading-page, page-header |
| w95-12-45 | Long topics get a nonscrolling region (title) with a line under it; the scroll bar starts below it. | adapt | Sticky page header with a divider; the scroll area begins below it. | page-header, divider |
| w95-12-46 | A jump is a link to a topic, a definition pop-up or a command; show it distinctly (button, pointer, colour or font); default is green underlined text. | adapt | Underlined link text in the link colour token (not green on its own; underline carries the meaning); definitions in a popover. | link, tooltip |
| w95-12-47 | Open the Help Topics browser from a Help Topics menu item or from commands that open a specific tab (Contents, Index, Find Topic). | adopt | Help menu items open the help browser on a tab. | menu, tabs |
| w95-12-48 | The browser has Contents, Index and Find tabs by default and can have more. | adopt | Tabs: Contents, Index, Find. | tabs |
| w95-12-49 | Contents: an outline with book icons for groups and page icons for topics; avoid more than three levels; Display and Print buttons; double-click opens. | adapt | A tree: click the group row to open it (no chevrons), page icons for topics; at most three levels; Dawid's rule: no chevrons for expand and collapse. | nav-item, data-table |
| w95-12-50 | Contents entries show relationships between topics; titles brief, descriptive and equal to the topic titles. | adopt | Titles match. | writing |
| w95-12-51 | Index: type-ahead text box over a keyword list; Display shows the topic; several topics for one keyword show a Topics Found list. | adopt | Search field filtering a keyword list; a list of topics when several match. | text-field, select |
| w95-12-52 | Index keywords cover novice words, advanced words, synonyms, general and discrete terms. | adopt | Keyword lists include those five kinds. | writing |
| w95-12-53 | Find: full-text search of the help file, a word list to narrow results, a topic count, Options, Find Now, Rebuild, Clear. | adapt | One search field with live results, a result count and a clear control; no rebuild step. | text-field, data-table |
| w95-12-54 | A wizard is a guided dialog for complex or infrequent tasks, run on real data. | adopt | Use for setup and import tasks. | form, popover-dialog |
| w95-12-55 | Wizards do not teach and are not tutorials; use task help or tutorials for instruction. | adopt | Keep teaching in task help. | writing |
| w95-12-56 | Do not use wizards to fix a poor design; supplement, not replace, the direct way; experienced users may find them slow. | adopt | The direct path stays available. | form |
| w95-12-57 | Wizards can be reached from toolbar buttons or icons such as templates. | adopt | Entry points from toolbar and templates. | button |
| w95-12-58 | A wizard is a series of pages in one secondary window; avoid several windows. | adopt | One dialog with steps. | popover-dialog |
| w95-12-59 | Bottom buttons: < Back (disabled or removed on page 1), Next >, Finish, Cancel with the stated actions. | adapt | Back, Next, Finish, Cancel in a footer; plain labels without angle brackets. | button |
| w95-12-60 | The wizard title names its purpose; wizards do not appear in the taskbar; optional What's This? title bar button. | adopt | Dialog title names the task; a help icon in the title. | popover-dialog |
| w95-12-61 | The first page has a graphic at left to set a theme (concept drawing, snapshot of the affected area, or preview) and a short welcome paragraph at top right; controls only if there is room and the choices are clear. | adapt | Intro step with illustration at left and a short welcome; few controls. | popover-dialog, images |
| w95-12-62 | Later pages may keep the graphic or use the full width; graphics should illustrate the process; give defaults for all controls. | adopt | Defaults everywhere. | form, images |
| w95-12-63 | Finish can appear on any page that can finish the task, placed right of and next to Next; on a last page where every page is required, Next is replaced by Finish and the page says it is ready. | adopt | Finish rule as stated. | button, form |
| w95-12-64 | Prefer more simple pages with fewer choices over fewer complex pages. | adopt | One decision per step. | form |
| w95-12-65 | Minimise pages that need another secondary window; let the user do everything inside the wizard. | adopt | No nested dialogs. | popover-dialog |
| w95-12-66 | UI drawn in a wizard graphic must look non-interactive (different size or abstract). | adopt | Illustrations are greyed or abstract. | images, accessibility |
| w95-12-67 | Never advance wizard pages automatically. | adopt | User-controlled steps. | interaction |
| w95-12-68 | Show the wizard as the main point of input; place it so it partly covers the dialog that started it. | adapt | A modal wizard over a dimmed page; the starter dialog closes behind it. | popover-dialog |
| w95-12-69 | Offer only alternatives that give positive results, using context such as the selection. | adopt | Options depend on the selection. | form |
| w95-12-70 | Make clear how to proceed when the wizard finishes, in the last page text. | adopt | Last page says what happens next. | messages |
| w95-12-71 | Wizard text is conversational: "you" and "your", questions like "Which option do you want...", contractions, short common words, few words, no jargon, not condescending; consider localisation with slang. | adopt | Questions in plain words. | writing |

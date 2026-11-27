---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Chapter 13 User Assistance"
document: windows-1999
chapters:
  - Chapter 13 User Assistance
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 392-429 (printed pages 370-407)
read: in full
---

# Chapter 13 User Assistance (Windows 1999)

## What it covers
The online forms of help and how to write and place them. It opens with a road map of methods and audiences, then covers contextual help (What's This?, ToolTips, status bar messages, Help buttons), procedural, reference and conceptual help, the HTML Help viewer with its Contents, Index, Search and Favorites pages and topic features, and finally wizards (simple and advanced, with Welcome, interior and Completion pages).

## Principles
- User assistance begins with understanding users and designing an interface they can learn easily and operate efficiently; help supplements ease of use.
- The ideal assistance fits into the overall design: simple, efficient, relevant, and lets the user get help and return to the task.
- Users come to depend on on-demand help throughout the interface, so support it wherever possible.
- Help answers "What is this?" and "Why would I want to use it?" (contextual), "how" (procedural), and "what" or "why" beyond the task (conceptual).
- Keep help brief but complete; keep procedural and conceptual help apart and link them.
- Wizards supplement direct task ability; they do not replace it, teach, or cover for weak design.
- Keep the user in control of a wizard; never advance pages automatically.

## Rules and values
### User Assistance Road Map
- Context-sensitive (What's This?) help is the most common form; it gives brief descriptions of a control or object's purpose. Support it where possible in windows.
- Other methods and when to use them:

| Method | When to use it | Typical audience |
|---|---|---|
| What's This? Help | All screen items; limited screen space prevents detailed descriptions | All users |
| Help buttons | Complex user interface | All users |
| Status bar messages | Complex user interface | Intermediate to expert users |
| ToolTips | Complex user interface | Novice users |
| Reference Help | Technical applications (languages, syntaxes, definitions) | Technical users |
| Procedural Help | Moderate to complex user interfaces | Novice and intermediate users |
| Conceptual Help | Processes that span several tasks, complex ideas or concepts | Novice and intermediate users |
| Wizards | Complex, low-frequency tasks; tasks that need a walk through a complicated sequence of steps, often with data entry | All users |
| Tour | General feature capabilities; feature highlights | Novice users |
| Tutorial | Complicated user interface for novices; no user assistance support available for the user | Novice users and self-taught users |

### Contextual Help
- Contextual help gives immediate assistance without leaving the context, about a particular object and its context. Basic ways: context-sensitive Help, ToolTips, status bar messages, Help command buttons.

#### Context-Sensitive Help
- The What's This? command gives contextual help on objects on screen, including controls in property sheets and dialogs. Offer access through: a What's This? command on the primary window's Help drop-down menu; a What's This? button on a toolbar; a What's This? button on the title bar of a secondary window; a What's This? command on an object's shortcut menu; the What's This? shortcut key when a control has focus; the What's This? mode shortcut key. (Figure 13.1: Different methods of accessing What's This? mode, a toolbar button, a menu command and a title bar button.)
- Choosing the menu command or a What's This? button sets the system into a temporary mode and changes the pointer's shape (Figure 13.2: A context-sensitive Help pointer, an arrow with a question mark). Show it only over the active window from which the command was chosen.
- In this mode, a primary-button click on an object shows a context-sensitive Help window with a brief explanation of the object and how to use it (Figure 13.3: A pop-up window for context-sensitive Help, text "Adjusts the speed at which the pointer moves on your screen"). After it shows, return the pointer and its operation to normal.
- If the user presses a shortcut key that applies to the window in this mode, show the pop-up for the command tied to that key.
- Exceptions: choosing a menu title (menu bar or cascade) keeps the mode and pointer until a menu item is chosen, then shows the help window. A secondary-button click on an object that has a shortcut menu keeps the mode until an item is chosen or the menu cancelled; if no shortcut menu, act as a primary click. If the object or place does not support context help or is otherwise inappropriate, cancel the mode.
- Choosing What's This? a second time, clicking outside the window, or pressing esc cancels the mode and restores the pointer.
- Choosing What's This? from a shortcut menu (Figure 13.4: A shortcut menu for a control, one item "What's This?") needs no mode, because the secondary click identified the object: show the pop-up for that object at once.
- Keys: F1 and shift+F1. F1 shows the most context-sensitive help available. In primary windows F1 typically opens the HTML Help viewer at an appropriate topic; in secondary windows it shows the pop-up for the control that has focus. If you support context help for elements of the primary window, use shift+F1 to start the mode (pointer changes; user clicks a menu or control). In secondary windows shift+F1, like F1, shows the pop-up for the focused control.

#### Guidelines for Writing Context-Sensitive Help
- Answer "What is this?" and "Why would I want to use it?" and indicate the action tied to the item.
- In English begin with a verb: "Adjusts the speed of your mouse", "Provides a place for you to type a name for your document." For command buttons an imperative form is allowed: "Click this to close the window."
- Explain functions and objects in common terms, not technical terms or jargon: "Reverses the last action" instead of "Undoes the last action".
- For a group of option buttons, compare and contrast the options in one topic to answer "Which option should I choose?" Complex options may each need a topic.
- Use sentence-style capitalisation and ending punctuation. Use the system Help font; avoid italics (hard to read on screen).
- Include "why" information; "how to" too, but for several steps use procedural Help. Keep it brief but complete so it reads quickly.
- Always provide context help for: all editable elements or labels for them; status bar items without text labels; all toolbar buttons and controls; all menu items.
- Avoid it for parts that do nothing, such as group box labels or static descriptive text. A common topic can cover group labels: "Help is available for each item in this group. Click ? at the top of the dialog box, and then click the specific item you want information about."

#### ToolTips
- A ToolTip is a small pop-up window that shows the name of a control that has no text label, most often for toolbar buttons with graphic labels (Figure 13.5: A ToolTip for a toolbar button), but usable for any control.
- Show it after the pointer (or pointing device) stays over the button for a short time. It stays until the user presses the button, moves off the control, or another time-out. If the pointer moves to another control with a ToolTip, ignore the time-out and show the new ToolTip at once, replacing the old one.
- The standard toolbar control gives ToolTips automatically, and a ToolTip control exists for other contexts. If you build your own, make them consistent with the system ones.
- Also support ToolTips (InfoTips) for your application file and its file types (Chapter 11).

#### Status Bar Messages
- The status bar may give contextual help. Because the user can hide it, do not put information or functions essential to basic operation in it if they are not available elsewhere. Because it may be far from where the user is working, it may go unnoticed: treat status bar messages as secondary or supplemental help.
- Besides window state, show descriptive messages for menu and toolbar buttons (Figure 13.6: A status bar message for a selected menu command; "Connects to a network drive." for the Map Network Drive item). As with ToolTips the window should be active. Show a short message when the pointer moves over a toolbar button or menu item, when the primary button is pressed over a menu or button, or when keyboard focus moves over a menu or toolbar button.
- A status bar message may go with a progress indicator or other feedback about an ongoing process such as printing or saving. Progress can go in a message box, but for background processes use the status bar so the window is not obscured.
- If users can turn the status bar off, or other parts of the interface have no status bar, consider balloon tips.

#### Guidelines for Writing Status Bar Messages
- Use familiar terms, no jargon. Start with a present-tense verb: "Cuts the selection and places it on the Clipboard."
- Be as brief as possible to read easily, but not cryptic.
- Be constructive, not only descriptive; tell the purpose of the command. Use words specific to a command with a specific function. For a multi-function command, summarise: "Contains commands for editing and formatting your document."
- Write messages for the disabled state too, explaining why the item is unavailable: "This command is not available because no text is selected."

#### The Help Command Button
- A property sheet, dialog or message box may have a Help command button (Figure 13.7: A Help command button in a secondary window, beside OK and Cancel). Clicking it shows an overview, summary or explanatory topic for a page or for the whole window; for a message box, more about causes and remedies.
- Placement matters: beside OK and Cancel it implies Help for the entire window; for a single page, put the button on that page.
- This differs from What's This?: give more general help, not about the focused control, and show it in the HTML Help viewer, not the context pop-up.
- It is an optional, secondary form of contextual help. Do not use it as a substitute for What's This? help or for a clear secondary window design.

### Procedural Help
- Procedural help gives the steps for a task: "how", not "what" or "why". Provide access through contents and index entries in the HTML Help viewer.
- Write complete but brief topics. Limit a procedure to four or fewer steps so the user need not scroll.
- Use the context of the procedure. If a slider is labelled "Slow" and "Fast", say "Move the slider to adjust the speed." and not "To increase the speed, move the slider to the right. To decrease the speed, move the slider to the left."
- When referring to a control by its label, bold each word of the label to match the interface.
- Help the user complete a task; do not document everything on a subject. If there are several ways, pick the simplest, most common one; put alternatives in a Notes section or a related topic. A Related Topics link gives other topics, including alternatives and concepts (Figure 13.8: Related Topics in a procedural Help topic, a numbered list of four steps, a Note and a Related Topics link).

### Reference Help
- Reference help is an online reference book: documentation of a programming language or interfaces, or a user's guide. The use sets the balance of text and graphics.
- It usually has more text and a consistent presentation of information (Figure 13.9: Sample reference Help text, a two-column table "To / Press" for accessibility shortcut keys, a Note and Related Topics).
- It can give information similar to contextual and procedural help; the forms do not exclude each other, and the combination of all three is often best.

### Conceptual Help
- Conceptual help gives background, feature overviews or processes: "what" or "why" beyond the task. Background may describe a concept or feature (security, how information is stored) and link to one or two procedures.
- A process overview describes the separate procedures a process needs (for sending e-mail: opening a message window, addressing, composing and formatting, sending) with links to a procedural topic for each.
- A feature overview highlights features and links to tasks for each (accessibility features, with links to set each).
- Conceptual topics hold much more detail than procedural ones and may exceed the window; organise longer topics under subheadings. An overview may use bullets with links to related tasks at the end of each bullet.
- Include all conceptual topics in the index, and in the contents where appropriate. The top level of the contents usually has one or two conceptual topics (a product overview or getting-started). Because readers of the contents look for tasks, conceptual topics generally follow the tasks. Most tasks link by Related Topics to overviews, if they exist.

### HTML Help
- Windows supports help interfaces built with standard HTML, replacing WinHelp. HTML Help uses common Web conventions, serves conventional and Web-style applications, and can include local topics and Web pages. Use HTML Help Workshop to compile and compress files and create contents and index files.

#### The HTML Help Viewer
- A special window shows the topics: a toolbar at the top, then a split window with the navigation pane on the left and the topic pane on the right (Figure 13.10: HTML Help Viewer, toolbar Hide, Back, Forward, Options, Web Help; tabs Contents, Index, Search, Favorites).
- Primary access is through the Contents, Index or Search tabs; other access can be navigation links in topics.
- Put a Help Topics entry on the primary window's Help menu. Clicking it opens the viewer in the way the user last viewed it. You can also add commands that open it at a specific tabbed page.
- Size and position the viewer to cover little space but be large enough to read a topic, preferably without scrolling (easier for novices). The user can override fonts and formatting; keep help usable when the user changes colour, font and accessibility options in Internet Explorer.
- Follow the W3C accessibility standards for Web content in topics.

#### The Toolbar
| Button | Purpose |
|---|---|
| Back | Displays the previously viewed topic |
| Forward | Displays the topic viewed before the user selected Back |
| Hide | Hides the navigation pane |
| Home | Displays the designated home topic (page) |
| Jump 1 | Displays an author-defined URL location; label customisable |
| Jump 2 | Displays an author-defined URL location; label customisable |
| Locate | Synchronises the navigation pane with the displayed topic |
| Options | Displays a menu of commands and viewing options |
| Print | Displays the Print dialog for printing a topic |
| Refresh | Updates the topic pane with information stored on a Help Web site |
| Show | Displays the navigation pane |
| Stop | Stops downloading information |

- Default buttons: Back, Hide (and Show), Options, Print. Others can be defined in the help files (for Web users: Home, Stop, Refresh), plus custom buttons. Avoid too many buttons, which makes the toolbar wrap. Back, Forward, Stop, Home, Refresh and Print can also go on the Options menu.

#### The Navigation Pane
- On opening, a navigation pane shows tabbed pages Contents, Index, Search and Favorites, as a starting point.

##### The Contents Page
- Lists topics by category (Figure 13.11: The Contents page of the Help topics browser). The navigation pane can be hidden.
- A book icon is a category or group of related topics; a page icon is a topic. Topic levels nest, but not more than three levels. Limit the number of top-level entries to avoid excessive scrolling. Limit topic titles under one top-level entry to 10 to 12.
- For help aimed at most users, give single-click access from the Contents page (most users prefer it). Double-click is more flexible but less simple. If you support other access methods, change the Contents appearance: for example plus and minus buttons to expand and collapse the tree, or different icons.
- Book and topic icons can be the supplied ones or your own, and may differ by topic type. Always usability test icons and their text; consider international users.
- Not every topic need be in the Contents. Advanced or seldom-used topics can be links from other topics or reachable through Index and Search, keeping the contents simple. Remove non-essential topics (for a backup topic, move networking topics out).

##### Guidelines for Writing Contents Entries
- Organise entries so users see the relation between topics. Titles are brief but descriptive and match the actual topic titles.
- Shorter titles are better: they fit the navigation pane without scrolling and usability tests showed better comprehension. Enable ToolTips for long titles.
- Separate procedural from conceptual help; users who just want the steps should not wade through concepts. Link to concepts from procedural topics under Related Topics (Figure 13.12: Link to conceptual information, a numbered procedure with a Tip and a Related Topic link).

##### The Index Page
- Organises topics by keywords you create for each topic (Figure 13.13: The Index page, a box "Type in the keyword to find:", a keyword list, a Display button).
- The user types a keyword or picks one; Display shows the associated topic. If several topics share the keyword, a Topics Found window lets the user choose (Figure 13.14: Topics Found window, columns Title and Location, buttons Display and Cancel; text "Click a topic, then click Display.").
- Never reference a specific index entry from a topic or any part of the interface; an index change may not propagate, and there is no good way to find references to an entry.

##### Guidelines for Writing Help Index Keywords
- Many users use the index, so give a thorough keyword list for novice and advanced users with as many entry points and cross-references as possible. Consider: actions the user might take (copying, routing, saving); subjects in the user's mind (files, networks, projects); synonyms for action and subject terms; software industry terms familiar to the user.
- Related keywords reference the same topics: if "network connections" references seven topics, "connections, network" references the same seven. Checking is time-consuming; a cross-reference may be simpler ("connections, network See network connections").
- Keywords are lowercase unless proper nouns ("files", "File menu"). Nouns plural unless singular is more correct ("programs", not "Start menus"). Verbs in gerund form ("copying files", not "copy files"). No more than two or three levels of indentation.
- Cross-reference keywords can display a topic or jump within the index to the target keyword. Usability testing shows users prefer the jump. Decide for the whole index; keep it consistent.
- For multi-level keywords (device drivers, with configuring, installing, removing), users' expectations of the first level vary. Some expect a comprehensive list of topics below the subentries, but these were often unwieldy. HTML Help shows subentries and their topics in a more manageable form. Setting the first level to jump to itself makes selecting it tell the user to choose one of the subentries. Decide early and follow consistently.

##### The Search Page
- Full-text search for any word or phrase in help; it needs a full-text index file made at build time or by the user (Figure 13.15: The Search page, box "Type in the Keyword to find:", List Topics button, "Select topic to display:" list, Display button).
- Offer simple search for most consumer applications and advanced search (Boolean-style queries) for programming references or technical documentation. Advanced search also lets the user sort the Topics Found dialog by clicking the Title, Location or Rank columns.
- Words can be excluded from searching ("the" returns nothing, but "the device" returns topics with both words).
- A Location column shows the title of the help file (authored between the title tags) so users can tell similar topics for different features apart ("Adding Hardware" for "Plug and Play" and for "Modems").

##### The Favorites Page
- Lets the user keep a personal list of favourite topics: when the topic pane shows one to keep, switch to Favorites and add it.

#### The Topics Pane
- Shows the topics. The viewer supports HTML authoring for a rich graphical presentation and other features for the content.

#### Help Topic Features
##### Links
- A link moves to another topic in the same window, in the same help file, or in another help file. Provide local alternate URLs for Internet links when there is no connection.
- A link can open a pop-up window with a definition or explanation of the clicked word or object (as with context-sensitive pop-ups), or carry out a command (open a folder or dialog).
- Always give a visual indication that distinguishes a link from non-interactive areas: its presentation and a changed pointer. (Chapter 14 covers link formatting.)

##### Shortcut Buttons
- A shortcut or "do it" button automates a step: open a dialog box, property sheet or other object so the user need not search for it (Figure 13.16: A task Help topic with a shortcut button, "To change the primary monitor" with three steps and a button in step 1).
- Shortcut buttons raise efficiency and reduce the information needed. Do not use them as a substitute for doing the task or a step, especially when you want the user to learn to do it without Help. For common tasks include text that tells how and shortcut buttons that make stepping easier (for example "Show the Display properties" plus a button, and a note at the end with the steps).

##### Pop-up Help
- Gives glossary definitions within a topic. Hot text in a topic tells the user a click does something. Pop-ups streamline the content so only users who need the extra information see it.

##### Related Topics
- Links to topics of additional interest for the current topic (like WinHelp Alinks, with the same dynamic traits: a related topic not on the local disk does not appear in the Topics Found list). A Related Topics link shows a pop-up if several topics relate; with one, that topic shows at once.
- It is a key feature of a well-designed help system. Put the most basic and useful information in the Contents; make less-used procedures and concepts available only through Related Topics, with more in-depth information.

##### Topic Titles
- Always give each topic a title (the HTML title tags): it identifies the topic and is a landmark. Titles are concise and fit on one line where possible. It shows in search results and the Related Topics list. Make titles close to those on the Contents page; a Contents entry must not surprise.
- Topics Found and Index entries take the topic title. Example: a topic titled "Installing Plug-and-Play Hardware" may have the Contents entry "Installing Hardware", but Topics Found shows the full title.

##### Outlining Buttons
- Plus and minus buttons show organisation inside a topic: a hierarchy as in a Tree control, or progressive revelation of information as the user wants it. Figure 13.17: Outlining buttons, a "Common tasks" topic with plus buttons beside task titles that expand to details.

##### Browsing Buttons
- The viewer has no explicit browse buttons, but you can make your own to show topics in a sequence you set, useful for print books ported online. Users move forward and backward as in turning pages. It also suits a troubleshooter: buttons go to the next or previous related topic.

### Wizards
- A wizard automates a task through a dialogue with the user. It helps with complex tasks that need experience and suits complex, infrequent tasks that are hard to learn or do. It can automate almost any task: creating new objects, formatting a table or paragraph. The system supports building a wizard with the standard property sheet control (Chapter 8).
- Wizards are not well suited to teaching. They should hide many of the steps and much of the complexity. Do not use them for tutorials: wizards operate on real data. For instruction use procedural help or tutorial-style interfaces.
- Do not rely on wizards to rescue ineffective designs. If users rely on them too much, the interface may be too complicated.
- Use a wizard to supplement, not replace, the user's direct ability to do the task. Unless the task is simple or infrequent, experienced users find a wizard inefficient or limited in access to all functions.
- Wizards need not appear in the Help interface; access them from toolbar buttons or specific objects (Add Printer). (Templates: Chapter 6.)

#### Guidelines for Designing Wizards
- A wizard is a series of steps or pages with controls you define to gather input; the input is used to finish the task.
- A series of secondary windows increases modality and clutter. Use a single secondary window. The system supports two designs, simple and advanced (Figure 13.18: Sample simple and advanced wizard designs, a "Create Shortcut" window with Back and Cancel, and an "Add Printer Wizard" with < Back, Next >, Cancel).
- Simple: one task needing minimal explanation, typically three or fewer pages.
- Advanced: longer, more complex tasks with multiple decision points (multiple paths); it includes Welcome and Completion pages.

#### Window Design
- The title bar clearly identifies the wizard's purpose. Wizards are secondary windows and do not appear in the taskbar. You may add a What's This? button on the title bar.
- Command buttons at the bottom to navigate:

| Command | Action |
|---|---|
| < Back | Returns to the previous page (remove or disable on the first page) |
| Next > | Moves to the next page and keeps the settings from previous pages |
| Finish | Applies user-selected or default settings from all pages and completes the task |
| Cancel | Discards user-selected settings, ends the process and closes the wizard window |

#### Wizard Pages
- Make pages easy to understand: users must see at once what the wizard is about without reading closely. More simple pages with fewer choices beat fewer complex pages with many options or much text. Follow the book's conventions and:
  - Always include a statement of purpose on the first page and a graphic on the left side. The graphic sets a reference point or theme: a conceptual rendering, a snapshot of the affected area of the display, a preview of the result. Interior pages may keep the graphic for consistency or, if space is critical, use the full width for text and controls.
  - Minimise pages that need a secondary window; novices are confused by them.
  - Avoid a design that makes users leave the wizard to finish a task; design it so everything can be done inside.
  - Make it visually clear that interface elements shown in a graphic on a page are not interactive, by varying them from normal sizes or rendering them more abstractly.
  - Give default values or settings for all controls where possible.
  - Avoid advancing pages automatically: users may not finish reading, and wizards keep the user in control.
  - Show the wizard window so the user recognises it as the primary point of input (if opened from a control in a secondary window, it may partly cover that window).
  - Make sure the alternatives offered give positive results; use context such as the selection to decide which options are reasonable.
  - Make it obvious how to proceed when the wizard is done, in the text of the last page.
- The Finish button can appear at any point where the wizard has enough information; with reasonable defaults it can be on the first page. Place Finish to the right of and adjacent to Next, so users can step through all pages or only the one they want to fill. If every page must be seen, replace Next with Finish on the last page. On the last page, say the wizard is ready to complete the task and tell the user to click Finish.

#### Advanced Wizard Welcome Page
- First page of an advanced wizard; states the purpose (Figure 13.19: Advanced wizard Welcome page, "Welcome to the Add/Remove Hardware Wizard", text "This wizard helps you add, remove, unplug, and troubleshoot your hardware.", "To continue, click Next.", buttons Next > and Cancel).
- At the top right of the window, title it "Welcome to the Wizard Name Wizard" in book-title capitalisation with no ending punctuation. Add a short paragraph that welcomes the user and says in general terms what it does. Begin with "This wizard helps you task description." For several or complicated tasks, use a bulleted list of tasks. End with "To continue, click Next."
- For frequently used administrative wizards, put a check box "Do not show this Welcome page again" at the bottom before the "To continue..." line.

#### Advanced Wizard Interior Pages
- Have a header area at the top with a title and subtitle describing what the user can do on that page. Title: book-title capitalisation, no ending punctuation (Figure 13.20: Advanced wizard interior page, title "Find New Hardware", subtitle, a question and two radio buttons "Yes, search for new hardware" and "No, I want to select the hardware from a list", < Back, Next >, Cancel).
- The subtitle explains the page's purpose. If the purpose is obvious, use the subtitle for more about the step, to define a term in the title or on the page, or to ask a question that clarifies the purpose. Complete sentence, sentence-style capitalisation, ending punctuation. Avoid repeating subtitles within a wizard.

| Subtitle style | Example |
|---|---|
| Description of purpose | You can choose a sound scheme and then preview different sound events. |
| Description of step | During the installation, the program files are copied to your computer. |
| Definition of a term | Upgrade packs are files that help your programs work with Windows 2000 Professional. |

#### Advanced Wizard Completion Page
- After the user completes the wizard, tell them it succeeded and summarise the changes (Figure 13.21: Advanced wizard successful Completion page, "Completing the Add/Remove Hardware Wizard", "You have successfully completed the Add/Remove Hardware wizard.", a device status line, "To close this wizard, click Finish.", buttons < Back, Finish, Cancel).
- Title "Completing the Wizard Name Wizard". Say the wizard was completed successfully and describe in general terms the tasks accomplished. End with "To close this wizard, click Finish."
- For an optional action after the wizard closes, put a check box before the last line with one of: "When I click Finish, perform action for the first time."; "Perform action when this wizard closes."; "Begin action when this wizard closes."
- If unsuccessful, say so (Figure 13.22: Advanced wizard unsuccessful Completion page, "The Maintenance Wizard did not complete successfully, either because you clicked Cancel or because an error occurred", "To close this wizard, click Finish."). Say the wizard did not successfully complete the task, then suggest a solution if appropriate: "The wizard did not successfully complete task because reason. Perform solution, and then run this wizard again."
- Do not use the words "failed" or "failure" for an unsuccessful completion. End with "To close this wizard, click Finish."

#### Guidelines for Writing Text for Wizard Pages
- The chapter ends with these rules on PDF page 430, which are noted with their rows in [windows-1999-ch14-visual-design.md](windows-1999-ch14-visual-design.md), first section.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-13-01 | Help starts with understanding users and a learnable, efficient design; help supplements ease of use | adopt | | principles |
| w99-13-02 | Assistance fits the overall design: simple, efficient, relevant, and lets users return to the task | adopt | | principles, interaction |
| w99-13-03 | Support on-demand help for every screen item where possible | adapt | A tooltip or help text on every icon-only control and every field; no separate mode | tooltip, form |
| w99-13-04 | Match method to need and audience: What's This? for all items, Help buttons and status messages and ToolTips for complex UI, reference, procedural, conceptual, wizards, tour, tutorial | adopt | The table is the choice guide for which help form to use | tooltip, popover-dialog, writing |
| w99-13-05 | Contextual help answers "What is this?" and "Why would I use it?" without leaving the context | adopt | | tooltip, writing |
| w99-13-06 | What's This? access: Help menu command, toolbar button, title bar button, shortcut menu command, key for the focused control, mode key | adapt | A "What's this?" item in the context menu and a help icon button beside complex fields; no title bar button or mode | menu, button, form |
| w99-13-07 | What's This? mode changes the pointer to an arrow with a question mark, only over the active window | leave | outside the desktop-only scope: a system pointer mode; a mode that hijacks clicks is avoided | - |
| w99-13-08 | In the mode a primary click on an object shows a context help window, then the pointer returns to normal | adapt | A click on the help icon opens a popover for that field | popover-dialog, tooltip |
| w99-13-09 | A shortcut key in the mode shows the pop-up for its command | leave | outside the desktop-only scope: What's This? mode is not used | - |
| w99-13-10 | Exceptions: menu titles and secondary-click menus keep the mode; unsupported targets cancel it | leave | outside the desktop-only scope: What's This? mode is not used | - |
| w99-13-11 | Choosing What's This? again, clicking outside, or esc cancels the mode | adapt | esc and an outside click close the help popover | popover-dialog, interaction |
| w99-13-12 | What's This? from a shortcut menu shows the pop-up for that object at once, with no mode | adopt | The context menu item opens the popover for the clicked field | menu, popover-dialog |
| w99-13-13 | F1 shows the most context-sensitive help; in secondary windows it shows the pop-up for the focused control; shift+F1 starts the mode in primary windows | adapt | The help key (or "?") opens help for the focused field; no shift+F1 mode | interaction, accessibility |
| w99-13-14 | Context help begins with a verb and states the action ("Adjusts the speed of your mouse"); command buttons may use the imperative ("Click this to close the window.") | adapt | Start with a verb; say "Select" or the key name, not "Click" (Apple: reference/apple-foundations/offering-help.md offering-help-02) | writing, tooltip |
| w99-13-15 | Explain in common terms, not jargon ("Reverses the last action") | adopt | | writing |
| w99-13-16 | Compare and contrast a group of options in one topic to answer "Which option should I choose?" | adopt | A short comparison under a radio group | form, checkbox-radio, writing |
| w99-13-17 | Sentence-style capitalisation and ending punctuation; system Help font; no italics | adapt | Sentence case and full stops; body text token; no italics in help text | typography, writing |
| w99-13-18 | Include why information and, briefly, how; multi-step how goes to procedural help; keep short but complete | adopt | | writing |
| w99-13-19 | Always provide context help for editable elements, status items without labels, toolbar buttons and controls, and menu items | adapt | Tooltip or help text for every icon-only control, every input, and menu items with a hint line; Apple: do not explain standard components (offering-help-04) | tooltip, menu, form |
| w99-13-20 | No context help for parts that do nothing (group labels, static text); one shared topic for group labels | adopt | | tooltip, form |
| w99-13-21 | A ToolTip shows the name of a control with no text label, mainly toolbar buttons with icons | adopt | | tooltip |
| w99-13-22 | Show a ToolTip after the pointer rests briefly; it stays until press, pointer leave, or a time-out | adapt | Per the tooltip component: delay, dismiss on press, leave, focus loss and esc | tooltip |
| w99-13-23 | Moving to another control with a ToolTip shows its tip at once, ignoring the delay | adopt | | tooltip |
| w99-13-24 | Custom ToolTips are consistent with the system's | adopt | One tooltip component | tooltip |
| w99-13-25 | Provide ToolTips (InfoTips) for the application file and its file types | adapt | Tooltip on object rows describing the type | tooltip, data-table |
| w99-13-26 | Status bar help is supplemental: it may be hidden and unnoticed, so keep essential information and functions elsewhere | adopt | A hint line is never the only place for anything essential | page-header, tooltip |
| w99-13-27 | Show a short message about a menu or toolbar item on pointer over, on press, or on keyboard focus | adapt | A hint line under the top bar, or a tooltip, shown on hover and focus | menu, tooltip, top-bar |
| w99-13-28 | Use the status bar for progress of background processes so the window is not obscured | adopt | Progress in a page footer row, not a blocking dialog | progress |
| w99-13-29 | If the status bar can be turned off, or a part has none, use balloon tips | adapt | A tooltip or small popover | tooltip, popover-dialog |
| w99-13-30 | Status messages: familiar terms, present-tense verb first ("Cuts the selection and places it on the Clipboard."), brief but not cryptic | adopt | | writing, tooltip |
| w99-13-31 | Be constructive: say the purpose; summarise multi-function commands ("Contains commands for editing and formatting your document.") | adopt | | writing |
| w99-13-32 | Write messages for disabled items that say why they are unavailable | adopt | A disabled item's tooltip states the reason ("This command is not available because no text is selected.") | menu, button, tooltip |
| w99-13-33 | A Help button in a property sheet, dialog or message box shows an overview or explanatory topic; for a message box, causes and remedies | adopt | A "Help" link in the dialog footer | popover-dialog, link, messages |
| w99-13-34 | Help button placement: with OK and Cancel for the whole window; on the page for one page | adopt | Footer left for dialog help; inside the page for one tab | popover-dialog, button |
| w99-13-35 | Help button gives general help, not about the focused control, and shows in the help viewer, not the pop-up | adapt | Opens the help page, not a popover | popover-dialog, link |
| w99-13-36 | The Help button is optional and no substitute for What's This? help or clear dialog design | adopt | | popover-dialog |
| w99-13-37 | Procedural help gives "how" steps, reached through contents and index entries | adopt | | writing |
| w99-13-38 | Limit a procedure to four or fewer steps so users do not scroll | adopt | | writing |
| w99-13-39 | Use the context of a procedure: "Move the slider to adjust the speed." | adopt | | writing |
| w99-13-40 | Bold each word of a control's label when naming it in help | adapt | Name controls by their label in bold or quotes, matching the UI exactly | writing, typography |
| w99-13-41 | Help completes a task; do not document everything; pick one method, put alternatives in a Notes section or related topic; Related Topics link | adopt | | writing, link |
| w99-13-42 | Reference help works as an online reference book; text and graphics balance depends on use; consistent presentation | adopt | A reading page with a consistent layout | reading-page |
| w99-13-43 | Reference, contextual and procedural help may be combined; the combination is often best | adopt | | writing, reading-page |
| w99-13-44 | Conceptual help gives background, feature overviews and process overviews with links to procedures | adopt | | reading-page, writing |
| w99-13-45 | Organise long conceptual topics under subheadings; bullets with links to tasks | adopt | | reading-page, text-styles |
| w99-13-46 | Put conceptual topics in the index and, where fitting, the contents after the tasks; one or two conceptual topics at the top level; tasks link to overviews | adopt | | nav-bar, reading-page |
| w99-13-47 | Build help with HTML Help instead of WinHelp; use HTML Help Workshop | leave | outside the desktop-only scope: HTML Help file formats and authoring tools | - |
| w99-13-48 | Help viewer layout: toolbar on top, navigation pane left, topic pane right | adopt | Help page with a left nav bar and a content area | nav-bar, reading-page, app-shell |
| w99-13-49 | Primary access through Contents, Index and Search tabs; links in topics as extra access | adopt | Tabs for Contents, Index, Search | tabs, nav-bar |
| w99-13-50 | A Help Topics entry on the Help menu opens the viewer as it was last viewed; commands may open a specific tab | adopt | | menu |
| w99-13-51 | Size and place the viewer to cover little space but read without scrolling | adapt | Help opens as a side panel or page sized to read without scroll at 1440 | panel, layout |
| w99-13-52 | Keep help usable when the user changes colour, font and accessibility options | adopt | | accessibility, typography |
| w99-13-53 | Follow W3C accessibility standards for help topics | adopt | | accessibility |
| w99-13-54 | Toolbar buttons: Back, Forward, Hide, Home, Jump 1, Jump 2, Locate, Options, Print, Refresh, Show, Stop; defaults Back, Hide/Show, Options, Print | adapt | Back, Forward, Home, Print, a hide-sidebar button, an options menu; no Stop or Refresh | button, top-bar |
| w99-13-55 | Avoid too many toolbar buttons so the toolbar does not wrap; move some to the Options menu | adopt | | top-bar, menu |
| w99-13-56 | The navigation pane has Contents, Index, Search and Favorites tabs as the starting point | adopt | | tabs, nav-bar |
| w99-13-57 | The navigation pane can be hidden | adopt | A collapse-sidebar button | nav-bar |
| w99-13-58 | Contents: book icon for a category, page icon for a topic | adapt | Folder and document icons from the icon set | icons, nav-item |
| w99-13-59 | No more than three levels; limit top-level entries; 10 to 12 titles under a top-level entry | adopt | | nav-bar, nav-item |
| w99-13-60 | Single-click access in the Contents for most users | adopt | One click on a heading opens it | nav-item |
| w99-13-61 | For other access methods change the Contents look: plus and minus buttons to expand and collapse, or different icons | leave | Dawid's rule: no chevrons for expand and collapse: clicking the header opens the item; plus and minus boxes are also refused | - |
| w99-13-62 | Customise Contents icons per topic type; usability test icons and text; consider international users | adopt | | icons |
| w99-13-63 | Keep advanced or seldom-used topics out of the Contents; reach them by links, Index and Search | adopt | | nav-bar, writing |
| w99-13-64 | Contents entries show relations between topics; brief descriptive titles matching the real titles | adopt | | nav-item, writing |
| w99-13-65 | Shorter titles fit without scrolling and aid comprehension; enable tooltips for long ones | adopt | Truncate with an ellipsis and a tooltip | nav-item, tooltip |
| w99-13-66 | Separate procedural from conceptual help and link them by Related Topics | adopt | | writing, link |
| w99-13-67 | Index page organises topics by authored keywords; type or pick a keyword; Display shows the topic | adopt | A keyword filter box over a list | text-field, data-table |
| w99-13-68 | Several topics for one keyword open a Topics Found list with Title and Location | adopt | A result list with title and location columns | data-table |
| w99-13-69 | Never reference a specific index entry from a topic or the UI | adopt | Link to topic pages, not to index entries | link |
| w99-13-70 | Keyword coverage: actions, subjects, synonyms, industry terms; many entry points; thorough cross-references | adopt | | writing |
| w99-13-71 | Related keywords reference the same topics; a cross-reference ("See network connections") is simpler | adopt | | writing |
| w99-13-72 | Keywords lowercase unless proper nouns; nouns plural; verbs as gerunds ("copying files"); at most two or three indent levels | adopt | | writing |
| w99-13-73 | Cross-references jump to the target keyword (users prefer it); decide once for the whole index | adopt | | link |
| w99-13-74 | A multi-level keyword's first level jumps to itself and tells the user to choose a subentry; decide early and stay consistent | adopt | | nav-item |
| w99-13-75 | Search page: full-text search of any word or phrase, needing a full-text index | adopt | | text-field, data-table |
| w99-13-76 | Simple search for consumer applications; advanced Boolean search and sortable Title, Location and Rank columns for technical documentation | adapt | Simple search by default; an "Advanced" filter row only for technical docs; sortable columns | text-field, data-table |
| w99-13-77 | Exclude words from search ("the" alone returns nothing; "the device" works) | adopt | | text-field |
| w99-13-78 | A Location column shows the help file title to tell similar topics apart | adopt | | data-table |
| w99-13-79 | Favorites page keeps a personal list of topics; add from the topic pane | adopt | A "Save" action on a help page and a Saved tab | tabs, button |
| w99-13-80 | The topics pane supports rich graphical presentation | adopt | | reading-page, images |
| w99-13-81 | Links go to another topic in the window, in the file, or another file; give local alternates for Internet links when offline | adapt | Links to pages in the app; external links marked; cached copy for offline | link |
| w99-13-82 | A link can open a pop-up definition, or run a command (open a folder or dialog) | adopt | Term link opens a popover; action links are buttons | link, popover-dialog, button |
| w99-13-83 | Always distinguish a link from non-interactive areas by look and pointer | adopt | Link colour plus underline plus hand pointer | link, accessibility |
| w99-13-84 | A shortcut or "do it" button performs a step (opens a dialog or property sheet) | adopt | A "Show settings" button in a help step | button |
| w99-13-85 | Do not let shortcut buttons replace doing the task when users should learn it; pair with text steps | adopt | | writing, button |
| w99-13-86 | Pop-up help gives glossary definitions on hot text, so only users who need it see it | adopt | Dotted-underlined term opens a popover | link, popover-dialog, tooltip |
| w99-13-87 | Related Topics shows a pop-up list if several, goes straight to the topic if one; unavailable local topics are left out | adopt | | link, popover-dialog |
| w99-13-88 | Put basics in the Contents and less frequent procedures and concepts only under Related Topics | adopt | | nav-bar, writing |
| w99-13-89 | Every topic has a concise one-line title that matches its Contents entry; the full title shows in results | adopt | | page-header, writing |
| w99-13-90 | Outlining buttons (plus and minus) reveal information progressively inside a topic | leave | Dawid's rule: no chevrons for expand and collapse: clicking the heading opens the item; plus and minus boxes are also refused | - |
| w99-13-91 | Browse buttons move through a topic sequence like pages, or through troubleshooter steps | adopt | "Previous" and "Next" links named by topic | button, link, reading-page |
| w99-13-92 | Wizards automate complex, infrequent tasks through a dialogue; they can create objects or format | adopt | A stepped dialog flow | popover-dialog, form |
| w99-13-93 | Wizards hide steps and complexity but are not for teaching; do not use them for tutorials, which need real data | adopt | | form, writing |
| w99-13-94 | Do not use wizards to rescue poor design; too much reliance means the interface is too complicated | adopt | | principles |
| w99-13-95 | A wizard supplements, not replaces, direct task ability; experienced users may find it slow | adopt | Every wizard task also has a direct path | form, interaction |
| w99-13-96 | Wizards may be reached from toolbar buttons or specific objects, not only from Help | adopt | | button, top-bar |
| w99-13-97 | A wizard is a series of pages with defined controls whose input completes the task | adopt | | form |
| w99-13-98 | Use a single secondary window for a wizard, not a chain of windows | adopt | One dialog whose content changes step by step | popover-dialog |
| w99-13-99 | Simple wizard: one task, minimal explanation, three or fewer pages | adopt | | popover-dialog, form |
| w99-13-100 | Advanced wizard: longer tasks with several decision points, with Welcome and Completion pages | adapt | Introduction and Conclusion panes (Apple: reference/apple-desktop/2009-macos-experience.md) | popover-dialog, form |
| w99-13-101 | Wizard title bar names its purpose; no taskbar entry; optional What's This? button | adapt | Dialog title names the purpose; no help button inside an assistant (Apple: 2009-macos-experience-97) | popover-dialog |
| w99-13-102 | Navigation buttons: < Back, Next >, Finish, Cancel, with Back removed or disabled on page one | adapt | "Go Back" and "Continue" (Apple: 2009-macos-experience.md assistants), "Done" at the end, Cancel; Go Back disabled on page one | button, popover-dialog |
| w99-13-103 | Next keeps settings from earlier pages; Finish applies all selected or default settings; Cancel discards and closes | adopt | | popover-dialog, form |
| w99-13-104 | Pages are immediately understandable; many simple pages beat few complex ones | adopt | One question per pane (Apple) | form |
| w99-13-105 | First page states the purpose and has a graphic on the left (reference point or theme); interior pages may keep it or use full width | adapt | An illustration only where it carries information; otherwise text only | images, form |
| w99-13-106 | Minimise pages that open a secondary window | adopt | | popover-dialog |
| w99-13-107 | Avoid making users leave the wizard to finish a task | adopt | | form, interaction |
| w99-13-108 | Graphics of UI elements on a page must look non-interactive (varied sizes, abstract) | adopt | | images, interaction |
| w99-13-109 | Give default values for all controls where possible | adopt | | form |
| w99-13-110 | Do not advance pages automatically | adopt | | interaction, popover-dialog |
| w99-13-111 | Show the wizard as the primary point of input; it may partly cover its parent secondary window | adapt | The dialog sits above one scrim; no stacked dialogs | popover-dialog |
| w99-13-112 | Offer only alternatives that lead to positive results; use context such as the selection | adopt | | form |
| w99-13-113 | The last page says how to proceed | adopt | | form, writing |
| w99-13-114 | Finish may appear whenever enough information exists, even on page one, to the right of and next to Next; replaced for Next on the last page; last page says it is ready and to click Finish | adapt | A primary "Done" button that appears when enough is known, beside Continue; last page says it is ready | button, popover-dialog |
| w99-13-115 | Welcome page states the purpose: title "Welcome to the Wizard Name Wizard" at top right, book-title caps, no end punctuation; opens "This wizard helps you task description."; bulleted tasks if several; ends "To continue, click Next." | adapt | "Introduction" pane (Apple) with sentence case title, text starts "This assistant helps you..." and ends "To continue, select Continue." | popover-dialog, writing |
| w99-13-116 | A "Do not show this Welcome page again" check box for frequent administrative wizards | adopt | | checkbox-radio, popover-dialog |
| w99-13-117 | Interior pages have a header with title (book-title caps, no end punctuation) and a subtitle | adapt | Pane title in sentence case and a subtitle line | popover-dialog, text-styles, writing |
| w99-13-118 | Subtitle explains purpose, adds step information, defines a term, or asks a clarifying question; full sentence, sentence case, end punctuation; never repeated within the wizard; three sample styles | adopt | | writing |
| w99-13-119 | Completion page tells the user it succeeded and summarises the changes; title "Completing the Wizard Name Wizard"; ends "To close this wizard, click Finish." | adapt | "Conclusion" pane (Apple) saying what changed and how to change it; default button "Done" | popover-dialog, writing |
| w99-13-120 | An optional post-wizard action is a check box before the last line, with three wordings | adopt | | checkbox-radio, popover-dialog |
| w99-13-121 | Unsuccessful completion says the wizard did not complete the task, why, and a solution ("Perform solution, and then run this wizard again."); never "failed" or "failure"; same closing line | adapt | State what happened, why and what to do next, with the status as icon plus word plus colour; avoid "failed" | inline-message, status-label, writing |

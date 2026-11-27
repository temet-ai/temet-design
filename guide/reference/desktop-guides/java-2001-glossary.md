---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines, second edition: Glossary"
document: java-2001
chapters:
  - "Glossary"
  - "Colophon"
  - "Copyright"
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 3
read: in full
---

# Glossary, Colophon and Copyright (Java L&F 2001)

## What it covers
The Glossary defines about 190 terms, from Abstract Window Toolkit to window controls. About 120 are programming and platform terms (J2EE, JNDI, servlets and similar); this note lists the terms that define interface objects and behaviour, grouped by topic. The Colophon credits the second-edition and first-edition teams and names the tools and fonts. The Copyright notice gives the 2001 Sun Microsystems copyright, trademark and licence text, the English and French legal notices, and the publication data.

## Principles
None stated beyond the rules below.

## Rules and values
### Glossary
Windows and containers:
- window: a user interface element that organises and contains the information users see in an application.
- primary window: a top-level window where the principal interaction occurs; title bar and borders always keep the native platform look and feel.
- secondary window: a modal or modeless window created from and dependent on a primary window; sets options or gives details about actions and objects in it; dismissed when its primary window is dismissed.
- dialog box: a secondary window to gather information from users (properties, command parameters, preferences); can present information such as a progress bar; can hold panes, lists, buttons and other components.
- alert box: a secondary window that conveys a message or warning or gathers a small amount of information; four standard ones: Info, Warning, Error, Question.
- modal dialog box: prevents interaction with other windows of the current application. Modeless dialog box: does not.
- utility window: a modeless window, typically showing tools, colours, fonts or patterns; does not float; choices affect the active primary window; not dismissed when a primary window is dismissed.
- plain window: unadorned window with no title bar or window controls, typically for splash screens. Splash screen: a plain window shown briefly between launch and the main window.
- title bar: the strip at the top of a window containing the title and window controls. Window controls: controls that change window state (Maximize).
- container: a component that holds other components (applet, window, pane, internal window). Top-level container: JWindow, JFrame, JDialog.
- panel: a container organising the contents of a window, dialog box or applet. Pane: collective term for scroll panes, split panes, tabbed panes.
- backing window: container, a "virtual desktop", for an MDI application. Internal window: used in MDI; cannot be dragged outside the backing window; has Java look and feel border, title bar and window controls; corresponds to a non-MDI primary window.
- internal utility window: in MDI, a modeless window of tools, colours or patterns that floats above internal windows; choices affect the active internal window.
- minimized internal window: a reduced representation of an internal window in MDI; horizontally oriented tags at the lower-left corner of the backing window; can be dragged to rearrange.
- MDI (multiple document interface): an interface style confining all internal windows inside a backing window.
- layout manager: software that helps determine size and position of components in a container.

Controls:
- control: an element users manipulate to perform an action, choose an option or set a value (buttons, sliders, list boxes, combo boxes).
- button: collective term for controls simulating a push button or radio button; clicked to specify commands or set options.
- command button: rectangular border containing text, a graphic or both; clicked to specify a command or start an action.
- default command button: activated by Enter or Return; heavier border in the Java look and feel.
- toggle button: alternates between two states; one has checkbox behaviour, a programmatically grouped set has radio button behaviour.
- toolbar button: a button in a toolbar, typically a command or toggle button; can display a menu.
- checkbox: graphic plus text clicked to turn an option on or off; a check mark means on.
- radio button: clicked to set an option; mutually exclusive: choosing one turns off the others in the group.
- combo box: a component with a drop-down arrow showing a list; noneditable has a list only; editable also has a text field (type a value or choose).
- list box: a set of choices from which users choose one or more; items text, graphics or both; choices last as long as the list is displayed. Selectable list: one-column data whose selected items are designated for a later action; a new selection deselects the old one. List components: the two together.
- slider: sets a value in a range (RGB values).
- scrollbar: controls which portion of a document or list is visible; a channel, a scroll box and two scroll arrows. Scroll box: dragged in the channel; its position shows location; in the Java look and feel its size shows the proportion visible. Scroll arrow: click to move in that direction. Scroll pane: container with optional scrollbars.
- split pane: lets users adjust the relative size of two adjacent panes. Tabbed pane: switch between components sharing the same space; click a tab.
- table: a two-dimensional arrangement of data in rows and columns. Tree component: hierarchical data as a graphical outline; clicking expands or collapses. Turner: the tree graphic clicked to expand or collapse a container.
- progress bar: shows that operations are in progress and what proportion is complete.
- color chooser: a component for selecting a colour. HSB: hue, saturation, brightness colour model. RGB: red, green, blue.
- tool tip: a short text string that appears to describe the element beneath the pointer.
- drop-down arrow: the triangular indicator clicked to see more options (a combo box list, a toolbar button menu).
- badge: a graphic added to a toolbar button to show a change in its action (display a menu, create a new object, add to a collection, review or edit settings).
- mouse-over feedback: a change in appearance when the pointer moves over an element (a button border appears over a toolbar button).

Text components:
- label: static text in the interface, for example identifying a checkbox group (the text of each checkbox is not a label).
- text field: one line of text; noneditable can be copied but not changed; editable can be typed in. Password field: displays a masking character per typed character. Text area: multiline region in a single font, size and style. Editor pane: supports plug-in editor kits (plain, styled, HTML, RTF). Plug-in editor kit: an editor usable by the editor pane.
- insertion point: where typed text or a dragged or pasted selection appears, usually a blinking bar.

Menus:
- menu: a list of choices logically grouped so users need not memorise commands; "sticky" in the Java look and feel.
- menu bar: horizontal strip at the top of a window with the titles of drop-down menus.
- menu item: a choice in a menu, usually a command or option. Checkbox menu item: shown with a checkbox for on or off. Radio button menu item: shown with a radio button; separators mark the group; choosing one turns off the others.
- drop-down menu: displayed when a menu title in the menu bar or toolbar is activated. Submenu: displayed when users choose a menu item in a higher-level menu (identified by a rightward-facing triangle). Contextual menu: displayed by pressing mouse button 2 over an object or area; offers only applicable items.
- separator: a line graphic dividing menu items into logical groups.
- keyboard shortcut: a keystroke combination (usually a modifier and a character key, Control-C) activating a menu item without the menu displayed. Mnemonic: underlined alphanumeric character, with the Alt key, activating a command or navigating to a component. Keyboard operations: collective term for shortcuts, mnemonics and other keyboard navigation and activation. Modifier key: a key such as Control or Shift that changes the meaning of other keys.

Interaction:
- click: press and release a mouse button; selects or activates the object beneath. Drag: move the mouse while holding a button. Drag and drop: drag an element to a new location to move, copy or link it.
- mouse button 1: the primary button (the only button on a Macintosh), by default leftmost. Mouse button 2: displays contextual menus; by default rightmost; with a one-button mouse, hold Control while pressing button 1. Middle mouse button: not used by the Java look and feel.
- pointer (cursor): a small graphic that moves as the user moves the mouse; can change shape (arrowhead, crosshair, clock).
- keyboard focus (input focus): the active window or component where the next keystrokes take effect.
- navigation: moving input focus from one component to another by mouse or keyboard; by itself does not activate a component or select an object. Activation: starting the operation of a component. Select: (1) in design, designating one or more objects, typically for a later action (components are activated while user objects are selected); (2) in documentation, clicking list items, checkboxes, radio buttons. Choose: (1) in design, turning on a value in a component with a set of values (combo box, list box); (2) in documentation, clicking a menu title or item.
- available: able to be interacted with. Unavailable: not applicable in the current state; dimmed, unable to receive keyboard focus and skipped by keyboard navigation.
- object: (1) in interfaces a logical entity users manipulate (document, chapter, paragraph; mail server, mailbox, message); (2) in programming, the building block of object-oriented applications.
- icon: an on-screen graphic representing an element users select or manipulate (application, document, disk).
- accessibility: the degree to which software can be used comfortably by a wide variety of people, including those needing assistive technology or using the keyboard instead of a pointing device; an accessible application provides keyboard operations for every mouse action. Assistive technology: hardware or software that helps people with disabilities use a computer (alternative pointing devices, audio or text-only browsers, screen readers).
- padding: empty space between the text and border of command buttons (and between table cell contents and cell borders).
- import and export: bring an object or data in from another format; save in a format other than native.
- flush 3D style: rendering that makes surfaces look in the same plane as the surrounding canvas with a bevel border. Anti-aliasing: smoothing the border of a graphic at screen resolution relative to a colour. Dithering: simulating unavailable colours with a pattern of available ones. Bit depth: information per pixel; 8 gives up to 256 colours, 24 gives up to 16,777,216. GIF: 8-bit format limited to 256 colours with lossless compression, typically used for Java look and feel graphics. JPEG: lossy format for photographs.
- theme mechanism: lets a designer specify alternative colours and fonts across a whole Java look and feel application.
- look and feel: the appearance and behaviour of a complete set of GUI components. Java look and feel: the default appearance and behaviour of JFC applications, the same on every platform. Pluggable look and feel architecture: separates implementation from presentation so an application can choose how its elements interact with users.
- internationalization: preparing software for the global market, usually by separating component text from code. Localization: customising for a locale (translation, colours, fonts, keyboard usage, number, date and time formats). Resource bundle: where an application gets locale-specific data, separate from source code.
- designer: a professional who specifies how users interact with an application, chooses components and lays them out in views.
- movie: full-motion video with sound formatted for an application. Time-based media: spoken audio, music, animation, video.
- bookmark: a saved URL in a list of saved links.

Programming and platform terms (names only): Abstract Window Toolkit and AWT, applet, application, bean, browser, client, component, CORBA, cross-platform, deployment, EAR, EJB, HTTP, HTTPS, host, IIOP, J2EE and its application, application client and server, J2SE, JAF, JAR, Java 2D API, Java 2 SDK, Java Accessibility API and Utilities, JavaBeans, Java IDL, JavaMail, JDBC, JDK, JFC and JFC application, JMS, JNDI, JSP, JTA, MIME, native code, RMI, server, servlets, Swing classes, WAR, web component, web browser.

### Colophon
- Second edition credits: lead writer Patria Brown; lead human interface designer Teresa Roberts; managing editor Sue Factor; graphic designer and cover art Bruce Lee; production editor Bob Silva; management team Anant Kartik Mithal, Teresa Roberts, Lynn Weaver; guideline contributors Michael Albers, David-John Burrowes, Jeff Dunn, Don Gentner, Robin Jeffries, Bruce Lee, Teresa Roberts, Harry Vertelney; code sample contributors Jeff Dunn and Peter Zavadsky; CD-ROM writer Jason Duran. Special thanks to Don Gentner for the first edition and for contributions to the second before his retirement; acknowledgments to a longer list of colleagues and the SOLVE team.
- Tools: written on Sun workstations with Adobe FrameMaker; PostScript imposed digitally and printed computer-to-plate on a Creo iMPAct system; line art in Adobe Illustrator; screen shots in Adobe Photoshop. Text type is SunSans, bullets ITC Zapf Dingbats, Courier for computer voice. The online version was made with WebWorks Publisher Professional Edition.
- First edition credits: lead writer Patria Brown; writers Patria Brown and Gail Chappell; lead human interface designer Don Gentner; Java look and feel creator Chris Ryan; managing editor Sue Factor; graphic designer Gary Ashcavai; illustrators Gary Ashcavai, Don Gentner, Chris Ryan; production editor Bob Silva; product marketing manager Christine Bodo; management team Laine Yerga, Lynn Weaver, Rob Patten; guideline contributors Don Gentner, Chris Ryan, Michael C. Albers, Brian Beck, David-John Burrowes, Carola Fellenz, Robin Jeffries, Earl Johnson, Jeff Shapiro, Dena Shumila. Special thanks to Jonathan Schwartz and the Enterprise Products Group in Java Software.

### Copyright
- Copyright 2001 Sun Microsystems, Inc., 901 San Antonio Road, Palo Alto, California 94303, U.S.A. All rights reserved; use is subject to license terms. The product or documentation is distributed under licences restricting use, copying, distribution and decompilation; no part may be reproduced without prior written authorisation of Sun and its licensors. Third-party software, including font technology, is copyrighted and licensed from Sun suppliers.
- Trademark notice: Sun, Sun Microsystems, the Sun logo, Java, JavaHelp, Java 2D, JavaBeans, JDK, the Java Coffee Cup logo, Jini, Jiro, Forte, NetBeans, Solaris, iPlanet, StarOffice and StarPortal are trademarks or registered trademarks of Sun Microsystems, Inc. in the U.S. and other countries; Netscape Navigator is a trademark of Netscape Communications Corporation; Adobe is a registered trademark of Adobe Systems, Incorporated; UNIX is a registered trademark licensed exclusively through X/Open Company, Ltd; SPARC trademarks are used under licence from SPARC International, Inc.
- U.S. Government licence terms (48 C.F.R. 227.7202-4 for DOD; 48 C.F.R. 2.101 and 12.212 for non-DOD); documentation provided "as is" with warranties disclaimed to the extent legally allowed. The same notices are repeated in French. Publisher: Addison-Wesley Professional, 75 Arlington Street, Suite 300, Boston, Massachusetts 02116, offers quantity discounts.
- Publication data: Library of Congress Cataloging in Publication Data, "Java look and feel design guidelines / Sun Microsystems, Inc.--2nd ed."; ISBN 0-201-72588-6; QA76.73.J38 J373 2001; 005.13'3--dc21; 00-049607; First printing, February 2001.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-gl-01 | Keep three ideas apart: navigation moves focus, activation operates a component, selection designates objects for a later action. | adopt | | interaction, accessibility |
| jlf-gl-02 | "Available" and "unavailable" (dimmed, not focusable, skipped by keyboard) as the state words. | adopt | | interaction, writing |
| jlf-gl-03 | "Choose" means turning on a value in a set; "select" means designating objects for a later action. | adopt | | writing, interaction |
| jlf-gl-04 | Secondary windows depend on the primary window and close with it; utility windows do not. | adopt | | popover-dialog, panel |
| jlf-gl-05 | A utility window is modeless and its choices act on the active primary window. | adapt | A persistent tool panel that acts on the current page; see jlf-07-07. | panel, tool-page |
| jlf-gl-06 | A dialog box gathers information; an alert box conveys a message or warning or gathers a small amount of information. | adopt | | popover-dialog, messages |
| jlf-gl-07 | Menus are "sticky": they stay posted after a click on the title. | adopt | | menu |
| jlf-gl-08 | A separator is a line dividing menu items into groups. | adopt | | menu, divider |
| jlf-gl-09 | A submenu is marked with a rightward-facing triangle. | adapt | A trailing arrow glyph on a submenu row (the menu's own indicator, not an expand control). | menu |
| jlf-gl-10 | A contextual menu opens with mouse button 2, or Control plus button 1 with a one-button mouse. | adopt | | menu, interaction |
| jlf-gl-11 | Mouse-over feedback: an element changes appearance when the pointer is over it. | adopt | | interaction, button |
| jlf-gl-12 | A mnemonic is an underlined character used with Alt; a keyboard shortcut is a modifier plus a character that works with the menu closed. | adapt | Underlined access letters where the platform uses them; shortcut shown at the right of menu items. | menu, accessibility |
| jlf-gl-13 | Accessible means usable with assistive technology and by keyboard, with a keyboard operation for every mouse action. | adopt | | accessibility |
| jlf-gl-14 | A badge is a small graphic on a toolbar button showing a change in its action (menu, new, add, edit). | adopt | | icons, button |
| jlf-gl-15 | A scroll box's size shows the proportion visible; its position shows where users are. | adopt | | interaction |
| jlf-gl-16 | A turner expands or collapses a tree container. | leave | Dawid's rule: no chevrons for expand and collapse: the row is the control | - |
| jlf-gl-17 | A list box keeps a choice persistently; a selectable list's selection is replaced by the next one. | adopt | | select, data-table |
| jlf-gl-18 | Padding is the empty space between text and border of a command button (and table cell content and border). | adopt | Padding values as spacing tokens. | button, spacing |
| jlf-gl-19 | Flush 3D style: surfaces in the same plane as the canvas with a bevelled border. | adapt | Flat surfaces with a hairline border; depth only through the elevation tokens. | shape, elevation |
| jlf-gl-20 | Anti-aliasing and dithering to smooth graphics at screen resolution and simulate unavailable colours. | leave | outside the desktop-only scope: 256-colour display techniques; the guide draws vector shapes in full colour | - |
| jlf-gl-21 | A theme mechanism sets alternative colours and fonts across the whole application. | adapt | Colour and type tokens are the theme; only the light theme is drawn. | colour, typography |
| jlf-gl-22 | Separate text from code (internationalisation, localisation, resource bundles). | adopt | | writing |
| jlf-gl-23 | A designer specifies interaction, chooses components and lays out views; may differ from the developer. | adopt | | overview |
| jlf-gl-24 | Programming and platform terms (JFC, Swing, AWT, J2EE, JNDI and others) and class names. | leave | outside the desktop-only scope: Java programming and platform vocabulary | - |
| jlf-gl-25 | Colophon credits, tools and type (SunSans, ITC Zapf Dingbats, Courier). | leave | outside the desktop-only scope: publication credits, not interface practice | - |
| jlf-gl-26 | Copyright, trademark and licence notice. | leave | outside the desktop-only scope: legal notice for the source document | - |

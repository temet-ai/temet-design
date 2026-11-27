---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines: The Java Foundation Classes"
document: java-2001
chapters:
  - The Java Foundation Classes
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 3
read: in full
---

# The Java Foundation Classes (Java L&F 2001)

## What it covers
Chapter 2 is a technical overview of what the guidelines assume: the Java 2 SDK, the Foundation Classes (JFC) and their accessibility and internationalisation support, the JFC user interface components with the pluggable look and feel architecture, and the look and feel options. Sections in order: Java 2 Software Development Kit (Java Foundation Classes, Support for Accessibility, Support for Internationalization); User Interface Components of the JFC (Pluggable Look and Feel Architecture, Example Model and Interfaces, Client Properties, Major JFC User Interface Components); Look and Feel Options (Java Look and Feel, the Recommended Design; Supplied Designs).

## Principles
- A component separates its model (data structure) from its user interface (presentation and behaviour); that separation is the principle behind the pluggable look and feel.
- A cross-platform look and feel makes an application look and perform the same everywhere, simplifying development and documentation.
- There is far more to an application design than the look of its components (layout, vocabulary), so users should not swap look and feel designs while working.

## Rules and values
### Java 2 Software Development Kit
- The Java 2 SDK holds the APIs and tools to write, compile, debug and run Java applications.
- The guidelines pertain to GUI applications built with Java 2 SDK Standard Edition v. 1.3 (J2SE) and Enterprise Edition v. 1.3 (J2EE). They do not apply to the Micro Edition.

### Java Foundation Classes
- The JFC includes the Swing classes (a complete set of GUI components), pluggable look and feel designs and the Java Accessibility API, all implemented without native code. It extends the AWT.
- Components: windows and frames, panels and panes, dialog boxes, menus and toolbars, buttons, sliders, combo boxes, text components, tables, list components, trees.
- Every component has look and feel designs you can specify. The cross-platform default is the Java look and feel (called "Metal" in code).
- The Java 2 SDK also contains the AWT and, in the JFC, the Java 2D API (an advanced 2-D imaging model with enhanced font and colour support and one rendering model) and drag and drop.

### Support for Accessibility
- Features that support people with special needs: the Java Accessibility API, Java Accessibility Utilities, keyboard navigation, mnemonics, keyboard shortcuts (also called "accelerators"), customisable colours and fonts, dynamic GUI layout.
- An application that fully supports the Accessibility API works with screen readers and screen magnifiers. The Utilities package is only for developers of assistive technologies.
- A pluggable look and feel can build nonvisual designs, such as audio and tactile interfaces.
- Keyboard navigation lets users move between components, open menus and highlight text with the keyboard. Mnemonics show which key to press with Alt to activate a command or reach a component. Keyboard shortcuts are keystroke combinations (usually a modifier plus a character, like Control-C) that activate menu items even when the menu is not shown.

### Support for Internationalization
- The Java 2 SDK provides internationalised text handling and resource bundles, bidirectional display of lines (left-to-right English, German, Japanese mixed with right-to-left Arabic, Hebrew), locale-sensitive sorting, and localised numbers, dates, times and messages.

### Pluggable Look and Feel Architecture
- Figure 14: structure of the JFC components, each made of a model and a user interface.
- Because presentation and behaviour are separate and replaceable, you can pick any of several look and feel designs or create your own. One application can present a Java look and feel, a platform-specific look and feel or a customised interface such as an audio interface.

### Example Model and Interfaces
- A slider and an editable text field can share one model (current, minimum and maximum value). The slider shows a range of choices; the text field is easier for keyboard users. The text field's interface holds label and field position and colour and the response to typed values.
- Figure 15: pluggable look and feel architecture of a slider (slider and editable text field over one model).

### Client Properties
- The client properties mechanism shows an alternate form of a component. A look and feel that does not support a property ignores it and shows the component as usual. Alternate appearances exist for sliders, toolbars, trees and internal windows; for example a nonfilling slider by default, a filling slider through a property.

### Major JFC User Interface Components
- Table 1: names of the JFC user interface components (code name, common name).

| Code name | Common name |
|---|---|
| JApplet | Applet |
| JButton | Command button and toolbar button |
| JCheckBox | Checkbox |
| JCheckBoxMenuItem | Checkbox menu item |
| JColorChooser | Color chooser |
| JComboBox | Noneditable and editable combo boxes |
| JDesktopPane | Backing window |
| JDialog | Dialog box, secondary window, utility window |
| JEditorPane | Editor pane |
| JFrame | Primary window |
| JInternalFrame | Internal window, minimized internal window, internal utility window |
| JLabel | Label |
| JList | List components (list boxes and selectable lists) |
| JMenu | Drop-down menu and submenu |
| JMenuBar | Menu bar |
| JMenuItem | Menu item |
| JOptionPane | Alert box |
| JPanel | Panel |
| JPasswordField | Password field |
| JPopupMenu | Contextual menu |
| JProgressBar | Progress bar |
| JRadioButton | Radio button |
| JRadioButtonMenuItem | Radio button menu item |
| JScrollBar | Scrollbar |
| JScrollPane | Scroll pane |
| JSeparator | Separator |
| JSlider | Slider |
| JSplitPane | Split pane |
| JTabbedPane | Tabbed pane |
| JTable | Table |
| JTextArea | Plain text area |
| JTextField | Noneditable and editable text fields (single line) |
| JTextPane | Editor pane with the styled editor kit plug-in |
| JToggleButton | Toggle button and toolbar toggle button |
| JToolBar | Toolbar |
| JToolTip | Tool tip |
| JTree | Tree component |
| JWindow | Plain (unadorned) window |

- Primary windows are based on JFrame. Unadorned windows (a rectangle with no title bar, close control or other window controls) are based on JWindow, typically used for splash screens. Window use is in chapter 7.

### Look and Feel Options
- The designer chooses first: a look and feel for a specific platform, or a cross-platform one.

### Java Look and Feel--the Recommended Design
- A cross-platform look and feel makes the application appear and perform the same everywhere, simplifying development and documentation.
- Do not specify a look and feel explicitly; then the Java look and feel is used by default. If an error occurs while naming any look and feel, the Java look and feel is used.

### Supplied Designs
- Other designs are the ones shipped with the JFC or made by others. Not every design runs on every platform (the Windows look and feel runs only on Windows).
- It is unwise to let end users swap look and feel designs while working: it swaps component looks only, not layout or vocabulary, so the result can look inappropriate (menu titles do not change). If switching is required, see Appendix D.
- Designs in the Java 2 SDK: Java look and feel ("Metal" in code, for any JFC platform; the subject of this book); Microsoft Windows ("Windows" in code, Windows only, follows Windows NT 4.0 application behaviour); CDE ("CDE/Motif" in code, for UNIX, emulates OSF/Motif 1.2.5 shipped with Solaris 2.6).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-02-01 | Separate a component's data model from its presentation and behaviour so presentation can be replaced. | adapt | Component classes (`c-*`) carry presentation only; tokens carry the swappable values. | overview |
| jlf-02-02 | A model shared by two views (slider and text field) keeps them in step; offer the text field for keyboard users. | adopt | | interaction, form |
| jlf-02-03 | Offer an alternate appearance by property and ignore unsupported properties (filling slider). | adapt | Variants are modifier classes (`c-*--variant`); an unknown modifier falls back to the base look. | overview |
| jlf-02-04 | Do not name a look and feel; accept the cross-platform default. | adopt | | overview |
| jlf-02-05 | Do not let end users swap look and feel designs while working, because layout and vocabulary do not change with it. | adopt | | overview, principles |
| jlf-02-06 | Provide accessibility support: assistive-technology interface, keyboard navigation, shortcuts, customisable colours and fonts, dynamic layout. | adopt | | accessibility |
| jlf-02-07 | Support bidirectional text, locale-sensitive sorting and localised numbers, dates, times and messages. | adopt | | accessibility, writing |
| jlf-02-08 | Platform look and feel designs (Windows NT 4.0, CDE/Motif 1.2.5) and Java Metal naming. | leave | outside the desktop-only scope: programming interface (Swing look and feel classes) and other operating systems' looks. | - |
| jlf-02-09 | Java 2 SDK edition scope (J2SE and J2EE, not Micro Edition). | leave | outside the desktop-only scope: programming interface (SDK editions). | - |
| jlf-02-10 | Windows without title bar or controls (JWindow) serve splash screens. | adapt | A bare frame with no chrome is used only for a start-up splash; every other window has a title and close control. | app-shell, popover-dialog |
| jlf-02-11 | Use a common vocabulary of component names (command button, toggle button, combo box, scroll pane, tool tip, tree component and so on). | adopt | | overview |

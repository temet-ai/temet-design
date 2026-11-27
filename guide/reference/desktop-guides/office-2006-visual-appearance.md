---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Visual Appearance (Required)
document: office-2006
chapters:
  - Visual Appearance (Required)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 55-79 (printed pages 55-79)
read: in full
---

# Visual Appearance (Required) (Office 2007 UI guidelines)

## What it covers
This chapter describes how the interface looks: licensed UI MUST have an overall appearance consistent with the 2007
Office UI. It gives sizes in pixels at 96 dpi and describes gradients, borders, shadows and states in words; the text
gives no colour values (colours appear only in the figures, and are described as dark blue, light blue, white, orange,
dark orange, red and yellow). Its sections are Application Button, Quick Access Toolbar, Application Title Bar, Tabs,
Ribbon Background, Groups, Scrollbars and Status Bar.

## Principles
- Each part has to read as a distinct element: spaces and different gradients separate the button, the toolbar, the
  title bar, the tabs and the Ribbon.
- Parts look carved into, or raised from, their background by a dark and a light line, a gradient and a shadow.
- Hover effects are independent between a group and the controls inside it.

## Rules and values
### Visual Appearance Requirements
- MUST be implemented if Application Menu, Ribbon, Tabs, Groups, Controls, Ribbon Resizing, Quick Access Toolbar or
  Keyboard Access is.

### Application Button
- The button MUST be round.
- It MUST be approximately 36 pixels in diameter at 96 dpi.
- It MUST be in the upper-left corner of the window.
- The top half of the button SHOULD be in the application title bar. (Figure: the top half in the title bar.)
- If no custom title bar is implemented, all elements of the interface MUST be shifted down. (Figure: elements shifted
  down for an application without a custom title bar.)
- For web-based applications, all REQUIRED elements MUST be displayed in the browser window. (Figure: the elements laid
  out inside a browser window.)
- The button MUST display the application or company logo.
- It MUST NOT display text unless the text is part of the logo.
- It MUST have a drop shadow for a three-dimensional appearance.
- It MUST have a background gradient visually distinct from the gradients of the title bar, the Quick Access Toolbar and
  the tabs.
- The gradient MUST give a shiny, glass-like appearance.
- The gradient MUST give a three-dimensional rounded-button appearance. (Figure: the gradient button.)
- It SHOULD show an orange hover effect when the pointer is over it.
- The hover effect MUST have a gradient that looks like a protruding rounded button. (Figure: the orange hover button.)
- The hover effect SHOULD fade out gradually when the pointer leaves; it MUST NOT vanish at once.
- It SHOULD show a dark-orange gradient when pressed or when the Application Menu is open. (Figure: the dark-orange
  pressed button.)

### Quick Access Toolbar
- The toolbar MUST be at the top of the window by default, to the right of the Application Button.
- It SHOULD be in the application title bar by default.
- If no custom title bar is implemented, it MUST be displayed below the application title bar. (Figure: the toolbar
  below the title bar.)
- It MUST be approximately 22 pixels tall at 96 dpi.
- It MUST NOT be attached to the Application Button: a few pixels of space (about 6 to 10 pixels at 96 dpi) MUST sit
  between them so they look like two elements.
- It MUST have a border.
- The border MUST be a dark and a light line, so the toolbar looks carved into the title bar. (Figure: the carved
  toolbar.)
- The left border MUST have a convex curve following the curve of the Application Button, using a circle whose centre is
  the centre of the Application Button. (Figure: the curved left border.)
- The right border MUST have a concave curve whose radius equals the radius of a circle centred in the title bar. This
  radius MUST NOT equal the radius of the convex left curve. (Figure: the curved right border.)
- It MUST have a slight gradient that gives a bevelled look, different from the title bar's gradient, so it looks
  as if it protrudes from the title bar. (Figure: the toolbar gradient against the title bar gradient.)
- If the application has a "Customize Quick Access Toolbar" menu, the toolbar MUST have a dropdown arrow on its right
  side. (Figure: the arrow on the right.)
- The dropdown arrow MUST use the icon shown: a horizontal straight line over a down arrow. (Figure: the icon.)
- The arrow MUST NOT be attached to the toolbar (inside its border): about 5 pixels at 96 dpi of space MUST separate
  them so they look like two elements.
- The arrow MUST NOT have a border and so MUST NOT look like a toolbar button; it MUST look flat in the normal state.
- The arrow SHOULD have three states: normal, hover and pressed. (Figure: the three states.)

### Application Title Bar
The requirements apply to every application that licenses the interface: those with a custom title bar, those without,
and web-based applications.
- A custom application title bar SHOULD be implemented.
- If there is no custom title bar, the title bar requirements MUST be displayed below the application title bar (client
  application) or at the top of the browser window (web-based application). (Figures: the title bar location for a
  client application and for a web application.)
- The title bar MUST be approximately 30 pixels tall at 96 dpi.
- It MUST have a gradient that gives a bevelled appearance. (Figure: the bevelled title bar.)
- It MUST be visually distinct from the tab background: the title bar has a gradient, the tab background does not.
- It MUST have a border line at its base to separate it from the tab background. (Figure: the border line between the
  title bar and the tab background.)
- For a custom title bar, a dark border line at the top of the title bar must be displayed when the window is in the
  restored state (not maximized). It MUST extend around the entire window in the restored state. (Figure: the border at
  the top of the title bar.)
- For a custom title bar, the document and application names MUST be displayed in the title bar.
- They MUST be centred in the title bar when no contextual tabs are displayed.
- They MUST use the naming convention "Document Name – Application Name".
- The font colour of the document name MUST be monochromatic. The font colour of the application name MUST be blue when
  the window is active.
- The caption buttons in the title bar MUST be monochromatic and MUST have three states: normal, hover and pressed.
  (Figure: the three caption button states.)

### Tabs
- Tabs MUST be displayed below the Application Title Bar and above the Ribbon.
- The tab background MUST NOT have a gradient; it MUST look flat. (Figure: the flat tab background.)
- The tab background MUST be 23 pixels high at 96 dpi. (Figure: the tab background height.)
- Tab names MUST NOT be vertically centred in the tab background; they MUST sit slightly toward the bottom.
- The selected tab MUST look like a tab with rounded upper corners. (Figure: the rounded upper corners.)
- The selected tab MUST curve at its lower corners where it meets the Ribbon, so it looks connected to the Ribbon.
  (Figure: the curved lower corners.)
- The selected tab MUST have a slight shadow so it looks raised above the tab background. (Figure: the shadow on the right
  of the selected tab.)
- The selected tab MUST have highlights on both sides for a three-dimensional look. (Figure: white and light blue
  highlight lines on each side.)
- The background of selected tabs MUST have a gradient. The Ribbon's background gradient MUST extend into the selected
  tab. (Figure: the gradient continuing from the Ribbon into the tab.)
- Four tab states MUST be represented: normal, hover, selected and hover selected.

| Tab state | Description |
|---|---|
| Normal | No tab demarcation lines are drawn around the tab. |
| Hover | The tab is a rounded rectangle with a linear gradient from the base and sides to the centre. No curve at the bottom corner. |
| Selected | A background colour lighter than unselected tabs; drawn with curved bottom corners. |
| Hover Selected | A glow: a brighter colour that fades a few pixels outside and inside the tab demarcation line. |

- Unselected tabs MUST NOT look like tabs; they MUST look flat. (Figure: only the selected References tab looks like a
  tab.)

### Ribbon Background
- The Ribbon background MUST have a gradient that gives a bevelled appearance. (Figure: the gradient.)
- It MUST be approximately 91 pixels tall at 96 dpi.
- It MUST NOT extend to the sides of the window. About 5 pixels at 96 dpi MUST separate its sides from the window sides,
  so the Ribbon looks like a distinct element. (Figure: the space at the sides.)
- It MUST have a drop shadow so the Ribbon looks as if it floats above the workspace. (Figure: the drop shadow.)
- Its corners MUST be rounded. (Figure: the rounded corners.)

### Groups
- All controls MUST be displayed in groups inside the Ribbon background.
- Groups MUST have a border so they look like distinct elements. (Figure: groups distinct from each other.)
- The border MUST be a dark and a light line, so the group looks carved into the Ribbon background. (Figure: dark and
  light lines.)
- Group corners MUST be rounded. (Figure: rounded group corners.)
- Groups MUST have a gradient fill identical to the Ribbon background's gradient.
- About 2 pixels at 96 dpi MUST separate groups. (Figure: the gap between groups.)
- Groups MUST be evenly spaced.
- The group label MUST have a background fill about 15 pixels tall at 96 dpi.
- The label's background MUST extend the entire width of the group.
- The label's background MUST be a colour visually distinct from the group's gradient fill.
- The label background MUST NOT be bevelled; labels MUST look flat. (Figure: the flat label.)
- Groups MUST have a hover effect that makes the group brighter. Only the group under the pointer brightens; all other
  groups MUST NOT change.
- The group hover effect MUST be independent of the hover effect of the controls in the group.
- Groups MUST have two states, normal and hover.

| Group state | Description |
|---|---|
| Normal | The pointer is not over any part of the group. |
| Hover | The pointer is over any part of the group. |

- The group hover effect SHOULD fade in gradually as the pointer moves over the group and fade out gradually as it
  leaves.
- Dialog Box Launchers MUST be in the lower-right corner of the group when applicable.
- Launchers MUST be approximately 15 x 15 pixels at 96 dpi.
- Launchers MUST use the icon shown. (Figure: the launcher icon.)
- Launchers MUST have a hover state independent of the group's hover state.
- Launchers MUST have two states, normal and hover; the pressed state is NOT REQUIRED. (Figure: normal, hover and
  optional pressed.)

### Scrollbars
- Windows scrollbars MUST be themed on Windows XP and Windows Vista. Windows 95 ("classic style") scrollbars MUST NOT be
  displayed by default.
- Custom scrollbars are NOT REQUIRED. If implemented, the following are REQUIRED.
- The track MUST be approximately 17 pixels wide at 96 dpi.
- The track MUST be a colour visually distinct from the application canvas.
- The sides of the track MUST have a visible border. (Figure: the border around the track.)
- The track MUST have a gradient that looks like a depression. (Figure: the depressed track.)
- The thumb MUST have a gradient that gives a bevelled appearance. (Figure: the thumb.)
- The thumb MUST be approximately 15 pixels wide at 96 dpi.
- The thumb MUST show four horizontal lines centred on it when it is more than 12 pixels tall at 96 dpi.
- The thumb MUST have three states: normal, hover and pressed. (Figure: the three states.)
- Scrollbar arrows MUST look flat in the normal state, not like buttons, when the pointer is not over any part of the
  scrollbar.
- Arrows MUST look like buttons when the pointer is over any part of the track or thumb.
- Arrows MUST have four states: normal, track hover, button hover and pressed.

| Scrollbar arrow state | Displayed when |
|---|---|
| Normal | The pointer is not over any part of the scrollbar. |
| Track Hover | The pointer is over any part of the scrollbar track or thumb. |
| Button Hover | The pointer is over the scrollbar arrow. |
| Pressed | The scrollbar arrow has been pressed with the left mouse button. |

### Status Bar
A custom status bar is NOT REQUIRED. If implemented, the following are REQUIRED.
- The status bar MUST have a gradient that gives a bevelled appearance. (Figure: the bevelled status bar.)
- If it shows status information and also has view-changing controls, it MUST be divided into two sides: the left side
  MUST show status notifications, the right side MUST show the view-changing controls.
- The two sides MUST be visually distinct. (Figure: different gradients for the left notifications and the right view
  and zoom controls.)
- It MUST be no taller than approximately 23 pixels at 96 dpi.
- It MUST show one row only of status notifications and view-switching controls.
- Text on the status bar MUST be vertically centred.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-06-01 | The application button is round | leave | Dawid's rule: no pills or fully rounded shapes: a circle is fully rounded; use a square button with a cut corner | - |
| o06-06-02 | The button is about 36 px across at 96 dpi | adapt | A square menu button of 36 px on the spacing scale | spacing, button |
| o06-06-03 | The button sits in the upper-left corner of the window | adapt | First item in the top bar | top-bar |
| o06-06-04 | The top half of the button sits inside the title bar | adapt | The button sits inside the top bar, in line with the title; no straddling of two bands | top-bar |
| o06-06-05 | Without a custom title bar, all interface elements move down | adopt | The page's own top bar stays above the command area | app-shell |
| o06-06-06 | In a web application the required elements show in the browser window | adopt | The whole interface lives in the page | app-shell |
| o06-06-07 | The button shows the application or company logo | adopt | | top-bar, images |
| o06-06-08 | The button shows no text unless it is part of the logo | adopt | | top-bar |
| o06-06-09 | The button has a drop shadow for a three-dimensional look | adapt | An elevation token for raised controls, no custom shadow | elevation |
| o06-06-10 | Its background gradient differs from the title bar, quick access toolbar and tabs | adapt | A solid fill token distinct from the neighbouring surfaces, no gradient | surface, colour |
| o06-06-11 | The gradient gives a shiny, glass-like look | adapt | Flat fill; the system uses materials for blur, not gloss | surface, elevation |
| o06-06-12 | The gradient gives a rounded three-dimensional button | adapt | Flat fill with a cut corner and a raised level | shape, elevation |
| o06-06-13 | The button shows an orange hover effect | adapt | A hover fill from the accent token, never cyan | colour, interaction |
| o06-06-14 | The hover effect has a gradient that looks like a protruding button | adapt | A flat hover fill and an elevation step | interaction, elevation |
| o06-06-15 | The hover effect fades out gradually, never at once | adapt | A short fade from the motion tokens | motion |
| o06-06-16 | The pressed or menu-open button shows a dark-orange gradient | adapt | A pressed fill one step darker than hover | interaction, colour |
| o06-06-17 | The quick access toolbar is at the top right of the application button | adopt | | top-bar |
| o06-06-18 | By default it sits in the title bar | adapt | Inside the top bar | top-bar |
| o06-06-19 | Without a custom title bar it is shown below the title bar | adopt | | top-bar |
| o06-06-20 | It is about 22 px tall at 96 dpi | adapt | A compact toolbar height token | spacing, top-bar |
| o06-06-21 | It is not attached to the application button; 6 to 10 px of space between them | adopt | A gap from the spacing scale | spacing, top-bar |
| o06-06-22 | It has a border | adapt | A 1 px border token | shape, top-bar |
| o06-06-23 | The border is a dark and a light line so the toolbar looks carved in | adapt | One hairline border token; no engraved pair | shape, elevation |
| o06-06-24 | The left border is a convex curve following the application button's circle | leave | Dawid's rule: cut corners: corners are cut at top left and bottom right, never curved | - |
| o06-06-25 | The right border is a concave curve with the title bar's radius | leave | Dawid's rule: cut corners: no concave curves; cut corners only | - |
| o06-06-26 | A slight gradient makes the toolbar look bevelled and protruding from the title bar | adapt | A different flat surface token and one elevation level | surface, elevation |
| o06-06-27 | A dropdown arrow sits on the right if there is a customise menu | adopt | | top-bar, menu |
| o06-06-28 | The arrow uses a flat line over a down arrow icon | adapt | A "customise" icon from the icon set with the same meaning | icons |
| o06-06-29 | The arrow is not attached to the toolbar; about 5 px of space | adopt | | spacing |
| o06-06-30 | The arrow has no border and looks flat when normal | adopt | An icon button with no border until hover | button |
| o06-06-31 | The arrow has normal, hover and pressed states | adopt | | interaction, button |
| o06-06-32 | A custom title bar should be used | adopt | | top-bar |
| o06-06-33 | Without a custom title bar the title bar rules apply below the system title bar or at the top of the browser window | adopt | The page's top bar | top-bar |
| o06-06-34 | The title bar is about 30 px tall at 96 dpi | adapt | A top-bar height token | spacing, top-bar |
| o06-06-35 | The title bar has a gradient that looks bevelled | adapt | A flat surface token | surface |
| o06-06-36 | The title bar is visually distinct from the tab background | adopt | | surface, top-bar |
| o06-06-37 | A border line at the base separates the title bar from the tab background | adopt | A divider | divider, top-bar |
| o06-06-38 | A dark border around the top and the whole window in the restored (not maximised) state | leave | outside the desktop-only scope: window-frame states of the operating system | - |
| o06-06-39 | The document and application names show in the title bar | adopt | | top-bar, writing |
| o06-06-40 | They are centred when no contextual tabs show | adopt | | top-bar |
| o06-06-41 | The title reads "Document Name – Application Name" | adopt | | top-bar, writing |
| o06-06-42 | The document name is monochrome; the application name is blue in an active window | adapt | Document name in primary text; application name in secondary text; no blue reserved for the name | typography, colour |
| o06-06-43 | Caption buttons are monochrome with normal, hover and pressed states | leave | outside the desktop-only scope: operating-system window controls | - |
| o06-06-44 | Tabs sit below the title bar and above the Ribbon | adopt | | tabs, top-bar |
| o06-06-45 | The tab background is flat, with no gradient | adopt | | tabs, surface |
| o06-06-46 | The tab background is 23 px high at 96 dpi | adapt | A tab height token | tabs, spacing |
| o06-06-47 | Tab names sit slightly toward the bottom, not centred | adapt | Centre the label in the tab for a consistent baseline with the controls | tabs, typography |
| o06-06-48 | The selected tab looks like a tab with rounded upper corners | leave | Dawid's rule: cut corners: the selected tab's top corners are cut, not rounded | - |
| o06-06-49 | The selected tab curves at its lower corners where it meets the Ribbon | adapt | The selected tab joins the panel with no border at the join | tabs |
| o06-06-50 | The selected tab has a slight shadow so it looks raised | adapt | One elevation level or a surface step | elevation, tabs |
| o06-06-51 | The selected tab has white and light blue highlights down both sides | adapt | A 1 px border token at the tab's sides | tabs, shape |
| o06-06-52 | The Ribbon's gradient extends into the selected tab | adapt | The selected tab and the panel share one surface token | surface, tabs |
| o06-06-53 | Four tab states: normal, hover, selected, hover selected | adopt | Plus a focus ring | tabs, interaction |
| o06-06-54 | Normal tab: no demarcation lines | adopt | | tabs |
| o06-06-55 | Hover tab: a rounded rectangle with a gradient from base and sides to centre | adapt | A flat hover fill with a cut corner | tabs, interaction |
| o06-06-56 | Selected tab: a lighter background than the unselected tabs | adopt | | tabs |
| o06-06-57 | Hover selected tab: a brighter glow fading a few pixels around the tab line | adapt | A one-step lighter fill, no glow | tabs, interaction |
| o06-06-58 | Unselected tabs look flat, not like tabs | adopt | | tabs |
| o06-06-59 | The Ribbon background has a bevelled gradient | adapt | A flat surface token | surface |
| o06-06-60 | The Ribbon background is about 91 px tall at 96 dpi | adapt | One command-area height token | spacing, layout |
| o06-06-61 | It does not reach the window sides; about 5 px gap | adopt | A gutter from the spacing scale | spacing, layout |
| o06-06-62 | It has a drop shadow so it floats over the workspace | adapt | One elevation level | elevation |
| o06-06-63 | Its corners are rounded | leave | Dawid's rule: cut corners: cut at top left and bottom right | - |
| o06-06-64 | All controls sit in groups on the Ribbon background | adopt | | tool-page |
| o06-06-65 | Groups have a border so they look like distinct elements | adapt | A 1 px border token or divider between groups | divider, shape |
| o06-06-66 | The group border is a dark and a light line, so the group looks carved in | adapt | One hairline border; no engraved pair | shape |
| o06-06-67 | Group corners are rounded | leave | Dawid's rule: cut corners | - |
| o06-06-68 | Groups use a gradient fill identical to the Ribbon background | adapt | Groups use the command-area surface token | surface |
| o06-06-69 | About 2 px of space between groups | adapt | A small gap token | spacing |
| o06-06-70 | Groups are evenly spaced | adopt | | layout |
| o06-06-71 | The group label's fill is about 15 px tall | adapt | A label strip height token | spacing, typography |
| o06-06-72 | The label's fill spans the full group width | adopt | | surface |
| o06-06-73 | The label's colour differs from the group's fill | adopt | | surface, colour |
| o06-06-74 | The label is flat, not bevelled | adopt | | surface |
| o06-06-75 | Only the hovered group brightens; the others do not change | adapt | Optional light hover surface on the one group | interaction |
| o06-06-76 | The group hover is independent of control hover | adopt | | interaction |
| o06-06-77 | Groups have two states, normal and hover | adopt | | interaction |
| o06-06-78 | The group hover fades in and out gradually | adapt | A short fade from the motion tokens | motion |
| o06-06-79 | Dialog box launchers sit in the group's lower-right corner | adopt | | tool-page |
| o06-06-80 | Launchers are about 15 x 15 px at 96 dpi | adapt | A small icon-button size token | icons, spacing |
| o06-06-81 | Launchers use a fixed diagonal-arrow icon | adapt | One icon from the set | icons |
| o06-06-82 | Launcher hover is independent of group hover | adopt | | interaction |
| o06-06-83 | Launchers have normal and hover states; pressed is optional | adopt | | interaction |
| o06-06-84 | Windows scrollbars are themed, never classic style | adapt | Scrollbars use the system's own scrollbar styling; never a flat unstyled default | interaction, accessibility |
| o06-06-85 | Custom scrollbars are not required | adopt | | interaction |
| o06-06-86 | A custom scrollbar track is about 17 px wide | adapt | A scrollbar width token | spacing |
| o06-06-87 | The track colour differs from the canvas | adopt | | surface |
| o06-06-88 | The track sides have a visible border | adapt | A 1 px border token | shape |
| o06-06-89 | The track has a gradient that looks like a depression | adapt | A flat sunken surface token | surface |
| o06-06-90 | The thumb has a bevelled gradient | adapt | A flat fill | surface |
| o06-06-91 | The thumb is about 15 px wide | adapt | A thumb width token | spacing |
| o06-06-92 | The thumb shows four centred lines when more than 12 px tall | adapt | Optional grip lines; none required | interaction |
| o06-06-93 | The thumb has normal, hover and pressed states | adopt | | interaction |
| o06-06-94 | Scrollbar arrows look flat when the pointer is not over the scrollbar | adopt | | interaction |
| o06-06-95 | Arrows look like buttons when the pointer is over the track or thumb | adopt | | interaction |
| o06-06-96 | Scrollbar arrows have four states: normal, track hover, button hover, pressed | adopt | | interaction |
| o06-06-97 | A custom status bar is not required | adopt | | app-shell |
| o06-06-98 | The status bar has a bevelled gradient | adapt | A flat surface token | surface |
| o06-06-99 | A status bar with notifications and view controls has two sides: notifications left, view controls right | adopt | | app-shell, layout |
| o06-06-100 | The two sides are visually distinct | adopt | A divider or different surface between them | divider, surface |
| o06-06-101 | The status bar is no taller than about 23 px at 96 dpi | adapt | A status-bar height token | spacing, app-shell |
| o06-06-102 | One row only of notifications and view controls | adopt | | app-shell |
| o06-06-103 | Status bar text is vertically centred | adopt | | typography |

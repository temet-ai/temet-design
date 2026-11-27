---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Desktop Integration
document: gnome-3-0
chapters:
  - Desktop Integration
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 4
read: in full
---

# Desktop Integration (GNOME HIG 3.0)

## What it covers
How an application fits into the GNOME desktop: an entry in the Applications menu, registering document types in the MIME database, and use of the status notification area; no launchers on the desktop. The chapter index lists four sections: 2.1 Placing Entries in the Applications Menu, 2.2 GConf Keys, 2.3 Mapping Document Types to Applications, 2.4 Using the Status Notification Area. The slice has pages for 2.1, 2.3 and 2.4 and the chapter intro; the page for 2.2 GConf Keys was not in the slice, so it is not read.

## Principles
- The Applications menu is the primary way users discover and run applications.
- The desktop belongs to the user; do not put launchers or icons on it at install.
- The notification area becomes less useful the more icons are permanently shown.

## Rules and values
### Desktop Integration (chapter introduction)
- Place an entry for the application in the Applications menu.
- If the application opens and saves files, place entries for those file types in the application database and the document type (MIME) database so the file manager and other applications can launch it.
- Do not add launchers or other icons to the desktop at install. The desktop is reserved for icons the user asks for or adds.

### Placing Entries in the Applications Menu
- Figure 2-1: The Applications menu (on the top panel by default; categories such as Accessories and Games).
- Entries are installed with a .desktop file; the category comes from the keywords in that file.
- Assign the application to only one category on the Applications menu.
- For suites that wrap sub-applications into one window (Evolution, OpenOffice.org), add a menu item for each sub-application (Evolution mail, calendar and tasklist each get one).

#### 2.1.1. Menu Item Names
##### 2.1.1.1. Include a functional description in the menu name
- Include a description of functionality as well as the proper name; it helps novices and users of systems with many applications. (User testing at MIT's Athena found users could not find "Nautilus" as the file manager.)
- Example 2-1: Epiphany becomes Epiphany Web Browser.

##### 2.1.1.2. Only put useful information in the menu name
- Do not include "GNOME", "X Window System", "GTK+" or other platform details.
- Example 2-2: GNOME Image Viewer becomes Image Viewer; GTK Blog Editor becomes Blog Editor.
- Do not include technical details the user does not need or can infer. Avoid technical jargon unless the audience is technical only. Where a client and a server are both listed, drop the word "Client" from the client's name.
- Example 2-3: Gnome Batalla Naval Client becomes Batalla Naval; Gnome Batalla Naval Server becomes Batalla Naval Multiplayer Server; Gnome VideoLAN Client becomes VideoLAN Movie Player.
- Imagine the words users look for (a user wanting to play a movie will not look for "Client"; one who wants to transmit movies may look for "Server"). Do not think of the menu as an ontology.

##### 2.1.1.3. Menu name formats
- If the proper name is already descriptive, use "Application Name" (Example 2-4: Dictionary, Search Tool).
- If there is a succinct functional description, use "ApplicationName FunctionalDescription" (Example 2-5):

| Application | Menu item name |
|---|---|
| The GIMP | GIMP Image Editor |
| Evolution email sub-application | Evolution Email |
| AbiWord | AbiWord Word Processor |
| Galeon | Galeon Web Browser |
| Gramps | Gramps Genealogy |
| AisleRiot | AisleRiot Solitaire |

- If there is no suitable functional description (a few applications, particularly games, but many games do have one), use the Application Name (Example 2-6: Bomber Maze).

#### 2.1.2. Menu Item Tooltips
- Provide a tooltip for each Applications menu item you add.
- Phrase the tooltip as an imperative verb ("design", "write", "check").
- Describe the most important tasks users can do with the application.
- Tooltips are not verbose, but longer and more descriptive than the item's name.
- Example 2-7: Character Map: "Insert special characters into documents"; Memprof: "Check your applications for memory leaks"; Same Gnome: "Arrange long chains of similarly-colored balls to eliminate them"; Gnome Batalla Naval Client: "Find and sink enemy ships in this networked version of Battleship".

### GConf Keys
- Section 2.2 of this chapter is read and noted in [gnome-3-0-back-matter.md](gnome-3-0-back-matter.md), under GConf Keys.

### Mapping Document Types to Applications
- The MIME database lets users choose their preferred application per document type; file managers and mail applications use it to pick an application.
- Users must be able to double-click documents (files, email messages) and have them open in their favourite application.
- The application should associate itself at install time with all document types it can handle (technical details in the GnomeVFS API reference).

### Using the Status Notification Area
- Use it for non-critical events (new mail, a chat buddy signing on) and for the status of active system processes (a printing document, a charging battery).
- The area stops being useful when more than about four icons are always present; prefer icons that appear only temporarily in response to events.

#### 2.4.1. Notification Area or Panel Applet?
- Write an applet instead if: clicking the icon does anything other than open a window directly associated with the icon (a mail folder for new mail, a print queue for a printer icon); or the icon's context menu has icon-specific options other than that; or the application would ever show more than one notification icon at once.

#### 2.4.2. Icon Appearance
- Use table perspective for icons representing physical devices, light source above and to the left (a printer icon during printing).
- Use shelf perspective, with overhead lighting, for all other icons (an envelope for new mail). (See Section 9.1.1 Perspective.)
- For monitors or progress bars that change over time (a battery charge monitor), clearly delimit the border of the area.
- Only core GNOME programs may perpetually display an icon in the status area.
- Non-core programs where a perpetual icon is useful must default to not showing it; the user may enable it as a preference.

#### 2.4.3. Animation
- Icons should not usually appear animated. They may change to show a change of state, but not when the change is regular and rapid: a battery indicator changes slowly, so an icon is appropriate; a load meter always changes, so it should use a flat image.
- Any icon may blink to indicate an error in deference to showing an alert (a printing icon may blink for a paper jam, not for a printer on fire; that needs an alert).
- Do not rely on blinking or animation to alert the user to a particular event.

#### 2.4.4. Interaction
- Double-click or Space (when the icon has focus) performs the default action, normally opening a window with relevant data (printer queue; inbox for incoming email; the message for an incoming message).
- Right-click or Shift+F10 shows a menu with at least the default action.
- If the icon's properties can be changed, its menu has a Properties item, and Alt+Enter shows the property panel.
- Icons obey normal tooltip conventions.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-02-01 | Provide an entry for the application in the Applications menu (the primary way to discover and run it). | leave | outside the desktop-only scope: installing a .desktop file in the operating system's application menu is operating-system plumbing; a web page has no launcher entry. | - |
| g30-02-02 | Register the application's file types in the MIME database. | leave | outside the desktop-only scope: file associations and the MIME database are operating-system plumbing. | - |
| g30-02-03 | Do not add launchers or icons to the user's desktop at install. | leave | outside the desktop-only scope: installation behaviour is operating-system plumbing. | - |
| g30-02-04 | Assign the application to only one Applications menu category. | leave | outside the desktop-only scope: Applications menu categories come from .desktop keywords. | - |
| g30-02-05 | Give each sub-application of a suite its own menu item. | adapt | Each sub-application gets its own nav item in the nav bar. | nav-bar, nav-item |
| g30-02-06 | Menu item names include a functional description with the proper name ("Epiphany Web Browser"). | adapt | Product and section names in the nav bar and title carry a plain description of the function. | writing, nav-item, page-header |
| g30-02-07 | Leave platform details ("GNOME", "GTK+") out of names. | adopt | | writing |
| g30-02-08 | Leave out technical details and jargon the user does not need (drop "Client"); use the words users will look for. | adopt | | writing |
| g30-02-09 | Name formats: "Application Name" when already descriptive; "ApplicationName FunctionalDescription" when a short description exists; plain name when none fits. | adopt | | writing, nav-item |
| g30-02-10 | Give every launcher item a tooltip phrased as an imperative verb naming the main task, longer than the name but not verbose. | adapt | Tooltip on nav items and icon-only buttons: imperative verb, longer than the label, short. | tooltip, writing |
| g30-02-11 | Associate the application with all document types it can handle at install, so double-click opens it. | leave | outside the desktop-only scope: file associations are operating-system plumbing. | - |
| g30-02-12 | Use the notification area for non-critical events and process status. | adapt | Non-critical events and process status appear as a status label or count in the top bar, not as an interrupting message. | top-bar, status-label |
| g30-02-13 | Show no more than about four permanent notification icons; prefer icons that appear only on events. | adapt | At most about four always-visible indicators in the top bar; others appear on events. | top-bar |
| g30-02-14 | Write an applet, not a notification icon, when the icon does more than open its associated window, has other context-menu options, or needs several icons. | leave | outside the desktop-only scope: the panel applet and notification area are operating-system shell mechanisms. | - |
| g30-02-15 | Table perspective with light above left for icons of physical devices; shelf perspective with overhead light for other icons. | leave | outside the desktop-only scope: a fixed perspective for icons is a drawing convention of the old icon set; this system's icons are flat and drawn in one style. | - |
| g30-02-16 | Clearly delimit the border of a monitor or progress indicator that changes over time. | adopt | A track or outline shows the full extent of a meter or progress bar. | progress, icons |
| g30-02-17 | Only core programs may perpetually show an icon; others default off and let the user turn it on. | adapt | Optional always-visible indicators default to off and are enabled in settings. | top-bar |
| g30-02-18 | Do not animate icons that change often; change them only for slow state changes; use a flat image for fast-changing values. | adapt | Indicators change state without motion; no looping animation on a status indicator. | motion, status-label |
| g30-02-19 | An icon may blink to show an error instead of an alert, but never rely on blinking or animation to alert the user. | adapt | No blinking; an error shows as a status label with icon, word and colour. | status-label, accessibility, motion |
| g30-02-20 | Double-click or Space performs the icon's default action (open the related window). | adapt | Click or Enter and Space on a status indicator open the related view. | interaction, status-label |
| g30-02-21 | Right-click or Shift+F10 shows a menu with at least the default action. | adopt | | menu, interaction |
| g30-02-22 | If properties can change, add a Properties menu item and open the property panel on Alt+Enter. | adapt | A Properties item in the menu; the shortcut avoids browser-reserved keys. | menu, panel |
| g30-02-23 | Icons obey normal tooltip conventions. | adopt | | tooltip |

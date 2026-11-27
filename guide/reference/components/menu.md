---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: menu
title: Menu
sources:
  apple:
    - title: Menus
      url: https://developer.apple.com/design/human-interface-guidelines/menus
    - title: Context menus
      url: https://developer.apple.com/design/human-interface-guidelines/context-menus
    - title: Pull-down buttons
      url: https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons
    - title: Edit menus
      url: https://developer.apple.com/design/human-interface-guidelines/edit-menus
    - title: The menu bar
      url: https://developer.apple.com/design/human-interface-guidelines/the-menu-bar
  material:
    - title: Menus – Overview
      url: https://m3.material.io/components/menus/overview
    - title: Menus – Specs
      url: https://m3.material.io/components/menus/specs
    - title: Menus – Guidelines
      url: https://m3.material.io/components/menus/guidelines
    - title: Menus – Accessibility
      url: https://m3.material.io/components/menus/accessibility
    - title: Menu tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-menu.scss
    - title: Standard menu button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-standard-menu-button.scss
    - title: Filled menu button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-menu-button.scss
    - title: Outlined menu button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-menu-button.scss
    - title: List tokens (menu items)
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-list.scss
---

# Menu: reference notes

In this system a menu is a short list of actions, or of states to switch, that opens from a trigger and closes after one choice. The guide's `menu` page covers four kinds that Apple documents separately: the menu in general (labels, icons, order, submenus, toggled items), the pull-down button (a button whose menu holds actions tied to the button), the context menu (opened by a secondary click on an item) and the menu bar (the app's top-level menus, with their standard order). The edit menu page is read for what it adds to context menus. Apple's pop-up button (a menu that picks one value) is the guide's `select` page: see `select.md`. Material has one Menus page; its "exposed dropdown menu" is the select, and its menu button tokens describe the trigger.

Facts about this system today, from `pages_components.py` (the `menu` page, `_mi` and `_menu` helpers) and `tokens-components.css` (`.c-menu`, `.c-mi`, `.c-sep`): the container is a `--surface` box with a 1 px `--rule` border, a `--cut-m` corner and `--depth-raised`; an item is `--size-menu-item` (32 px) high with 8 px side padding, a `--cut-s` corner and a `--sunken` fill on hover and focus; the shortcut is `<kbd>` in 12 px IBM Plex Mono at the end of the row; a danger item is `--danger`; a choice item carries a 16 px check in `--accent`; the minimum width is `--size-menu-min` (200 px). The menu opens below the trigger, 4 px away, left edges aligned, with a 180 ms fade. Gaps today: no ellipsis rule, no type-ahead, no submenu, no disabled item, no mixed state, no context-menu rules, no menu bar.

## Apple

### Usage
- A menu reveals its options when people interact with it: "a space-efficient way to present commands in your app or game". Each menu item is a command, option or state that affects the current selection or context.
- Menus are ubiquitous; people expect them to behave in familiar ways, whether system or custom. The labelling and organising guidance applies to all types of menu.
- Related components with menus: a pop-up button or pull-down button reveals a menu of options tied to its action; a context menu gives access to a small number of frequent actions for the current view or task; in macOS and iPadOS the menu bar menus hold all the commands the app can perform.
- Pull-down button: "displays a menu of items or actions that directly relate to the button's purpose". After people choose an item the menu closes and the app performs the action. Examples: an Add button listing what can be added; a Sort button listing attributes; a Back button listing places to revisit.
- Pull-down versus pop-up: for "mutually exclusive choices that aren't commands" use a pop-up button (the select).
- Context menu: access to functionality "directly related to an item, without cluttering the interface". It is hidden by default, so people may not know it is there. Opened by choosing a view or selecting content, then a secondary click (Control-click or secondary click on a trackpad in macOS).
- Edit menu: lets people change selected content (text, images, files, objects such as contact cards or map locations) and offers related commands like Copy, Select, Translate and Look Up.
- Menu bar: "the top-level menus in your app or game", on a Mac or iPad; people rely on it to learn what an app does and find commands.

### Anatomy
- Menu item: a label, optionally a symbol (icon), optionally the keyboard command.
- Separator: a horizontal line or short gap between groups of items.
- Submenu indicator: a symbol "like a chevron" after the label of an item that reveals a submenu.
- Checkmark on the leading edge of an item that is in effect (toggled item).
- Menu title: rare; pull-down and context menus show one only when it adds meaning.
- Menu bar order: *YourAppName*, File, Edit, Format, View, app-specific menus, Window, Help; on macOS also the Apple menu at the leading end and menu bar extras at the trailing end.

### Variants and styles
- Pull-down menu (from a button), pop-up menu (selection; see `select.md`), context menu (secondary click), edit menu, menu bar menu, submenu, in-game menu.
- iOS and iPadOS layouts: small (row of four symbol-only items above the list), medium (row of three symbol-plus-label items above the list), large (all items in a list, the default). visionOS offers small and large.
- Dynamic menu item: an item that changes behaviour when a modifier key (Control, Option, Shift, Command) is held, for example Minimize becoming Minimize All with Option.

### States
- Unavailable item: "often appears dimmed and doesn't respond to interactions". If all items are unavailable the menu itself stays available so people can open it and learn what it contains.
- Toggled: a checkmark (attribute in effect), or a changeable label (Show Map / Hide Map).
- Destructive: red text on actions identified as potentially destructive (pull-down and context menus).
- Submenu item stays available even when all its nested items are unavailable.

### Behaviour
- Choosing an item closes the menu and performs the action; no confirmation, so undo and redo recover (edit menus).
- Pull-down: when a destructive item is chosen, the system shows an action sheet (iOS) or popover (iPadOS) to confirm or cancel, because it appears away from the menu and needs deliberate dismissal.
- Context menu: people read from the part nearest where the pointer or finger revealed it; the menu may open above or below the content, so reverse the item order to match the position. In macOS the menu bar's items include all commands in context menus.
- Edit menu: iOS shows a compact horizontal list with a chevron to expand to a context menu; iPadOS uses the compact style for touch and a context menu for keyboard or pointer; macOS uses a context menu plus the Edit menu in the menu bar; visionOS uses pinch and hold. Default position is above or below the selection; its pointer shape cannot change.
- Dynamic items are hidden by default and need a modifier key held while opening and choosing.
- Menu bar: macOS sets a menu's width to hold the widest item, including dynamic items; when space is tight the system shrinks the spacing between menu titles and may truncate them; the bar hides in full-screen until the pointer reaches the top.
- Keyboard: the page gives no arrow-key, Return or Escape rules; it says to support the standard shortcuts for standard items (Copy, Cut, Paste, Save, Print) and to define custom ones only when necessary (see "Standard keyboard shortcuts" in the Keyboards page, not part of these sources).

### Best practices
Labels
- **Write a label that clearly and succinctly describes each item.** An action item uses a verb or verb phrase (View, Close, Select). Let the app's communication style guide the tone.
- **Use title-style capitalisation** (capitalise every word except articles, coordinating conjunctions and short prepositions; capitalise the last word). This system uses sentence case: the writing page owns it.
- **Remove articles (a, an, the) from labels to save space.** "View Settings", not "View the Settings".
- **Show people when an item is unavailable** (dimmed, not responding); keep the menu itself available even if all items are unavailable.
- **Append an ellipsis (…) when the action needs more information before it can complete**, typically in another view.
- In an app a menu item can display its keyboard command; in a game it rarely does.

Icons
- **Represent common actions consistently** with standard icons (Share, Print, Search).
- **Use item icons sparingly and with purpose:** highlight the most common actions and key features, file system locations, connected devices, visual concepts like rotating or flipping, and user-generated content such as folders and documents. Do not show an icon if none clearly represents the item (the page's example: days of the week each with an unrelated symbol is wrong; the same menu with no symbols is right).
- **Apply a uniform treatment across items in the same group:** icons for all items in a group, or none.
- Pull-down: include an icon when it provides value; Apple's wording places it after the label ("display an icon or image after its label"), and recommends SF Symbols so symbols align with text at every scale.

Organisation
- **List important or frequently used items first**; people scan from the top.
- **Group logically related items, and separate groups with a separator.**
- **Keep all logically related commands in the same group even if they differ in importance** (Paste and Match Style stays beside Copy, Cut and Paste).
- **Be mindful of menu length.** If too long, divide into separate menus, or use a submenu (for example difficulty levels under a New Game item). Exception: user-defined or dynamically generated content (History, Bookmarks): a long menu is fine and scrolling is acceptable.
- Pull-down: **balance length with ease of use.** Listing a minimum of three items makes the interaction feel worthwhile; with one or two, use buttons for actions and toggles or switches for selections. Too many items slow people down.
- Pull-down: **avoid putting all of a view's actions in one pull-down button**; primary actions stay discoverable.
- Pull-down: **use a pull-down for commands or items directly related to the button's action**, clarifying the button's target or customising its behaviour without extra buttons.
- Pull-down: **display a succinct menu title only if it adds meaning**; content plus descriptive items usually suffices.

Submenus
- **Use submenus sparingly**: each adds complexity and hides its items. Consider one when a term appears in more than two items in the same group (Sort by Date, Sort by Score, Sort by Time becomes Sort by with Date, Score, Time). Use the repeated term in the item label so people can predict the contents.
- **Limit depth and length**: restrict to a single level; if a submenu holds more than about five items, consider a new menu.
- **Keep a submenu item available even when its nested items are unavailable.**
- **Prefer a submenu to indenting items**; indentation is inconsistent with the system and does not express relationships clearly.

Toggled items
- **Consider a changeable label that describes the current state** (Show Map becomes Hide Map).
- **Add a verb if a changeable label is unclear** (HDR On / HDR Off becomes Turn HDR On / Turn HDR Off).
- **If necessary show both items** (Take Account Online and Take Account Offline), with only the applicable one available.
- **Consider a checkmark for an attribute currently in effect**; checkmarks are easy to scan (Format > Font).
- **Consider an item that removes several toggled attributes at once** (Plain).

Context menus
- **Prioritise relevance**: not advanced or rarely used items; the Mail example lists reply and move but not editing message content, managing mailboxes or filtering.
- **Aim for a small number of items**; a long one is hard to scan and scroll.
- **Support context menus consistently throughout the app**, or people will think something is broken.
- **Always make context menu items available in the main interface too** (toolbar; in macOS the menu bar lists every command).
- **Keep submenus to one level**, with an intuitive title that predicts the contents.
- **Hide unavailable items, do not dim them** (a context menu shows only actions relevant to the selected content). macOS exception: Cut, Copy and Paste may appear unavailable.
- **Put the most frequent items where people meet them first**, reversing the order if the menu opens above the content.
- **Show keyboard shortcuts in the main menus, not in context menus**: a context menu is already a shortcut to task-specific commands.
- **Use separators; in general no more than about three groups.**
- **iOS, iPadOS, visionOS: warn about destructive items**: list them last and mark them destructive (red text).
- **Include a title only if it clarifies the menu's effect** (for example the number of selected messages).
- **Use familiar icons** for Copy, Share, Delete, the same as the system everywhere.
- A context menu seldom has a title; every item needs a short label that clearly describes what it does.

Pull-down destructive items
- **Show destructive items in red and ask for confirmation** (action sheet or popover).

Edit menu
- **Prefer the system-provided edit menu**; a custom one with the same commands is redundant.
- **Reveal it with the system-defined interactions** (touch and hold, pinch and hold, secondary click); do not invent a custom one.
- **Offer commands relevant to the current context, removing or dimming those that do not apply** (nothing selected: no Copy or Cut; nothing to paste: no Paste).
- **List custom commands near relevant system ones**, after the system commands in the same section; avoid too many custom commands.
- **Let people select and copy noneditable text** (image captions, status text), but not control labels.
- **Support undo and redo** since no confirmation is asked.
- **Avoid other controls that duplicate edit menu items.**
- **Differentiate deletion commands when necessary**: Delete behaves like the Delete key; Cut copies to the pasteboard first.
- **Short verb labels for custom commands.**
- iOS and iPadOS: make the menu work in both the compact and vertical styles; adjust its position if it covers important content.

Menu bar
- **Support the default system-defined menus and their ordering.**
- **Always show the same set of items**; disable an item rather than hide it.
- **Represent actions with familiar icons.**
- **Support the keyboard shortcuts defined for the standard items you include**; define custom shortcuts only when necessary.
- **Prefer short, one-word menu titles**; two or more words use title-style capitalisation.
- **Provide app-specific menus for custom commands**, even when commands exist elsewhere: it makes them findable, lets you assign shortcuts and makes them reachable with Full Keyboard Access. Excluding even rare commands makes them hard to find.
- **Reflect the app's hierarchy in app-specific menus** (Mail: Mailbox, Message, Format: mailboxes contain messages, messages contain formatting).
- **List app-specific menus from most to least general or commonly used.**
- **Provide a View menu even if the app supports only some view functions** (an app with only full-screen mode has a View menu with Enter/Exit Full Screen). Each show/hide item title reflects the current state.
- **Provide a Window menu even if the app has one window**, including Minimize and Zoom for Full Keyboard Access; consider items for showing and hiding panels.
- **Determine whether Find items belong in Edit or elsewhere** (File, if the app searches for files or objects).
- Dynamic items: **avoid making one the only way to do a task; use them mainly in menu bar menus (not context or Dock menus); require only one modifier key.**
- iPadOS: ensure every function is reachable through the UI because the menu bar is often hidden; reserve App name > Settings for the app's page in iPadOS Settings; consider each tab as a View menu item with key bindings; consider more submenus because rows are taller.
- macOS menu bar extras: **use a symbol; display a menu, not a popover, on click (unless too complex); let people decide whether the extra appears (consider offering it during setup); do not rely on it being present (the system hides extras); consider also a Dock menu** (Control-click on the Dock icon), which is always available while the app runs.

In-game menus
- Let players navigate with the platform's default interaction; keep menus easy to open and read on every platform (tap targets, sizes). iOS and iPadOS menus keep to the above rules; visionOS: display menus near the content they control, prefer the subtle breakthrough effect.

### Do and don't
- Do list important items first, group related items with a separator, keep related commands together; don't scatter them by importance.
- Do give all items in a group an icon or none (the days-of-the-week pair on the Menus page: unrelated symbols are wrong, no symbols is right; a two-group menu with no icons in one group and icons in the other is shown as the correct case).
- Do use a submenu when a term repeats in more than two items; don't indent items.
- Do hide unavailable items in a context menu; do dim them in a regular menu.
- Do keep a menu bar item visible and disabled; don't hide it.
- Don't make a dynamic item the only route.
- Don't put all of a view's actions in one pull-down.
- Don't show shortcuts in a context menu.
- Don't provide both a context menu and an edit menu for one item (iOS and iPadOS).

### Measurements
- Submenu: restrict to one level; consider a new menu above about five items.
- Context menu: about three groups at most.
- Pull-down: at least three items.
- Menu bar height 24 pt; app name in About: 16 characters or fewer; one modifier key for dynamic items.
- No pixel sizes for item height, width, padding or corner are given on these pages.

### Accessibility
- Show people when an item is unavailable instead of removing it (regular menus); keep the menu available.
- Menu bar commands are reachable with Full Keyboard Access, which is a reason to list every command there, including infrequent ones.
- Dynamic items are not the only route (they need a modifier key and a hardware keyboard).
- Pull-down destructive items need a deliberate confirmation.
- Symbol-only items (iOS small layout) need a recognisable symbol; otherwise label them.

### macOS
- A context menu is also called a *contextual* menu.
- Menu bar: the Apple menu is always first at the leading end and cannot be modified; menu bar extras are at the trailing end; the bar shrinks title spacing and may truncate under pressure; it hides in full-screen.
- **App menu** items in order: About *YourAppName* (alone in its group, short name of 16 characters or fewer, no version number), Settings… (app-level settings only; document settings go in File), optional app-specific items (after Settings, same group), Services, Hide *YourAppName*, Hide Others, Show All, Quit *YourAppName* (Option changes it to Quit and Keep Windows). The menu bar shows the app name in bold.
- **File menu** (rename or drop if the app handles no files), in order: New *Item*, Open (ellipsis if it needs a separate interface), Open Recent (submenu, document names not paths, most recent first, Clear Menu), Close (Option: Close All; tab-based windows use Close Tab, Option: Close Other Tabs; consider Close Window), Close File, Save (autosave periodically; prompt a name and location for a new document; prefer a pop-up for formats in the Save sheet), Save All, Duplicate (Option: Save As; prefer it to Save As, Export, Copy To, Save To), Rename…, Move To…, Export As…, Revert To, Page Setup…, Print….
- **Edit menu**, in order: Undo, Redo (name the target: "Undo Typing", "Undo Paste and Match Style"), Cut, Copy, Paste, Paste and Match Style, Delete (not Erase or Clear; equals the Delete key), Select All, Find (submenu), Spelling and Grammar, Substitutions, Transformations, Speech, Start Dictation and Emoji & Symbols (added by the system at the bottom).
- **Format menu**: Font (submenu), Text (submenu). Leave out if the app has no formatted text.
- **View menu**, in order: Show/Hide Tab Bar, Show All Tabs/Exit Tab Overview, Show/Hide Toolbar, Customize Toolbar, Show/Hide Sidebar, Enter/Exit Full Screen. It customises window appearance; it does not manage windows.
- **App-specific menus** sit between View and Window (Safari: History, Bookmarks).
- **Window menu**, in order: Minimize (Option: Minimize All), Zoom (Option: Zoom All; not for full screen), Show Previous Tab, Show Next Tab, Move Tab to New Window, Merge All Windows, Enter/Exit Full Screen (only if the app has no View menu), Bring All to Front (Option: Arrange in Front), then the open windows in alphabetical order (no panels or modal views).
- **Help menu** (trailing end): Send *YourAppName* Feedback to Apple, *YourAppName* Help, additional items after a separator; keep the count small, or link from the help content.
- Standard keyboard shortcuts for standard items are expected (Copy, Cut, Paste, Save, Print): see the Keyboards page of the HIG.

### Other platforms
- iOS, iPadOS: three layouts (small, medium, large); iPadOS adds a menu bar similar to macOS (hidden until revealed, centred, no menu bar extras); a More pull-down button with an ellipsis icon offers items that do not need prominent positions, at a cost to discoverability.
- visionOS: small and large layouts, display a menu near the content it controls, breakthrough effect (subtle, prominent, none); a context menu should not be taller than its window and can replace a panel or inspector.
- watchOS, tvOS: no additional menu guidance (context menus and pull-down buttons not supported in watchOS; pull-down not supported in tvOS).

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Menus (https://developer.apple.com/design/human-interface-guidelines/menus)

*Labels*

- **For each menu item, write a label that clearly and succinctly describes it.** In general, label a menu item that initiates an action using a verb or verb phrase that describes the action, such as View, Close, or Select. For guidance labeling menu items that show and hide something in the interface or show the currently selected state of something, see Toggled items. As with all the copy you write, let your app’s or game’s communication style guide the tone of the menu-item labels you create.
- **To be consistent with platform experiences, use title-style capitalization.** Although a game might have a different writing style, generally prefer using title-style capitalization, which capitalizes every word except articles, coordinating conjunctions, and short prepositions, and capitalizes the last word in the label, regardless of the part of speech. For complete guidance on this style of capitalization in English, see title-style capitalization.
- **Remove articles like *a*, *an*, and *the* from menu-item labels to save space.** In English, articles always lengthen labels, but rarely enhance understanding. For example, changing a menu-item label from  View Settings to View the Settings doesn’t provide additional clarification.
- **Show people when a menu item is unavailable.** An unavailable menu item often appears dimmed and doesn’t respond to interactions. If all of a menu’s items are unavailable, the menu itself needs to remain available so people can open it and learn about the commands it contains.
- **Append an ellipsis to a menu item’s label when the action requires more information before it can complete.** The ellipsis character (…) signals that people need to input information or make additional choices, typically within another view.

*Icons*

- **Represent common actions consistently.** The system provides standard icons to represent common actions like Share, Print, and Search. Using standard icons makes your app easier to use and more familiar. For a list of icons that represent common actions, see Standard icons.
- **Use menu item icons sparingly and with purpose.** Icons allow people to find menu items more quickly, and help clarify what selecting an item does. Use an icon to highlight the most common actions and key features of your app, file system locations, connected devices, visual concepts like rotating or flipping an image, and user-generated content like folders and documents. Don’t display an icon if you can’t find one that clearly represents the menu item.
- **Apply a uniform visual treatment across menu items in the same group.** For visual consistency and balance, provide icons for all menu items in a group, or none of them.

*Organization*

- **Prefer listing important or frequently used menu items first.** People tend to start scanning a menu from the top, so listing high-priority items first often means that people can find what they want without reading the entire menu.
- **Consider grouping logically related items.** For example, grouping editing commands like Copy, Cut, and Paste or camera commands like Look Up, Look Down, and Look Left can help people remember where to find them. To help people visually distinguish such groups, use a separator. Depending on the platform and type of menu, a *separator* appears between groups of items as a horizontal line or a short gap in the menu’s background appearance.
- **Prefer keeping all logically related commands in the same group, even if the commands don’t all have the same importance.** For example, people generally use Paste and Match Style much less often than they use Paste, but they expect to find both commands in the same group that contains more frequently used editing commands like Copy and Cut.
- **Be mindful of menu length.** People need more time and attention to read a long menu, which means they may miss the command they want. If a menu is too long, consider dividing it into separate menus. Alternatively, you might be able to use a submenu to shorten the list, such as listing difficulty levels in a submenu of a New Game menu item. The exception is when a menu contains user-defined or dynamically generated content, like the History and Bookmarks menus in Safari. People expect such a menu to accommodate all the items they add to it, so a long menu is fine, and scrolling is acceptable.

*Submenus*

- **Use submenus sparingly.** Each submenu adds complexity to the interface and hides the items it contains. You might consider creating a submenu when a term appears in more than two menu items in the same group. For example, instead of offering separate menu items for Sort by Date, Sort by Score, and Sort by Time, a game could present a menu item that uses a submenu to list the sorting options Date, Score, and Time. It generally works well to use the repeated term — in this case, *Sort by* — in the menu item’s label to help people predict the contents of the submenu.
- **Limit the depth and length of submenus.** It can be difficult for people to reveal multiple levels of hierarchical submenus, so it’s generally best to restrict them to a single level. Also, if a submenu contains more than about five items, consider creating a new menu.
- **Make sure a submenu remains available even when its nested menu items are unavailable.** A submenu item — like all menu items — needs to let people open it and learn about the commands it contains.
- **Prefer using a submenu to indenting menu items.** Using indentation is inconsistent with the system and doesn’t clearly express the relationships between the menu items.

*Toggled items*

- **Consider using a changeable label that describes an item’s current state.** For example, instead of listing two menu items like Show Map and Hide Map, you could include one menu item whose label changes from Show Map to Hide Map, depending on whether the map is visible.
- **Include a verb if a changeable label isn’t clear enough.** For example, people might not know whether the changeable labels HDR On and HDR Off describe actions or states. If you needed to clarify that these items represent actions, you could add verbs to the labels, like Turn HDR On and Turn HDR Off.
- **If necessary, display both menu items instead of one toggled item.** Sometimes, it helps people to view both actions or states at the same time. For example, a game could list both Take Account Online and Take Account Offline items, so when someone’s account is online, only the Take Account Offline menu item appears available.
- **Consider using a checkmark to show that an attribute is currently in effect.** It’s easy for people to scan for checkmarks in a list of attributes to find the ones that are selected. For example, in the standard Format > Font menu, checkmarks can make it easy for people notice the styles that apply to selected text.
- **Consider offering a menu item that makes it easy to remove multiple toggled attributes.** For example, if you let people apply several styles to selected text, it can work well to provide a menu item — such as Plain — that removes all applied formatting attributes at one time.

*In-game menus*

- **Let players navigate in-game menus using the platform’s default interaction method.** People expect to use the same interactions to navigate your menus as they use for navigating other menus on the device. For example, players expect to navigate your game menus using touch in iOS and iPadOS, and direct and indirect gestures in visionOS.
- **Make sure your menus remain easy to open and read on all platforms you support.** Each platform defines specific sizes that work best for fonts and interaction targets. Sometimes, scaling your game content to display on a different screen — especially a mobile device screen — can make in-game menus too small for people to read or interact with. If this happens, modify the size of the tap targets and consider alternative ways to communicate the menu’s content. For guidance, see Typography and Touch controls.

#### Context menus (https://developer.apple.com/design/human-interface-guidelines/context-menus)

*Best practices*

- **Prioritize relevancy when choosing items to include in a context menu.** A context menu isn’t for providing advanced or rarely used items; instead, it helps people quickly access the commands they’re most likely to need in their current context. For example, the context menu for a Mail message in the Inbox includes commands for replying and moving the message, but not commands for editing message content, managing mailboxes, or filtering messages.
- **Aim for a small number of menu items.** A context menu that’s too long can be difficult to scan and scroll.
- **Support context menus consistently throughout your app.** If you provide context menus for items in some places but not in others, people won’t know where they can use the feature and may think there’s a problem.
- **Always make context menu items available in the main interface, too.** For example, in Mail in iOS and iPadOS, the context menu items that are available for a message in the Inbox are also available in the toolbar of the message view. In macOS, an app’s menu bar menus list all the app’s commands, including those in various context menus.
- **If you need to use submenus to manage a menu’s complexity, keep them to one level.** A submenu is a menu item that reveals a secondary menu of logically related commands. Although submenus can shorten a context menu and clarify its commands, more than one level of submenu complicates the experience and can be difficult for people to navigate. If you need to include a submenu, give it an intuitive title that helps people predict its contents without opening it. For guidance, see Submenus.
- **Hide unavailable menu items, don’t dim them.** Unlike a regular menu, which helps people discover actions they can perform even when the action isn’t available, a context menu displays only the actions that are relevant to the currently selected view or content. In macOS, the exceptions are the Cut, Copy, and Paste menu items, which may appear unavailable if they don’t apply to the current context.
- **Aim to place the most frequently used menu items where people are likely to encounter them first.** When a context menu opens, people often read it starting from the part that’s closest to where their finger or pointer revealed it. Depending on the location of the selected content, a context menu might open above or below it, so you might also need to reverse the order of items to match the position of the menu.
- **Show keyboard shortcuts in your app’s main menus, not in context menus.** Context menus already provide a shortcut to task-specific commands, so it’s redundant to display keyboard shortcuts too.
- **Follow best practices for using separators.** As with other types of menus, you can use separators to group items in a context menu and help people scan the menu more quickly. In general, you don’t want more than about three groups in a context menu. For guidance, see Menus.
- **In iOS, iPadOS, and visionOS, warn people about context menu items that can destroy data.** If you need to include potentially destructive items in your context menu — such as Delete or Remove — list them at the end of the menu and identify them as destructive (for developer guidance, see destructive). The system can display a destructive menu item using a red text color.

*Content*

- **Include a title in a context menu only if doing so clarifies the menu’s effect.** For example, when people select multiple Mail messages and tap the Mark toolbar button in iOS and iPadOS, the resulting context menu displays a title that states the number of selected messages, reminding people that the command they choose affects all the messages they selected.
- **Represent menu item actions with familiar icons.** Icons help people recognize common actions throughout your app. Use the same icons as the system to represent actions such as Copy, Share, and Delete, wherever they appear. For a list of icons that represent common actions, see Standard icons. For additional guidance, see Menus.

#### Pull-down buttons (https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons)

*Best practices*

- **Use a pull-down button to present commands or items that are directly related to the button’s action.** The menu lets you help people clarify the button’s target or customize its behavior without requiring additional buttons in your interface. For example:
- **Avoid putting all of a view’s actions in one pull-down button.** A view’s primary actions need to be easily discoverable, so you don’t want to hide them in a pull-down button that people have to open before they can do anything.
- **Balance menu length with ease of use.** Because people have to interact with a pull-down button before they can view its menu, listing a minimum of three items can help the interaction feel worthwhile. If you need to list only one or two items, consider using alternative components to present them, such as buttons to perform actions and toggles or switches to present selections. In contrast, listing too many items in a pull-down button’s menu can slow people down because it takes longer to find a specific item.
- **Display a succinct menu title only if it adds meaning.** In general, a pull-down button’s content — combined with descriptive menu items — provides all the context people need, making a menu title unnecessary.
- **Let people know when a pull-down button’s menu item is destructive, and ask them to confirm their intent.** Menus use red text to highlight actions that you identify as potentially destructive. When people choose a destructive action, the system displays an action sheet (iOS) or popover (iPadOS) in which they can confirm their choice or cancel the action. Because an action sheet appears in a different location from the menu and requires deliberate dismissal, it can help people avoid losing data by mistake.
- **Include an interface icon with a menu item when it provides value.** If you need to clarify an item’s meaning, you can display an icon or image after its label. Using SF Symbols for this purpose can help you provide a familiar experience while ensuring that the symbol remains aligned with the text at every scale.

#### Edit menus (https://developer.apple.com/design/human-interface-guidelines/edit-menus)

*Best practices*

- **Prefer the system-provided edit menu.** People are familiar with the contents and behavior of the system-provided component, so creating a custom menu that presents the same commands is redundant and likely to be confusing. For a list of standard edit menu commands, see UIResponderStandardEditActions.
- **Let people reveal an edit menu using the system-defined interactions they already know.** For example, people expect to touch and hold on a touchscreen, pinch and hold in visionOS, or use a secondary click with an attached trackpad or keyboard. Although the interactions to reveal an edit menu can differ based on platform, people don’t appreciate having to learn a custom interaction to perform a standard task.
- **Offer commands that are relevant in the current context, removing or dimming commands that don’t apply.** For example, if nothing is selected, avoid showing options that require a selection, such as Copy or Cut. Similarly, avoid showing a Paste option when there’s nothing to paste.
- **List custom commands near relevant system-provided ones.** For example, if you offer custom formatting commands, you can help maintain the ordering people expect by listing them after the system-provided commands in the format section. Avoid overwhelming people with too many custom commands.
- **When it makes sense, let people select and copy noneditable text.** People appreciate being able to paste static content — such as an image caption or social media status — into a message, note, or web search. In general, let people copy content text, but not control labels.
- **Support undo and redo when possible.** Like all menus, an edit menu doesn’t require confirmation before performing its actions, so people can easily use undo and redo to recover a previous state. For guidance, see Undo and redo.
- **In general, avoid implementing other controls that perform the same functions as edit menu items.** People typically expect to choose familiar edit commands in an edit menu, or use standard keyboard shortcuts. Offering redundant controls can crowd your interface, giving you less space for presenting actions that people might not already know about.
- **Differentiate different types of deletion commands when necessary.** For example, a Delete menu item behaves the same as pressing a Delete key, but a Cut menu item copies the selected content to the system pasteboard before deleting it.

*Content*

- **Create short labels for custom commands.** Use verbs or short verb phrases that succinctly describe the action your command performs. For guidance, see Labels.

#### The menu bar (https://developer.apple.com/design/human-interface-guidelines/the-menu-bar)

*Best practices*

- **Support the default system-defined menus and their ordering.** People expect to find menus and menu items in an order they’re familiar with. In many cases, the system implements the functionality of standard menu items so you don’t have to. For example, when people select text in a standard text field, the system makes the Edit > Copy menu item available.
- **Always show the same set of menu items.** Keeping menu items visible helps people learn what actions your app supports, even if they’re unavailable in the current context. If a menu bar item isn’t actionable, disable the action instead of hiding it from the menu.
- **Represent menu item actions with familiar icons.** Icons help people recognize common actions throughout your app. Use the same icons as the system to represent actions such as Copy, Share, and Delete, wherever they appear. For a list of icons that represent common actions, see Standard icons. For additional guidance, see Menus.
- **Support the keyboard shortcuts defined for the standard menu items you include.** People expect to use the keyboard shortcuts they already know for standard menu items, like Copy, Cut, Paste, Save, and Print. Define custom keyboard shortcuts only when necessary. For guidance, see Standard keyboard shortcuts.
- **Prefer short, one-word menu titles.** Various factors — like different display sizes and the presence of menu bar extras — can affect the spacing and appearance of your menus. One-word menu titles work especially well in the menu bar because they take little space and are easy for people to scan. If you need to use more than one word in the menu title, use title-style capitalization.

*App menu*

- **Display the About menu item first.** Include a separator after the About menu item so that it appears by itself in a group.

*Edit menu*

- **Determine whether Find menu items belong in the Edit menu.** For example, if your app lets people search for files or other types of objects, Find menu items might be more appropriate in the File menu.

*View menu*

- **Provide a View menu even if your app supports only a subset of the standard view functions.** For example, if your app doesn’t include a tab bar, toolbar, or sidebar, but does support full-screen mode, provide a View menu that includes only the Enter/Exit Full Screen menu item.
- **Ensure that each show/hide item title reflects the current state of the corresponding view.** For example, when the toolbar is hidden, provide a Show Toolbar menu item; when the toolbar is visible, provide a Hide Toolbar menu item.

*App-specific menus*

- **Provide app-specific menus for custom commands.** People look in the menu bar when searching for app-specific commands, especially when using an app for the first time. Even when commands are available elsewhere in your app, it’s important to list them in the menu bar. Putting commands in the menu bar makes them easier for people to find, lets you assign keyboard shortcuts to them, and makes them more accessible to people using Full Keyboard Access. Excluding commands from the menu bar — even infrequently used or advanced commands — risks making them difficult for everyone to find.
- **As much as possible, reflect your app’s hierarchy in app-specific menus.** For example, Mail lists the Mailbox, Message, and Format menus in an order that mirrors the relationships of these items: mailboxes contain messages, and messages contain formatting.
- **Aim to list app-specific menus in order from most to least general or commonly used.** People tend to expect menus in the leading end of a list to be more specialized than menus in the trailing end.

*Window menu*

- **Provide a Window menu even if your app has only one window.** Include the Minimize and Zoom menu items so people using Full Keyboard Access can use the keyboard to invoke these functions.
- **Consider including menu items for showing and hiding panels.** A panel provides information, configuration options, or tools for interacting with content in a primary window, and typically appears only when people need it. There’s no need to provide access to the font panel or text color panel because the Format menu lists these panels.

*Dynamic menu items*

- **Avoid making a dynamic menu item the only way to accomplish a task.** Dynamic menu items are hidden by default, so they’re best suited to offer shortcuts to advanced actions that people can accomplish in other ways. For example, if someone hasn’t discovered the *Minimize All* dynamic menu item in the Window menu, they can still minimize each open window.
- **Use dynamic menu items primarily in menu bar menus.** Adding a dynamic menu item to contextual or Dock menus can make the item even harder for people to discover.
- **Require only a single modifier key to reveal a dynamic menu item.** It can be physically awkward to press more than one key while simultaneously opening a menu and choosing a menu item, in addition to reducing the discoverability of the dynamic behavior. For developer guidance, see isAlternate.

*Platform considerations > macOS*

- **Consider using a symbol to represent your menu bar extra.** You can create an icon or you can choose one of the SF Symbols, using it as-is or customizing it to suit your needs. Both interface icons and symbols use black and clear colors to define their shapes; the system can apply other colors to the black areas in each image so it looks good on both dark and light menu bars, and when your menu bar extra is selected. The menu bar’s height is 24 pt.
- **Display a menu — not a popover — when people click your menu bar extra.** Unless the app functionality you want to expose is too complex for a menu, avoid presenting it in a popover.
- **Let people — not your app — decide whether to put your menu bar extra in the menu bar.** Typically, people add a menu bar extra to the menu bar by changing a setting in an app’s settings window. To ensure discoverability, however, consider giving people the option of doing so during setup.
- **Avoid relying on the presence of menu bar extras.** The system hides and shows menu bar extras regularly, and you can’t be sure which other menu bar extras people have chosen to display or predict the location of your menu bar extra.
- **Consider exposing app-specific functionality in other ways, too.** For example, you can provide a Dock menu that appears when people Control-click your app’s Dock icon. People can hide or choose not to use your menu bar extra, but a Dock menu is aways available when your app is running.

## Material

### Usage
- "Use a menu to show a temporary set of actions." To show actions on screen at all times, use a toolbar.
- A menu takes less space than a set of radio buttons or chips.
- Menus open from many components: icon buttons, split buttons, text fields, buttons, filter chips and selected text. Menus appear in front of all other permanent UI.
- A menu should open when a person selects an element (icon, button, text field) or performs a specific action such as right-click or press-and-hold.
- Use menus where extra actions are needed: overflow menus, text field dropdown menus, select menus, context menus.
- Context menus "provide actions for a specific element, like an image or highlighted text", opened by a secondary click (right-click on a mouse, two-finger tap on a trackpad); the example offers Open in new window, Save link as, Copy address, Inspect.
- Dropdown menu and exposed dropdown menu are both now called "menu"; they differ only in the element that opens the surface.
- M3 Expressive (November 2025) added **vertical menus** (new shapes, colour styles, selection states, refined submenu motion) and recommends them for new designs; the baseline **menu** stays available.

### Anatomy
Vertical menu (eleven parts): menu item, leading icon (optional), menu item text, trailing icon (optional), badge (optional), trailing text (optional), container, supporting text (optional), label text (optional), gap (optional), divider (optional).
Baseline menu (six parts): list item, list item leading icon, list item trailing icon, container, list item trailing text, divider.

### Variants and styles
- **Vertical menu** (Expressive): rounded corners, standard and vibrant colour styles, more selection states, submenu motion, optional gap grouping.
- **Baseline menu**: square corners (4dp radius), standard colours only.
- **Colour options:** Standard (surface-based, lower emphasis) and Vibrant (tertiary-based, higher emphasis, "should be used sparingly"). Vibrant is Expressive only.
- **Layout:** Standard and Grouped (Grouped is Expressive only).
- Standard colour roles (light and dark): container surface container low; text on surface variant; selected item tertiary container with on tertiary container text; state layer on surface. Vibrant: container tertiary container; text on tertiary container; selected tertiary with on tertiary; state layer on tertiary container.
- Baseline colour roles: container surface container; label on surface variant; leading and trailing icons on surface variant; state layer on surface at opacity 0.08; divider outline variant; one further role surface container highest (the text lists it as role 8 of nine and does not say which element uses it).
- **Single-select** menu: one item selected at a time; selecting another unselects the previous. **Multi-select** menu: many selected; stays open until the person dismisses it.
- **Menu with filtering** (autocomplete): a text field in the menu filters the options as someone types (see `select.md`).
- **Slots:** a menu item is a container with a swappable slot for simple content (images, progress indicators, colour swatches).

### States
- Vertical menu: enabled, disabled, hovered, focused, pressed, and **active** (the main menu reveals a submenu). Baseline: enabled, disabled, hovered, focused, pressed, each for default and selected items.
- **Shape morphing** (vertical menus): as focus moves between submenus, the focused submenu's corners become more rounded and the unfocused one's less rounded.
- A disabled item "should appear disabled rather than be removed" (the Redo example, lighter text).
- When a menu opens, the button or icon button that opened it stays visually the same with an added **pressed state**, also when opened by a keyboard shortcut. Choosing an option does not change the triggering icon.
- Selected items change shape and colour by default; the default contrast between selected and unselected items is 3:1; a further cue such as a checkmark is recommended.

### Behaviour
- **Appearing:** a menu is positioned relative to the window edge; it typically appears below, next to or in front of its trigger. If it would be cut off it repositions to the left, right or above the trigger. A menu opened at the top of the screen expands downwards.
- **Motion:** menus use an enter and exit transition that ties them to the trigger; the trigger becomes pressed on expand; a ripple appears on touch selection. "In dense products, such as on desktop, menus can open instantly to reduce motion."
- **Filtering:** items ease into new positions as the menu is filtered.
- **Scrolling:** a menu scrolls when all items cannot show; it shows a persistent scrollbar; no gaps in a scrolling menu (unsupported).
- **Submenus** open next to the parent item without overlapping it, to the right (a selected submenu item shows a checkmark and vibrant highlight); best used on large screens; on mobile use the adaptive alternative. On web, menus can open submenus. Focus follows the currently hovered or focused submenu.
- **Groups:** separate groups with a divider or a small gap. On web, use a divider.
- **Compact breakpoints:** consider a bottom sheet instead of a menu on small screens (more room for longer labels). Medium and expanded windows (600dp and up) keep menus in context, can show more items and use submenus.
- **Density (web only):** density levels 0 to -3 reduce the top and bottom padding.
- **Keyboard** (accessibility tab):

| Keys | Action |
|---|---|
| Tab | Focus lands on the menu |
| Space or Enter | Closed menu: opens the menu or submenu. Open menu: selects an item |
| Up and Down arrows | Closed menu: opens the menu. Open menu: moves focus to the next item |
| Left and Right arrows | Opens or closes a submenu |
| Letters | Focus moves to the next item starting with that letter |
| Escape | Closes the menu |

- **Initial focus:** when a menu opens, focus goes to the first item.
- **Exiting:** people expect to leave by selecting an option, pressing Escape or clicking outside, or the system back button. Where focus goes afterwards depends on the app.
- Disabled items can receive focus but cannot be selected; dividers and gaps cannot receive focus.

### Best practices
- **Gaps:** do not change the gap size; limit to one or two gaps per menu; no gaps in scrollable menus. Use dividers for scrollable menus and for text fields with a dropdown menu.
- **Slots:** keep the menu accessible; slot elements follow the menu's interaction patterns; keep the same item padding; targets 48 x 48dp or larger; do not put buttons, switches or other direct actions in an item (nested elements perform one action; several break keyboard navigation and screen readers).
- Items can hold label text, leading icons, trailing icons and keyboard commands.
- Use vibrant colour sparingly.
- Use multiple visual cues for selection (colour, shape, icon).
- Position submenus beside the parent item.

### Do and don't
- Do keep an unavailable item visible and disabled (Redo); don't remove it.
- Do let a disabled item receive focus; don't let a divider or gap take focus.
- Do swap a menu for a bottom sheet on compact windows; do keep a menu on large ones.
- Do use a divider on web; use a gap only in non-scrolling Expressive menus.
- Don't put interactive widgets in items; don't change the gap size; don't use gaps in scrolling menus.

### Measurements
Baseline menu (specs table):

| Attribute | Value |
|---|---|
| Container width | 112dp min, 280dp max |
| Corner radius | 4dp |
| Vertical label alignment | Centre |
| Horizontal label alignment | Start |
| Left and right padding | 12dp (also with an icon) |
| List item height | 48dp |
| Padding between elements in an item | 12dp |
| Divider top and bottom padding | 8dp |
| Divider height | 1dp |
| Divider width | Dynamic |
| Leading and trailing icon size | 24dp |

- Vertical menu: padding and size measurements are given only as a diagram image, with no numbers in the text.
- Slot target: 48 x 48dp or larger. Selected and unselected contrast: 3:1.

### Accessibility
- Users must be able to navigate to, open and close a menu, and navigate between and select items, with assistive technology.
- The accessibility label of a menu item equals its text; the web role is "Menu item" (Android Views and Jetpack Compose: generic actionable element).
- For an item with text and an icon, mark the icon **decorative** to avoid double reading.
- Selection needs more than colour: 3:1 contrast plus a checkmark or other cue.
- Keyboard table above; first item receives focus on open; Escape closes.
- Slots must keep keyboard and screen-reader behaviour.

### Tokens
Values from the Material Web token files (v0_192, web, light, dynamic). Where the text and a token file differ, the text above is quoted first.

**Menu container (`md-comp-menu`):** container colour surface container; elevation level 2 (3 in the elevation token, a shadow depth in dp); shadow colour shadow; shape corner extra small (4 px); selected list item container secondary container; selected label and leading and trailing icon colours on secondary container; leading icon colour on secondary container. (The baseline colour list on the specs tab names surface container highest as one of its nine roles without saying where; the token file gives secondary container for the selected item.)

**Menu item (`md-comp-list`, menu items):**
- Label: body large, 16 px size, 24 px line height, weight regular, on surface. (The select token files use label large, 14 px on 20 px, weight medium, for menu items inside a select.)
- Leading and trailing icon 24 px, on surface variant; leading space 16 px; trailing space 16 px; divider leading and trailing space 16 px.
- Hover state layer on surface at 0.08; focus at 0.12; pressed at 0.12; dragged 0.16 (elevation level 4 when dragged).
- Disabled: label on surface at opacity 0.3; leading and trailing icons on surface at 0.38; state layer on surface at the focus opacity (0.12).
- Selected trailing icon colour primary.
- Container height: the list token's one-line item is 56 px and two lines 72 px (three-line 88 px); the menu's 48dp comes from the specs table.

**Menu buttons (the trigger), standard, filled, outlined:**
- Container height 40 px; trailing icon 18 px; leading icon 18 px; label large (14 px on 20 px, weight medium).
- Shape corner full (a pill) on all three. Filled: container primary, label and icons on primary, level 0 at rest and focus, level 1 on hover. Outlined: label and icons primary, outline 1 px outline colour (primary on focus). Standard: label and icons on surface variant.
- States: hover state layer 0.08; focus 0.12; pressed 0.12 (the standard and outlined files use the pressed token; the filled file uses the focus token for pressed); disabled label and icons on surface at 0.38; disabled filled container on surface at 0.12; disabled outlined outline on surface (container opacity 0.12).
- Focus indicator: no separate focus ring token; focus is a state layer and, for outlined, the outline turns primary.

**State layer, system tokens:** hover 0.08, focus 0.12, pressed 0.12, dragged 0.16. **Durations:** short 50, 100, 150, 200 ms; medium 250 to 400 ms. The pages give no duration for a menu transition.

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### menus/guidelines (https://m3.material.io/components/menus/guidelines)

- Caution: Reserve the use of slots for use cases that maintain the menu’s accessibility and functionality

#### menus/accessibility (https://m3.material.io/components/menus/accessibility)

- Caution: Reserve the use of slots for use cases that maintain the menu’s accessibility and functionality
- Do: Disabled menu items can receive focus
- Don't: A divider or gap can’t receive focus

## Where they agree
- A menu is a temporary list of actions that opens from a control or a secondary click and closes after a choice.
- A context menu opens from a secondary click on an item and holds that item's actions.
- Group related items; separate groups with a divider (Material on web) or separator (Apple).
- An unavailable item stays visible and dimmed in a regular menu.
- Submenus open beside the parent item, best on large screens and used sparingly.
- Label each item with a verb; show keyboard commands in the item.
- A selected state needs a checkmark in addition to anything else.
- Icons in items are optional and used consistently.
- Multiple selection keeps the choices visible (Apple: pull-down for multiple selection; Material: multi-select menu stays open).

## Where they differ
- **Unavailable items in a context menu.** Apple hides them (Cut, Copy, Paste excepted); Material says an item that applies only under conditions appears disabled "rather than be removed". This system follows Apple for context menus, and shows disabled items in button menus.
- **Submenu depth.** Apple: one level, sparingly, no more than about five items. Material: submenus are for large screens and complex sets, with no depth limit given. This system follows Apple: one level.
- **Submenu mark.** Apple says "like a chevron"; Material draws a right-pointing arrow. This system uses a small right-pointing triangle, not a chevron.
- **Corners.** Material baseline is 4dp radius, vertical menus more rounded with shape morphing between menus; this system uses cut corners (top left and bottom right) and no morphing.
- **Colour.** Material's vibrant style is tertiary-based; this system has one menu look.
- **Item height.** Material 48dp; Apple gives none. This system 32 px (comfortable row 40, compact 32; minimum target 28).
- **Case.** Apple title-style; Material gives no rule in these pages; this system sentence case (writing page).
- **Context menu shortcuts.** Apple: show shortcuts in the main menus, not context menus. Material: items can include keyboard commands, with no exception for context menus. This system follows Apple.
- **Disabled items and focus.** Apple: dimmed and "doesn't respond". Material: can receive focus but not be selected. This system lets them take keyboard focus so a screen-reader user can find them, and ignores activation.
- **Opening.** Material: menus may open instantly on desktop; transition otherwise. Apple: nothing. This system keeps a short fade (motion page decides the duration).
- **Menu bar.** Apple only. Material has no menu bar. This system treats it as optional: only a desktop app with a menu bar needs it.
- **Slot targets.** Material 48 x 48dp; this system's minimum target is 28 px.
- **Gaps.** Material's Expressive gaps (one or two per menu) are rounded-shape groups; this system uses dividers (Material's web guidance too).
- **Initial focus.** Material: first item on every open. Apple: silent. This system follows Material.

## Pages read
- Apple Menus, https://developer.apple.com/design/human-interface-guidelines/menus (`text/apple/menus.md`): read in full.
- Apple Context menus, .../context-menus: read in full.
- Apple Pull-down buttons, .../pull-down-buttons: read in full.
- Apple Edit menus, .../edit-menus: read in full.
- Apple The menu bar, .../the-menu-bar: read in full.
- Material Menus overview, https://m3.material.io/components/menus/overview: read in full (the Availability and resources panel has no text).
- Material Menus specs, .../menus/specs: read in full. The token tables are drawn by script and are not in the text; the vertical menu's measurement diagram has no numbers.
- Material Menus guidelines, .../menus/guidelines: read in full.
- Material Menus accessibility, .../menus/accessibility: read in full.
- Material token files `menu.scss`, `standard-menu-button.scss`, `filled-menu-button.scss`, `outlined-menu-button.scss`, `list.scss` (menu items), plus `sys-state.scss`, `sys-typescale.scss`, `sys-shape.scss`, `sys-elevation.scss`, `sys-motion.scss`: read in full. The `sys-color` file was not needed; roles are named by role.
- System: `design/guide/pages_components.py` (menu page, `_mi`, `_menu`), `tokens-components.css` (`.c-menu`, `.c-mi`), `components.extra.css`, `components.extra.js` (menu behaviour): read.
- No page or tab could not be read; none redirected.

## For this system

Pop-up and select rows are in `select.md`. "Guide page" names the page that should state the rule; the menu page links to the others.

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| menu-01 | A menu shows a temporary set of actions; actions needed on screen at all times stay as buttons or in a toolbar | adopt | Usage section on the menu page already says so | Material menus/guidelines#Usage; Apple menus (intro) | menu |
| menu-02 | Use a menu for three or more actions; one or two actions are buttons | adopt | Usage "Use" and "Don't use" lists; add that fewer than three is a button each | Apple pull-down buttons#Best practices | menu |
| menu-03 | A menu of actions holds actions; a pick-one-value list that is not a command is a select | adopt | Page already links select; say the menu runs actions and the select stores a value | Apple pull-down buttons (intro); Apple pop-up buttons | menu |
| menu-04 | A pull-down menu holds commands directly related to its trigger's purpose (Add lists what can be added; Sort lists sort attributes) | adopt | Add as a usage example next to "Choosing how a list is sorted" | Apple pull-down buttons#Best practices | menu |
| menu-05 | Never put all of a view's actions in one menu; primary actions stay visible as buttons | adopt | Best practices row | Apple pull-down buttons#Best practices | menu |
| menu-06 | A menu opens from a button, an icon button, a split button or a secondary click on an item | adopt | Anatomy shows the button trigger; add the secondary-click case under a Context menu variant | Material menus/guidelines#Opening menus | menu |
| menu-07 | Name each item with a verb or verb phrase plus its object | adopt | Existing "Rename project", "Copy project path" | Apple menus#Labels | menu |
| menu-08 | Write item labels in sentence case, not Apple's title-style | adapt | Apple asks for title-style; this system's writing page owns sentence case | Apple menus#Labels | writing |
| menu-09 | Drop articles (a, an, the) from item labels | adopt | Add to the labelling best practice | Apple menus#Labels | writing |
| menu-10 | Add an ellipsis (…) to an item whose action needs more input before it completes (opens a dialog or form) | adopt | Missing today; add a best-practice row and an ellipsis on one demo item such as "Rename project…" | Apple menus#Labels | menu |
| menu-11 | An item that cannot be used now stays in the menu, dimmed, and does nothing when activated | adopt | Add a Disabled item state to the states row; dim with the interaction page's disabled look | Apple menus#Labels; Material menus/guidelines#Menu items | interaction |
| menu-12 | A disabled item can still take keyboard focus; its activation is ignored | adopt | State in Accessibility; roving focus includes it, `aria-disabled="true"` not `disabled` | Material menus/accessibility#Interactability | menu |
| menu-13 | A menu button stays openable when every item is unavailable | adopt | Trigger is never disabled just because items are | Apple menus#Labels | menu |
| menu-14 | In a context menu, hide unavailable items instead of dimming them (Cut, Copy and Paste may be dimmed) | adopt | Context menu variant and best practice | Apple context menus#Best practices | menu |
| menu-15 | Use the same icon for the same action everywhere (Copy, Share, Delete, Search) | adopt | The icons page owns the set; menu links to it | Apple menus#Icons; Apple context menus#Content | icons |
| menu-16 | Use item icons sparingly, only for common actions, key features, locations, devices, visual concepts and user content; no icon when none fits | adopt | With icons variant: add "sparingly" | Apple menus#Icons | menu |
| menu-17 | Give every item in a group an icon, or none of them | adopt | With icons variant already says "every item has an icon, or none" | Apple menus#Icons | menu |
| menu-18 | An icon in an item is 16 px, before the label, with an 8 px gap, in `--text-muted` | adopt | `.c-mi .ic`; icons page owns size and gap | Apple menus#Icons; Material menus/guidelines#Anatomy | icons |
| menu-19 | An item's icon is decorative for screen readers: the item's name is its text | adopt | Icon is `aria-hidden`; add to Accessibility | Material menus/accessibility#Labeling elements | menu |
| menu-20 | List the most important or frequently used items first | adopt | Best practices | Apple menus#Organization | menu |
| menu-21 | In a menu opened from a button the item order never changes with use or position | adopt | Existing "Keep the order fixed" | Apple menus#Organization (frequent items first) | menu |
| menu-22 | In a context menu that opens above the content, list the most frequent items nearest the pointer, reversing the order | adopt | Context menu note; applies only to context menus, not to button menus | Apple context menus#Best practices | menu |
| menu-23 | Group logically related items and separate groups with a divider | adopt | Existing divider; show two groups in a demo | Apple menus#Organization; Material menus/guidelines#Menu groups | menu |
| menu-24 | Keep related commands in one group even when their importance differs (Paste and Match Style stays with Copy, Cut, Paste) | adopt | Best practices row | Apple menus#Organization | menu |
| menu-25 | A divider is 1 px `--rule` with 4 px above and below, spans the container and cannot take focus | adapt | Material 1dp divider and 8dp padding; this system's 4 px scale gives 4 px | Material menus/specs#Measurements; Material menus/accessibility#Interactability | menu |
| menu-26 | Use dividers, not Material's rounded gaps, to group items | adapt | Material says use a divider on web; cut corners rule out the gap shapes | Material menus/guidelines#Gaps & dividers | menu |
| menu-27 | Use no more than about three groups in a context menu | adopt | Context menu note | Apple context menus#Best practices | menu |
| menu-28 | A long menu is divided into separate menus or shortened with a submenu; the exception is a menu of user or generated content (history, bookmarks, projects), which may scroll | adopt | Best practices row with the exception | Apple menus#Organization | menu |
| menu-29 | A menu taller than the window scrolls inside itself with a visible scrollbar, and has no gaps | adapt | Menu never exceeds the window; the sources give no height number, so the page writer states one limit | Material menus/guidelines#Scrolling | menu |
| menu-30 | Menu width is at least 200 px (`--size-menu-min`) and at most 280 px; labels are shortened, not cut | adapt | Material 112dp to 280dp; this system keeps its 200 px minimum and takes the 280 px maximum (same as `--size-popover`) | Material menus/specs#Measurements | menu |
| menu-31 | An item row is `--size-menu-item` (32 px) high with 8 px side padding, 8 px between icon and label; targets never fall under 28 px | adapt | Material 48dp item, 12dp padding, 12dp gap; this system's compact row and 28 px minimum | Material menus/specs#Measurements | interaction |
| menu-32 | Item text is 14 px `--type-body` regular | adopt | Spec row exists | Material list tokens (body large 16 px) | typography |
| menu-33 | Use submenus sparingly; consider one when a term repeats in more than two items of a group | adapt | Page today says "no item opens a second menu": change to "one level at most, sparingly" | Apple menus#Submenus | menu |
| menu-34 | A submenu is one level deep; no submenu opens a submenu | adopt | Keep the page's one-level rule | Apple menus#Submenus; Apple context menus#Best practices | menu |
| menu-35 | A submenu with more than about five items becomes its own menu | adopt | Add as a rule | Apple menus#Submenus | menu |
| menu-36 | A submenu item stays available even when its nested items are unavailable | adopt | Add to submenu rules | Apple menus#Submenus | menu |
| menu-37 | Use a submenu, never indentation, to show relationships between items | adopt | Add as a don't | Apple menus#Submenus | menu |
| menu-38 | A submenu opens beside its parent item without covering it, to the right, and moves left when there is no room | adopt | Submenu spec | Material menus/guidelines#Submenus | menu |
| menu-39 | A submenu item ends with a small right-pointing triangle (14 px, `--text-muted`), not a chevron; it never rotates and is not an expand or collapse mark | adapt | The marker opens a menu beside the item; Apple says "like a chevron". Use `i-tri-right` from `sprite.html` | Apple menus#Submenus | icons |
| menu-40 | Title a submenu item with the repeated term ("Sort by") so people can predict its contents | adopt | Submenu example | Apple menus#Submenus | menu |
| menu-41 | Mark an attribute that is in effect with a check at the leading edge of the item | adopt | Choice variant; check is 16 px `--accent` | Apple menus#Toggled items; Material menus/accessibility#Interaction & style | menu |
| menu-42 | A toggled item may use a changing label (Show sidebar / Hide sidebar); add a verb if the label could be a state ("Turn HDR on") | adopt | Add as best practice | Apple menus#Toggled items | menu |
| menu-43 | When both states help, list both items and make only the applicable one available | adopt | Add as an exception | Apple menus#Toggled items | menu |
| menu-44 | Offer an item that clears several toggled attributes at once ("Plain") | adopt | Add as best practice | Apple menus#Toggled items | menu |
| menu-45 | In a single-choice group, choosing an item moves the check; the group is `menuitemradio`; an on or off item is `menuitemcheckbox` | adopt | Choice variant exists; add checkbox items | Material menus/guidelines#Single- and multi-select menus | menu |
| menu-46 | A multi-select menu stays open until dismissed; each choice toggles its check and a single-select menu closes on choice | adopt | Add a multi-select variant | Material menus/guidelines#Single- and multi-select menus | menu |
| menu-47 | An item that is partly on shows a dash in the check slot and `aria-checked="mixed"` | adapt | Not in the sources; this system's checkbox mixed state extended to menu items | Not in the sources (extends Apple menus#Toggled items) | checkbox-radio |
| menu-48 | Selection is shown by a check plus the item fill, never by fill alone | adapt | Material asks 3:1 between selected and unselected and a second cue; the `--sunken` fill is far below 3:1 on white, so the check carries it. No shape change or tertiary fill | Material menus/accessibility#Interaction & style | accessibility |
| menu-49 | Show a keyboard shortcut at the end of the item, right-aligned, in 12 px IBM Plex Mono `--text-muted` | adopt | Existing spec and `.c-mi kbd` | Apple menus#Labels; Material menus/guidelines#Menu items | menu |
| menu-50 | Do not show shortcuts in a context menu; show them in the main menu or button menu | adopt | Context menu variant | Apple context menus#Best practices | menu |
| menu-51 | Use the platform's standard shortcut for a standard command (Copy, Cut, Paste, Save, Print) and invent one only when needed | adopt | Writing format "Ctrl+Shift+C" | Apple the menu bar#Best practices | menu |
| menu-52 | A destructive item is last, after a divider, in `--danger` with its destructive verb in the label (Delete, Remove); colour is never the only cue | adapt | Existing danger item and divider; position, divider and verb carry the meaning besides colour | Apple context menus#Best practices; Apple pull-down buttons#Best practices | menu |
| menu-53 | A destructive item that loses data asks for confirmation in a dialog | adopt | Apple uses an action sheet; this system uses the popover-dialog page's alert | Apple pull-down buttons#Best practices | popover-dialog |
| menu-54 | A menu has no title unless it adds meaning (for example "3 sessions selected" on a bulk menu) | adopt | Anatomy has none; add a rule | Apple pull-down buttons#Best practices; Apple context menus#Content | menu |
| menu-55 | A context menu holds only the actions most likely needed for the item, a small number, never rarely used or advanced ones | adopt | Context menu variant | Apple context menus#Best practices | menu |
| menu-56 | Offer context menus consistently, and always make every context menu action available elsewhere in the interface | adopt | Context menu variant | Apple context menus#Best practices | menu |
| menu-57 | A context menu opens from a secondary click and, from the keyboard, from the Menu key or Shift+F10 | adapt | Apple and Material give the pointer routes; the keyboard route is not in the sources and is added for the accessibility page's "keyboard reach" rule | Apple context menus; Material menus/guidelines#Context menus | accessibility |
| menu-58 | Use a context menu or an edit menu for an item, not both | adopt | Edit menu note: where the browser's own edit menu applies, do not draw another | Apple context menus#iOS, iPadOS | menu |
| menu-59 | Prefer the system or browser edit menu for cut, copy, paste and select; do not recreate it | adopt | Edit menu note | Apple edit menus#Best practices | menu |
| menu-60 | An edit menu offers only commands relevant now (no Copy or Cut with nothing selected, no Paste with nothing to paste); custom commands follow the standard ones | adopt | Edit menu note | Apple edit menus#Best practices | menu |
| menu-61 | Let people select and copy non-editable content text, not control labels | adopt | Edit menu note | Apple edit menus#Best practices | menu |
| menu-62 | Menu commands never need confirmation; support undo and redo where possible | adopt | Link to the undo pattern | Apple edit menus#Best practices | menu |
| menu-63 | Do not duplicate an edit menu item as a separate control; Delete and Cut are named differently (Delete removes, Cut copies first) | adopt | Edit menu note | Apple edit menus#Best practices | menu |
| menu-64 | The trigger shows a pressed look while the menu is open (`aria-expanded="true"`, `--sunken` fill) and keeps its icon and label | adopt | `.x-menu-anchor > [aria-expanded="true"]` exists; also when opened by keyboard | Material menus/guidelines#Selecting | menu |
| menu-65 | A text button that opens a menu may carry a small down-pointing triangle (14 px), which never rotates or swaps when open; an icon-only trigger uses the "more" icon and needs none | adapt | Material menu buttons carry an 18 px trailing icon; here the marker is `i-tri-down` from `sprite.html`, a filled triangle, not a chevron, and does not change on open | Material standard-menu-button tokens (trailing icon size 18px) | icons |
| menu-66 | Name the icon-only trigger for whose actions it holds ("More actions for temet-work") | adopt | Existing | Apple pull-down buttons#iOS, iPadOS (More button); Material menus/accessibility | menu |
| menu-67 | A More button is for items that need no prominent place; it hides what is inside, so name it and keep important actions elsewhere | adapt | Apple's iOS More button: weigh the size against discoverability | Apple pull-down buttons#iOS, iPadOS | menu |
| menu-68 | The menu opens below its trigger, left edges aligned, 4 px apart, and flips above, or to the left or right, when cut off | adopt | Existing Behaviour paragraph; add left and right | Material menus/guidelines#Placement | menu |
| menu-69 | A menu sits in front of all permanent UI, on the raised elevation level, with a 1 px `--rule` border | adopt | `--depth-raised`; elevation page owns the shadow | Material menus/guidelines#Opening menus; Material menu tokens (level 2) | elevation |
| menu-70 | Menu container uses a cut corner (`--cut-m`, 9 px), not a radius | adapt | Material 4dp radius baseline, rounder in vertical menus | Material menus/specs#Measurements | shape |
| menu-71 | A focused or hovered submenu does not change its corner shape (no shape morphing) | leave | Dawid's rule: cut corners | Material menus/guidelines#Focus | menu |
| menu-72 | A menu has one colour look; a selected item is marked by its check and the item fill, not by a second (vibrant, tertiary) colour style | adapt | Material offers standard and vibrant; this system has no tertiary colour, so only the standard look exists | Material menus/guidelines#Color options | menu |
| menu-73 | Menu buttons use Material's full-round (pill) container | leave | Dawid's rule: no pills or fully rounded shapes | Material standard, filled, outlined menu button tokens | button |
| menu-74 | Opening can be instant on desktop; if animated, only a short fade with no movement, and reduced motion removes it | adapt | Page today fades in 180 ms (`--d-small`); the motion page decides the final duration | Material menus/guidelines#Motion | motion |
| menu-75 | A touch ripple on choosing an item; a bottom sheet in place of a menu on compact windows | leave | outside the desktop-only scope: touch ripple and the compact-window bottom sheet are for phone-sized windows | Material menus/guidelines#Motion; Material menus/guidelines#Adaptive design | menu |
| menu-76 | When a menu opens, focus moves to its first item, for mouse and keyboard opens alike | adopt | Behaviour table: today only the keyboard open moves focus | Material menus/accessibility#Focus | accessibility |
| menu-77 | Enter, Space or Down arrow on the trigger opens the menu; Up arrow opens it too | adopt | Add Up arrow to the table's first row | Material menus/accessibility#Keyboard navigation | accessibility |
| menu-78 | Up and Down arrows move focus between items; Home and End go to the first and last item | adopt | Existing; the sources give only the arrows, Home and End come from the page today | Material menus/accessibility#Keyboard navigation | accessibility |
| menu-79 | Typing a letter moves focus to the next item starting with that letter | adopt | Missing today; add to Behaviour table and the demo script | Material menus/accessibility#Keyboard navigation | accessibility |
| menu-80 | Right arrow opens a submenu and Left arrow closes it, returning focus to the parent item | adopt | Submenu variant | Material menus/accessibility#Keyboard navigation | accessibility |
| menu-81 | Enter or Space on an item runs it and closes the menu; a click does the same | adopt | Existing | Material menus/accessibility#Keyboard navigation; Apple pull-down buttons (intro) | menu |
| menu-82 | Escape closes the menu and returns focus to the trigger; a click outside closes it without running anything; Tab closes it | adopt | Existing; the popover-dialog page owns it | Material menus/accessibility#Focus | popover-dialog |
| menu-83 | Focus never lands on a divider | adopt | Divider has `role="separator"` and is skipped | Material menus/accessibility#Interactability | accessibility |
| menu-84 | The trigger has `aria-haspopup="menu"` and `aria-expanded`; a submenu item has the same two | adopt | Existing for the trigger | Material menus/accessibility#Labeling elements | accessibility |
| menu-85 | The container is `role="menu"` with a name; items are `menuitem`, `menuitemcheckbox` or `menuitemradio`; dividers `separator` | adopt | Existing for menu and menuitem; add the other two | Material menus/accessibility#Labeling elements | accessibility |
| menu-86 | Items take no direct actions inside them: no button, switch or link nested in an item | adopt | Add as a don't | Material menus/guidelines#Flexibility & slots | menu |
| menu-87 | A slot in an item (swatch, image, progress) keeps the item's padding and target and the menu's keyboard behaviour | adopt | Only if a variant uses one | Material menus/guidelines#Flexibility & slots | menu |
| menu-88 | A menu of choices from a long list may hold a text field that filters it; items shift as it filters | adopt | See the select note; menu page links to select | Material menus/guidelines#Filtering | select |
| menu-89 | An app with a menu bar shows its menus in the order App name, File, Edit, Format, View, app-specific, Window, Help, with one-word titles | adapt | Optional for this system, only for a desktop app that draws a menu bar; omit File, Format or Window when the app has no files, formatted text or windows | Apple the menu bar#Anatomy; Apple the menu bar#Best practices | app-shell |
| menu-90 | Menu bar items stay visible and are disabled, never hidden, when not actionable | adopt | Menu bar note | Apple the menu bar#Best practices | app-shell |
| menu-91 | Every command of the app is in a menu bar menu, even rare ones, so it is findable and has a shortcut | adopt | Menu bar note | Apple the menu bar#App-specific menus | app-shell |
| menu-92 | Order menu bar items by Apple's standard lists: App (About, Settings…, Quit last), File, Edit (Undo, Redo, Cut, Copy, Paste, Delete, Select All, Find), View (show or hide items named for their current state), Window, Help | adapt | Name the standard items briefly in the menu page; the full lists stay in this note | Apple the menu bar (App, File, Edit, Format, View, Window, Help menus) | app-shell |
| menu-93 | Each show or hide item names its current state ("Show sidebar" when hidden, "Hide sidebar" when shown) | adopt | Same rule as menu-42 | Apple the menu bar#View menu | menu |
| menu-94 | Provide a View and Window menu even if only one item applies; app-specific menus go between View and Window, most general first | adopt | Menu bar note | Apple the menu bar#App-specific menus | app-shell |
| menu-95 | A modifier key may change an item (Option: Minimize becomes Minimize All) but never as the only route, never in context menus, and with only one modifier | adopt | Menu bar note | Apple the menu bar#Dynamic menu items | menu |
| menu-96 | A tray or menu-bar icon opens a menu, not a popover, is added by the person and never relied on; the same actions exist in the app | adapt | Only for desktop apps that offer a tray icon | Apple the menu bar#Menu bar extras | app-shell |
| menu-97 | A menu's density follows the row density (comfortable 40 px, compact 32 px); do not apply density by default below the 28 px target | adapt | Material web density 0 to -3 reduces padding; the layout page owns 40/32 | Material menus/guidelines#Density | layout |
| menu-98 | A disabled item's label and icon use the disabled colour from the interaction page | adapt | Material dims label and icon to 0.38 opacity (label 0.3 in the list token); this system uses `--text-faint` instead of opacity | Material list tokens (disabled opacities 0.3 and 0.38) | interaction |
| menu-99 | Hover and focus on an item use the same `--sunken` fill; pressed uses `--fill-pressed` | adapt | Material state layers 0.08 hover, 0.12 focus, 0.12 pressed on a surface; this system uses fills, owned by the interaction page | Material list tokens (state layers) | interaction |
| menu-100 | A visible focus ring on the focused item, not hover alone | adopt | `.c-mi:focus-visible` has no outline today (`outline: none`, fill only): add the accessibility page's focus ring | Material menus/specs#States (Focused) | accessibility |

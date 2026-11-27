---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Printing
source: https://developer.apple.com/design/human-interface-guidelines/printing
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/printing.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [menu, button, top-bar, reading-page, tool-page, popover-dialog]
---

# Printing

> An iOS, iPadOS, macOS, or visionOS app can integrate system-provided print functionality when it makes sense, presenting custom printer- and document-specific options if necessary.

## Page structure

"Best practices" (three bold rules), then Platform considerations with a macOS section of six bold rules. All prose; no figures beyond the header sketch, no tables.

## Rules and best practices

### Best practices

- **Make printing discoverable.** Help people find your print action by placing it in standard system locations. Include a Print item in a macOS app's File menu; in iOS or iPadOS add a toolbar button that opens an action sheet. If a macOS app has a toolbar you might put a Print button there too, but consider making it an optional button that people can add when they customize the toolbar.
- **Present a printing option only when it's possible.** If nothing onscreen can be printed, or no printers are available, dim the Print item in a macOS app's File menu and remove the Print action from the action sheet in iOS or iPadOS. If you implement a custom print button, dim or hide it when printing isn't possible.
- **Present relevant printing options.** If it makes sense to offer options like selecting a page range, requesting multiple copies, or printing on both sides, and the printer supports them, use the system-provided view to present them.

## Platform considerations

### macOS

- **If your macOS app offers app-specific print options that the system doesn't offer, consider creating a custom category for the print panel.** By default the print panel offers categories such as Layout, Paper Handling and Media & Quality. Give your custom category a unique name, such as your app name, and include options that help people have a great print experience. Example: Keynote offers presentation-specific options like printing presenter notes, slide backgrounds and skipped slides.
- **If your app supports document-specific page settings, consider presenting a page setup dialog.** A page setup dialog includes rarely changed settings for page size, orientation and scaling that apply to printing a particular document. Avoid implementing features the system already provides: you don't need options like changing page orientation or printing in reverse order, because the system implements them.
- **Make sure interdependencies between options are clear.** Example: if double-sided printing is available, an option to print on transparencies becomes unavailable.
- **Separate advanced features from frequently used features.** Consider a disclosure control to hide advanced options until they're needed. Label advanced options as *Advanced Options*.
- **Consider letting people preview the effect of a setting.** Example: update a thumbnail image to show the effect of changing a tone control.
- **Consider storing modified settings with the document.** At minimum, store print settings until the document is closed in case people want to print it again.

### Other platforms

- iOS, iPadOS, visionOS: no additional considerations (the best-practice rules name the iOS and iPadOS toolbar button and action sheet). tvOS and watchOS: printing not supported.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| printing-01 | Make printing discoverable: a Print item in the File menu; an optional Print toolbar button people can add when customizing the toolbar. | adapt | Print in the file or app menu with its shortcut; a top bar button only where printing is central. | menu, top-bar |
| printing-02 | iOS and iPadOS: a toolbar button that opens an action sheet containing Print. | leave | outside the desktop-only scope: touch platform action sheet | - |
| printing-03 | Present a printing option only when possible: dim the Print item (or dim or hide a custom button) when nothing can be printed or no printer is available. | adopt | Disabled state with a reason in a tooltip. | menu, button |
| printing-04 | Present relevant print options (page range, copies, both sides) when the printer supports them, using the system-provided view. | adapt | Call the browser or OS print dialog (`window.print()`); do not rebuild its options. | reading-page, tool-page |
| printing-05 | macOS: add a custom, uniquely named category (such as the app name) to the print panel for app-specific print options the system lacks. | adapt | A print stylesheet plus a small app-specific options dialog before the system print dialog (e.g. include notes). | popover-dialog |
| printing-06 | macOS: consider a page setup dialog for rarely changed page size, orientation and scaling per document; don't rebuild what the system provides (orientation, reverse order). | adapt | Page size and orientation via `@page`; leave orientation and reverse order to the system dialog. | popover-dialog, reading-page |
| printing-07 | macOS: make interdependencies between options clear (double-sided printing available makes transparencies unavailable). | adopt | | popover-dialog |
| printing-08 | macOS: separate advanced from frequent options with a disclosure control, labelled "Advanced Options". | adapt | Disclosure without a chevron (Dawid's rule: no chevrons for expand and collapse): use a text or plus-minus toggle labelled "Advanced Options". | popover-dialog |
| printing-09 | macOS: consider letting people preview the effect of a setting (e.g. a thumbnail updates with a tone control). | adopt | Print preview. | popover-dialog |
| printing-10 | macOS: consider storing modified print settings with the document, at least until it is closed. | adopt | | popover-dialog |

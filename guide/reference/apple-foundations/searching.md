---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Searching
source: https://developer.apple.com/design/human-interface-guidelines/searching
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/searching.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [top-bar, text-field, data-table, menu, app-shell, form, tool-page, reading-page, images]
---

# Searching

> People use various search techniques to find content on their device, within an app, and within a document or file.

## Page structure

An introduction of three paragraphs (search field and personalising it; scope and filter, and finding within a document; Spotlight), then "Best practices" (five bold rules) and "Systemwide search" (five bold rules). All prose; no figures beyond the header sketch, no tables. Platform considerations says nothing extra for any platform.

## Rules and best practices

### Introduction

- To search for content within an app, people generally expect to use a search field (see Search fields).
- When it makes sense, personalize search using what you know about how people use the app: display recent searches, search suggestions, completions or corrections based on terms searched earlier in the app.
- In some cases people appreciate scoping a search or filtering results, for example by attributes such as creation date, file size or file type (see Search fields > Scope bars and tokens).
- Help people find content within an open document or file by implementing ways to find content in a window or page in an iOS, iPadOS or macOS app.
- In iOS, iPadOS and macOS, Spotlight finds content across all apps in the system and on the web. When you index and provide information about your app's content, people can find it in Spotlight without opening the app.

### Best practices

- **If search is important, give it a primary position in your app or view.** Example: in Notes a search field is in the bottom toolbar alongside other important actions; in apps with tab bars, like Photos and Apple TV, search is a dedicated tab.
- **Aim to make your app's content searchable through a single location.** People appreciate one clearly identified place to find anything in the app. For apps with clearly distinct sections a local search can still be useful, for example search acting as a filter on the current view when searching songs and albums in the iOS Music app.
- **Clearly display the current scope of a search.** Use descriptive placeholder text, a scope bar, or a title to reinforce what is being searched. Example: Mail always clearly references the mailbox being searched.
- **Provide suggestions to make searching easier.** Showing recent searches before people start typing, or predictive suggestions while they type, helps them search faster and type less.
- **Take privacy into consideration before displaying search history.** People may not want their search history to appear where others might see it. If you show history, give people a way to clear it.

### Systemwide search

- **Make your app's content searchable in Spotlight.** Share content with Spotlight by making it indexable and specifying descriptive attributes known as metadata; Spotlight extracts, stores and organizes it for fast, comprehensive searches.
- **Define metadata for custom file types you handle.** Supply a Spotlight File Importer plug-in that describes the types of metadata your file format contains.
- **Use Spotlight to offer advanced file-search capabilities within the context of your app.** Example: a button that instantly starts a Spotlight search based on the current selection, then a custom view showing the results or a filtered subset.
- **Prefer using the system-provided open and save views.** They generally include a built-in search field that searches and filters the entire system (see File management).
- **Implement a Quick Look generator if your app produces custom file types.** It helps Spotlight and other apps show previews of your documents.

## Platform considerations

### macOS

- No additional considerations for macOS (the page's Spotlight, Quick Look and find-in-window guidance applies to macOS apps in its body).

### Other platforms

- iOS, iPadOS, tvOS, visionOS, watchOS: no additional considerations. Examples are from Notes, Photos, Apple TV, Music and Mail.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| searching-01 | People expect to search within an app through a search field. | adopt | | top-bar, text-field |
| searching-02 | Personalize search with recent searches, suggestions, completions or corrections from earlier terms, when it makes sense. | adopt | | text-field, menu |
| searching-03 | Let people scope or filter by attributes (creation date, file size, file type). | adapt | Scope bar becomes a segmented scope control beside the field; filter tokens become removable tags with cut corners (no pills), each with its attribute name and value. | text-field, data-table |
| searching-04 | Help people find content within an open document or page. | adapt | Find within a document or editor view with Ctrl or Cmd+F, bound only inside that view; elsewhere the browser's own find is left alone. | tool-page, reading-page |
| searching-05 | Spotlight finds content across apps and the web once the app indexes its content. | adapt | Site search and indexable content: sitemap, metadata, structured data. | app-shell |
| searching-06 | If search is important, give it a primary position in the app or view. | adopt | Search field in the top bar, always visible. | top-bar, app-shell |
| searching-07 | Aim to make all content searchable through a single location; local search may still filter the current view. | adopt | | top-bar, data-table |
| searching-08 | Clearly display the current scope of a search with descriptive placeholder text, a scope bar or a title. | adopt | | text-field, top-bar |
| searching-09 | Provide suggestions: recent searches before typing, predictive suggestions while typing. | adopt | | text-field |
| searching-10 | Consider privacy before displaying search history, and give a way to clear it. | adopt | | text-field |
| searching-11 | Make app content searchable in Spotlight by indexing it with descriptive metadata. | adapt | Restates searching-05 as a rule: make content indexable by the platform's search (page titles, metadata, structured data). | app-shell |
| searching-12 | Define metadata for custom file types through a Spotlight File Importer plug-in. | adapt | Files the app exports in its own format carry descriptive metadata (title, author, dates, type) so the system and other apps can index them. | app-shell |
| searching-13 | Use Spotlight for advanced file search in context, e.g. a button that searches from the current selection and shows results in a custom view. | adapt | "Search for this selection" action opening results in context. | top-bar |
| searching-14 | Prefer the system-provided open and save views, which include a built-in search field. | adapt | Use the platform's file open and save dialogs (including the browser's file picker) rather than a custom one. | form |
| searching-15 | Implement a Quick Look generator for custom file types so previews can be shown. | adapt | Files and links the app produces have a preview: a thumbnail in file lists and a preview image and description in link metadata. | images, app-shell |

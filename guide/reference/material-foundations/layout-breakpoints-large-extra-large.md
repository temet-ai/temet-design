---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Breakpoints: Large & extra-large"
source: https://m3.material.io/foundations/layout/breakpoints/large-extra-large
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, app-shell, nav-bar, tabs, panel, spacing, text-styles, reading-page]
---

# Breakpoints

> Breakpoints ensure layouts work across a wide range of devices

## Page structure

Tab "Large & extra-large" of the five Breakpoints tabs. Five "On this page" sections: Navigation, Panes,
Additional panes, Spacing, Special considerations. Opens with a paragraph and two bullets giving the ranges, then
a hero figure. Eight figures, all web-browser or app layout illustrations with captions and numbered callouts
(collapsed / expanded navigation area, single-pane layout, standard side sheet). One "Note:" callout. No do and
don't pairs, no tables, no token widgets.

## Rules, guidance and values

- These breakpoints are most useful for web experiences on laptops and desktops. Some products may not need them;
  choose breakpoints by platform conventions and users.
- Large: widths 1200dp to 1599dp. Extra-large: 1600dp and wider. Hero caption: two panes are recommended for large
  and extra-large (video app).

### Navigation

- Use a navigation rail, collapsed or expanded depending on the amount of content.
- For sorting, filtering or secondary navigation, use tabs or other components inside the pane.
- Figure: large browser, collapsed navigation area on the leading edge, one pane filling the rest.
- An expanded rail suits extra-large windows, where content still has plenty of room. Consider collapsing it when
  space is needed or on pages deeper in the hierarchy. Figure: extra-large browser with expanded navigation and one
  pane.

### Panes

- Two panes are often best; a single pane can work for visually or information-dense content such as video.
  Caption: only use a single pane for dense content or media.
- Fixed-and-flexible: the fixed pane is 412dp by default (figure: two panes, one fixed at 412dp).
- Split-pane: the spacer is visually centred by default, even with an expanded navigation rail; navigation shrinks
  the leading pane so the spacer stays centred (figure: expanded rail plus first pane = 50%, second pane = 50%).

### Additional panes

- Extra-large supports a standard side sheet as a third pane (standard side sheets show content without blocking
  the primary content, e.g. an audio player beside a music app). With the side sheet present, the rail can stay,
  collapse or hide. Don't use more than three panes.
- Note: fixed panes here are recommended at 412dp, but side sheets have a default maximum width of 400dp.

### Spacing

- Leading and trailing margins 24dp; spacer between panes 24dp.

### Special considerations

- Large and extra-large layouts must transition to smaller ones when the app goes from full screen to split screen,
  multi-window starts, or a free-form window is resized.
- Watch typographic elements such as line length for readability at these sizes. Caption: consider how a large
  layout changes at smaller breakpoints (email app, two panes).

## Where Apple's guidance differs

Apple agrees on every point. Apple adds that very large windows keep content horizontally centred
(apple-foundations/layout.md#layout-25) and that text width is restricted by a layout guide
(apple-foundations/layout.md#layout-16), consistent with Material's line-length warning.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-breakpoints-large-extra-large-01 | Large (1200–1599dp) and extra-large (1600dp+) are for laptop and desktop web; design for them where the platform's users need them. | adopt | 1440 px is the design frame (large); extra-large is checked at 1600 px and above. | layout |
| layout-breakpoints-large-extra-large-02 | Use a navigation rail, collapsed or expanded according to the amount of content. | adapt | The nav bar (`--size-nav` 232 px, labelled) at 1200 px and above; the rail (`--size-rail` 56 px) as its collapsed form. | nav-bar, app-shell |
| layout-breakpoints-large-extra-large-03 | Sorting, filtering and secondary navigation go in tabs or controls inside the pane. | adopt | | tabs, page-header, panel |
| layout-breakpoints-large-extra-large-04 | The expanded rail suits extra-large; collapse it when space is needed or on deeper pages. | adapt | The nav bar is expanded at 1440 as well (232 px leaves enough room); it collapses to the rail when a tool page needs width or on deep pages. | nav-bar, tool-page |
| layout-breakpoints-large-extra-large-05 | Two panes are often best; one pane only for dense content or media. | adopt | Main area plus side pane by default at 1440; single region for dense tables, charts or media. | app-shell, layout |
| layout-breakpoints-large-extra-large-06 | In a fixed-and-flexible layout at large and extra-large the fixed pane is 412dp. | adapt | Side pane 412 px at 1200 px and above; the current `--size-pane` (360 px) is Material's expanded value and should become 412 px at the 1440 frame, keeping 360 px for 840–1199. | app-shell, panel |
| layout-breakpoints-large-extra-large-07 | In a split-pane layout keep the spacer visually centred, with navigation shrinking the leading pane. | adopt | Split measures 50% from the window edge including the nav bar. | layout |
| layout-breakpoints-large-extra-large-08 | At extra-large a standard side sheet may form a third pane; navigation may stay, collapse or hide. | adapt | From 1600 px a third region (side pane beside a two-pane main area) is allowed; nav bar may collapse to the rail. | app-shell, panel |
| layout-breakpoints-large-extra-large-09 | Never use more than three panes. | adopt | | app-shell, layout |
| layout-breakpoints-large-extra-large-10 | Side sheets have a default maximum width of 400dp (fixed panes 412dp). | adopt | Side sheet / inspector panel max width 400 px. | panel |
| layout-breakpoints-large-extra-large-11 | Margins 24dp leading and trailing; 24dp spacer between panes. | adopt | `--s5` (24 px) for page margins and gaps between regions. | spacing, app-shell |
| layout-breakpoints-large-extra-large-12 | Transition to smaller layouts on split screen, multi-window or window resize. | adopt | Re-flow live as the window narrows; narrower windows show less. | layout |
| layout-breakpoints-large-extra-large-13 | Watch line length for readability at large sizes. | adopt | Text columns capped at `--measure`; extra width becomes margin and the column centres (apple-foundations/layout.md#layout-25). | text-styles, reading-page |

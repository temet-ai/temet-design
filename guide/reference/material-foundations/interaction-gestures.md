---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Gestures
source: https://m3.material.io/foundations/interaction/gestures
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [interaction, accessibility, motion]
---

# Gestures

> Gestures are all the ways people interact with UI elements using touch

## Page structure

Under the Interaction section. Three summary bullets, then "On this page": Resources (one table: Type / Link /
Status, the Figma design kit, Available); Types of gestures with H3s Tap, Double tap, Long press, Scroll and
pan, Swipe, Predictive back, Drag, Pick up and move, Pinch, Compound gestures. Each gesture is one sentence
plus one video with a caption. No do / don't pairs, no tokens.

## Rules, guidance and values

Summary: gestures help people navigate, act or transform content; UI elements respond to gestures in real
time; tap, scroll and swipe are the common ones. Resources: Material design kit in Figma.

- **Tap**: navigate and interact by touch. Video: tapping a card opens an article.
- **Double tap**: two quick taps zoom in and out. Video: double tapping a photo opens it full screen.
- **Long press**: press for an extended time for more functions. Video: long pressing a list item selects it.
- **Scroll and pan**: slide surfaces vertically, horizontally or any direction. Video: vertical scroll reveals
  more content.
- **Swipe**: horizontal navigation between peer views like tabs, or to complete actions. Video: swiping a list
  item reveals more actions.
- **Predictive back**: on Android, swipe left or right on certain components to go back; before completing,
  the person can continue or stay. Compatible: bottom sheet, navigation bar, navigation rail, search bar, side
  sheet. Video: on a bottom sheet.
- **Drag**: move elements and slide surfaces in and out of view. Video: reorder a list by dragging an item.
- **Pick up and move**: long press then drag to reorder. Video: a calendar event moved to a new time.
- **Pinch**: scale surfaces to navigate between screens. Video: pinch a photo out to full screen.
- **Compound gestures**: move fluidly between gestures, e.g. pan and pinch on a map.

## Where Apple's guidance differs

Apple requires every gesture to have an onscreen button alternative and core functions to be reachable by
more than one interaction (apple-foundations/accessibility.md#accessibility-20,
apple-foundations/drag-and-drop.md#drag-and-drop-02); Material does not say this here. Follow Apple. Apple
also sets a 3 px drag threshold (drag-and-drop-09).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| interaction-gestures-01 | UI elements respond to input in real time. | adopt | Pressed and dragged states appear on the same frame as the input. | interaction |
| interaction-gestures-02 | Tap to navigate and interact. | adapt | Click is the desktop equivalent; targets at least 28 px. | interaction |
| interaction-gestures-03 | Double tap to zoom content. | leave | outside the desktop-only scope: touch-only gesture. | - |
| interaction-gestures-04 | Long press for additional functions or to select. | adapt | Secondary click opens the context menu; checkbox or Shift/Ctrl click selects. | interaction, menu |
| interaction-gestures-05 | Scroll and pan surfaces to move through content. | adapt | Mouse wheel and trackpad scrolling; see interaction-inputs. | interaction |
| interaction-gestures-06 | Swipe between peer views or to reveal and complete actions. | leave | outside the desktop-only scope: touch-only gesture; actions stay visible or in a menu. | - |
| interaction-gestures-07 | Predictive back gesture on sheets, bars, rails, search and side sheets. | leave | outside the desktop-only scope: Android platform gesture. | - |
| interaction-gestures-08 | Drag to move elements and slide surfaces in and out, such as reordering a list. | adopt | Drag to reorder with a 3 px threshold (apple-foundations/drag-and-drop.md#drag-and-drop-09) and a button or menu alternative (Apple: drag-and-drop-02). | interaction, data-table |
| interaction-gestures-09 | Pick up and move: long press then drag to reorder. | adapt | Press and drag in one motion (apple-foundations/drag-and-drop.md#drag-and-drop-26); no long press. | interaction |
| interaction-gestures-10 | Pinch to scale surfaces or navigate. | adapt | Trackpad pinch zooms only charts, images or canvases that support zoom; page zoom stays the browser's. | chart, images |
| interaction-gestures-11 | Let people move fluidly between compound gestures (pan and pinch). | adapt | Zoomable canvases accept drag-pan and pinch together. | chart |
| interaction-gestures-12 | Every gesture has an onscreen button alternative. | adopt | Apple differs (apple-foundations/accessibility.md#accessibility-20): follow Apple: Material omits it. | interaction, accessibility |

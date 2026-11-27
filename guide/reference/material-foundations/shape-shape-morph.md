---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Shape: Shape morph
source: https://m3.material.io/styles/shape/shape-morph
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [shape, motion, button, progress]
---

# Shape: Shape morph

> The M3 shape system includes original shapes, a corner radius scale, and built-in shape morphing

## Page structure

Third of three tabs. "On this page": Using shape morph. A short intro, a bulleted list of platform APIs and three captioned videos. No do / don't, no tables, no token widget.

## Rules, guidance and values

### Intro

The shape library supports morphing between shapes. Morph is used in the standard button group and the loading indicator.

### Using shape morph

- The library and morph are accessed through a platform API: Android uses the Shapes in Compose API (MaterialShapes); web is not currently available.
- Morphing uses the expressive motion scheme (bouncier) by default; it can be switched to the standard scheme (utilitarian).
- Video captions: all library shapes can morph into each other; the standard button group uses morph to show interaction; the loading indicator uses morph to show progress.

## Where Apple's guidance differs

No Apple counterpart on this topic.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| shape-shape-morph-01 | Morph between library shapes to show change. | leave | Dawid's rule: cut corners: the library shapes are rounded; frames keep their cut and do not change shape. | - |
| shape-shape-morph-02 | Use the platform shape API (Compose MaterialShapes); web has none. | leave | outside the desktop-only scope: Android Compose API with no web equivalent. | - |
| shape-shape-morph-03 | Morph uses the expressive (bouncy) motion scheme by default, standard when needed. | adapt | No morph; where shape-related motion exists (a panel opening) it uses the standard easing --ease-out / --ease-state, no bounce. | motion |
| shape-shape-morph-04 | A button group shows interaction by morphing its buttons. | adapt | Joined button groups show the pressed or selected state by fill and border; size and shape do not change (nothing moves on a state change). | button, interaction |
| shape-shape-morph-05 | The loading indicator shows progress by morphing shapes. | adapt | Progress uses the progress bar and an angular spinner, no morph. | progress |

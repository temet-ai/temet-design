---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Shape: Overview & principles
source: https://m3.material.io/styles/shape/overview-principles
also_served_at: [https://m3.material.io/styles/shape]
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [shape, images, progress, motion]
---

# Shape: Overview & principles

> The M3 shape system includes original shapes, a corner radius scale, and built-in shape morphing

## Page structure

First of three tabs (Overview & principles, Corner radius scale, Shape morph). "On this page": Availability & resources; M3 Expressive update; Shape library; Use shapes and text in harmony; Morph shapes to connect function and feeling; Be bold and dare to embrace tension; Shape is versatile, not semantic; Use abstract shapes sparingly; Emphasize aesthetic moments with shape; Shape can be 2.5D. A four-bullet summary follows. Mostly principle sections of a short paragraph with an illustration or video. Figures: an illustration of irregular shapes; the 35-shape set; type-and-shape screens; round and square side by side; 8 shapes with icons (a Caution, captioned "Caution" plus one sentence); six videos. One resources table. No do / don't pairs.

## Rules, guidance and values

### Summary

- Use abstract shapes thoughtfully for emphasis and decoration.
- Use Material shapes for built-in shape morphing.
- Rectangles are fully rounded in all corners by default.
- Individual corners can be adjusted to make asymmetric rectangles.
- Figure caption: abstract shapes can help people express themselves.

### Availability & resources

Design: Shape library in the Figma Design Kit. Implementation: Jetpack Compose (MaterialShapes), Android Views (MDC-Android). All available.

### M3 Expressive update (May 2025)

- 35 new shapes and shape morphing added to the Figma library and Compose.
- New shape principles and refreshed art direction.
- New corner tokens: Large increased (20 dp), Extra large increased (32 dp), Extra extra large (48 dp). Fully rounded corners now use the token full (previously 50% of component size).

### Shape library

35 shapes to apply to designs (figure of the set).

### Use shapes and text in harmony

Shapes echo the visual attributes of M3 typography; use shape and type together so the product feels cohesive. Figure: M3 shapes and Google Sans Flex share roundness. Video caption: shape morphing should respond to user interaction.

### Morph shapes to connect function and feeling

Morph shapes to aid understanding and add delight, to communicate: interaction states (a selected button); actions in progress (a friend typing, a page loading); environmental change (sound, temperature, time of day). Consider reactions to tapping, swiping, scrolling, releasing, long pressing.

### Be bold and dare to embrace tension

Tension comes from an unexpected change in the shape story: contrasting square and rounded shapes, unconventional shapes. Material was historically rounded; sharp shapes add tension and make design more dynamic and memorable. Use tension to convey states, draw attention, or improve aesthetics. Figure: round and square side by side, "Create tension by using a combination of round and square shapes". Video: shapes and motion communicate actions in progress.

### Shape is versatile, not semantic

Do not make shapes literal or give one shape a fixed meaning. A loading indicator may be wavy, but the waveform is not a strict symbol of progress; rotation or morph could show progress too, and waveforms may appear elsewhere (button containers).

### Use abstract shapes sparingly

Be intentional; do not trade clarity for visual design. Consider how shapes balance the composition, fit the product's narrative, and what value they add. Caution: "Shapes without clear meaning behind why they're different can add more visual clutter than delight" (8 shapes with icons). Videos: essential shapes can morph to communicate change; use abstract shapes on imagery and decorative UI.

### Emphasize aesthetic moments with shape

Use shape creatively in graphics, photo cropping, avatar masking and other non-interactive elements; decorative moments give the most freedom.

### Shape can be 2.5D

Shape and motion can make 2D visuals feel 3D, giving depth and volume. Video: apply motion and shape differently on each layer for an illusion of depth.

## Where Apple's guidance differs

No Apple counterpart on this topic (the Apple notes read cover materials, layout, colour and dark mode; none sets a shape language).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| shape-overview-principles-01 | Use abstract shapes thoughtfully, for emphasis and decoration only. | adapt | The system's one shape language is the cut corner; any decorative shape is angular, used only in illustration and empty states. | shape, images |
| shape-overview-principles-02 | Use the library's shapes so morphing comes built in. | leave | Dawid's rule: cut corners: no rounded shape library; the cut rectangle is the only container shape. | - |
| shape-overview-principles-03 | Rectangles are fully rounded in all corners by default. | leave | Dawid's rule: no pills or fully rounded shapes: the default container is cut at top left and bottom right (--cut-s/m/l), other corners square. | shape |
| shape-overview-principles-04 | Individual corners can be set to make asymmetric shapes. | adapt | The system is asymmetric by rule: only top left and bottom right are cut; a corner touching another frame is square. | shape |
| shape-overview-principles-05 | Use a set of 35 expressive shapes. | leave | Dawid's rule: cut corners: no rounded or organic shape set. | - |
| shape-overview-principles-06 | Use shape and type together so they share visual attributes. | adapt | Cut corners echo the angular cuts of Archivo and Big Shoulders Display and the angular icon set; shape page shows them together. | shape, typography, icons |
| shape-overview-principles-07 | Morph shapes to communicate interaction states, actions in progress and environmental change. | adapt | No morph: states change colour, border and fill (interaction page); progress uses the progress bar and spinner, cut-cornered and angular. | interaction, progress |
| shape-overview-principles-08 | Use contrast between shapes (square against rounded, sharp shapes) to create tension and draw attention. | adapt | Tension comes from cut against square: cut corners on free-standing frames, square where frames meet; size of cut (--cut-s/m/l) by size of frame. | shape |
| shape-overview-principles-09 | Do not give a single shape a fixed meaning. | adopt | The cut means only "a frame"; meaning comes from icon, word and colour. | shape |
| shape-overview-principles-10 | Use abstract shapes sparingly and never at the cost of clarity; each must have a reason. | adopt | | shape |
| shape-overview-principles-11 | Caution: shapes that differ without a clear reason add clutter. | adopt | One cut style throughout; shown as a caution on the shape page. | shape |
| shape-overview-principles-12 | Use shape freely in non-interactive decoration: graphics, photo cropping, avatar masks. | adapt | Images and avatars are cropped to the cut-corner frame (clip-path with --cut-s/m/l); avatars are square with a cut, never circles. | images, shape |
| shape-overview-principles-13 | Use shape and motion on layers to give a 2.5D sense of depth. | adapt | Depth comes from the four elevation levels and their shadows, not from shape motion. | elevation, motion |

---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Color"
document: "Macintosh Human Interface Guidelines (1992)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "281-290"
printed_pages: "257-266"
chapters: [Color]
read: in full
guide_pages: [colour, principles, accessibility, interaction, surface, elevation, popover-dialog, menu, divider, status-label, chart]
---

# Macintosh Human Interface Guidelines (1992): Color

## Chapter structure

Chapter 9 has two parts. "Color Design of Standard Interface Elements" covers windows and dialog boxes, menus,
pointers, and highlighting and selection. "Color Application Guidelines" covers studying users, matching complexity to
the user, designing for the Macintosh, designing for black and white first, limiting the number of colours, colours on
gray, beware of blue, small objects, and colour for categorizing information. Figures show a colourised window and
dialog, a novice palette beside a colour mixer, black-and-white then colour icon sets, a "Don't mimic color effects"
example and a limited palette. Rules are short prose sections, each headed by its imperative. PDF page 290 is blank.

## Rules

### Color

#### Introduction

- Colour is added to enhance meaning, not just aesthetics; used carefully it is an extra channel of information.
- Colour is the domain of the user: the user controls it in most cases and can modify or remove the application's
  default scheme.

#### Color Design of Standard Interface Elements

- Colour distinguishes the active window and enhances the frame's controls.
- Colour in the interface should help users focus on their work, not draw attention to the interface itself.

#### Windows and Dialog Boxes

- Windows look consistent from black and white to 8-bit colour. Colour and grays go on frames and controls; the
  window background stays white on all systems.
- Title-bar racing stripes and scroll bars are gray; close, size, zoom and scroll boxes are coloured to be apparent.
- Inactive window borders are gray and recede; the active window's black frame shows it is in front.
- A dialog has a coloured frame but black radio buttons and text.
- Custom windows use the standard window colour table; users change window colours in the Color control panel.
  (Window and control definition functions and the Palette Manager are Toolbox detail.)

#### Menus

- The only colour in menus should be in menus for choosing colours. Colour may guide users through tutorials.
- Use true gray where a 50 percent gray pattern was used: dotted separators and dimmed items.

#### Pointers

- The pointer is always visible. For selecting and choosing it stays black; a colour pointer may vanish on coloured
  backgrounds and adds no information.
- When drawing or typing in colour, the drawing or insertion pointer may take that colour.
- Except multicolour paintbrushes, a pointer has no more than one colour at once.
- Keep the point visible on a similar colour by changing its colour or outlining it in a contrasting colour, one
  pixel wide.

#### Highlighting and Selection

- Menu items, icons and buttons highlight when selected. In black and white that inverts; in colour, colours darken
  rather than reverse.
- The user may set the text highlight colour in Color TextEdit; the application never changes it. The default is
  black.

#### Color Application Guidelines

- First study your users: see how they already use colour in their work (visit graphic artists for a graphics tool)
  and match palettes to their tools (pencils, paint sets).
- Avoid the engineer's or hardware model of colour. Users don't understand hue, saturation and brightness as numbers
  but do understand tools that show ranges of them.

#### Match Complexity to the Level of User

- Make tools easy for novices without limiting experts: preset colour sets for novices; custom sets and colour mixing
  for experts.

#### Design for the Macintosh

- Custom elements fit the Macintosh framework; follow its guidelines and don't imitate other vendors.
- Light comes from the upper-left; the appearance is two-dimensional.
- Designs must work in black and white, the basis of the interface.

#### Design for Black and White First

- Always design for black and white, then colorize.
- Don't show selection by text colour alone: it fails in black and white and for people with colour-deficient vision.
- Don't use colour as the only means of communicating important information. Use it redundantly; add text labels,
  shape, location, pattern or sound.
- Keep black-and-white designs two-dimensional; don't mimic colour effects such as shadows in them.
- Keep a close visual relationship between the black-and-white and colour versions; the application looks consistent
  across bit depths and monitors.

#### Limit the Number of Colors

- Use as few colours as possible: less flashing when the colour table updates and less visual clutter.
- Use colours available in the default system colour tables.

#### Colors on Gray

- Colours look best on neutral gray; they stand out more with gray or black-and-white surroundings.

#### Beware of Blue

- Light blue is hardest to distinguish: avoid it for text, thin lines and small shapes. Avoid adjacent colours that
  differ only in their amount of blue. Blue suits things meant to be unobtrusive, such as grid lines.

#### Small Objects

- People can't tell colours apart in small areas; a coloured object must be large enough to see without effort.
  Several colours in a small object must differ obviously, especially when they carry meaning.

#### Color for Categorizing Information

- If colour codes categories, limit colour elsewhere in the application.
- Offer a small initial set of distinct colours, four to seven, and let the user change them or add more.

## What still holds

- Colour adds meaning, not decoration; it should keep attention on the work, not the interface.
- Never use colour as the only signal; pair it with a label, shape or position.
- Use as few colours as possible; one small, distinct category palette (four to seven), with colour limited
  elsewhere.
- Coloured objects must be large enough to read; light blue fails for text and thin lines.
- Content backgrounds stay neutral; colours read best on neutral grays.
- Menus carry no colour except when choosing colours.
- Preset palettes for novices, custom mixing for experts; avoid number-based colour models in user tools.
- Inactive windows recede; the active one stands forward.
- Not taken: black and white first, the colour table, true gray for dither, darken-to-select, the upper-left light
  source, the black default highlight.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-color-01 | Use colour to enhance meaning, not only aesthetics | adopt | | colour, principles |
| 1992-color-02 | Colour is the user's domain; users can change or remove the default scheme | adapt | Respect system contrast and forced-colours settings; the system keeps one light theme (reference/apple-foundations/color.md) | colour, accessibility |
| 1992-color-03 | Colour keeps attention on the work, not on the interface | adopt | Hueless surfaces; the accent's five uses only | colour |
| 1992-color-04 | Colour distinguishes the active window from the others | adapt | The focused pane shows by its focus ring and selected state, not by a coloured frame | interaction |
| 1992-color-05 | The window background stays white | adopt | | surface |
| 1992-color-06 | Frame controls are coloured to be apparent; title bar stripes and scroll bars gray | leave | superseded by the current HIG: reference/apple-foundations/materials.md | surface |
| 1992-color-07 | Inactive window frames turn gray and recede | adopt | | interaction, elevation |
| 1992-color-08 | A dialog's controls and text stay black even when its frame is coloured | adapt | Dialog text and controls use the same tokens as the page; no coloured frames | popover-dialog, colour |
| 1992-color-09 | Custom windows use the standard colour table so user colour changes apply | adapt | Custom components use the colour tokens, never raw values | colour |
| 1992-color-10 | No colour in menus except menus that choose colours | adopt | | menu, colour |
| 1992-color-11 | Colour may guide users through a tutorial | adopt | Through the accent's current-place use | colour |
| 1992-color-12 | True gray for menu separators and dimmed items | adapt | Separators use the rule token, dimmed items the faint text token | menu, divider |
| 1992-color-13 | The pointer is always visible and stays black for selecting and choosing | leave | outside the desktop-only scope; the OS draws the pointer | interaction |
| 1992-color-14 | A drawing or insertion pointer may take the colour in use | leave | outside the desktop-only scope | interaction |
| 1992-color-15 | A pointer has no more than one colour; outline it to contrast with the background | leave | outside the desktop-only scope | interaction |
| 1992-color-16 | Selected items darken in colour rather than invert | adapt | Selection uses the accent's selection tint and a second cue | interaction, colour |
| 1992-color-17 | The application never changes the user's text highlight colour | adopt | Use the system selection colour for text selection | colour |
| 1992-color-18 | Study how users already use colour and match tools to their practice | adopt | | colour |
| 1992-color-19 | Avoid hue, saturation and brightness numbers in user tools; show ranges | adopt | For colour pickers | colour |
| 1992-color-20 | Preset colour sets for novices, custom sets and mixing for experts | adopt | | colour |
| 1992-color-21 | Follow the platform's guidelines; don't imitate other vendors | adapt | Follow this system's tokens and components | principles |
| 1992-color-22 | Light from the upper left; a two-dimensional appearance | adapt | One consistent light direction for the elevation shadows; surfaces stay flat | elevation |
| 1992-color-23 | Design for black and white first, then colorize | adapt | The principle holds as: the design must work without colour (grayscale check) | colour, accessibility |
| 1992-color-24 | Don't show selection by text colour alone | adopt | | interaction, accessibility |
| 1992-color-25 | Never use colour as the only means of important information; add a label, shape, location or pattern | adopt | Dawid's rule makes status icon plus word plus colour | colour, accessibility, status-label |
| 1992-color-26 | Don't mimic colour effects such as shadows in black-and-white designs | leave | superseded by the current HIG: reference/apple-foundations/materials.md | elevation |
| 1992-color-27 | Keep the colour and non-colour versions closely related across displays | leave | outside the desktop-only scope; bit-depth variants | colour |
| 1992-color-28 | Use as few colours as possible to reduce clutter | adopt | | colour |
| 1992-color-29 | Use colours from the default system colour tables | adapt | Use only the system's colour tokens | colour |
| 1992-color-30 | Colours look best against neutral gray | adopt | Hueless grey surfaces | colour, surface |
| 1992-color-31 | Avoid light blue for text, thin lines and small shapes | adopt | | colour |
| 1992-color-32 | Avoid adjacent colours that differ only in their amount of blue | adopt | | colour, chart |
| 1992-color-33 | Blue suits unobtrusive things such as grid lines | adapt | Grid lines use the neutral rule token, not blue | divider, chart |
| 1992-color-34 | A coloured object must be large enough for its colour to be seen | adopt | Matches color-27 | colour |
| 1992-color-35 | Several colours in a small object must differ obviously when they carry meaning | adopt | | colour, chart |
| 1992-color-36 | When colour codes categories, limit colour elsewhere | adopt | | colour, chart |
| 1992-color-37 | Offer four to seven distinct category colours that users can change or extend | adopt | The chart order | chart, colour |

---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Styles
source: https://m3.material.io/styles
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [overview]
---

# Styles

> Styles are the visual aspects of a UI that give it a distinct look and feel. They can be customized by changing your Material theme.

## Page structure

Same template as the Foundations landing page: no tabs, no "On this page" list, no figures in the text
capture, no do / don't pairs, no tables, no token widgets. In order:

1. H1 "Styles".
2. A two-sentence lede: what styles are, and that they change with the theme.
3. A grid of topic cards, **two per row**, three rows, six cards, each row with a "Copy link" anchor. Each
   card is one link: topic name, then one or two sentences. Alphabetical order:
   - Color: colour expresses style and communicates meaning; with dynamic colour Material puts personal
     colour preferences and individual needs first in systematic colour application. (links to Color > System > Overview)
   - Elevation: the relative distance between two surfaces along the z-axis; all surfaces and components have elevation values.
   - Icons: icons represent common actions; Material Symbols are variable icon fonts at seven weights in three styles.
   - Motion: motion makes a UI expressive and easy to use; transitions help guide users as they navigate. (links to Motion > Overview > How it works)
   - Shape: the shape scale defines container corners, from square to fully circular.
   - Typography: typography makes writing legible and beautiful; the default type scale has contrasting, flexible styles for many uses.
4. Site footer.

Unlike the Foundations cards, several Styles cards use two sentences: a definition, then one fact about
Material's approach (dynamic colour, Material Symbols weights, the shape scale's range). Card illustrations
on the live site are not in the text capture.

## Rules, guidance and values

No rules. By example: a style-section landing page defines each style in one sentence and may add one
sentence on what makes the system's version distinct; each card links straight to the topic's first article.
Values quoted on the cards: Material Symbols come in seven weights and three styles; the shape scale ranges
from square to fully circular.

## Where Apple's guidance differs

No Apple counterpart on this topic.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| styles-hub-01 | A group's landing block opens with one or two sentences: what the group is and how it changes (the theme). | adapt | Overview's Foundations group lede says the foundations are set by the tokens in `tokens-components.css`, not by a switchable theme. | overview |
| styles-hub-02 | Each style card gives a one-sentence definition, optionally a second sentence on this system's distinct take. | adopt | E.g. Shape card: "Corners are cut at top left and bottom right, in three sizes"; Colour: "Hueless greys and one magenta accent". | overview |
| styles-hub-03 | Cards link to the topic's first article; whole card is the link. | adopt | | overview, interaction |
| styles-hub-04 | Regular grid of equal cards with linkable rows or groups. | adapt | Same grid as foundations-hub-04; the guide merges Material's Foundations and Styles into one Foundations group (colour, typography, spacing, shape, elevation, motion, icons, writing, accessibility). | overview, layout |
| styles-hub-05 | Describe shape as a scale from square to fully circular. | leave | Dawid's rule: cut corners: the Shape card describes the cut sizes `--cut-s/m/l` instead. | overview, shape |
| styles-hub-06 | Describe colour through dynamic, user-chosen colour. | adapt | Static colour: the Colour card describes fixed roles and the one accent. | overview, colour |
| styles-hub-07 | Describe the icon set by its variants (weights, styles). | adapt | One angular icon set at 14/16/20 px; the Icons card says so. | overview, icons |

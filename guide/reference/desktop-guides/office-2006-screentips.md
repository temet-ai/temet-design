---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: ScreenTips (Optional)
document: office-2006
chapters:
  - ScreenTips (Optional)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 115-119 (printed pages 115-119)
read: in full
---

# ScreenTips (Optional) (Office 2007 UI guidelines)

## What it covers
ScreenTips bridge the user interface and the Help system. They appear when the pointer rests on a control and show the
control's name, its keyboard shortcut and a short description of how to use it; some also offer F1 to open the related
Help topic. The chapter has two sections: Requirements for ScreenTips (with Displaying ScreenTips) and Best Practices for
ScreenTips.

## Principles
- A ScreenTip names the control, gives its shortcut and briefly says how to use it.
- A ScreenTip over an inactive control explains why it is inactive and how to activate it.
- F1 on a ScreenTip leads to the Help topic for that control.

## Rules and values
### ScreenTips (Optional)
- Figure 115.1: a ScreenTip showing a control name with its shortcut, a description and "Press F1 for more help".

### Requirements for ScreenTips
- ScreenTips are OPTIONAL. If implemented, the rules in this chapter are REQUIRED and all nine required elements MUST
  also be implemented (Application Menu, Ribbon, Tabs, Groups, Controls, Ribbon Resizing, Quick Access Toolbar, Visual
  Appearance, Keyboard Access).

### Displaying ScreenTips
- All controls on the Ribbon MUST display a ScreenTip when the pointer hovers over the control for more than 900 ms.
- ScreenTips SHOULD have a 20 second timeout that makes them disappear automatically.
- ScreenTips MUST disappear when the control is clicked or any key is pressed.
- ScreenTips for Ribbon controls MUST NOT be displayed over the Ribbon. They MUST be displayed 5 pixels (at 96 dpi) below
  the Ribbon, whether the control is at the top or bottom of the Ribbon. (Figure: the same vertical position for the
  Breaks control (A) and the Hyphenation control (B) on different Ribbon rows.)
- ScreenTips MUST be aligned with the left edge of their control. (Figure: the ScreenTip for Underline.)
- ScreenTips MUST be able to display an image along with the descriptive text. (Figure: a ScreenTip with an image.)
- ScreenTips MUST be one of two fixed widths: 318 pixels at 96 dpi when they contain an image, 210 pixels at 96 dpi when
  they do not.
- The width MUST NOT change with the amount of text.
- The minimum height is 50 pixels at 96 dpi; the height may grow with the amount of text.
- The background colour MUST differ from the Ribbon's and the document's, so ScreenTips stand out.
- ScreenTips MUST be able to show different content for the same control depending on whether it is active or inactive.

### Best Practices for ScreenTips
- ScreenTips SHOULD show the name of the control and its keyboard shortcut, if it has one.
- They SHOULD show a brief description of the control when appropriate.
- The name and shortcut SHOULD be left aligned at the top of the ScreenTip and in bold.
- The shortcut SHOULD be to the right of the control name, on the same line, within parentheses and in bold.
- A description SHOULD be in normal weight, 14 pixels (at 96 dpi) below the control name and indented 8 pixels (at 96 dpi)
  to the right of it. (Figure: the position of the descriptive text.)
- ScreenTips SHOULD include a text label at the bottom reading "Press F1 for more help." Pressing F1 while the ScreenTip
  shows SHOULD open Help at the topic for the control. (Figure: the F1 text.)
- Text on ScreenTips over inactive controls SHOULD help users understand why the control is inactive and what to do to
  activate it. (Figure: a ScreenTip explaining how to get the full functionality.)

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-11-01 | Every control in the command area shows a tip when the pointer rests on it | adapt | Every icon-only control has a tooltip; a control with a visible label needs one only when it adds something | tooltip, button |
| o06-11-02 | The tip shows after the pointer rests for more than 900 ms | adapt | The tooltip delay token, 400 ms | tooltip, motion |
| o06-11-03 | The tip times out after 20 seconds | adapt | Hides when the pointer leaves, a key is pressed or Escape is pressed; no timeout needed | tooltip |
| o06-11-04 | The tip disappears when the control is clicked or a key is pressed | adopt | | tooltip, interaction |
| o06-11-05 | The tip is shown 5 px below the Ribbon, never over it, whatever row the control is on | adapt | Below the control with a 4 px gap, flipping above when there is no room; never over the trigger | tooltip |
| o06-11-06 | The tip aligns with the control's left edge | adapt | Centred on the control, kept inside the window | tooltip, layout |
| o06-11-07 | A tip can show an image with the text | adapt | A rich tooltip may hold an image | tooltip, images |
| o06-11-08 | Two fixed widths: 318 px with an image, 210 px without | adapt | A single maximum width token of 240 px, then the text wraps | tooltip, spacing |
| o06-11-09 | Width does not change with the amount of text | adapt | Width follows the text up to the maximum, then wraps | tooltip |
| o06-11-10 | The minimum height is 50 px | adapt | A plain tooltip is about 24 px tall; only a rich tooltip grows | tooltip |
| o06-11-11 | The tip's background differs from the Ribbon's and the document's | adopt | An inverse surface | tooltip, surface |
| o06-11-12 | A control can show different tip text when active and inactive | adopt | | tooltip, interaction |
| o06-11-13 | The tip shows the control's name and its keyboard shortcut | adapt | The name for an icon-only control, the shortcut after it in the modifier order Control, Option, Shift, Command | tooltip, writing |
| o06-11-14 | The tip gives a brief description where appropriate | adapt | A short action phrase, no more than a line or two | tooltip, writing |
| o06-11-15 | Name and shortcut are left aligned at the top and bold | adapt | Name in the tip's label weight; shortcut in the same line | tooltip, typography |
| o06-11-16 | The shortcut follows the name in parentheses and bold | adapt | Shortcut after the name in parentheses | tooltip, typography |
| o06-11-17 | The description is normal weight, 14 px below the name and indented 8 px | adapt | Description on the next line in regular weight; spacing from the spacing scale | tooltip, spacing |
| o06-11-18 | A line "Press F1 for more help." opens the Help topic on F1 | leave | Apple says otherwise: reference/apple-desktop/2014-technologies.md: help is reached by the Help menu and Help buttons; do not create a custom help viewer | - |
| o06-11-19 | The tip over an inactive control says why it is inactive and what to do | adopt | The disabled reason goes in the tooltip | tooltip, interaction |

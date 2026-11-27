---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Introduction
document: office-2006
chapters:
  - Introduction
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 1-10 (printed pages 1-10; cover, licence and contents read for the document's structure)
read: in full
---

# Introduction (Office 2007 UI guidelines)

## What it covers
The Introduction says who the document is for, defines the force of its key words, and lists the implementation
requirements for licensing the 2007 Microsoft Office user interface: thirteen elements, nine of them required, four
optional. Its sections are Who should read this document, Definitions, Implementation Requirements and Additional
Resources. Pages 1 to 3 are the cover and a licence agreement (a non-exclusive, royalty-free licence to use the
interface in registered products, with the guidelines themselves held confidential); the licence text is not noted
further.

The document is 119 pages. Its structure, from the contents (printed page numbers):

| Chapter | Status | Page | Sections |
|---|---|---|---|
| Introduction | - | 8 | Who should read this document; Definitions; Implementation Requirements; Additional Resources |
| Application Menu | Required | 11 | Requirements; Displaying the Application Menu; Application Menu Controls |
| Ribbon | Required | 17 | Requirements for the Ribbon |
| Tabs | Required | 19 | Displaying Tabs; Minimizing the Ribbon; Tab Scrolling; Best Practices for Tabs |
| Groups | Required | 24 | Displaying Groups; Dialog Box Launchers; Best Practices for Groups |
| Controls | Required | 28 | Displaying Controls; Control Layouts; Control Labels; Control Behaviors; Best Practices for Controls |
| Ribbon Resizing | Required | 35 | Defining Groups for Ribbon Resizing; Collapsed Group Behavior; Defining Group Combinations for Ribbon Resizing; Best Practices for Ribbon Resizing |
| Quick Access Toolbar | Required | 49 | Displaying the Quick Access Toolbar; Customizing the Quick Access Toolbar; Displaying Many Controls in the Quick Access Toolbar; Best Practices |
| Visual Appearance | Required | 55 | Application Button; Quick Access Toolbar; Application Title Bar; Tabs; Ribbon Background; Groups; Scrollbars; Status Bar |
| Keyboard Access | Required | 80 | Displaying KeyTips; Dismissing KeyTips; Keyboard Navigation; KeyTip Size and Positioning; KeyTips for Collapsed Groups; Best Practices for KeyTips |
| Contextual Tabs | Optional | 89 | Selecting Contextual Tabs When Inserting a New Object; Showing Contextual Tabs After Selecting an Existing Object; Contextual Tab Labels; Best Practices |
| Galleries | Optional | 94 | Displaying Galleries; In-Ribbon Gallery Navigation Arrows; Displaying Expanded In-Ribbon Galleries; Resizing Expanded In-Ribbon Galleries; Gallery Filters |
| Mini Toolbar | Optional | 107 | Displaying the Mini Toolbar; Dismissing the Mini Toolbar; Controls Displayed on the Mini Toolbar; Displaying the Mini Toolbar with Context Menus |
| ScreenTips | Optional | 115 | Requirements for ScreenTips; Best Practices for ScreenTips |

## Principles
- The 2007 Office interface is a new interface for productivity software; its requirements are the same for client
  applications and web-based applications.
- The document marks every rule by force (MUST, SHOULD, OPTIONAL and their negatives), and by chapter as Required or
  Optional; the notes keep that force on every rule.

## Rules and values
### Introduction
- The document holds the implementation requirements for licensing the 2007 Microsoft Office UI. The requirements are
  the same for client and web-based applications.

### Who Should Read This Document?
- Developers, independent software vendors and component vendors who want to license, or have licensed, the 2007
  Office UI.
- Disclaimer: the 2007 Office UI SHOULD NOT be implemented for websites or web-based applications whose primary purpose
  is browsing, purchasing or downloading content. It was not developed for those tasks.

### Definitions
- MUST, REQUIRED and SHALL: absolute requirements.
- MUST NOT and SHALL NOT: absolute prohibitions.
- SHOULD, RECOMMENDED and NOT REQUIRED: weigh the full implications before choosing a different course.
- SHOULD NOT and NOT RECOMMENDED: weigh the full implications before implementing this behaviour.

### Implementation Requirements
- If you implement the guidelines, you MUST include this notice in the product: "The 2007 Microsoft Office User
  Interface is subject to protection under U.S. and international intellectual property laws and is used by [LICENSEE
  NAME] under license from Microsoft."
- The interface has thirteen elements: Application Menu, Ribbon, Tabs, Groups, Controls, Ribbon Resizing, Quick Access
  Toolbar, Visual Appearance, Keyboard Access, Contextual Tabs, Galleries, Mini Toolbar, and ScreenTips.
- All nine required elements MUST be implemented if any one element is: Application Menu, Ribbon, Tabs, Groups,
  Controls, Ribbon Resizing, Quick Access Toolbar, Visual Appearance, Keyboard Access.
- The four optional elements are NOT REQUIRED: Contextual Tabs, Galleries, Mini Toolbar, ScreenTips. If any one is
  implemented, all nine required elements MUST be implemented.
- A utility with minimal functionality that only appears inside a licensed application that has all nine required
  elements may include only the Application Menu and Quick Access Toolbar, as long as its overall look is consistent
  with the Application Menu, Quick Access Toolbar and Visual Appearance sections.
- Additional controls or navigation elements that the guidelines do not describe MUST be designed to be compatible with
  the 2007 Office interaction model and the overall visual appearance in the guidelines.
- The Microsoft Office Transformer Logo and the decorative background arc are branding elements reserved by Microsoft.
  You MUST NOT include them in licensed UI or products, even where they appear in screenshot examples.
- Figure: the Transformer Logo and the decorative background arc, shown as pictures only.

### Additional Resources
- Lists four web resources: the document's location (msdn.microsoft.com/officeui), a contact address for implementation
  questions, a blog by Jensen Harris on the Office user interface, and a page on 2007 Office UI extensibility.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-00-01 | The same requirements apply to client and web-based applications | adopt | | app-shell, overview |
| o06-00-02 | Do not use this command-surface interface for sites whose main purpose is browsing, purchasing or downloading content | adopt | Keep tool-style command surfaces for task apps, not for shop or download pages | tool-page, overview |
| o06-00-03 | Every rule carries a force: must, must not, should, should not, optional | adapt | Guide pages keep the source's modal force in their own words; no capitalised keywords | principles |
| o06-00-04 | Licensee notice text must appear in a product that uses the interface | leave | outside the desktop-only scope: licence text, not a design rule | - |
| o06-00-05 | The interface is thirteen named elements (nine required, four optional) | adapt | This system takes the ideas element by element; the nine-plus-four split is a licensing split, not a design one | overview |
| o06-00-06 | If any required element is used, all nine must be used | leave | outside the desktop-only scope: licensing condition on the whole bundle | - |
| o06-00-07 | If an optional element is used, all nine required elements must be used | leave | outside the desktop-only scope: licensing condition on the whole bundle | - |
| o06-00-08 | A small utility inside a licensed application may use only the application menu and quick access toolbar | leave | outside the desktop-only scope: licensing exception | - |
| o06-00-09 | Controls and navigation the guide does not describe must fit its interaction model and visual appearance | adopt | A new component is built from tokens and `c-*` classes and follows the same states | principles, interaction |
| o06-00-10 | Do not reuse the vendor's reserved branding marks (Transformer logo, background arc) | leave | outside the desktop-only scope: another vendor's trademarks; this system has its own marks | - |

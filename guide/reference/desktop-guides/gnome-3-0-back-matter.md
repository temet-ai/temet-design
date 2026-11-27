---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: GConf Keys
document: gnome-3-0
chapters:
  - GConf Keys
  - Credit
  - Bibliography
  - General Design
  - Graphical Design
  - Usability
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 10
read: in full
---

# GConf Keys, Credit, Bibliography (GNOME HIG 3.0)

## What it covers
Three short parts: the "GConf Keys" page (under Desktop Integration) on writing key descriptions, the Credit chapter listing authors, illustrators and reviewers, and the Bibliography with its three sections (General Design, Graphical Design, Usability). Only GConf Keys holds guidelines; Credit and Bibliography are lists.

## Principles
- None stated beyond the rules below.

## Rules and values
### GConf Keys
- Every GConf key must have a long and a short description. Many keys have no interface in the application, so for an administrator editing values from another application the description is the only interface.
- Short description: fewer than 8 words, describing the purpose of the key.
- Long description: complete in describing the possible values and what each does to the application.
- Example 2-8, descriptions for gnome-terminal keys:

| Key | Short description | Long description |
|---|---|---|
| background_type | Background type | Type of terminal background. May be "solid" for a solid color, "image" for an image, or "transparent" for pseudo-transparency. |
| delete_binding | Effect of the Delete key | Sets what code the delete key generates. Possible values are "ascii-del" for the ASCII DEL character, "control-h" for Control-H (AKA the ASCII BS character), "escape-sequence" for the escape sequence typically bound to backspace or delete. "escape-sequence" is normally considered the correct setting for the Delete key. |

- Neighbouring pages in this part's navigation: Placing Entries in the Applications Menu; Mapping Document Types to Applications (not in this slice).

### Credit
- The page says lists are in alphabetical order and asks readers to email the authors or file a bug if omitted. Four lists follow.
- 13.1 Active Authors: Calum Benson, Bryan Clark, Seth Nickell (email addresses given).
- 13.2 Additional Illustrations: Mihai Anca, Denis Anisimov, Wouter Bron.
- 13.3 Retired/Inactive Authors: Coleen Baik, Adam Elman, Colin Z. Robertson, Maciej Stachowiak.
- 13.4 Reviewers and Contributors: Chip Alexander, Kathy Fernandes, John Fleck, Andrea Mankoski, Nils Pederson, Sebastian Rittau, Christian Rose, Sharon Snider, Suzanna Smith, Matthew Thomas.

### Bibliography
- The bibliography lists books and other resources for engineers, interface designers and human-factors specialists, by topic without particular order; a final section covers online resources and organisations (not present in these pages).
- General Design: Dreyfuss, *Designing for People* (Allworth Press, 2003; reprint of a 1960s classic); Mandel, *The Elements of User Interface Design* (Wiley, 1997); Norman, *The Design of Everyday Things* (Doubleday, 1990).
- Graphical Design: Horton, *The Icon Book* (Wiley, 1994); Misjksenaar and Westendorp, *Open Here: The Art of Instructional Design* (Thames & Hudson, 1999); Mullet and Sano, *Designing Visual Interfaces* (Prentice Hall, 1995); Rubin, *Handbook of Usability Testing* (Wiley, 1994); Tufte, *Envisioning Information* (Graphics Press, 1990) and *The Visual Display of Quantitative Information* (1992); Williams, *The Non-Designer's Design Book* (Peachpit, 1994).
- Usability: Arlov, *GUI Design for Dummies* (IDG, 1997); Cooper and Reimann, *About Face 2.0* (Wiley, 2003); Cooper, *The Inmates are Running the Asylum* (SAMS, 1999); Isaacs and Walendowski, *Designing from Both Sides of the Screen* (New Riders, 2001); Nielsen, *Usability Engineering* (Morgan Kaufmann, 1993); Tognazzini, *Tog on Interface* (Addison-Wesley, 1992).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-bm-01 | Give every configuration key a long and a short description, because some keys have no interface | adapt | Every setting in a settings page has a label plus help text, since an admin sees only the text | form, writing |
| g30-bm-02 | Short description under 8 words stating the key's purpose | adapt | A setting label of fewer than 8 words | form, writing |
| g30-bm-03 | Long description lists every possible value and what each does | adopt | Help text under the setting names each value and its effect | form, writing |
| g30-bm-04 | GConf key storage and administrator editing | leave | outside the desktop-only scope: GConf programming interface and configuration registry | - |
| g30-bm-05 | Credit lists of authors, illustrators and reviewers | leave | outside the desktop-only scope: document credits, not interface practice | - |
| g30-bm-06 | Bibliography of design, graphic and usability books | leave | outside the desktop-only scope: reading list, not interface practice | - |

---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Spacing: Tokens
source: https://m3.material.io/styles/spacing/tokens
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [spacing]
---

# Spacing: Tokens

> Spacing is the distance around and between component and layout elements

## Page structure

Third of three tabs. A starred Note at the top. "On this page": System spacing tokens (sub-heading Nested units); Component spacing. The System spacing tokens section holds an unreadable token widget ("Close"). Two figures (the 0x to 9x token scale; nested units), each captioned. No do / don't, no tables in the text.

## Rules, guidance and values

### Note

The spacing system tokens are used only in Jetpack Compose.

### System spacing tokens

- A linear range of recommended values covering most spacing needs. Base unit md.sys.measurement.space100 = 8 dp.
- The page widget was not readable, and `_tokens.md` (Google's published token files, https://github.com/material-components/material-web/tree/main/tokens/versions/latest/sass) has no spacing file, because the tokens are Compose-only. What the page text and figures give: main units are multiples of 8 dp across a 0x to 9x range (0, 8, 16, 24, 32, 40, 48, 56, 64, 72 dp, names space0 to space900 by the multiplier pattern); the overview figure confirms 48, 56, 64, 72 at the top.

#### Nested units

Values that are not multiples of 8 also occur (2, 4, 6, 10 dp). Material defines only the recommended nested units: 0.25x (2 dp, space025), 0.5x (4 dp, space050), 0.75x (6 dp, space075), 1.25x (10 dp, space125), the ones used in common layouts or components. (Token names follow the multiplier pattern from the Applying tab; the exact names were in the unreadable widget.)

### Component spacing

- Most component spacing attributes map to system tokens. Spacing logic such as adaptive design or density is applied on the component attribute.
- New naming: all component spacing attributes use padding, margin and gap with positional words horizontal, vertical, leading, trailing, top, bottom. Example: "Medium button: leading padding".
- Old tokens used "space" for everything: leading-space, trailing-space, top-space, bottom-space, between-space. Example: "Medium button: leading space".

## Where Apple's guidance differs

No Apple counterpart on this topic.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| spacing-tokens-01 | Use system spacing tokens as a linear range covering most needs. | adapt | --s1..--s8 in tokens-components.css, for web, not Compose only. | spacing |
| spacing-tokens-02 | Base unit 8 dp (space100). | adapt | Base 4 px (--s1); Material's 8 dp → --s2. | spacing |
| spacing-tokens-03 | 0 (space0). | adopt | 0, no token needed. | spacing |
| spacing-tokens-04 | 16 dp (space200). | adapt | --s4. | spacing |
| spacing-tokens-05 | 24 dp (space300). | adapt | --s5. | spacing |
| spacing-tokens-06 | 32 dp (space400). | adapt | --s6. | spacing |
| spacing-tokens-07 | 40 dp (space500). | adapt | No step; use --s6 or --s7 by context. | spacing |
| spacing-tokens-08 | 48 dp (space600). | adapt | --s7. | spacing |
| spacing-tokens-09 | 56 dp (space700). | adapt | No step; use --s7. | spacing |
| spacing-tokens-10 | 64 dp (space800). | adapt | --s8. | spacing |
| spacing-tokens-11 | 72 dp (space900). | adapt | No step; --s8 is the largest. | spacing |
| spacing-tokens-12 | Nested units 2 dp (0.25x) and 6 dp (0.75x). | adapt | No step; 2 px only for borders and focus offsets; 6 px rounds to --s1 or --s2. | spacing |
| spacing-tokens-13 | Nested units 4 dp (0.5x) and 10 dp (1.25x). | adapt | 4 → --s1; 10 → --s3 (12 px). | spacing |
| spacing-tokens-14 | Define only nested units that common layouts and components use. | adopt | | spacing |
| spacing-tokens-15 | Apply adaptive and density logic on the component attribute, mapped to system tokens. | adopt | Density changes the component's block padding token, not the scale. | spacing, layout |
| spacing-tokens-16 | Name component spacing by padding, margin, gap plus horizontal, vertical, leading, trailing, top, bottom; not "space". | adopt | Spec tables use e.g. "Button: inline-start padding --s3". | spacing |

---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Advanced customizations: Adjust existing colors
source: https://m3.material.io/styles/color/advanced/adjust-existing-colors
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [colour, accessibility]
---

# Advanced customizations: Adjust existing colors

> Apply, define, or adjust colors to create a fine-tuned, unique color experience

## Page structure

Fourth of four tabs. "On this page" lists three sections but the body has four: Define your own baseline scheme; Define your own dynamic scheme; Use color fidelity; Harmonize colors. Each has a one-line statement then **Why**, **How**, **Best practices**; each Why holds one diagram with caption (some numbered). Harmonize has two diagrams (static vs harmonised; the limited hue range). No do / don't pairs, tables or token widgets.

## Rules, guidance and values

One intro line: you can control the algorithm's output to change how colours look within the default roles.

### Define your own baseline scheme

- Why: keep the app's colours static (not dynamic), for instance to reflect brand colours. Supply input colours for primary, secondary, tertiary and neutral; Material returns the regular roles derived from them. Figure: a two-tree logo in dark green, orange and pale blue; each colour becomes a set of role chips (primary, secondary, tertiary).
- How: in Theme Builder input primary, secondary, tertiary, neutral and neutral variant; the generated roles are used as in any Material scheme.
- Best practices:
  - Primary and tertiary are the most prominent; tertiary complements primary by a hue change. Secondary, neutral variant and neutral share primary's hue but are progressively less chromatic, in that order. Put each input in the right category to keep these relationships.
  - Toggle colour fidelity if results look unexpected.
  - If the 26+ standard roles don't suffice, define custom roles.

### Define your own dynamic scheme

- Why: control appearance while respecting dynamic colour, e.g. match the wallpaper but more vibrant. Figure: a red floral wallpaper producing (1) default-spec chips and (2) more vibrant custom-spec chips.
- How: Material generates schemes from hue and chroma values per group (primary, secondary, tertiary, neutral, neutral variant); supply your own hue and chroma per group, define a scheme variant, and call Material Color Utilities to generate role values.
- Best practices: define custom roles only if no other solution works; toggle fidelity if results differ from intent; define custom roles for more control if the default roles fall short.

### Use color fidelity

- Why: scheme colours are mapped to tones that give accessible foreground/background contrast; sometimes those tones stop a colour looking as intended (too light to look vibrant). Fidelity adjusts tones to match the intent without harming contrast. Figure: a dark purple input gives (1) similarly dark roles with fidelity, (2) lighter roles without.
- How: Theme Builder's "match color" toggle per input colour; on by default for custom baseline schemes and static colours. In code, a boolean per role.
- Best practices: try fidelity on and off when making a baseline scheme or static colours; because it changes tones, always pair background roles with their matching "on" foreground role.

### Harmonize colors

- Why: static colours (those that don't change with wallpaper or content) can clash with dynamic colours. An optional harmonise function shifts their hue toward the primary's, since colours closer in hue look better together. Figure: a green-primary scheme with static blue and orange; harmonised, both move toward green on the colour wheel.
- Harmonisation limits how far a hue may move so meaning is kept: colours get warmer or cooler but never look like another colour. Figure: a red can go cooler or warmer but never purple or orange.
- How: Theme Builder's overflow-menu toggle per static colour; in code, MCU's Blend function.
- Best practices: check results under many schemes, since the shift depends on primary; don't harmonise colours that must stay exactly the same, such as brand colours.

## Where Apple's guidance differs

No direct Apple counterpart for tone algorithms. Apple agrees that brand and meaningful colours keep their exact values (apple-foundations/color.md#color-25) and limits the palette to one coordinated set (apple-foundations/color.md#color-29); Material's secondary and tertiary brand hues give way to that: follow Apple (one accent, hueless neutrals).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-advanced-adjust-existing-colors-01 | Define your own static baseline scheme from brand input colours, deriving the standard roles from them. | adapt | The `:root` palette is the system's own baseline: magenta input gives the accent set, a hueless input gives the greys. | colour |
| color-advanced-adjust-existing-colors-02 | Inputs go in the right category: primary and tertiary prominent (tertiary a hue shift); secondary, neutral variant and neutral share primary's hue with falling chroma. | adapt | Apple differs (apple-foundations/color.md#color-29): follow Apple: one accent (primary role) only; neutrals have zero chroma; no secondary or tertiary hue. | colour |
| color-advanced-adjust-existing-colors-03 | If the standard roles fall short, add custom roles rather than bending existing ones. | adopt | Add a token with a stated pairing (see color-advanced-define-new-colors). | colour |
| color-advanced-adjust-existing-colors-04 | Define a custom dynamic scheme by setting hue and chroma per colour group and generating values. | adapt | Hue and chroma are fixed per group by hand: greys chroma 0, accent one magenta hue, status hues one each. | colour |
| color-advanced-adjust-existing-colors-05 | Role tones are chosen first for contrast; a colour's look is adjusted only without harming contrast. | adopt | Accent and status values are tuned to look right but each must still pass its pair check. | colour, accessibility |
| color-advanced-adjust-existing-colors-06 | Use colour fidelity (match the input colour's tone) when the derived tone loses the intended look; try it on and off. | adapt | `--accent` #B0135F is the brand tone itself (fidelity on); its container and strong steps are derived around it. | colour |
| color-advanced-adjust-existing-colors-07 | After any tone change, always pair a background with its own "on" foreground. | adopt | Pair table on the colour page (`--on-accent` on `--accent`, status text on its subtle fill). | colour |
| color-advanced-adjust-existing-colors-08 | Harmonise static colours toward the primary hue, within a limit that keeps their meaning (warmer or cooler, never another colour). | adapt | Status hues may lean slightly toward magenta only within their colour name; checked through the red-green simulation. | colour |
| color-advanced-adjust-existing-colors-09 | Check harmonised colours under every scheme they may meet. | adapt | One scheme: check under default and `prefers-contrast: more`. | colour, accessibility |
| color-advanced-adjust-existing-colors-10 | Never harmonise colours that must stay exactly the same, such as brand colours. | adopt | The magenta and third-party logo colours are never shifted. | colour, images |

# temet-design

Guidance for coding agents working in this repository.

## Wording

Review text in context. When the current item is clear from its menu, row, selection or dialog,
use familiar action labels such as Rename, Duplicate, Copy, Paste and Delete. Do not repeat the
item's name or type in every action. Add it only when needed to distinguish the target or operation.
Accessible names may add target context to distinguish repeated controls.

Every subtitle, caption and help line must add useful information beyond nearby text. Remove
paraphrased headings, obvious instructions and repeated conclusions. State rules directly, without
slogans or rhetorical contrasts. The guide's Writing page owns the detailed rules and examples.

## What is here

The work so far is the design system guide in `guide/`: one HTML file, `guide/guide.html`
(gitignored), built from Python page modules. The rest of the tree (`.github/workflows/`,
`docs/RELEASING.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/privacy.md`,
`scripts/render-homebrew-formula`) is release scaffolding for a planned Rust binary named
`temet-design`. There is no `Cargo.toml` yet, so CI and the release workflow cannot pass until
one exists, and the cargo commands in CONTRIBUTING.md do not apply to the guide.

Some docstrings, such as the one in `guide/checks/click.mjs`, give paths as `design/guide/...`.
The guide is at `guide/`.

## Commands

Every script finds its files from its own path, so they run from any folder.

```bash
cd guide
python3 -I build.py                     # writes guide.html; stops on a bad built_from, link or token
python3 -I checks/run.py                # structure, tokens, text and trace checks; exit status is the verdict
python3 -I checks/run.py button link    # only these pages; their findings fail instead of warn
python3 -I checks/run.py components     # an area, or a file such as components.extra.css
python3 -I checks/run.py --strict       # every warning fails; the finished guide passes this
python3 -I checks/selftest.py           # proves the build and the checks still catch what they should
node checks/click.mjs                   # real mouse and key events in headless Chrome at 1440 px
node checks/cuts.mjs [ids]              # text or icons in a cut corner, or past their frame's edge, at 1440 px
../scripts/hooks/test-hooks             # tests the private-word hooks in a throwaway repository
```

## How the guide is built

- `kit.py` defines the six sections: `start`, then the five layers `foundations`, `blocks`,
  `components`, `patterns`, `templates`. A page is one `page(...)` call made of `sec(...)`
  sections, using the helpers `usage`, `anat`, `variants`, `bp`, `dd`, `specs`, `tok`, `link`
  and `date_example`. Page modules do `from kit import *`, so a local name that matches a
  helper silently replaces it.
- `ia.py` is the page list: id, section, group, title, in nav order. `build.py` stops on a
  page whose section, group or title differs from it, and draws a stub for any page no module
  defines.
- `pages_<section>.py` holds one section's pages. `kit.load_pages()` imports them in section
  order; each `page()` call registers itself on import.
- `built_from` may name only pages in lower layers; `build.py` refuses anything else.
- `tok("--name")` leaves a placeholder that `build.py` fills from the `:root` blocks, read by
  `checks/cssread.py` (it also adds sums such as `tok("--s2 + --s2")`). An unknown token stops
  the build. Specs tables never hold a typed value.
- CSS: `tokens-components.css` holds every token and every `c-*` component class; `site.css`
  holds the guide's own layout classes; each section adds `<section>.extra.css` and
  `<section>.extra.js`. `checks/tokens.py` fails raw colours, px sizes and durations outside
  `:root`, and any `.extra.css` selector that names a `c-*` class.
- `build.py` joins all the CSS, `sprite.html` (the icons, used as `icon("name")`), the
  `.extra.js` files and `router.js` into `guide.html`. `router.js` does hash routing, the nav,
  the table of contents and the anatomy number marks, and provides `window.D`, `window.FADE`,
  `window.PLAY` and `window.SETOPEN`.
- `trace/<area>/<id>.md` maps every practice in a page's reference notes to the place the page
  follows it, or to an allowed reason for not following it (`REASONS` in `checks/trace.py`).
  Run with no names, the checks report a page's findings as warnings until its trace file
  exists, and as failures after (`checks/common.py`).

# ui: the design system as React components

`@temet-ai/design` holds the system the guide in `../guide` describes, as React 19 + TypeScript components that any
React app can use: a Vite app (temet-cms's admin) or a Next.js app. The guide's pages are the specification; this
package is the implementation.

## Commands

```bash
npm run sync          # regenerate tokens, icons and every part's style.css from the guide (see "One source")
npm run typecheck
npm run build         # sync, then dist/ (one module per file, dist/styles.css, dist/base.css, .d.ts), then guide/motion.js
npm run dev           # the playground at http://127.0.0.1:5180: every part by layer
```

## Layers

`src/foundations` → `src/blocks` → `src/components` → `src/patterns` → `src/templates`. A part imports only from the
layers before its own, never from a later one; within a layer it may use a part beside it if that part does not use it
back. Each part lives in its own folder named after its page id in `../guide/ia.py` (`components/text-field`,
`patterns/popover-dialog`), holding `PascalCase.tsx` files and `style.css`, and is exported from its layer's `index.ts`.

A part is built from the parts below it, in markup and in behaviour:
- a component renders `Icon`, `Surface`, `Text`, `Line`, `Button` and so on instead of writing their markup again;
- a movement comes only from `src/foundations/motion.ts` (`section`, `grow`, `unfold`, `fold`, `show`, `hide`, `pane`,
  `edge`, `collapse`, `buildUp`, `arrive`, `change`, `swap`); a part never calls `element.animate()` for a movement
  the system defines;
- every value is a token (`var(--…)`); no typed colour, size or duration in a `.tsx` file.

## Markup and behaviour

- The DOM matches the guide's drawing of the same part: the same `c-*` classes and structure, so the guide's CSS and
  the package's CSS are one. `../guide/parts/<layer>/<id>.py` writes the markup; `../guide/pages_<layer>.py` holds the
  page's Behaviour, Keyboard and Accessibility sections. Follow them; where the guide is silent, follow WAI-ARIA APG.
- Props: semantic (`kind`, `size`, `icon`, `loading`), controlled and uncontrolled where a part holds state
  (`open`/`defaultOpen`/`onOpenChange`), native props passed through to the root element, `className` merged with `cx`.
  A `state` prop draws a state on purpose, for pictures in the guide.
- A part with state, effects or handlers starts with `"use client";` so Next.js renders it on the client. Nothing reads
  `window` or `document` while rendering; only in effects and handlers.

## One source

While the guide still draws its own pages, the guide is the source of the tokens, the icons and the CSS:
`scripts/sync.mjs` splits `../guide/tokens-components.css` into `src/foundations/css/*.css` and one `style.css` per
part (by the `c-*` class each rule styles), and `../guide/sprite.html` into `src/foundations/icon-shapes.ts`. Those files
are generated: change the guide's file and run `npm run sync`. A part that needs a new class or rule adds it to the
guide's `tokens-components.css` in the part's block. The motion runs the other way: `src/foundations/motion.ts` is the
source and `npm run build:guide-motion` writes `../guide/motion.js`.

When the guide is rebuilt on this package, the direction flips and the package's files become the only source.

## Checking a part

No test files or check scripts in this package. Check a part by `npm run typecheck`, `npx vite build`, and by looking:
add `playground/parts/<id>.tsx` (its variants and states, as the guide's page shows them) and one line in
`playground/parts/index.ts`, build the playground, and compare its screenshot at 1440 px with the guide's drawing.

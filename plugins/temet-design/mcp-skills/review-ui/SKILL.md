---
name: review-ui
description: Check a change to a React app that uses @temet-ai/design against the design system's rules - raw HTML controls, direct Blueprint imports, hand-written colours and undocumented props. Use after writing or changing UI in such an app, and when asked to review UI code there.
---

# Review UI against @temet-ai/design

Check the changed files (`git diff --name-only`, then the `.tsx` and `.jsx` among them), not the
whole app.

## Checks

1. Raw controls. Search the changed files for `<button`, `<input`, `<select`, `<textarea` and
   `<table`. Each one must become the package's `Button`, `InputGroup`, `HTMLSelect`, `TextArea`
   or `HTMLTable`.
2. Imports. Components come only from `@temet-ai/design`, icons only from `@blueprintjs/icons`.
   An import from `@blueprintjs/core`, `@blueprintjs/select`, `@blueprintjs/table` or another
   Blueprint package is a finding.
3. Statuses and panels. A status drawn as a coloured span, dot or word is a finding: it must be a
   `StatusTag`. A bordered `div` used as a panel or card must be a `CutPanel`.
4. Colours and sizes. A hex, `rgb()` or `hsl()` colour, or a `box-shadow`, in a `style` prop or the
   app's CSS is a finding: the theme sets them.
5. Props. For each part used in the change, call `docs-show` with its id (ids come from
   `docs-list`). Every prop the code passes must be in that part's Props. An undocumented prop is
   a finding.
6. Rules. Read the Rules docs page with `docs-show` (its id is in `docs-list`) and check the
   change against each rule.

## Report

List each finding as `file:line`, what is wrong and the part or prop to use instead. Fix them when
you were asked to build or change the UI; otherwise report them. Say when there are none.

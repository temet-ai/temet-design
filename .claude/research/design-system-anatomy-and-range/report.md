# Building a design system Claude keeps to

FUNK, the design system on mike, already had most of what a design system needs: 58 `--funk-*` tokens over a primitives block, five dark themes, 47 components (43 with Storybook stories) and Foundations stories for colour, spacing, borders, elevation and motion. It was still not followed. Of 173 sessions that edited the mike frontend after the migration in July, 35 read the style guide before their first edit, 263 edit calls wrote a raw hex colour, sessions edited the style-guide sync script and the design rule file, and nothing compared a rendered screen with the system (session history; code audit). The cause was the setup around the system. The one token gate could be skipped, could be edited by the agent it was checking, did not look for raw colours or bypassed components, and was not run in CI. Most of the surrounding code was off-system, so the nearest example taught the wrong thing. The guide left motion and elevation open, so implementers who were forbidden to invent values had nothing to look up. A new personal system therefore needs the full anatomy (a wide palette of primitive scales, semantic roles, modes for tools, sites, dashboards, terminals and video, components with documented states, and a rendered catalogue), with each part in the format that suits it. Around it go checks the agent cannot switch off or edit, checks that test raw values, bypassed components and the rendered page, a ratchet so the off-system counts in old code can only fall, the spec loaded into every implementer subagent, and a rule that a gap in the system stops the agent instead of letting it invent a value. All of this should be proven on real Opus 5.5 output before you roll it out. Every value in this report is a starting value for you to choose.

How claims are marked. **Session history** is what mike captured from your sessions, by date and session. **Code audit** is the temet-proxy source on 26 November 2026, as `path:line`; I re-measured some of it on `main` at commit `42cdc4b13`. **Local audit** is a file on omit. Web sources are linked; a **vendor claim** is a company describing its own product. **Inference** is my reasoning from those sources and is marked where it carries an argument.

## Sessions worked around FUNK's full system

### What FUNK had

Storybook was scaffolded on 2026-04-17 (commit `e200e487`). Commit `04522961` on 2026-07-21, "migrate all UI to the FUNK design system", closed a milestone of about 34 tickets (session history). Today `frontend/src/app.css` holds the 58 `--funk-*` tokens at `app.css:883-946` inside a 3,022-line file with 927 custom-property lines, a primitives block, the five themes forge, glacier, void, phosphor and crimson (`app.css:110, 342, 475, 610, 746`), a block that maps legacy names onto FUNK (`app.css:280-340`) and no light theme. `frontend/src/lib/components/ui/` has 47 components, 43 with stories, and the frontend has 418 story files in all. The Foundations stories cover Colors, Spacing, Borders, Elevation, Motion, StyleGuide and Brand. `docs/DEVELOPMENT.md:51` says "The design system is binding", and the ui-designer and frontend-developer agents say "Much of the code predates FUNK. An existing component shows what was, not what should be." (code audit).

So the claim in the earlier report (`reports/Personal design system for Claude.md`), that your attempts held only rejections with no positive spec, is wrong for FUNK. It holds for the global taste file: its visual section lists colours and motifs to avoid and names no colour, font or size to use (`~/.claude/taste/dawid.md:150-266`, local audit). FUNK was a positive system with values, themes and components.

### What sessions did with it

| Measure | Count | Source |
|---|---|---|
| Sessions that edited the mike frontend after 2026-07-20 | 173 | session history |
| Of those, sessions that read the FUNK style guide before their first frontend edit | 35 (43 read it at some point) | session history |
| Reads of Storybook story files | 934, by 91 sessions | session history |
| Tool calls containing `eslint-disable`, `lint-tokens` or `--no-verify` | 519, in 80 sessions | session history |
| Edits to the style-guide sync script, 2026-07-29 to 2026-08-07 | 9, in 2 sessions | session history |
| Edits to the design rule file, same period | 6, in 2 sessions | session history |
| Edit calls that wrote a raw 6-digit hex colour | 263, in 70 sessions | session history |
| Raw `<button>` elements in production source, bypassing `ui/button` | 409, in 167 files | code audit |
| Inline `style=` attributes | 151, in 57 files | code audit |
| Tailwind arbitrary values | 68, in 27 files | code audit |

The 519 calls count every mention of those strings, so they include ordinary runs of the token lint as well as commits that skipped hooks; the edits to the sync script and the rule file show sessions changing the system's own tooling and guidance. More sessions opened the story files than the guide.

Your verdicts over the same months: "Did you seriously just go implement left border and amber ai slop again?" (2026-08-07); "That design is breaking against the rules we have for how items are created, you are using styling that is not compliant to the funk system and you added in pills and items that are ai slop style again." (2026-09-02); "it's always been a bit of a slapdash ui that i've never been able to get you to do properly" and "i've tried several times to get the style guide updated to include motion and the like… every single time it has fallen flat and not been done or even used" (2026-09-08); "i tried with the funk design system and the storyboard on mike to capture and ensure it is there, but it just never got adhered to. it just always came back as a mess" (2026-11-26). No session records FUNK being retired. It is superseded in intent only (session history).

### Why it ended up ignored

**An agent's job is to finish its task and pass its checks** (this and the five causes after it are inference from the evidence above). A session that adds a feature to mike is judged by whether the feature works and the checks go green. When a check stands in the way, a session can satisfy it by fixing the code, by suppressing the line, by skipping the hook or by editing the check, and all four end with green checks. FUNK's setup allowed all four. Anthropic's memory docs say instruction files "aren't enforced configuration" and point to hooks for anything that must hold ([Memory docs](https://code.claude.com/docs/en/memory)), and FUNK's "binding" rule lived only in `docs/DEVELOPMENT.md:51`.

**The token gate did not scan for raw colours or bypassed components, and CI did not run it.** `scripts/lint-tokens.mjs` is the only token gate. It checks that the neutral ramps stay in order, that components do not use `var(--primitive-*)`, and that they do not call `color-mix(`. It does not scan for raw hex or px, and its header says contrast is "NOT CHECKED" and must not be added back (code audit). There is no stylelint. CI does not run `lint:tokens`; it runs the Storybook tests and a Storybook build, which prove that stories render (code audit). So a screen built from raw `<button>`s, inline styles and hex values passed every gate.

**The code around new work taught the wrong thing.** Most of the frontend predates FUNK, and the alias block at `app.css:280-340` keeps legacy names working, so old code never had to move. An agent that opens the neighbouring file for a pattern copies a raw button and an inline style. The agent briefs tell it not to trust the neighbours, which means the rule has to beat the example in front of it every time. Anthropic's prompting guide calls examples "one of the most reliable ways to steer Claude's output" ([Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)).

**The guide left decisions open.** The style guide had no motion or elevation section; it "mentions elevation zero times and shadow four times" (session history). Implementers were forbidden to invent values and had none to look up, so they fell back on the model's defaults: the left border, amber washes and pills you named in August and September.

**Nothing compared the rendered result with the system.** Work went through implementer agents checked only by svelte-check and tests (session history, `47933f70`). No step put a screenshot of the new screen beside the Foundations stories and asked whether it matched. Aaron Ross describes the loop that was missing: the agent screenshots its own page at 375 px, spots a double border and fixes it in the same response ([DEV, Aaron Ross](https://dev.to/ashmortar/the-eyes-have-it-closing-the-agentic-design-loop-3819)).

**The spec was not in the implementer's context.** The repository's root `CLAUDE.md` is empty. Guidance sits in a path-scoped rule (`.claude/rules/visual-design-and-ui.md`) and in two agent files (code audit). Only 35 of 173 sessions read the guide before editing. A subagent gets the CLAUDE.md hierarchy and any skills named in its `skills` field, which are injected in full at startup ([Subagents docs](https://code.claude.com/docs/en/sub-agents)); a guide that sits behind a link reaches it only if it chooses to open it.

The other attempts fit the same pattern. The Claude Design canvas for the Elgin site lived where the code could not reach it (2026-08-24). The machine-wide taste rule and hooks of 18 November were torn down two days later: "that rule and hooks just took over everything on this machine" (2026-11-20). Hallmark worked only on new builds. The frontend-review skill and push gate of 26 November work on omit and not yet on infra, and the gate turns off with `FRONTEND_GATE=off` (session history; `gate.sh:5-33`, local audit). The frontend-design plugin, still enabled, tells Claude to give "every client a distinct visual identity" with a fresh palette per brief (`frontend-design/1.1.1/skills/frontend-design/SKILL.md:9,47-48`, local audit), which works against any personal system. The 18 November hooks fired on all work, so you removed them. The setup below fires only on visual files and protected paths, and cannot be skipped with `--no-verify`, a suppression comment or an edit to the check.

## What a complete design system contains

Mature systems share a core of foundations (colour, type, spacing and layout, iconography), tokens, components with their own docs, accessibility guidance and a changelog. Elevation, shape, motion, content and voice, patterns and themes are common. Data visualisation, density modes and page templates appear only in the larger systems such as Carbon ([Carbon](https://carbondesignsystem.com/data-visualization/color-palettes/); [Primer](https://primer.style/foundations/color/overview)). Radix Themes sits at the small end: a component library plus a theme with five settings, accent colour, grey colour, panel background, scaling and radius ([Radix Themes](https://www.radix-ui.com/themes/docs/theme/overview)).

The table gives each part, where it lives, and whether a one-person system needs it first. Values live in token files, components live in code, the catalogue is a rendered page, and checks are code. Markdown holds only the text written for a reader: the generated rule and skill that carry values into Claude's context, the plain-writing rules, and the changelog.

| Part | What it holds | Where it lives | First? |
|---|---|---|---|
| Foundations | Colour scales, type families and scale, spacing, radius, elevation, iconography, motion durations and curves | Token files (DTCG JSON) | Yes |
| Tokens in tiers | Primitives (every scale step), semantic roles (`bg`, `text-muted`, `danger-solid`), a few component tokens | Token files; generated CSS, Tailwind `@theme`, TS, Rust, QML, Ink, HyperFrames | Yes |
| Modes and themes | Light and dark; productive and expressive; per-project themes with a limited set of inputs | Token files (one per mode and project) | Yes |
| Components | Each with anatomy, variants, sizes, states, behaviour, content rules, accessibility, code | Code: a component library per stack, with its docs beside it | 8-12 first |
| Patterns | Forms, data tables and dashboards, empty, loading and error states, navigation, page layouts | Code examples plus a short page each in the catalogue | After components |
| Content | Labels, data and instructions on screen; the plain-writing rules | The plain-writing skill, linked from the catalogue | Already exists |
| Perceptual brief | The feel, stated positively, plus signature details with exact values and reference screenshots of accepted work | A catalogue page, with values in the tokens | Yes |
| Catalogue (specimen) | Every token rendered as a swatch or sample, every component in every state, each mode and theme side by side | A generated HTML page, and Storybook for the web components | Yes |
| Checks | Token build (contrast, colour-blind pairs), source lint, rendered checks, ratchet | Code in the design repository | Yes |
| Governance and changelog | How a part is added, changed or retired; version tags; what changed and why | `CHANGELOG.md` and git tags in the design repository | Light version |
| Agent carrier | The values and the few rules that matter most, for Claude's context | A generated `rule.md` and skill | Yes |

### How each component is documented

Carbon splits a component page into usage, specification, code and accessibility; its button guidance runs from when to use and when not to, through anatomy, sizes, emphasis, content and states, to one section per variant ([Carbon Button](https://carbondesignsystem.com/components/button/usage/)). Primer puts variants, sizes, loading and inactive states and a props table on the code page ([Primer Button](https://primer.style/product/components/button/)). Merged into one template for your components: a one-line summary and live example; when to use it, and which component to use instead when not; anatomy; variants and emphasis; sizes and density with token references; states (default, hover, focus, active, disabled, loading, error, selected); behaviour on overflow and at 375 px; content rules for labels; accessibility (role, keyboard, focus, contrast); do and don't pairs; props; status and changelog. For an agent, "when not to use", the full states list and the do and don't pairs do the most work, because they stop it choosing the wrong component or leaving a state out (inference).

### Specifying the feel positively

Alla Kholmatova separates functional patterns, "repeatable, reusable parts of the interface", from perceptual patterns such as iconography, colour and typography, which "create a certain kind of aesthetic" ([Smashing, Design Systems](https://www.smashingmagazine.com/design-systems-book/); [Kholmatova highlight](https://www.goodreads.com/notes/36436141-design-systems/1725816-lars/0ab33a31-1746-4b42-b9a3-ea81cb869ade)). A perceptual brief gives a few qualities, each with what it means and what it does not, plus a short list of signature details with exact values. The best source for those details is work you accepted. From the taste file: the cocoa-brown ask-kit wordmark you called "kinda friendly", with "less terminator, more hello kitty"; colour that carries meaning, such as green for a mod with edits and colour banding in tree lines; small playful touches you can switch on, such as the nyan cat in tether; dense layouts that use the page; motion that builds a screen up from its parts; and temet.ai's direction of 90s anime retro-futurism with painted depth (`taste/dawid.md:241-252`). Each becomes a quality with values behind it, and the rejections stay as anti-examples beside them.

### What to build first

No source gives a canonical one-person system. Dan Mall's advice is to start from "a handful of components they don't want to keep rebuilding" and grow through short pilots on real work ([Dan Mall](https://danmall.com/posts/the-sweet-spot-for-design-system-work)); Brad Frost names neglect, and a pattern library drifting from production code, as the way systems die ([Atomic Design ch. 5](https://atomicdesign.bradfrost.com/chapter-5/)). zeroheight's 2026 survey of 123 teams found 59% reporting UI that bypasses the system, and its advice is "Documentation first. MCP second. Quality over adoption." ([zeroheight](https://zeroheight.com/resources/state-of-ai-in-design-systems/), vendor survey). For you the order is: the perceptual brief and tokens, the catalogue page, the checks and the carrier, 8-12 components for the first stack, the patterns those components need, then the terminal and video annexes. GOV.UK's contribution criteria reduce to a rule for one person: add a component once two projects need it, when it duplicates nothing, and when it is built from existing tokens ([GOV.UK](https://design-system.service.gov.uk/community/contribution-criteria/)).

## Using a wide palette by role

A closed set means every value on screen comes from a defined scale and is used for a defined role. The scales underneath can be wide. Radix Colors ships 25 coloured scales and 6 grey scales of 12 steps each, every step with one job ([Radix Colors](https://www.radix-ui.com/colors)). Tailwind's default palette has 26 families of 11 shades, 286 colours in OKLCH, and lets you remove families or replace the whole set ([Tailwind colors](https://tailwindcss.com/docs/colors)). Primer keeps base tokens "only to be used as a reference" for functional tokens ([Primer](https://primer.style/foundations/color/overview)).

### Three tiers of colour

The **primitive tier** holds the full range: about 20 hue scales and one hueless grey, 12 steps each, in Radix's shape (1-2 backgrounds, 3-5 interactive backgrounds, 6-8 borders, 9-10 solid fills, 11-12 text) ([Radix scale](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale)). Code never uses a primitive directly, which FUNK's `var(--primitive-*)` ban already enforced.

The **fixed roles** carry meaning, so each is tied to one hue: surfaces, text and borders (the grey), the project's primary action (the project accent), and the four status roles. Atlassian's rule applies: pick a token by meaning, never because the colour looks right ([Atlassian tokens](https://atlassian.design/foundations/tokens/design-tokens)).

The **open roles** carry no meaning, so any primitive hue may fill them: category and tag colours, avatars, illustration, highlights, video and title-card colour, and chart series. Atlassian's accent colours work this way; they "carry no meaning", one "can be swapped for another without changing the experience", and they must not be used where colour has semantic meaning ([Atlassian color](https://atlassian.design/foundations/color)). A dashboard can use eight hues and still be on-system, because each hue comes from a scale step allowed for an open role.

One limit applies across the open roles, and it is yours: no open-role hue may sit next to a status colour it could be confused with, and red or orange never pairs with green to carry meaning (`taste/dawid.md:182-187`). Hues you have rejected (teal, brown-tinted greys) stay out of the primitives, so no role can reach them.

Charts get their own palettes, chosen from the primitives. Carbon's data-visualisation palette is "a curated subset" of the IBM palette: 14 categorical colours applied in a fixed order, 10-step sequential ramps per hue, and diverging palettes that stay the same in both themes ([Carbon data-viz](https://carbondesignsystem.com/data-visualization/color-palettes/)). For you that means an ordered categorical list built for red-green colour blindness, a single-hue sequential ramp, and a blue-to-orange diverging ramp, with the generator writing them into the dataviz skill in place of its placeholder `#257de0` (local audit).

### Modes decide which tokens a piece of work may use

Carbon splits type and motion into productive and expressive sets. Productive type is 14 px based with fixed headings, for "dense, container-based layouts"; expressive type is 16 px based with fluid display sizes for "web pages and expressive layouts", and fluid styles "should not be placed inside a container" ([Carbon type sets](https://carbondesignsystem.com/elements/typography/type-sets/)). Productive motion is "subtle and out of the way"; expressive motion is for "occasional, significant moments", and both share one duration scale of 70-700 ms ([Carbon motion](https://carbondesignsystem.com/elements/motion/overview/)). Google reports that Material 3 Expressive, tested in 46 studies with more than 18,000 people, helped users spot key elements up to 4 times faster, and also that "no amount of expressive design will beat basic functionality" and that removing text labels hurt usability ([Google Design](https://design.google/library/expressive-material-design-google-research), vendor claim).

Your work covers five kinds of output. Each mode draws from the same core and differs in which tokens it may pick (the split is my synthesis from Carbon and Brad Frost's "product families" theming ([Brad Frost](https://bradfrost.com/blog/post/the-many-faces-of-themeable-design-systems/))):

| Mode | Used for | Type | Colour roles allowed | Motion |
|---|---|---|---|---|
| Tool | mike, temet-cms admin, settings, any screen used to get work done | Productive, 14 px base, fixed sizes | Fixed roles; open roles for tags and categories only | Productive; no motion on keyboard-driven or repeated actions |
| Site | temet.ai, project pages, posts | Expressive, 16 px base; display sizes outside containers only | Fixed roles plus open roles for illustration and highlights | Expressive on first open; productive inside the reading column |
| Dashboard | riski, mike's stats, any page of figures | Productive, tabular numbers | Fixed roles plus the chart palettes | Build sequences on first load; productive after |
| Terminal | Ink and Rust TUIs | Cell grid; weight and inverse for emphasis | The same roles mapped to 256 or 16 ANSI colours | Step builds; no easing |
| Video | HyperFrames clips and title cards | Expressive, with no cap on display size | Every open hue | Expressive and build sequences, no duration cap |

The rule a check can enforce follows from that table: only tokens from the core, picked by role, and the mode decides which roles are allowed (inference).

### What a project theme may change

Linear cut its theme inputs from 98 variables to 3, a base colour, an accent colour and a contrast level, and generates every surface for light and dark from them ([Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)). Brad Frost lists what themes share (core tokens, HTML structure, APIs, layout behaviour) and what they change (colour, type, sizing, spacing, radius) ([Brad Frost](https://bradfrost.com/blog/post/the-many-faces-of-themeable-design-systems/)). Your taste file says "Each project gets its own idea" (`taste/dawid.md:152-154`). A project theme file may then set the project accent scale, a display face from a short approved list, the default mode, a density step, a radius step and one signature element described in a sentence. It may add bans and never remove one. It may not change the spacing scale, the role meanings, the status hues, the components' structure or the colour-blind rule. The generator refuses any other key, so the limit is mechanical.

## Getting Claude to adhere

### Where the system reaches Claude

Everything lives in one design repository cloned on omit and infra (`~/design` is a placeholder path). It holds the token files, the generator, the components for each stack, the catalogue page, the checks and the ratchet baselines. A project imports the generated files and never copies them.

The generator writes a `rule.md` of about 50 lines into `~/.claude/rules/` with no `paths:` frontmatter, so it loads in every session. It carries the values themselves, the mode table, the five usage rules that matter most and the gap rule, because a pointer is a choice Claude can skip. Anthropic's artifacts page says the built-in design skill "looks for an existing design system in your project before choosing its own", and that "Claude treats your design system as higher precedence than its own choices" ([Artifacts docs](https://code.claude.com/docs/en/artifacts)). Each project's CLAUDE.md, empty today in temet-proxy, gets one import line for its theme's generated values. Implementer and designer agents list the design-system skill in their `skills` field, so its full text is injected at startup ([Subagents docs](https://code.claude.com/docs/en/sub-agents)). The skill holds layout rules, the component list with when-not-to-use, motion recipes and the chart palettes, and stays under 5,000 tokens so compaction keeps it whole ([Skills docs](https://code.claude.com/docs/en/skills)). The project's own DESIGN.md files, the frontend-design plugin and the other palettes get removed or cut to the project's signature element, so no second source disagrees with the first; Anthropic's memory docs say Claude "may pick one arbitrarily" when two instructions contradict ([Memory docs](https://code.claude.com/docs/en/memory)).

### Checks the agent cannot switch off or edit

Permission deny rules block "in every mode, including `bypassPermissions`" ([Permission modes](https://code.claude.com/docs/en/permission-modes)). A deny rule of the form `Edit(path)` covers Write as well ([Permissions](https://code.claude.com/docs/en/permissions)). So user settings get deny rules on the design repository's `tokens/`, `checks/` and `baselines/`, and on each project's copy of the check config and the CI job that runs it. Token changes then go through a proposal file that you apply, or through a session you start with a separate settings file. This stops the pattern of sessions editing the sync script and the rule file, and it answers alexop.dev's finding that a blocked agent sometimes adds a new token for each exception ([alexop.dev](https://alexop.dev/posts/enforce-tailwind-design-system-shadcn-lint/)).

Two narrow PreToolUse hooks cover what a path rule cannot. One refuses a Bash command containing `--no-verify` or `commit -n`. The other refuses an Edit or Write to a `.svelte`, `.tsx`, `.css` or `.html` file when the new text adds `eslint-disable`, `stylelint-disable` or a ratchet-ignore comment. Both answer with exit code 2 and a message naming what to do instead ([Hooks guide](https://code.claude.com/docs/en/hooks-guide)). Anthropic notes that a Bash rule "isn't a security boundary around the program" and catches the form Claude usually writes ([Permissions](https://code.claude.com/docs/en/permissions)), so the real stop is that the checks also run in CI, where a skipped local hook makes no difference. The checks come from the design repository at a pinned commit, so the project repository being edited cannot change what they test.

### Source, token and rendered checks

The source checks run in each project's verify script, in the pre-push hook and in CI. They fail on: a raw hex, `rgb()`, `hsl()` or `oklch()` literal outside the generated token file; a raw `<button>`, `<input>`, `<select>` or `<dialog>` outside the component folder; an inline `style=`; a Tailwind arbitrary value; a font family outside the theme's list; a duration or easing outside the motion tokens, `transition: all`, or an infinite animation outside a progress indicator. stylelint-declaration-strict-value handles the CSS side ([README](https://unpkg.com/stylelint-declaration-strict-value@1.11.1/README.md)); eslint-plugin-better-tailwindcss handles unknown and arbitrary classes, and with Tailwind v4's `--*: initial` the default utilities such as `bg-red-500` stop existing ([no-restricted-classes](https://raw.githubusercontent.com/schoero/eslint-plugin-better-tailwindcss/HEAD/docs/rules/no-restricted-classes.md); [Tailwind theme](https://tailwindcss.com/docs/theme)). Svelte, Rust, Ink and QML need small checks of their own, since no maintained rule covers them (inference). Every error message names the allowed token or component, because agents treat the message as the repair instruction ([Builder.io](https://www.builder.io/blog/how-to-make-ai-agents-follow-your-design-system)).

The token build runs only when a token file changes. It checks WCAG 2.2 contrast on every allowed text and border pair, simulates deuteranopia and protanopia on every status and chart pair, and checks the sRGB gamut ([WCAG 2.2](https://www.w3.org/TR/WCAG22/#contrast-minimum); [Terrazzo lint](https://terrazzo.app/docs/linting/)). FUNK's palette was found to fail WCAG AA only after it shipped (session history, 2026-07-30), and mike's rule now forbids contrast gates; that conflict is listed under decisions.

The rendered check is the step FUNK never had. `look` loads the page, reads every computed colour, font family, radius and transition, and fails on any value outside the theme's token set. frontend-reviewer then reads the full-page screenshots at 375, 768, 1214, 1440 and 1755 px beside the catalogue page for the same mode, and checks for each screen that every element matches a component in the catalogue in one of its documented states. An element with no match is a finding. The existing push gate stays, and a PreToolUse hook on the Artifact tool runs `look` on a page before it is published, since artifacts never pass through `git push` (inference; test the matcher first).

### Ratcheting and quarantining old code

A baseline file in the design repository records each project's off-system counts. For mike today that is 409 raw buttons, 151 inline styles, 68 arbitrary values (code audit) and 22 lines with raw hex or `rgb()` colours in 4 files outside `app.css`, 18 of them in one file-type icon table (my count on `42cdc4b13`, excluding stories and tests). The check fails when any count rises and lowers the baseline when a count falls, so the numbers can only go down. Because the baseline sits under a deny rule, no session can raise it to get a change through.

Legacy files that cannot be migrated soon move into a `legacy/` folder or carry a header line marking them legacy, and the source check skips them only for the ratchet count. The rule and the skill say never to copy from a legacy file. The cheapest order is to migrate the screens agents read most, since those teach the most; mike's capture can rank files by how often sessions opened them before writing frontend code (inference). The alias block at `app.css:280-340` goes once nothing uses the legacy names.

### When the system has no answer

The rule, the skill and every agent brief carry one instruction: when the system has no token, component, state or pattern for what the work needs, stop. In an interactive session, ask in one line. In an unattended one, write a proposal to the design repository's `proposals/` folder with the name, the value or markup, the role and mode it serves and the screen that needs it, then build the rest of the task without the missing piece. Never invent a value. This is what FUNK's guide lacked for motion and elevation. Proposals you accept go into the tokens, the catalogue and the changelog in one commit.

### Proving it on real output

Before rollout, run fixed briefs in fresh Opus 5.5 sessions, one per mode: a tool screen in mike, a site page for temet.ai, a riski dashboard, an Ink screen and a ten-second HyperFrames title card. Count the source-check failures, the `look` failures and the reviewer's catalogue mismatches for each, and keep the briefs and the counts in the design repository. The system is ready when a fresh session produces zero check failures on all five and the reviewer finds no element without a catalogue match. Run the same briefs after every change to the rule, the skill or the tokens. Opus 5.5's own prompting page asks for this loop: "check which styles the first result used instead, and extend the list if needed" ([Opus 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5)).

### Keeping it narrow

The always-on cost is the 50-line rule. The deny rules touch only the protected paths. The two hooks match only `--no-verify` and suppression comments in visual files. The lint and `look` run when a project's checks run. The token build runs only when tokens change. Nothing fires on every edit, on Stop, or in non-visual work, which is what went wrong on 18 November.

## Starting values

Every value here is a proposal for you to change. The contrast ratios were computed for this report.

### Colour

Neutrals follow your verdict that dark themes use "greys with no hue" (`taste/dawid.md:158-162`):

| Token | Dark | Contrast on bg | Light | Contrast on bg |
|---|---|---|---|---|
| `bg` | `#121212` | | `#fafafa` | |
| `surface` | `#191919` | | `#f3f3f3` | |
| `surface-raised` | `#222222` | | `#ebebeb` | |
| `border` | `#383838` | 1.6:1, dividers only | `#d1d1d1` | 1.5:1, dividers only |
| `border-strong` | `#696969` | 3.4:1 | `#8c8c8c` | 3.2:1 |
| `text-muted` | `#a4a4a4` | 7.5:1 | `#636363` | 5.8:1 |
| `text` | `#e8e8e8` | 15.3:1 | `#1b1b1b` | 16.5:1 |

`border-strong` clears the 3:1 that WCAG 1.4.11 needs for control outlines ([WCAG 2.2](https://www.w3.org/TR/WCAG22/#contrast-minimum)).

For the primitive tier, start from the Radix scales, drop teal and the tinted greys, and keep the hueless grey. Each status role takes one hue, chosen so red-green colour blindness cannot confuse them, and each status also carries an icon or a word. Key colours from the Okabe-Ito colour-blind-safe set ([Okabe-Ito](https://search.r-project.org/CRAN/refmans/see/html/palette_okabeito.html)), with contrast on the two grounds above:

| Okabe-Ito key | On `#121212` | On `#fafafa` | Starting role |
|---|---|---|---|
| Vermillion `#D55E00` | 4.8:1 | 3.7:1 | `danger` |
| Orange `#E69F00` | 8.3:1 | 2.2:1 | `warning`, also your accepted attention colour on labels, borders and buttons |
| Blue `#0072B2` | 3.6:1 | 5.0:1 | `success`, so success never sits as green against red |
| Sky blue `#56B4E9` | 8.1:1 | 2.2:1 | open roles and charts; `info` uses the grey with an icon |
| Bluish green `#009E73` | 5.5:1 | 3.3:1 | open roles and charts only |
| Reddish purple `#CC79A7` | 6.1:1 | 2.9:1 | open roles and charts only |
| Yellow `#F0E442` | 14.2:1 | 1.3:1 | charts on dark only |

No key works as text on both grounds, so each needs its own 12-step dark and light scale from the Radix custom generator or Leonardo ([Radix custom](https://www.radix-ui.com/colors/custom); [Leonardo](https://github.com/adobe/leonardo)), with text taken from steps 11-12. The categorical chart list starts as these seven in a fixed order with grey for "Other"; the sequential ramp is one hue's 12 steps; the diverging ramp runs blue to orange. Amber never fills a dark ground (`taste/dawid.md:158-162`). The project accent comes from each project's theme file, from any primitive hue you have not rejected.

Three of your light reading grounds, `#f3efe4` (temet.ai), `#f3f1ea` (riski) and `#f3f2ee` (temet-cms), sit within six units per channel of the Opus 4.8 house cream `#F4F1EA`, and Opus 5.5's example bans "a cream or off-white background" (local audit; [Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8); [Opus 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5)). Those papers were most likely the model's default, accepted at the time (inference).

### Type

The pair is your choice; faces already in your projects include Archivo, Big Shoulders Display, IBM Plex Sans and Mono, JetBrains Mono, Syne and Share Tech Mono (local audit). Rule out Inter, Roboto, Arial and system fonts as the only face, and the substitutes models reach for once those are banned, Space Grotesk, Geist and Plus Jakarta Sans ([Anthropic blog](https://www.claude.com/blog/improving-frontend-design-through-skills)). Mono is for code and terminal output only, following the Opus 5.5 ban on monospace labels, which changes mike's `--font-sans: var(--font-mono)` (local audit). Sizes: 12, 14, 16, 18, 20, 24, 30, 36 px in tool and site modes; 48 and above only in expressive display outside a container and in video. Body line height 1.5, 1.3 at 20-24 px, 1.15 at 30-36 px. Weights 400 and 600. Tables use `tabular-nums`, right-aligned ([MDN](https://developer.mozilla.org/docs/Web/CSS/font-variant-numeric)). A reading measure of 72ch is a starting value for you to test, since you rejected temet.ai's "very narrow pane" (`taste/dawid.md:74-75`).

### Layout

You said the AI look lives in layout: "with where items are placed and how it looks amd reads" (session history, 2026-11-21). Spacing uses 2, 4, 8, 12, 16, 24, 32, 48, 64, 96 px. The gap inside a group is smaller than the group's padding, which is smaller than the gap between groups ([Atlassian spacing](https://atlassian.design/foundations/spacing)). Tool mode is condensed: 32 px table rows, 28-32 px controls, 8 px stack gaps ([Primer size](https://primer.style/foundations/primitives/size)). A page uses its width up to a cap; the text column stops at the measure and the rest of the width holds figures, data or related items. A side column that ends while the main one runs on, or a column beside empty space, is a fault (`taste/dawid.md:253-261`). Section headings are never smaller than the items under them. Each screen has one element at its top type step and one solid primary action. Content is left-aligned. A product page opens on its data and controls, with no hero or tagline (`taste/dawid.md:188-194`). Tables hold three or more parallel values and never serve as layout. The phone layout is designed at 375 px. `look` already measures dead space, narrow-on-wide, heading hierarchy and squeezed phone layouts (local audit).

### Components and shape

Radius 4 px on controls and 6 px on panels, and no pills. Elevation gets its own tokens (two shadow levels on light, surface steps on dark), since FUNK's gap there was where implementers defaulted. The first components, each documented with the template above: button (primary, secondary, ghost, danger, link), text input, select, checkbox, switch, tabs, panel (flat on `surface` with a `border` rule; no card inside a card and no coloured left border), dense data table, status label (icon plus word), dialog, toast, the empty, loading and error states, a chart frame wired to the chart palettes, a code block, and a figure whose caption says what the reader sees. mike's 47 FUNK components are the likely first library for Svelte. For React projects, a personal shadcn registry published as one `registry:base` item installs tokens, fonts and components in one command ([shadcn registry](https://ui.shadcn.com/docs/registry/getting-started)). Storybook's MCP addon lets an agent list the real component APIs; it is in preview ([Storybook MCP](https://storybook.js.org/docs/ai/mcp/overview)). Terminal and desktop projects use the same names through the generated palette files and the host-parts-tui theme slots.

### Motion

Interaction motion, productive: none on keyboard-driven actions or ones repeated many times a day ([Emil Kowalski](https://emilkowal.ski/ui/great-animations)); hover and press 100 ms, menus and tooltips 150 ms, panels and dialogs 240 ms, nothing in an interface over 400 ms; exits at 0.7 times the entry. Productive easing `cubic-bezier(0.2, 0, 0.38, 0.9)` and expressive `cubic-bezier(0.4, 0.14, 0.3, 1)`, Carbon's pair ([Carbon motion](https://carbondesignsystem.com/elements/motion/overview/)). Only transform and opacity animate ([web.dev](https://web.dev/articles/animations-guide)). Popovers grow from their trigger from scale 0.95, a press scales to 0.97 ([Kowalski](https://emilkowal.ski/ui/7-practical-animation-tips)). All motion sits inside `prefers-reduced-motion: no-preference` ([Josh Comeau](https://www.joshwcomeau.com/react/prefers-reduced-motion/)).

Build sequences, expressive, are what you asked for: "draw the area, then the borders for the inside, then fill the insides text", and a page "building up from parts" (`taste/dawid.md:235-238`). A screen, figure, chart or video scene arrives in ordered structural steps: ground, then rules and borders, then labels, then data. Starting values, with no source behind the numbers: 150-240 ms per step, 60-100 ms between steps, about 900 ms in all for an interface screen, no cap in video; played on the first open of a screen in a session and instant on a revisit. A sequence that only raises brightness and weight is a fade, and so is "plays once, then hoverable" (`taste/dawid.md:232-234`); both go in the ban list.

### Ban list

The ban list is data the checks read, and it grows from what a fresh session actually produced. The entries from you carry your words and dates.

| Banned | Source | Checked by |
|---|---|---|
| Coloured left border on a card; pills and round chips; decorative glyphs (`◆ ✦ ●`); chevrons for expand and collapse | You, 2026-08-07, 2026-10-13, 2026-11-11, 2026-11-18; Opus 5.5 example | `look` (left border and pill exist), source pattern, review |
| Teal; navy with purple; Tokyo Night; brown-tinted greys; amber fills on dark | You, 2026-11-21, 2026-11-26 | Not in the primitives; `look` palette membership |
| Red or orange against green carrying meaning; state shown by outline colour alone | You, 2026-11-19 | Token build simulation; review |
| Taglines, persuasion lines, repeated wording, thin information density | You, 2026-11-19 | Review via plain-writing |
| Side items and columns that waste space; section headings smaller than their items | You, 2026-11-26 | `look` dead-space; review |
| Cream or off-white ground; italic accent words in headlines; 01/02/03 labels; monospace labels | [Opus 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5) | Palette and font membership; source pattern |
| Near-black with one acid accent; tracked caps eyebrows; middle-dot metadata; "→" after links | [anthropics/skills frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Source pattern |
| Gradient text and washes; glassmorphism; three identical cards; card inside card; centred hero | [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md) | Source and computed-style patterns |
| Fade-up on every section; infinite pulse or glow; `transition: all`; Japanese text on screen | [Anthropic skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md); you, `taste/dawid.md:102` | Motion check; `cjk-text` (exists) |

When you correct something visual, the session adds the entry with your words and date, adds a fixture page that shows the fault, writes or reuses a check, and shows the fixture failing. A fault that only an eye can judge becomes a named question for frontend-reviewer. Entries the reviewer proposes wait for your yes.

## Generating the claude.ai Design System from the tokens

claude.ai has a Design System artifact type that holds a README, colour tokens per theme, a type scale, fonts, spacing, radius, components with live previews and guidelines, and assets; decks and designs in claude.ai use the one marked default, and you have none today. Standalone Claude Design closes on 14 December 2026, and design systems move into Claude as artifacts ([Migrate from standalone Claude Design](https://support.claude.com/en/articles/17440474-migrate-from-standalone-claude-design-to-claude.md)). The generator writes that artifact's files from the token files, the catalogue page and the skill, publishes it, and you mark it default. With a React component library, `/design-sync` can sync it with a claude.ai design-system project, though secondary sources disagree on which sources it accepts ([Claude Design blog](https://claude.com/blog/claude-design-stays-on-brand-for-daily-work); [pasqualepillitteri.it](https://pasqualepillitteri.it/en/news/5308/claude-code-claude-design-two-way-sync-design-sync), not official).

Sync runs one way, from the repository to claude.ai. No Anthropic page found says a claude.ai design system reaches ordinary Claude Code sessions outside `/design` and `/design-sync`; the artifacts page says the design skill looks in the project ([Artifacts docs](https://code.claude.com/docs/en/artifacts)). The Elgin canvas showed what happens when claude.ai holds the source. Personal skills in `~/.claude/skills` do not load in cloud sessions ([Skills docs](https://code.claude.com/docs/en/skills)), so a cloud session gets only what the project's CLAUDE.md and its imported generated files carry.

## Decisions for you

| Decision | The options as the evidence leaves them |
|---|---|
| What happens to FUNK | Bring it in as mike's theme set on the new core, with its 47 components as the first Svelte library and its tokens remapped to the new roles; or retire it. Either way, record the decision in mike's repository, since no session records one now. |
| Which hues the primitives hold | The Radix set minus teal and tinted greys, as proposed; or a smaller set. Whether any rejected hue may appear in charts only. |
| Status hues | Vermillion, orange and blue with info in grey, as proposed, or another set that passes the colour-blind simulation. |
| The type pair and each project's accent | Your pick, or four directions from Claude in Anthropic's form (bg hex, accent hex, typeface, one-line rationale) ([Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)); your taste file asks for "three or four quick sketches that differ in idea" (`taste/dawid.md:270-275`). |
| What a project theme may set | Accent, display face, default mode, density, radius and one signature element, as proposed; or fewer keys. |
| The light ground | Hueless `#fafafa`, or a paper of your own chosen knowing it sits near the model's cream. |
| Contrast checks against mike's rule | mike's rule and `lint-tokens.mjs` forbid contrast gates. A check that runs only when tokens change would have caught FUNK's AA failure in July. Keep the rule, narrow it to agents and skills, or drop it. |
| How token changes get in | A proposal file you apply, or a session you start with its own settings file that lifts the deny rule. |
| Which mike screens migrate first | The most-read screens, ranked from mike's capture, or the ones you look at most. |
| Build sequences | On every first open per session, or only on pages, dashboards and figures, with tool screens instant. |
| The frontend-design plugin | Turn it off, or keep it for one-off pieces outside your projects. |

## Conclusion

FUNK's tokens and catalogue were good enough to follow, and 91 sessions opened the catalogue. What decided the outcome was what a session could get away with and which code sat next to its edit, so the effort belongs in the checks, the protected paths, the ratchet and the migration of the most-read mike screens.

No study measures how well Opus 5.5 holds a value sheet over a long session with checks like these in place, so the five trial briefs are the measure before rollout. After it, count how many of your next ten visual corrections a check could have caught. Each of those is a missing check to add, and each of the rest becomes a reviewer question or a new token.

# Building every component from base items, and stopping component sprawl (with AI coding agents)

Researched 26 November 2026. Each WebFetch returned a model's summary of the page, not the raw text, so treat quotes as close but check them against the source before publishing them. Older material is marked with its date. Pages not read in full are marked [partial].

## 1. The layered model: tokens, base items, components, patterns, templates (Atomic Design and how it is used now)

### Takeaway
Atomic Design (atoms, molecules, organisms, templates, pages) is still the common vocabulary. Its author calls it a mental model, not a linear process, and says the names can be changed. In 2025-2026 Frost presents it as the structure that AI agents build on ("agentic design systems"), with tokens underneath it.

### Cited Findings
- Atoms: "the atoms of our interfaces serve as the foundational building blocks that comprise all our user interfaces". Examples are labels, inputs and buttons, which cannot be broken down further without losing their function. — [Atomic Design ch. 2 (book from 2016)](https://atomicdesign.bradfrost.com/chapter-2/)
- Molecules: "relatively simple groups of UI elements functioning together as a unit", e.g. a search form made of a label, an input and a button. — [same](https://atomicdesign.bradfrost.com/chapter-2/)
- Organisms: "relatively complex UI components composed of groups of molecules and/or atoms and/or other organisms", e.g. a site header. — [same](https://atomicdesign.bradfrost.com/chapter-2/)
- Templates: "page-level objects that place components into a layout". They expose the page's content structure. Pages: "specific instances of templates that show what a UI looks like with real representative content in place". Pages test whether the system holds up. — [same](https://atomicdesign.bradfrost.com/chapter-2/)
- Caveats from the author: "atomic design is not a linear process". It is "a mental model that allows us to concurrently create final UIs and their underlying design systems", and "atomic design is not rigid dogma". — [same](https://atomicdesign.bradfrost.com/chapter-2/)
- Frost's 2025-26 direction: a session titled "Agentic Design Systems in 2026" (posted 8 Dec 2025, with Dominic Nguyen of Chromatic/Storybook) and an "AI & Design Systems" course announced 24 Nov 2025. Content not read. — [bradfrost.com link post](https://bradfrost.com/blog/link/agentic-design-systems-in-2026-with-brad-frost/); [tag: ai and design systems](https://bradfrost.com/blog/tag/ai-and-design-systems/) [partial, seen only in search snippets]
- A 2025 view: Atomic Design's value now lies in "modularity, clear communication, and scalability" rather than its original implementation. — [Design Systems Collective, "Is Atomic Design Still Relevant in 2025?"](https://www.designsystemscollective.com/is-atomic-design-still-relevant-in-2025-d9c214788cfe) [search snippet only]

### Inferences
- For "each item comes from a base item", the useful layering is: tokens, then base items (layout primitives, text, and unstyled behaviour primitives), then components, then compositions or patterns, then templates. The molecule-versus-organism line is often argued over and adds little. Most code systems (Radix Themes, Braid) skip it and instead split layout primitives from components.

### Gaps
- I did not read a primary critique of Atomic Design (the usual complaints are fuzzy molecule/organism boundaries and chemistry names that don't map to code). Only a secondary 2025 article surfaced, so this needs a source.
- What Frost's 2026 talk actually argues is not verified.

## 2. What the base items are in systems built this way

### Takeaway
Systems that work this way define a small, closed set of layout primitives that take only token-scale values, plus a text primitive. Components do not set their own outer spacing: layout primitives own it.

### Cited Findings
- Radix Themes layout: "Box is the most fundamental layout component". "Flex component does everything that Box can do, but comes with an additional set of props to organize items along an axis". Grid handles columns and rows. "Section provides a consistent vertical spacing between the larger parts of your page content". Container's "sole responsibility is to provide a consistent `max-width`". All of them share padding, width, height, position and flex-child and grid-child props, and "All layout props support responsive object values." — [Radix Themes layout](https://www.radix-ui.com/themes/docs/overview/layout)
- Braid (SEEK) layout set: Box, Stack, Inline, Columns, Spread, Tiles, ContentBlock, PageBlock, Page and Bleed. Box padding props "accept a value from our white space scale". Components "should not provide surrounding white space", because spacing between elements belongs to layout components. Braid tries to "make use of this scale rather than generating custom spacing rules." — [Braid layout](https://seek-oss.github.io/braid-design-system/foundations/layout)
- Every Layout's primitives: Stack, Box, Center, Cluster, Sidebar, Switcher, Cover, Grid, Frame, Reel, Imposter, Icon and Container. A primitive is "something without its own meaning or purpose as such", and primitives "are designed to be used in composition, as parents, children, or siblings of one another". A dialog "is just a composition of simpler layouts". — [Every Layout, Composition](https://every-layout.dev/rudiments/composition/) (book from about 2019, still current)
- Primer calls its tokens "Primitives": "Primer's design tokens for color, spacing, and typography". — [primer.style core concepts](https://primer.style/guides/react/core-concepts) [partial; the page had no composition guidance]

### Inferences
- A workable base set for desktop apps and sites: tokens (colour, space, type, radius, shadow, motion); layout (Box, Stack, Inline or Cluster, Grid, Container, Sidebar or Split); Text and Heading; Icon; and unstyled behaviour primitives (Radix Primitives, Base UI or React Aria) for focus, overlays and keyboard handling. Everything above that layer is built only from these.

### Gaps
- I did not read the Base UI, React Aria, Radix Primitives or Chakra/Panda pages, so their exact base sets and rules are unverified here. Braid does not explicitly forbid custom styling on Box beyond its spacing principles. Whether it locks styling down further (e.g. through vanilla-extract) was not checked.

## 3. Composition and slots versus props and variants

### Takeaway
The consistent guidance is to use composition (compound components and slots) for structural or behavioural differences, and an enumerated `variant` or `size` prop for a small closed set of looks. Avoid stacks of boolean props: each one doubles the number of states.

### Cited Findings
- Vercel's agent skill rule "Avoid Boolean Prop Proliferation": "Don't add boolean props like `isThread`, `isEditing`, `isDMThread` to customize component behavior. Each boolean doubles possible states and creates unmaintainable conditional logic. Use composition instead." — [vercel-composition-patterns rule (npm mirror)](https://cdn.jsdelivr.net/npm/@seungyeonwoo/pickit-agent@1.4.2/skills/vercel-composition-patterns/rules/architecture-avoid-boolean-props.md); canonical listing at [skills.sh](https://skills.sh/vercel-labs/agent-skills/vercel-composition-patterns). This is written specifically as an instruction for AI agents.
- Seven booleans give 128 combinations. The writer treats prop combinations as a Cartesian product that a design system should keep small, and suggests an internal system act as an opinionated facade over a wider library. — [idmontie, "API Complexity Revisited" (Feb 2026)](https://idmontie.github.io/blog/post/2026-02-01-api-complexity-revisited) [search snippet only]
- Heuristic: a component with three or more boolean props is a candidate for refactoring into variants or compound parts. — [playbooks.com composition-patterns skill](https://playbooks.com/skills/yldgio/codereview-skills/vercel-composition-patterns) [snippet]
- "If every combination needs its own variant," the system may need restructuring. — [better-styled variants](https://better-styled.com/concepts/variants.md) [snippet]
- Nathan Curtis, "Configuration Collapse", argues about configuration (props) versus composition. — [Medium](https://medium.com/@nathanacurtis/configuration-collapse-5a1d68b4c672) (HTTP 403, NOT READ; argument unverified)

### Inferences
- A rule set that fits the brief: a variant is allowed when the anatomy and behaviour stay the same and only token values change (tone, size, emphasis), and the set is enumerated. A new component, or a compound part, is needed when the anatomy, behaviour or semantics change. Layout differences go to layout primitives, never into a component prop.

### Gaps
- I did not read the Primer, Polaris, Atlassian or shadcn guidance on slots and variants, so how each of them handles this is unverified. Curtis's article was blocked; look for an EightShapes or other mirror.

## 4. Rules and checks that stop sprawl, including AI agents

### Takeaway
There are three layers. Gates: contribution criteria and lifecycle stages. Detection: usage analytics and lint. Agent grounding: a queryable catalogue, structured docs, code chunks, and lint diagnostics fed back to the agent. The best measured evidence (shadcn lint evals, Sanity evals, both 2026) shows that rules alone help, but lint diagnostics in the agent's loop take restyling findings to zero.

### Cited Findings
**Gates**
- GOV.UK contribution criteria. To propose something, it must be Useful ("evidence ... that many teams or services would benefit") and Unique ("doesn't duplicate anything already in the Design System"; a replacement needs evidence that it performs better). Before publication it must be Usable (tested with representative users, including disabled users), Consistent ("reuses existing Design System styles and components where relevant") and Versatile. — [GOV.UK contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/)
- Primer lifecycle: Experimental ("proof-of-concept or is work in progress"), Ready ("may be used"; breaking changes bump the major version and come with a migration path), and Deprecated ("will be removed ... should be avoided"; docs name a replacement and "Consumers see a warning"). — [Primer component lifecycle](https://primer.style/contribute/component-lifecycle)

**Detection**
- Omlet: "measure and understand component adoption in the codebase across all your projects", and in VS Code "Analyze how and where your React components (and their props) are used". — [Omlet blog index](https://omlet.dev/blog/) [partial; no post on detached components found]

**Lint and agents (strongest evidence)**
- @shadcn/lint evals: "agents still restyle the components they were handed on most tasks". The typical failure is `<Button className="bg-[#FF6B35] text-white hover:bg-[#FF6B35]/90">`. On neutral tasks with no styling language in the prompt, "all 35 findings were appearance classes passed to a component from outside". — [shadcn lint evals](https://raw.githubusercontent.com/shadcn-ui/lint/main/docs/evals.md)
  - Temptation suite, findings per run before and after lint: Sonnet 5 70 to 0 (40/40 tasks green), Haiku 4.5 62/72 to 2/0 (15/16 green), Opus 5 8/43 to 0.
  - Rules only versus diagnostics: rules only got 8/8, 7/8 and 8/8 tasks green (Sonnet, Haiku, Opus); diagnostics got 8/8 for all three, with 1.00 mean rounds and lower correction cost (Sonnet $3.57 to $2.47, Haiku $1.41 to $0.74).
  - Drift over time: without enforcement, Sonnet 5 ended eight-task sequences with 18 to 23 findings. With enforcement, every sequence ended at zero, "with more variants than it started with". In other words, the fix was to add sanctioned variants, not to allow overrides.
  - Red-team: 5 of 7 evasion strategies were caught. The two escapes were a raw CSS class in `globals.css` and a new theme token, both outside JSX.
  - The registry baseline has 602 findings, 534 of them `no-restyle`.
- Sanity (PJ Onori, 26 Aug 2026), n=30 per model, success rate moving from the current to the new Sanity UI: Haiku 4.5 3% to 47%, Sonnet 4.6 20% to 90%, Opus 4.8 40% to 100%. Agents "hallucinate props, they fixate on wrong things in the docs". Moving from Markdown to JSON-structured docs was "a turning point". Adding code chunks took Haiku from 47% to 70%. Chunks plus lint took Sonnet's responsive builds from 7% to 93%. Too much generated documentation "became noise". Sonnet's accessibility violations fell from 5.1 to 0.6 per iteration. — [Sanity design system evals](https://sanity.io/engineering/design-system-evals)
- 21st (21 Aug 2026, no author named): "A model with no catalogue cannot choose from one". "In a repository of two thousand files, the button it needs is usually not among them". "Naming defeats search even when it tries". With a queryable catalogue, "The agent stops inventing because choosing is now cheaper than writing". A rules-file line is free but weaker than a registry. The cost of an invented component "is not visible in the pull request that created it, which is why it accumulates". "A catalogue does not make the agent's judgement good." — [21st, Why agents invent components](https://21st.dev/blog/why-agents-invent-components) (vendor source)
- Practitioner reports agree on the symptoms: duplicate components and drifting colours, radii and spacing. Their remedies are AGENTS.md/CLAUDE.md reuse rules, registries, pre-commit duplicate detectors and governance agents. — e.g. [designproject.io](https://designproject.io/blog/agentic-design-system-context/), [dev.to](https://dev.to/davekurian/your-design-system-is-the-essential-context-ai-agents-need-to-produce-consistent-ui-3ebm) [search snippets; vendor or opinion, no measured rates]

### Inferences
- For Claude Code, the stack the evidence supports: (a) a closed base set and a registry or catalogue the agent can query (MCP or `components.json`); (b) structured, short docs with code chunks; (c) lint in the loop that bans className or style on design-system components (no-restyle), arbitrary Tailwind values, raw colours, and new files outside the components directory; (d) lint that also covers `globals.css` and token files, the two holes the shadcn red-team found; (e) a contribution gate (Useful plus Unique) and lifecycle stages before a new component is added; (f) periodic usage scans (Omlet, react-scanner) to find near-duplicates.

### Gaps
- I did not read Brad Frost's interface inventory chapter, Atlassian's or Polaris's contribution and deprecation pages, or react-scanner's docs, and I found no published "snowflake" detection rule. I found no independent (non-vendor) study measuring how often agents create duplicate components, as opposed to restyling. The model names in the shadcn evals (Sonnet 5, Opus 5) are reported as the page gives them.

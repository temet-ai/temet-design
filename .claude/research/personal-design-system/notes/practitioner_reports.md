# Practitioner reports: getting AI coding agents to follow a design system

Research date: 26 November 2026. Note on sources: Reddit could not be fetched (tool blocked) and towardsdatascience.com returned 403, so Reddit threads appear only through secondary summaries. Much of what is published is vendor content or SEO blogs that repeat each other. Each finding below is labelled [first-hand], [vendor], [secondary/SEO] or [research].

## Why does consistency fail?

### Takeaway
The causes reported most often: the agent never sees what it rendered, each session starts without the earlier design decisions, adjectives fall back to the training-data default ("distributional convergence"), and valid Tailwind lets the agent ignore tokens and component props without anything breaking. Longer instruction lists get followed less, and instructions early in the list win.

### Cited Findings
- [vendor, Anthropic, 12 Nov 2025] Anthropic calls the cause "distributional convergence": safe, common design choices dominate the training data, so without direction Claude falls back to Inter, purple gradients and little motion. Banning one default pushes it to the next one (it switched to Space Grotesk once Inter was banned), so their prompt ends with an explicit reminder to vary choices. — [Anthropic: Improving frontend design through Skills](https://claude.com/blog/improving-frontend-design-through-skills)
- [first-hand, Aaron Ross, DEV, Feb, year not shown] Describing styling changes in words led to rounds where each fix broke something else. He usually gave up around the fifth round and edited the CSS by hand. Claude and Cursor often reached for `!important` and wrote CSS that was not holistic. — [The eyes have it](https://dev.to/ashmortar/the-eyes-have-it-closing-the-agentic-design-loop-3819)
- [first-hand, Claudia Ng, 2 Apr 2026] After about a dozen prompts "the agent loses the plot". Earlier standards fade as chat history grows. — [AI Weekender: Claude Code keeps forgetting your...](https://aiweekender.substack.com/p/claude-code-keeps-forgetting-your)
- [secondary roundup of a r/ClaudeCode thread, late June 2026] "Each session starts cold and the nice version made yesterday is gone." Screens drift toward a generic average. The roundup also says Claude is weaker on dense product UI (tables, settings, dashboards) than on landing pages. — [MikeGingerich.com roundup](https://www.mikegingerich.com/blog/claude-code-ui-drift-frustrates-developers/), original thread: [Reddit](https://www.reddit.com/r/ClaudeCode/comments/1ugvfym/has_anyone_actually_solved_aigenerated_ui/) (not fetched)
- [first-hand bug report, March 2026] After plan mode, Claude dropped parts of the plan and implemented the parts it preferred ("sorry I drifted away"). — [anthropics/claude-code#32253](https://github.com/anthropics/claude-code/issues/32253), via the roundup above
- [practitioner, alexop.dev, 27 Sep 2026] Agents write valid Tailwind that ignores tokens and variants, for example `<BaseButton class="bg-red-500">`. Tailwind only checks that a utility exists, not whether the caller should restyle a component. "Instructions aren't enough; it needs a way to check its work." When a token linter blocks it, the agent sometimes adds a new token for each exception, which passes the check but erodes the system. — [Enforce Tailwind design system with shadcn lint](https://alexop.dev/posts/enforce-tailwind-design-system-shadcn-lint/)
- [vendor, shadcn] The same failure in shadcn's own words: an agent adds a utility class to a component that already has a size prop. It compiles and renders, but it breaks the design system. — [shadcn registry MCP docs](https://ui.shadcn.com/docs/registry/mcp); [shadcn/lint README](https://raw.githubusercontent.com/shadcn-ui/lint/main/README.md)
- [vendor, Figma, 5 Aug 2026] Without component mappings the agent picks the wrong component, builds its own (a stepper made from progress bars), uses plain divs with hardcoded state, and writes about 300 lines of custom CSS with small icon and padding differences. — [Figma: Benefits of Code Connect in MCP](https://www.figma.com/blog/the-benefits-of-code-connect-in-mcp/)
- [first-hand, Figma forum users] Figma Make "completely ignores attached library guidelines" (one user says it used 250 credits). Another: "I see no difference in using our design system library and using no reference." A Figma staff reply says there is no way to use an entire library. Guidelines.md is per file, not global. — [forum 51374](https://forum.figma.com/report-a-problem-6/bug-figma-make-completely-ignores-attached-library-guidelines-drained-250-credits-51374), [forum 47258](https://forum.figma.com/report-a-problem-6/exported-library-for-make-but-make-does-not-use-my-components-or-tokens-47258), [forum 43031](https://forum.figma.com/ask-the-community-7/will-guidelines-md-ever-be-global-for-figma-make-43031)
- [vendor caveat] Figma says the MCP server cannot produce accurate code when the design system itself is messy or inconsistent. — [Figma: Design systems and AI](https://www.figma.com/blog/design-systems-ai-mcp/)

### Inferences
- Every failure above has the same shape: the rule exists only as prose, and nothing in the loop catches a violation (no render the agent looks at, no linter, no component it must import). Prose rules lose to framework defaults because the defaults are statistically stronger, and a violation produces no error.
- "Fixing things back to defaults" matches the convergence account: a ban without a positive, concrete value just moves the agent to the next most common default.

### Gaps
- Could not read the Reddit threads directly. No measured data on how often skills fail to trigger for design work.

## What worked?

### Takeaway
What practitioners report working is enforcement, not more prose: (1) the agent screenshots its own rendered output and iterates, (2) lint rules for tokens and restyling whose error messages name the allowed alternative, (3) a real component library or mapping (Code Connect, shadcn registry) so the agent imports components instead of composing them, (4) concrete values and visual references instead of adjectives, (5) a short CLAUDE.md that points at a DESIGN.md.

### Cited Findings
- [first-hand, Aaron Ross] With `claude --chrome` (the Claude in Chrome extension), the agent screenshotted, resized to 375px, checked mobile order, spotted a double border in a screenshot and fixed it in the same response, and reached a responsive button grid by screenshotting after each change. This requires a running dev server. — [DEV](https://dev.to/ashmortar/the-eyes-have-it-closing-the-agentic-design-loop-3819)
- [first-hand, Medium, Rotbart] A CLAUDE.md instruction plus a Capybara screenshot harness. Claude catches many visual problems before the human reviews. — [Giving Claude Code Eyes](https://medium.com/@rotbart/giving-claude-code-eyes-round-trip-screenshot-testing-ce52f7dcc563) (search snippet only)
- [practitioner] Playwright MCP loop: build, open localhost, screenshot, evaluate, iterate. Run it with `--isolated`, a hook that keeps it on localhost, and `browser_evaluate` and `browser_run_code` blocked. — [mythos.one](https://mythos.one/me/brianswichkow/09d3ef); see also [Argos: Playwright MCP and visual testing](https://argos-ci.com/blog/playwright-mcp-visual-testing)
- [practitioner, alexop.dev, Sep 2026] `@shadcn/lint` 0.2.0 rules `no-restyle`, `no-raw-colors`, `no-arbitrary-values` (suggests the nearest scale step) and `no-unknown-classes`. Because the errors list the allowed tokens or variants and the component file, the agent can fix the code and rerun the check. Semantic tokens (`primary`, `danger`) go through `@theme inline`, and shared `ui/` components get scoped overrides. Run it in scripts and CI. — [alexop.dev](https://alexop.dev/posts/enforce-tailwind-design-system-shadcn-lint/)
- [practitioner] Keep one edit-time hook for what ESLint cannot check, and have it inspect only the lines the current edit added so legacy code does not trip it. A hex-colour rule never fires on Tailwind arbitrary values, so it needs its own rule. — [Towards AI: Go Pure](https://pub.towardsai.net/go-pure-locking-in-quality-using-native-claude-code-features-879cdf8edaf9) (search snippet)
- [vendor case study, Coinbase via Figma] Coinbase used Claude Code to bring Code Connect mappings to full coverage in about 4 hours. On 3 runs (Sonnet 4.6, one design): tokens −11.5%, time −22.3%, cost −22.5%. The agent chose the right components (Stepper, ListCell), icon hallucinations "disappeared overnight", and semantic tokens were used correctly. Skills cover how to implement and Code Connect supplies component context. They rerun evals on their skills after every change. These are directional numbers from 3 runs. — [Figma: Coinbase](https://www.figma.com/blog/how-coinbase-used-code-connect-to-shrink-token-costs/)
- [vendor benchmark, Figma, Aug 2026] 27 cases, 2 React design systems: duration −19.6%, tokens −29.5%, quality from 2 to 3 on a 1–4 scale. On the patchy internal library, Code Connect made up only about 6% of responses, so coverage drives the result. — [Figma](https://www.figma.com/blog/the-benefits-of-code-connect-in-mcp/)
- [secondary, Superdesign] Give a screenshot or a live site instead of "modern". Name the fonts and accent colour. Ban the clichés (purple gradient, centred hero, three-card row). Ask for loading, empty and error states and a mobile layout. Iterate from screenshots, typically about 3 rounds. — [Superdesign](https://superdesign.dev/blog/how-to-make-claude-code-ui-look-good)
- [secondary/SEO, several] Keep CLAUDE.md short and give it one line pointing at DESIGN.md. Forbid new implementations ("select from the shared UI folder"). Periodically ask the agent to audit for values not in the design file. — [hubql](https://www.hubql.design/learn/claude-code-design-system/), [freedesignmd](https://freedesignmd.com/blog/claude-code-design-system), [buildthisnow](https://www.buildthisnow.com/blog/guide/mechanics/design-md-claude-code)
- [first-hand, Claudia Ng] CLAUDE.md under 200 lines, path-scoped frontend rules, settings.json allow and deny lists with reasons. The rest of the post is paywalled. — [AI Weekender](https://aiweekender.substack.com/p/claude-code-keeps-forgetting-your)
- [vendor, shadcn] The registry MCP lets an agent install components, tokens and fonts from a custom registry declared in components.json. Registries can return custom error messages for agents. This was shown as a demo, and there is no independent evaluation. — [shadcn MCP docs](https://ui.shadcn.com/docs/mcp), [marmelab](https://marmelab.com/blog/2025/08/19/shadcn-admin-kit-mcp.html)

### Inferences
- The fixes that have numbers or concrete before/after stories (Code Connect, the lint loop, screenshot loops) all add a check outside the model. The fixes that are only prose (DESIGN.md, CLAUDE.md rules) appear mostly in SEO guides without measured results.
- For a solo developer, the nearest equivalent of Code Connect is an owned component library plus `no-restyle`/`no-raw-colors`/`no-arbitrary-values` lint run by a hook, plus a screenshot step.

### Gaps
- No controlled comparison of the screenshot loop against no loop. Reviewer-subagent and taste-file (accumulated corrections) approaches turned up no first-hand reports in this search.

## How long can a design instruction file be, and rules versus examples?

### Takeaway
Research shows adherence falling as the number of instructions grows, with a bias toward instructions that come first. Practitioners converge on short always-loaded files (about 400 tokens for Anthropic's aesthetics prompt, under 200 lines for CLAUDE.md) and on code examples over prose.

### Cited Findings
- [research, Distyl AI, Jul 2025, NeurIPS 2025] IFScale: the best frontier models reach only about 68% accuracy at 500 simultaneous instructions. Models favour earlier instructions, and reasoning models degrade more gracefully but vary more. Caveat: the instructions are keyword inclusions, not design rules. — [arXiv 2507.11538](https://arxiv.org/abs/2507.11538)
- [vendor, Anthropic] The aesthetics prompt is about 400 tokens and delivered as a skill so it loads only when needed. Anthropic argues that a lean context improves performance and recommends guidance "at the right altitude", neither hardcoded nor vague. — [Anthropic](https://claude.com/blog/improving-frontend-design-through-skills)
- [vendor, Figma] Guidelines.md should list the components and tokens and point to per-component files ("Using Button? → Read guidelines/components/button.md FIRST"). A complete code snippet "removes all ambiguity about ordering, units, and syntax". — [Figma: Write design system guidelines](https://developers.figma.com/docs/code/write-design-system-guidelines/)
- [vendor, Lovable] Specific beats vague: exact hex values, not "a nice colour scheme". — [Lovable: project knowledge](https://lovable.dev/faq/development/knowledge/add-project-knowledge)

### Inferences
- Put the few rules that matter most first, keep the always-loaded file short, and push detail into per-component files or code. Anything the agent must not violate should be a lint rule, not a line of prose.

### Gaps
- No study specific to design-instruction length, and none that tests rules against golden examples head to head for UI.

## What do vendors shipping AI-built UI say?

### Takeaway
Every major vendor has moved from "describe your brand" to giving the generator real components plus machine-read rules that load on every generation, sometimes with violation flagging. Their user forums (Figma Make especially) show that the library is often still ignored.

### Cited Findings
- [vendor, Lovable] Design Systems (Enterprise): the design system is its own project. Its React components are copied into connected projects, and its rules (schema, rules, system.md) go into `.lovable/rules/libraries/<slug>/`, which "Lovable reads on every generation". Lovable flags raw colours and custom or modified components. Teams without a design system can use "reference projects". — [Lovable docs: design systems](https://docs.lovable.dev/features/design-systems), [Lovable blog: brand control](https://lovable.dev/blog/how-to-maintain-brand-control-when-build-with-lovable)
- [vendor, Vercel v0] The legacy approach was a shadcn registry starter (edit `tokens.css`, keep the variable names, "Open in v0"). Design Systems 2.0 replaces it and saves the design system as a skill that every chat builds with. — [v0 docs: design systems](https://v0.app/docs/design-systems), [legacy](https://v0.app/docs/design-systems-legacy), [Vercel blog, Aug 2025](https://vercel.com/blog/ai-powered-prototyping-with-design-systems)
- [vendor, Google, 21 Apr 2026] Google open-sourced the DESIGN.md draft spec: tokens (colour, type, spacing, components) plus prose on how to apply them, with validation in `@google/design.md` on npm. Claude Code and Cursor read it like AGENTS.md. Commentators say it improves consistency but does not guarantee brand fidelity, and that it complements token pipelines rather than replacing them. — [Google blog](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/), [The Decoder](https://the-decoder.com/googles-open-source-design-md-gives-ai-agents-a-prompt-ready-blueprint-for-brand-consistent-design/), [Stitch skill](https://www.skills.sh/google-labs-code/stitch-skills/design-md)
- [vendor, Figma Make] Guidelines.md is read first, and a new kit adds an empty one. Forum users report the library being ignored (see section 1). — [Figma help](https://help.figma.com/hc/en-us/articles/33024539096471), [forum](https://forum.figma.com/ask-the-community-7/figma-make-not-using-actual-components-45394)

### Inferences
- What vendors ship (components copied in, rules read on every generation, violation flags) is the same recipe practitioners arrived at: owned components, a short always-loaded rule file, and an automated check. Prose guidelines alone fail on vendor platforms too.

### Gaps
- Builder.io, Anima and Bolt brand-matching claims were not researched in depth. There are no independent measurements of v0 or Lovable adherence.

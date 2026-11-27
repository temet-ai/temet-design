# Claude-native mechanisms for a personal design system, and Anthropic's frontend design guidance

Researched 26 November 2026 from live Anthropic pages. All quotes are from the cited page as fetched that day.

## 1. Claude Code levers: how each loads, how reliably it is followed, where it fails

### Takeaway
Everything text-based (CLAUDE.md, rules, skills, subagent prompts, output styles, memory) is advisory context, and the docs say so outright. Only hooks (and permission settings) are enforced by the harness. Anthropic's own advice: keep instructions short and specific, scope them by path or task, and use a hook for anything that must happen every time.

### Cited Findings
**CLAUDE.md and ~/.claude/rules**
- "Claude treats CLAUDE.md files and auto memory as context. They aren't enforced configuration. To block an action regardless of what Claude decides, use a PreToolUse hook instead. The more specific and concise your instructions, the more consistently Claude follows them." — [Memory docs](https://code.claude.com/docs/en/memory)
- Size: "target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence." Imports "don't reduce its context cost, because imported files load together with the CLAUDE.md that imports them." — [Memory docs](https://code.claude.com/docs/en/memory)
- Conflicts: "if two instructions contradict each other, Claude may pick one arbitrarily." A user rule and a project rule have no precedence: "Claude may follow either one, so keep the two consistent." `/doctor prompt-audit` reports stale or contradictory instruction files. — [Memory docs](https://code.claude.com/docs/en/memory)
- `~/.claude/rules/` "apply to every project on your machine". Rules without `paths` load at launch "with the same priority as `.claude/CLAUDE.md`". Path-scoped rules (`paths:` frontmatter, globs) "only load into context when Claude works with matching files". `paths` is the only frontmatter field read. — [Memory docs](https://code.claude.com/docs/en/memory)
- Docs point task-specific material to skills instead of rules: "For task-specific instructions that don't need to be in context all the time, use skills instead." — [Memory docs](https://code.claude.com/docs/en/memory)
- Auto memory: the first 200 lines or 25KB of MEMORY.md load each session, per repository. It is not global. — [Memory docs](https://code.claude.com/docs/en/memory)

**Skills**
- Descriptions are always in context. The full SKILL.md loads only when invoked. Description plus `when_to_use` is "truncated at 1,536 characters in the skill listing." — [Skills docs](https://code.claude.com/docs/en/skills)
- Once invoked, the body "enters the conversation as a single message and stays there across later turns... Claude Code does not re-read the skill file on later turns." — [Skills docs](https://code.claude.com/docs/en/skills)
- After compaction, Claude Code re-attaches the most recent invocation of each skill, keeping "the first 5,000 tokens of each", with a "combined budget of 25,000 tokens... so older skills can be dropped entirely after compaction". This means a long design-system skill can be cut off after compaction. — [Skills docs](https://code.claude.com/docs/en/skills)
- Size: "Keep SKILL.md under 500 lines." Put reference files next to it and link them from SKILL.md (progressive disclosure). Scripts are executed rather than loaded. — [Skills docs](https://code.claude.com/docs/en/skills)
- Personal skills at `~/.claude/skills/` load "in all your projects on this machine, but not Cowork or cloud sessions." A `paths` field ties a skill to file globs. A skill can register `hooks` that stay on for the rest of the session once the skill is invoked. — [Skills docs](https://code.claude.com/docs/en/skills)
- Anthropic's blog makes the same point: a skill is loaded only when the task needs it, so it adds no permanent context cost. — [Improving frontend design through skills](https://www.claude.com/blog/improving-frontend-design-through-skills)

**Subagents (for example a design reviewer)**
- A subagent starts in a fresh context. It gets its own prompt, the delegation message, the full CLAUDE.md hierarchy (except Explore, Plan and web-fetch), and any skills listed in its `skills` field. It "does not get your auto memory or output style". — [Subagents docs](https://code.claude.com/docs/en/sub-agents)
- Claude decides whether to delegate by matching the task against the subagent's `description`, and the docs suggest adding "use proactively". Delegation is therefore also advisory. User-level agents live in `~/.claude/agents/`. Tools can be restricted, for example a read-only reviewer. — [Subagents docs](https://code.claude.com/docs/en/sub-agents)

**Hooks: the enforced layer**
- Hooks give "deterministic control: certain actions always happen rather than relying on the LLM to choose to run them." Besides command hooks there are `prompt` hooks (one LLM evaluation) and `agent` hooks (several turns with tool access, "experimental and may change"). — [Hooks guide](https://code.claude.com/docs/en/hooks-guide)
- Exit code 2 blocks the action, and stderr goes back to Claude as feedback. PostToolUse and Stop hooks block with `{"decision":"block","reason":...}`. A Stop hook can therefore refuse to let Claude finish until a lint or screenshot check passes. — [Hooks guide](https://code.claude.com/docs/en/hooks-guide)
- Failure mode: "Claude Code overrides a Stop hook after it blocks eight times in a row with no tool call from Claude in between", and scripts should check `stop_hook_active`. — [Hooks guide](https://code.claude.com/docs/en/hooks-guide)

**Output styles**
- An output style is sent with every request. It sets "role, tone, and response format". The docs say: "It doesn't guarantee that something always happens or never happens", and for something that must happen every time they say to use a hook. A custom style drops Claude Code's coding instructions unless `keep-coding-instructions: true` is set. Styles do not reach non-fork subagents. Plugins can ship styles, and `force-for-plugin` applies one automatically. — [Output styles docs](https://code.claude.com/docs/en/output-styles)

**Plugins**
- Plugins package skills, hooks, agents and output styles to share across projects. The subagent priority table puts plugin agents lowest (5), below user and project agents. — [Subagents docs](https://code.claude.com/docs/en/sub-agents); [Output styles docs](https://code.claude.com/docs/en/output-styles)

### Inferences
- Reliability, roughly from most to least: hooks with a check that can block (enforced) > rules always in context (short) > a skill that is invoked explicitly > a skill whose description happens to match > a subagent delegated on its own > a long CLAUDE.md. A style that "doesn't stick" probably sits in long, always-on text with nothing that verifies the result.
- A single global design spec in `~/.claude/rules` will be crowded out by project files that contradict it, because neither side wins by precedence. Keeping the files consistent is a job for the user, or for `/doctor prompt-audit`.
- A design skill should stay under 5,000 tokens, or keep its essentials in the first 5,000 tokens, so it survives compaction.

### Gaps
- I did not read the plugins page or the hooks reference for PostToolUse screenshot recipes. No Anthropic page measures how much adherence drops as instructions get longer, beyond "reduce adherence".
- I did not fetch the Claude Code changelog, so I have no dates for when these features changed (the output-style note cites v2.1.251, v2.1.237 and v2.1.269).

## 2. Anthropic's own frontend design guidance

### Takeaway
Anthropic explains generic output as distributional convergence: without guidance, the model drifts to the most common design. Its fixes have changed over time. The 2025 guidance was a long aesthetics prompt and skill ("avoid Inter, purple gradients"). The Opus 4.8 guidance says the model has its own house style (cream, serif, terracotta), that "don't use X" just moves it to another fixed default, and that two things work: a concrete positive spec, or proposing several directions before building.

### Cited Findings
- Blog: "During sampling, models predict tokens based on statistical patterns in training data." Safe, common design dominates that data, which leads to "what users call the 'AI slop' aesthetic". "Typography instantly signals quality." "Dominant colors with sharp accents outperform timid, evenly-distributed palettes." Motion: "one well-orchestrated page load with staggered reveals". Backgrounds: "Create atmosphere and depth rather than defaulting to solid colors." Typography guidance on its own gave a significant improvement. — [Improving frontend design through skills](https://www.claude.com/blog/improving-frontend-design-through-skills) (I did not confirm the date. It is probably late 2025, so it may be outdated.)
- The best-practices page has a `<frontend_aesthetics>` snippet: "You tend to converge toward generic, 'on distribution' outputs... Avoid generic fonts like Arial and Inter... Use CSS variables... Draw from IDE themes and cultural aesthetics... Avoid... Overused font families (Inter, Roboto, Arial, system fonts); Clichéd color schemes (particularly purple gradients on white backgrounds)... You still tend to converge on common choices (Space Grotesk, for example) across generations." The section is written for Opus 4.5/4.6. — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- General rules on the same page: "Tell Claude what to do instead of what not to do". Explaining the motivation behind an instruction gives better-targeted output. "Examples are one of the most reliable ways to steer Claude's output format, tone, and structure", with 3–5 examples recommended, wrapped in `<example>` tags. Opus 4.5/4.6 "might now overtrigger", so soften "CRITICAL: You MUST". — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- Opus 4.8: "a consistent default house style: warm cream/off-white backgrounds (~#F4F1EA), serif display type (Georgia, Fraunces, Playfair), italic word-accents, and a terracotta/amber accent... a poor fit for dashboards, dev tools". "This default is persistent. Generic instructions ('don't use cream,' 'make it clean and minimal') tend to shift the model to a different fixed palette rather than producing variety." The two reliable fixes are: "Specify a concrete alternative. The model follows explicit specs precisely" (the example gives hex palette, radius, type, layout and a transition timing), and "propose 4 distinct visual directions... Ask the user to pick one". The page also says it "interprets prompts literally... does not silently generalize an instruction", so state the scope explicitly. — [Prompting Claude Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)
- The same page says Opus 4.8 needs less design prompting than the older, longer skill. It offers a one-line `NEVER use generic AI-generated aesthetics...` snippet. This contradicts the general "positive over negative" advice. The same page also says "Positive examples... tend to be more effective than negative examples" when discussing verbosity. — [Prompting Claude Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)
- The current anthropics/skills `frontend-design` SKILL.md has changed from the 2025 version. As summarised by the fetch tool (not verbatim), it names no banned fonts and instead says to avoid "the typefaces you'd reach for on any project". It asks for 4–6 named hex values. It bans the cream #F4F1EA with terracotta #D97757 pairing (described as Anthropic's own accent), near-black with one acid accent, the "broadsheet" look (hairlines, zero radius), the "SaaS card kit", fade-up entrances on every section, tracked all-caps eyebrows, middle-dot metadata, monospace data labels, "→" on links, and 01/02/03 markers. Its process: plan the tokens, review the plan for defaults, build, critique with screenshots, cut decoration. — [anthropics/skills frontend-design SKILL.md](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)

### Inferences
- What Anthropic has learned matches the user's problem: telling the model what to avoid only changes which default it lands on. A personal style sticks better as a concrete positive token spec (hex, fonts, radius, spacing, motion timing) plus examples, with negative lists kept as a check that verifies the result.
- The "plan, review for defaults, build, screenshot critique" loop in the skill is a natural place for a Stop hook or reviewer subagent to enforce.

### Gaps
- I could not get the SKILL.md verbatim because the fetch tool would only summarise it. Read it directly before quoting it. I did not fetch the claude-code plugins-marketplace copy, so I could not compare the two.
- I did not read the Sonnet 5 / Opus 5 / Opus 5.5 pages. The best-practices index says Sonnet 5 has a "design and frontend defaults" section.

## 3. claude.ai: Design System artifacts, Claude Design, /design-sync, Projects and Styles

### Takeaway
Design systems are now artifacts in Claude. Standalone claude.ai/design closes on 14 December 2026. Designs and slide decks use the selected or default design system. `/design-sync` in Claude Code connects a component library in code with a claude.ai design system. The feature is in beta, and the official docs are thin on limits.

### Cited Findings
- Standalone Claude Design closes "December 14, 2026". Moved design systems become artifacts and become read-only in the standalone version. Empty systems, and systems made from a built-in starter theme, don't move. Chats and comments don't move. Team and Enterprise owners can choose "Set as default". Moves can fail because a system is "too large", with no numbers given. — [Migrate from standalone Claude Design](https://support.claude.com/en/articles/17440474-migrate-from-standalone-claude-design-to-claude.md)
- Creation: from a chat using connected apps, uploads, Figma, decks, logos and fonts. If the system exists as React components, run `/design-sync` in Claude Code. Standalone Claude Design also took codebases and screenshots. A system holds palette, typography, components and layout patterns. A "Published" toggle makes it the org default. It is in beta. On Enterprise it is off until an admin enables it. A moved system nobody opens within the retention period can be deleted. — [Set up your design system](https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design)
- Blog (17 June 2026, updated September 2026): import from a GitHub repo, design files or uploads. "Claude builds with your components and checks its output against the system before showing you the result". An admin can lock edits. Claude Design works in any conversation, in beta on paid plans. `/design` and `/design-sync` exist in Claude Code. Usage limits are shared with Claude Code. — [Claude Design stays on brand](https://claude.com/blog/claude-design-stays-on-brand-for-daily-work)
- Practitioner and secondary coverage: `/design-sync` uses the claude.ai login, finds design-system projects you can write to, syncs in steps with a plan you must approve (planId), and works in both directions. Sources disagree on whether it takes only Storybook/npm sources or GitHub as well. `/design-login` and `/design-consent` are mentioned. — [pasqualepillitteri.it](https://pasqualepillitteri.it/en/news/5308/claude-code-claude-design-two-way-sync-design-sync); [wmedia.es](https://wmedia.es/en/tips/claude-code-design-sync-your-components) (not official)

### Inferences
- A personal design-system artifact made the default could carry tokens and components into claude.ai designs and decks. Whether it reaches ordinary Claude Code work outside `/design-sync` is not documented.

### Gaps
- I found no official page for the DesignSync tool, the artifact type's internal structure (README, themes, assets), or how a design system is applied in Claude Code sessions in general. I did not research claude.ai Projects instructions or Styles (writing style only, as far as I know) in this pass, so they are unverified.

## 4. Long vs short specs, examples vs rules, negative vs positive

### Takeaway
Anthropic's documentation consistently says: shorter and more specific instructions are followed more reliably; examples are among the most reliable ways to steer output; positive instructions beat negative ones. For design in particular, negative instructions just move the model to a different fixed default.

### Cited Findings
- "The more specific and concise your instructions, the more consistently Claude follows them". Under 200 lines, "Longer files... reduce adherence." — [Memory docs](https://code.claude.com/docs/en/memory)
- "Tell Claude what to do instead of what not to do". Examples are "one of the most reliable ways" to steer output. — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- "Generic instructions ('don't use cream'...) tend to shift the model to a different fixed palette". "The model follows explicit specs precisely." — [Prompting Claude Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)
- Older models undertriggered and needed forceful wording. Newer ones overtrigger on aggressive wording, so "CRITICAL: You MUST" should be softened. — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)

### Inferences
- A compact positive token sheet, a few reference screenshots or code examples, and a blocking check will probably outperform a long list of bans.

### Gaps
- I found no reliable practitioner study comparing how well Claude follows long and short design specs. Anthropic engineers' informal reports (for example on X) were not searched.

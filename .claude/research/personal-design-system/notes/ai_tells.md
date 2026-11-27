# AI design tells ("AI slop") and countermeasures

Research date: 26 November 2026. Sources are mostly design blogs, skill READMEs and vendor posts; there is no rigorous study of AI design tells. "[single source]" marks a tell found in only one source.

## Which patterns are named as AI tells (2024-2026), and why models produce them

### Takeaway
The most cited tells are: Inter or another default sans font, purple/indigo-to-blue gradients, a centred template hero, a grid of three identical rounded cards with an icon above each heading, soft shadows and large radius on everything, glassmorphism or neon glows on dark backgrounds, and vague headline copy. Detection tools now list 26 to 62 rules. By late 2026, Anthropic's own skill also bans the "second-generation" defaults that models switched to once they were steered away from these: cream plus serif, near-black plus acid green, eyebrow labels, 01/02/03 markers, "→" on links, and middle-dot meta strings.

### Cited Findings

**Colour**
- Purple-to-blue / indigo gradients: called the single most recognisable tell. It is traced to Tailwind UI using `bg-indigo-500` on every button. Adam Wathan apologised on X in August 2025 (over 1M views) and said the colour was picked only because demos needed one — [prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells) (dates the pattern "since 2019"); [Anthropic blog, 12 Nov 2025](https://www.claude.com/blog/improving-frontend-design-through-skills) ("purple gradients on white backgrounds"); [pixelslop catalog](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md); [impeccable README](https://github.com/pbakaus/impeccable); [Kosta Canatselis, 23 Jul 2026](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c)
- Gradient text (`background-clip: text`) on headings or metrics, rated highest severity — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md) [single source among those fetched]
- Dark mode with glowing accents, cyan-on-dark, and neon accents on near-black — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells) (dark hero)
- Gradients used as decoration, glowing on every surface — [noqta, 4 Jun 2026](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026); [Anthropic SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md) ("gradient washes as decoration")
- Gray text on coloured backgrounds — [impeccable](https://github.com/pbakaus/impeccable); [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)
- Pure #000 or #fff backgrounds — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md). This conflicts with the current Anthropic skill, which lists *tinted* near-black (#0B0B0B, #111) as a tell — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Second-generation colour defaults: a warm cream background (~#F4F1EA) with a high-contrast serif, or near-black with one acid-green or vermilion accent — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md) [single source]. Impeccable's own demo calls "cream page, thin serif, pill buttons" the "tasteful default" — [impeccable](https://github.com/pbakaus/impeccable)

**Typography**
- Inter (also Roboto, Open Sans, Lato, Arial, system fonts) everywhere. Cause: it is the most-used interface font in the training data, so an unchosen Inter means no one decided — [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells); [Anthropic blog](https://www.claude.com/blog/improving-frontend-design-through-skills); [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c); [noqta](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026); [impeccable](https://github.com/pbakaus/impeccable)
- Substitution effect: once Inter is banned, Claude converges on Space Grotesk instead — [Anthropic blog](https://www.claude.com/blog/improving-frontend-design-through-skills)
- Monospace used for "tech vibes" on non-code text and small data labels — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md); [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Tracked-out ALL-CAPS eyebrow labels above headings — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md); [noqta](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026)
- Accenting one word in a headline (italic, bold or a different colour) — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md) [single source]

**Layout and composition**
- Generic centred hero: big heading, subtitle, two CTAs, optional blob — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells); [superdesign / search summary](https://www.superdesign.dev/blog/why-ai-design-looks-generic)
- Everything centred (>70% of text centre-aligned) — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)
- Uniform spacing, radius and card height, so there is no hierarchy — [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c); [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md) ("same spacing everywhere")
- Hero metric layout: a row of big numbers with small labels — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md) [single source]
- Repeated identical section structures (heading, paragraph, button) — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)
- Every control visible at once, with no progressive disclosure; only the happy path designed, with no empty, loading or error states — [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c) [single source]
- Broadsheet layout with hairline rules, zero radius and newspaper columns (the counter-trend default) — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md) [single source]

**Components**
- Three or four identical rounded feature cards. Cause: Tailwind tutorials used this grid to teach layout — [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells); [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md); [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md) ("identical rounded cards, one border-radius on everything")
- Cards nested in cards, and cards wrapping everything — [impeccable](https://github.com/pbakaus/impeccable); [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)
- One-sided thick coloured accent border on a card — [noqta](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026); [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)
- An 8-20px radius with a soft shadow on every container; oversized radius everywhere — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md); [noqta](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- Glassmorphism everywhere (3+ `backdrop-filter` elements) — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)
- Every button styled as primary; a gradient "Get Started" button; identical CTA labels ("Learn More", "Get Started") — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md); [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- Pulsing "Live" or "New" badges on features that are neither — [noqta](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026) [single source]
- Decorative sparklines that carry no data; modal overuse — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md) [single source]
- Tailwind + shadcn defaults give a "SaaS dashboard starter pack" look: the same cards, inputs, tables and nav — [Design Systems Collective](https://www.designsystemscollective.com/is-anyone-else-tired-of-every-tailwind-shadcn-app-looking-the-same-69c545e73114) (search snippet only)
- Small details: "→" appended to link and button text, meta strings joined with middle dots, numbered 01/02/03 markers — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md) [single source]

**Icons and imagery**
- A rounded-square icon tile above every heading — [impeccable](https://github.com/pbakaus/impeccable); [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md) ("icon-above-heading")
- Generic thin-line icons, especially the Lucide set (zap, shield-check, bot, sparkles, rocket) — [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells); [SaaStr](https://www.saastr.com/gemini-3-solves-one-of-the-biggest-headaches-with-vibe-coding-now-your-site-doesnt-have-to-look-like-it-was-vibe-coded/) (Lucide + Inter + purple-blue); [DEV, alanwest](https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh) (via search snippet)
- Plastic AI illustrations, laptop stock photos, stock-style alt text such as "diverse team" — [noqta](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026); [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)

**Motion**
- Fade-and-slide-up entrance on every section, plus a hover transition on every card — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md); [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c) ("everything fades in with the same timing")
- Bounce or elastic easing, `transition-all`, `animate-pulse`, and the same image hover-zoom everywhere — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)

**Copy and microcopy**
- Weightless headlines ("Build faster. Ship smarter.", "Scale without limits", "Build the future of work"): grammatical but specific to no one, an average of every headline the model has seen — [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells); [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c); [noqta](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026)
- A subheading that repeats the heading's words; leftover "Lorem ipsum" or "Coming soon" — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)

**Why models converge**
- "Distributional convergence": models sample the most common patterns, and safe, universal choices dominate web training data — [Anthropic blog, 12 Nov 2025](https://www.claude.com/blog/improving-frontend-design-through-skills)
- The output is "the median of every Tailwind CSS tutorial scraped from GitHub between 2019 and 2024" — [prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- There is a loop: shadcn code fills the training data, so models generate more shadcn. And the prosumer vibe-coding tools all ran on Claude for about a year, so their output looked alike — [search summary of dev.to / managed-code posts](https://managed-code.com/blog-post/why-ai-websites-look-the-same) (not fetched in full)
- Demos always have data, so models skip the empty and error states — [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c)

### Inferences
- Tells move. Banning the 2024-25 set (Inter, purple) pushed models to new defaults (Space Grotesk, cream plus serif, acid green on black, editorial broadsheet), and Anthropic's current SKILL.md now bans those too. A fixed ban list will go stale.
- The common thread is any choice not tied to the brief: decoration standing in for a system, and uniformity standing in for hierarchy.

### Gaps
- I found no source for emoji-as-icons, testimonial grids, "Seamlessly / Unlock / Elevate" vocabulary, decorative blobs (beyond pixelslop's hero "optional blob") or the "Get started + Learn more" pair as a named pair. These are plausible but unsourced here.
- I found nothing specific on v0 or Lovable template defaults.
- No source dates when each tell was first named, beyond the 2019 Tailwind origin, Wathan's August 2025 apology and the November 2025 Anthropic post.

## Which countermeasures work, and the evidence

### Takeaway
The evidence is qualitative only. No controlled before/after evaluation of a design countermeasure exists in what I found. Practitioners and Anthropic combine three things: a positive direction (deliberate type, a palette tied to the brief, one memorable element), a short list of named bans, and deterministic detection plus a review pass afterwards. Research on negation supports keeping bans short, and bans also cause substitution.

### Cited Findings
- Anthropic's approach mixes both. Its skill lists explicit avoids, then gives a positive direction: "make deliberate, opinionated choices ... specific to this brief", "Open with the most characteristic thing in the subject's world", "Let one element be the memorable thing", and "Where it leaves an axis free, don't spend that freedom on one of these defaults." — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Anthropic's before/after evidence is image comparisons only (SaaS landing page, blog, admin dashboard), with no metrics. It also concedes that the Inter ban led to Space Grotesk, so the prompt tells the model to vary its choices — [Anthropic blog](https://www.claude.com/blog/improving-frontend-design-through-skills)
- Impeccable (Paul Bakaus): about 117k GitHub stars and Apache-2.0. It began as an extension of Anthropic's skill. It steers with named commands (`bolder`, `quieter`, `polish`, `audit`, `critique`). Its detector, `npx impeccable detect`, has 62 deterministic rules, needs no LLM, scans a folder, URL or dev server, outputs JSON, GitHub annotations or SARIF, supports waivers, and can run as a hook on files the agent edits. Its only before/after is one illustrative example (a Ligurian guesthouse brief) with no metrics — [impeccable README](https://github.com/pbakaus/impeccable); [Latent Space](https://www.latent.space/p/skill-engineering-design)
- Bakaus says boldness should mean hierarchy, scale and decisive type, not effects ("An adjective with nothing behind it is just a nice apostrophe"), and "There is no auto." The tool is for iterative steering, not one-shot generation — [Latent Space](https://www.latent.space/p/skill-engineering-design)
- pixelslop ships a 26-pattern visual catalog with JS detection heuristics (computed styles in the browser) and 16 source-grep rules (e.g. `from-purple`, `backdrop-filter`, Inter imports, "Learn More" counts) — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md). Other skill packs exist: [Laith0003/ux-skill ban list](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list) and [a Go CLI from Claude Code UI slop](https://dev.to/alexander_mia_9/i-got-sick-of-my-claude-code-ui-slop-so-i-crystallized-it-into-a-go-cli-2hni) (not fetched)
- Negative instructions: research names the "pink elephant" problem, where mentioning a concept raises the chance of output that includes it — [arXiv 2402.07896](https://arxiv.org/pdf/2402.07896); [arXiv 2404.15154](https://www.arxiv.org/pdf/2404.15154). Practitioner evidence that "DO NOTs" backfire is anecdotal (Reddit reports, CLAUDE.md rules ignored), and the author admits it is "not controlled experiments" — [16x Eval, 5 Aug 2025](https://eval.16x.engineer/blog/the-pink-elephant-negative-instructions-llms-effectiveness-analysis). Opposing claim: explicit prohibitions such as "Do not use Inter, Roboto, or Arial" reduce default patterns — [prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- Reference-driven prompting: collect 3-5 designs (Dribbble, Mobbin, Awwwards), describe what makes them work and give that to the model. Name a concrete aesthetic (e.g. a 1970s ski-lodge palette), assign a persona, ask for three directions, and isolate one dimension (e.g. typography) per prompt — [prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- Tokens by function: name colour tokens by role, not "gradient-start"; set an explicit brand accent token; set a restrained radius token (e.g. 6px) and reserve pills — [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c); [noqta](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026)
- Human judgement pass: the root cause is "no pause for judgment". Click through slowly, on a small screen and a slow connection, and ask "does it feel like it came from somewhere?" — [Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c)

### Inferences
- The strongest stack the sources support: (1) a positive brief with concrete type, palette and one signature element, plus design tokens; (2) a short ban list that names both first- and second-generation defaults, so substitution is caught; (3) a deterministic detector (impeccable detect or pixelslop) in a hook or CI; (4) a critique pass from a second agent or a human against screenshots.
- Detectors suit measurable tells (gradient text, `backdrop-filter`, font imports, uniform spacing). Copy and "no clear choice" tells need a review pass.

### Gaps
- I found no controlled evaluation (with numbers) of any design countermeasure, nor any frontend-specific study of negative versus positive prompting.
- I found no measured evidence that second-agent critique passes improve design output; only tools that offer them (impeccable's `critique` and `audit`).

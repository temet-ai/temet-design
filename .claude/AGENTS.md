# temet-design: the private side

The root `AGENTS.md` is the public guide to this repository and goes out with the source. This
file holds what only the private repository has. The public tree is built by
`scripts/export-public`, which leaves out `.claude/` and the paths in
`scripts/export-public.conf`.

This repository uses AGENTS.md files only. Claude Code stops reading them when a `CLAUDE.md`,
`.claude/CLAUDE.md` or `CLAUDE.local.md` exists in the working folder or a folder above it, so
never create one (`/init` writes one by default). Put new instructions in the root `AGENTS.md`
when they can be public, and here when they name something the export leaves out.

## Writing or changing a guide page

Read `guide/BRIEF.md` first. It holds the hard rules for page text and drawings, which page
owns which rule, the sections each kind of page needs, the trace format and the only allowed
reasons for `no`. The rest of what a writer reads is listed there: the finished example pages,
`guide/reference/`, and `guide/design-language/decisions.md` and `first-review.md`.

The allowed reasons are listed twice, in BRIEF.md and in `REASONS` in `checks/trace.py`; change
both together.

Two checks use local tools that are not in the repository. Run them from `guide/`:

```bash
look "file://$PWD/guide.html#button" --widths 1440 --out "$PWD/look-me"
slop-lint guide.html
```

Each folder under `guide/reference/` except `material-foundations/` has a `check.py` that
checks its notes against the sources. Most fetch the live sites; `components/check.py --offline`
and `patterns/check.py` without `--live` check the files only.

BRIEF.md and the `reference/*/check.py` docstrings give paths as `design/guide/...`, the guide's
folder in `temet-work-design`, where it was copied from.

## What the export leaves out

- `.claude/`;
- `guide/reference/`, `guide/BRIEF.md`, `guide/design-language/first-review.md` and
  `guide/design-language/decisions.md`;
- `docs/PLAN.md`, `docs/plans/` and `docs/handoffs/` (none of these are in this checkout yet);
- the export script and its conf.

It also strips `session_id:` front matter from Markdown files, and refuses the tree on a secret
(gitleaks with `.gitleaks.toml`), a private word, a home path, the git email, a claude.ai
session link, or a public file that points at a path it leaves out.

## Rules that hold here

- Turn on the hooks once per checkout: `git config core.hooksPath scripts/hooks`. They
  refuse a commit or message that adds a word from the private list kept outside the
  repository (`~/.config/dev/private-words.txt`, or `PRIVATE_WORDS`); without the list
  they refuse every commit. Never copy the list into the repository.
- Nothing goes to `temet-ai/temet-design` or `temet-ai/homebrew-temet-design` except through
  `scripts/export-public --push` and the release path in `docs/RELEASING.md`.
- A public file never links to anything the export leaves out.

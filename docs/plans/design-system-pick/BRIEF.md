# Brief: one temet-work screen, built with one design system

Dawid is choosing an existing React + Tailwind design system, with its Storybook, to adopt and
change to fit instead of writing his own. Three candidates each get the same screen, with the same
data, so he can compare how each looks and how much he would have to fight it. You build one.

## The app

temet-work runs groups of coding-agent sessions through tickets: a refiner plans an issue, an
author works on it and opens a pull request, a reviewer reviews it in rounds, an arbiter settles
disputes, CI and the plan's checks pass, it merges and deploys. Agents decide and carry on; a
person reads their decisions afterwards and can overturn them. It is a desktop tool used all day
by one person watching many agents.

## The screen (1440 px wide first, full viewport height, no page scroll; columns scroll inside)

Three columns:

1. **Left, about 260 px: everything across projects.**
   - Areas as group labels (`temet`, `guild`); clicking the label opens and closes it. Its
     repositories are nav items: icon, name, and a count of what waits on it (only when > 0).
     `radar` is selected.
   - Groups of agents: group name, its milestone, and each agent's role, runtime · model,
     machine and status.
   - Machines with build slots used / total. Limits: each account window's use as a bar with
     the percent and the reset time.
2. **Middle, flexible: the selected project, radar.**
   - Page header: project name, its tracker and code host, and a control to group issues by
     milestone, stage or group (milestone selected).
   - **Needs you**, above the milestones: `needsYou` from data.ts, decisions agents already
     made and acted on, sorted by how costly they get to undo. Nothing waits on them, so it is
     never a blocked state or a "question for you": each row is the issue, who decided, what
     they took, "overturn before …", and an Overturn button. It must stand out without a tinted
     fill, and must stay compact (a few rows, not a big widget).
   - Milestones with done / total and due date, each with its issues as rows: key, title,
     stage, agent, updated. `radar#44` is selected. There is no "needs you" stage.
3. **Right, about 440 px: the selected issue, radar#44.**
   - Title, key, stage.
   - Tabs: Plan, Pull request, Review, Decisions. Show **Decisions** content and **Review**
     content both on screen if the system's tabs allow only one panel, pick Decisions and put the
     review rounds below the tabs in the same column, so both are visible in the screenshot.
   - Plan: each check's "done when", "proven by", and status.
   - Pull request: number, branch, CI status, +/- lines, files.
   - Review rounds: each blocking point, the author's reply, resolved or not.
   - Decisions: what was taken, the options weighed, why, who and when, "overturn before …",
     and an **Overturn** button on each.

Use `src/data.ts` (copied from `../shared/data.ts`) for every value. Make it a working React
page: tabs switch, area labels open and close, issue rows select and update the right column.

## Rules Dawid holds (apply all; these are what "change it to fit" means)

- Dark theme only. Not an all-grey palette: the system's own dark surfaces are fine, but don't
  turn everything into neutral grey. No navy-and-lavender "AI site" look.
- **Accent: magenta `#D41B6F`** for fills such as the primary button; `#F77CB3` where the accent is
  text or a focus ring on dark. Use it for the accent everywhere the system uses its brand colour,
  so the three mockups differ by system, not by colour.
- **No pills.** Badges, tags, chips, status labels and buttons get small corner radii, never full
  rounding. **No coloured left border** as a highlight. **No chevrons** for expand and collapse.
- **Cut corners** at top left and bottom right on panels and cards (`clip-path: polygon(...)`,
  about 8 px), drawn so the border follows the cut. Square or small-radius elsewhere.
- **Status is icon + word + colour**, never colour alone. Dawid is red-green colour blind: never
  let red against green carry meaning; use lightness and blue/orange differences. No teal, no
  cyan, no brown, no amber tinted fill behind "needs you": attention colour goes on the label,
  border or button only.
- No decorative glyphs (◆ ● ✦ and the like). Every icon means something.
- Plain labels. No taglines, no sentence that explains the page, no "AI" phrasing.
- Use the width: no empty column, no box half full, headings never smaller than what's under
  them, headings not shouting.

## How to build

- Work only inside your folder. Do not touch any git repository.
- Use the system's **real components** for everything they cover (nav, list/table, tabs,
  buttons, badges, progress/meter, disclosure, cards, tooltips). Hand-write markup only where the
  system has no component, and say so in NOTES.md.
- Vite + React 19 + TypeScript + Tailwind 4. Build with `npx vite build --base ./` so
  `dist/index.html` opens from `file://`.
- No tests, no Storybook needed for this mockup.

## Check, then report

1. `look "file://<abs>/dist/index.html" --widths 1214,1440,1755 --out <abs>/look` (run
   `look --help` first if the flags differ). Fix every `block` finding. Read the 1440 screenshot
   yourself, top to bottom, and fix what is wrong.
2. Write `NOTES.md` in your folder:
   - **Fights**: every place the system's default broke a rule above and what it took to fix
     (a theme token, a prop, a className override, editing copied source, or could not be done).
     Be specific and count them. This is the most important part.
   - What came for free and looked good.
   - Hand-written parts that the system has no component for.
   - Versions installed.
3. Reply with: the folder, the dist path, the 1440 screenshot path, the look result, and the
   Fights list.

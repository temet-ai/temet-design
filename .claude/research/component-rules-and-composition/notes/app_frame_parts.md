# App frame parts: top bar, navigation, page shell, tabs, headings (desktop, ~1440 px)

Method note: pages fetched 26 Nov 2026 through a fetch tool that sometimes summarises, so lines in quotation marks are quotes of the source as returned. Apple HIG pages were read in full (the `.md` endpoints). The Carbon, Primer, Atlassian and GOV.UK pages were read only partly: Usage tabs only, and some were cut short (noted for each). Material 3 (m3.material.io) and the Atlassian navigation-system overview render client-side and came back empty, so they were **not read**. The Material lines below come from search snippets and third-party sources and are marked that way.

## 1. Top bar / app header

### Takeaway
Every system that defines one gives it a fixed left-to-right order, running from product identity to global utilities: menu toggle, product name, global links, then a right-aligned cluster of search, help, notifications, account and switcher. It persists on every page. At narrower widths its links collapse into the side panel. Apple separates the window title from the app name and caps the toolbar at three groups, with one primary action on the trailing edge.

### Cited Findings
- Carbon: the header is "the foundation for navigating and orienting your user to the UI". It "spans the full width of the viewport and is the topmost element in the browser window". It "is persistent throughout the product experience". The order rule is "left-to-right translates to product-to-global": hamburger (only with a collapsible left nav), header name, header links, sub-menus, header utilities (search, notifications, profile), switcher. Right-hand icons run Search, other icons, Help, Notifications, Account, Switcher, right-aligned with no gaps. — [Carbon UI shell header](https://carbondesignsystem.com/components/UI-shell-header/usage/)
- Carbon behaviour: "The header element target areas span the full height of the header". Sub-menus open on click and close when an item is chosen, on an outside click, or when the label is clicked again. When the header scales down, "header links and menus should collapse into a left-panel hamburger menu", and "the header links should be added above the left panel items". Recommends a "Skip to main" link at the start of the navigation's focusable controls. — [Carbon UI shell header](https://carbondesignsystem.com/components/UI-shell-header/usage/)
- Carbon never-dos: no gaps between utility icons; sub-menu labels are not links (they only open the dropdown); "Avoid using verbs as header links." The height was not stated on the usage page (gap). — [Carbon UI shell header](https://carbondesignsystem.com/components/UI-shell-header/usage/)
- Atlassian top nav has three slots: start ("Area for left-aligned actions."), middle ("Area for centre-aligned actions."), end ("Area for right-aligned actions."). Root slot order is "banner, top nav, side nav, main, panel", and slot order sets the keyboard tab order. — [Atlassian navigation system layout](https://atlassian.design/components/navigation-system/layout/usage)
- Apple: a toolbar holds three types of content: "The title of the current view", navigation controls (back and forward, search fields), and actions (buttons, menus). "In contrast to a toolbar, a tab bar is specifically for navigating between areas of an app." — [HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)
- Apple item groupings. Leading edge: back control and show/hide sidebar "at the far leading edge, followed by the view title", optionally a document menu; leading items "aren't customizable". Center area: common controls, which "automatically collapse into the system-managed overflow menu when the window shrinks". Trailing edge: "important items that need to remain available, buttons that open nearby inspectors, an optional search field, and the More menu" plus the primary action. "Items on the trailing edge remain visible at all window sizes." — [HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)
- Apple rules: "Don't title windows with your app name." Keep the title "under 15 characters". "Only specify one primary action, and put it on the trailing side of the toolbar." On groups, "aim for a maximum of three". "Keep actions with text labels separate." "Prefer simple, recognizable symbols for items instead of text". Don't add an overflow menu by hand, and "avoid layouts that cause toolbar items to overflow by default". macOS: "Make every toolbar item available as a command in the menu bar." — [HIG Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)
- Primer's PageHeader is not the app header; it is the page-level header: "The PageHeader arranges elements that apply context and provide navigation for the current page." Parts: ContextArea, ContextBar, ParentLink, ContextAreaActions, TitleArea, Title, LeadingVisual, TrailingVisual, LeadingAction, TrailingAction, Actions, Description, Navigation. Title variants: medium ("the most common page title size"), large ("for user-generated content such as issues, pull requests"), subtitle ("when a PageHeader.Title is already present", for example in a SplitPageLayout). Title renders as `h2` by default. The context area and parent link are hidden on regular and wide viewports. — [Primer PageHeader](https://primer.style/product/components/page-header/) (guidelines tab not read)
- GOV.UK splits the frame in two: the GOV.UK header plus Service navigation, which shows the service name alone or the service name with links. "Together, the GOV.UK header component and Service navigation component ensure users get a consistent experience." The active item uses `aria-current="true"` in the example markup. — [GOV.UK Service navigation](https://design-system.service.gov.uk/components/service-navigation/)
- Material 3 top app bar: not read (the page rendered empty).

### Inferences
- A consistent order: [nav toggle] [product name] [global links] ... [search] [other utilities] [help] [notifications] [account] [app switcher]. The page title belongs in the page header, not the app bar (Primer PageHeader, and Apple's "don't title with app name").
- Never in the top bar: verb links, page-specific primary actions (those go in the page header; Apple's toolbar primary action is per window), gaps inside the utility cluster, or a lone place for a command.

### Gaps
- Heights: Carbon (48 px from memory, not confirmed on the page), Atlassian and Material were not found in the sources read.
- Primer's global "app header" has no public component page that I found; only PageHeader was read.

## 2. Navigation bar (side and top)

### Takeaway
Side navigation holds a product's sections. The depth limits differ: Carbon allows 2 tiers, Apple 2 levels, Primer up to 4 nesting levels. Groups get headings or dividers. The current item is marked with `aria-current="page"`. The nav collapses or hides at narrower widths, and Apple suggests hiding it automatically when the window shrinks. For anything below the last tier, use in-page tabs or a split view.

### Cited Findings
- Carbon left panel: "An optional panel that is used for a product's navigation"; it is "positioned below the header and fixed to the left". "The left panel does not support three tiers of navigation"; for content under a sub-menu, use in-page tabs instead. It is not worth using for five or fewer secondary items unless users switch between them often. A sub-menu collapses when its menu header is clicked again. — [Carbon UI shell left panel](https://carbondesignsystem.com/components/UI-shell-left-panel/usage/) (accessibility tab not read; active state, widths and rail not covered on the usage tab)
- Primer NavList: "renders a vertical list of navigation links". Parts: Item, Group, Heading, SubNav, LeadingVisual, TrailingVisual (for example "a count of unread notifications"), TrailingAction. "Use up to 4 nesting levels—reconsider your navigation design if you need more." Current item: "Set `aria-current` to "page"". "Use groups to simplify navigation in long lists"; for visual sections without semantic grouping, "use dividers". "Do not replace your NavList with a TreeView to support a deeply nested navigation structure." — [Primer NavList](https://primer.style/product/components/nav-list/) (cut short before keyboard guidance)
- Apple sidebars: a sidebar "lets people navigate between areas of your app or top-level collections of content". "In general, show no more than two levels of hierarchy in a sidebar"; for deeper data, use a split view with a content list. "Group hierarchy with disclosure controls". Title groups with "succinct, descriptive labels". Let people hide it, but "Avoid hiding the sidebar by default". macOS: "Consider automatically hiding and revealing a sidebar when its container window resizes", and "Avoid putting critical information or actions at the bottom of a sidebar." Row height and glyph size follow the system's small, medium or large setting. Icons follow the accent colour. — [HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)
- Atlassian side nav "Is resizable and collapsible", with an optional fixed header and footer and a scrolling content area. The panel is also resizable and collapsible, and becomes an overlay at 1024 px and below. "Don't include side nav or panel areas as part of your grid." "Don't add or duplicate landmark roles inside them." — [Atlassian layout](https://atlassian.design/components/navigation-system/layout/usage)
- Carbon header: at narrow widths the header links move into the left panel, above its items. — [Carbon header](https://carbondesignsystem.com/components/UI-shell-header/usage/)
- Material 3 navigation rail (secondary sources, not m3.material.io): there are collapsed and expanded rails, and the expanded rail replaces the navigation drawer. The collapsed rail holds 3 to 7 items, with secondary destinations shown only when expanded. Labels should not wrap past two lines. The extended FAB is used when expanded. A third-party library lists widths of 96 px collapsed and 220 to 360 px expanded (unverified); the legacy rail was 80 dp. — [Compose WideNavigationRail](https://kotlinlang.org/api/compose-multiplatform/material3/androidx.compose.material3/-wide-navigation-rail.html); [9to5google](https://9to5google.com/2025/05/14/material-3-expressive-navigation/)

### Inferences
- Item anatomy: [optional leading icon] label [optional trailing count or badge]. Either every item at a level has an icon or none does (Primer's UnderlineNav icon rule, carried over by analogy).
- A safe depth for consistent builds is 2 levels (Carbon and Apple agree), even though Primer allows 4.

### Gaps
- Keyboard model for side nav (Tab between items or arrow keys) was not found in what I read. Primer and Carbon keep it on accessibility tabs I did not read.
- Exact widths for Carbon and Atlassian side nav were not found.

## 3. Page shell and templates

### Takeaway
Primer's PageLayout names the regions: header, main content, pane, sidebar and footer. Widths are tokens (container default xlarge; pane default medium, minimum 256 px), and the pane can be sticky. Atlassian fixes the order of the shell slots and keeps side nav and panel outside the content grid. The page title and primary action sit in the page header (Primer PageHeader: TitleArea plus Actions).

### Cited Findings
- "PageLayout defines the header, main, pane, and footer areas of a page." The sidebar spans the full height of the layout. Content is the `main` landmark by default. `containerWidth` defaults to `'xlarge'`. Content max width is one of full, medium, large or xlarge. The pane width defaults to `'medium'`, takes custom min, max and default values, and has a `minWidth` of 256. The pane's position ("Which side of the page the pane should be on") can change per viewport. A sticky pane uses "Whether the pane should stick to the top of the screen while the content scrolls". A sticky sidebar uses `top:0; height:100vh`. Below 768 px the sidebar is either inline or fullscreen. A pane that overflows needs an `aria-label` or `aria-labelledby`. — [Primer PageLayout](https://primer.style/product/components/page-layout/) (accessibility page not read)
- Atlassian slot order "banner, top nav, side nav, main, panel". The panel becomes an overlay at 1024 px and below. Side nav and panel are not part of the content grid. — [Atlassian layout](https://atlassian.design/components/navigation-system/layout/usage)
- Primer PageHeader holds the title, description, actions and navigation (tabs) for the page. — [Primer PageHeader](https://primer.style/product/components/page-header/)
- GOV.UK tabs without JavaScript fall back to a single page with a table of contents. — [GOV.UK Tabs](https://design-system.service.gov.uk/components/tabs/)

### Inferences
- Template: AppHeader / [SideNav] / Main{ PageHeader(context, title h1, description, actions on the right, tabs at the bottom), Content (+ optional Pane), Footer } / [Panel]. Apple's rule of one primary action on the trailing edge matches actions placed on the right of the page header.

### Gaps
- Carbon grid page templates and the Atlassian page layout widths were not read. Material canonical layouts were not read.

## 4. Tabs

### Takeaway
Tabs switch views within one context. They are not page navigation (Atlassian, Carbon), except where a system defines link tabs separately (Primer UnderlineNav). Arrow keys move between tabs and Tab moves into the panel. Tabs overflow by scrolling and never wrap. Counts are allowed but must load together. A segmented control or content switcher is for alternate views of the same content.

### Cited Findings
- Carbon: "Tabs are used to group different but related content, allowing users to navigate views without leaving the page." Variants: line ("A standalone tab that can also be nested within components"), contained ("commonly used for defined content areas"), and vertical. Use a content switcher for toggling formats or filtering the same content; it sits lower in the hierarchy. Do not use vertical tabs as navigation. Use a progress indicator for linear steps. Line and contained tabs scroll horizontally and should not "wrap to multiple lines or stack". Vertical labels truncate after two lines, with a tooltip. Keyboard: "right or left arrow keys". Automatic activation suits fast-loading panels; manual activation ("press Enter or Space") suits slow ones. Icons are "always pinned to the right of the tab". Minimum 2 tabs, one selected by default, "eight grid aware tabs or less" at large breakpoints. Line tabs must use auto width. Don'ts: no tabs for comparing information across groups, no secondary labels on line tabs, no contained tabs inside modals. — [Carbon Tabs](https://carbondesignsystem.com/components/tabs/usage/)
- Atlassian: "Tabs are used to organize content by grouping similar information on the same page." "Keyboard users can navigate between tabs using the left and right arrow keys." "The tab key is used to navigate to the tab content, not to the next tab." "Don't use tabs to navigate to different pages, or states." "Use headings or information related to all tabs above the tab line." "Don't use tabs to separate information that users need at the same time, such as filtering data within a single table." Labels are "usually 1-2 words". Order tabs by importance. — [Atlassian Tabs](https://atlassian.design/components/tabs/usage)
- Primer UnderlineNav: "used to display navigation in a horizontal tabbed format"; it gives "navigation links to let users switch between 2 or more related views without leaving their current context". With no links, use UnderlinePanels. Counters are allowed for counts such as open issues, and the component "waits for all the counters to finish loading to prevent multiple layout shifts". Icons hide below `hideIconsBreakpoint`. Either every item has a leading icon or none does. — [Primer UnderlineNav](https://primer.style/product/components/underline-nav/) (guidelines and accessibility pages not read; TabNav not read)
- GOV.UK: use tabs when content splits into clear sections, the first section matters most, and users won't need all sections at once. Don't use them when users must read in order or compare across tabs. The URL gets a fragment matching the tab id, so "pressing the browser's 'back' button should navigate back to the previous tab". Up and down arrow bindings were removed in v5.5.0 to avoid screen-reader problems. "This component has not yet been tried in research with users." — [GOV.UK Tabs](https://design-system.service.gov.uk/components/tabs/)

### Inferences
- Rule set: link tabs that change the route (Primer UnderlineNav) are `nav` with `aria-current`. Panel tabs follow the ARIA tablist pattern with left and right arrows. Pick one style per place and never mix the two. Fragment or URL updates are recommended so Back works (GOV.UK).

### Gaps
- Material tabs (primary or secondary) were not read. Primer TabNav was not read.

## 5. Headings and text styles

### Takeaway
Mature systems define named text roles as tokens, not free sizes. Carbon has the fullest table, and Primer points to typography tokens. Both systems separate the semantic heading level from the visual style. The rules are one h1 per page, matching the page title, and no skipped levels.

### Cited Findings
- Carbon productive set (14 px base, "-01") for product UIs, expressive set (16 px base, "-02") for web pages. Tokens: label-01 12/16 (field labels, errors, captions; not body); helper-text-01 12/16; legal-01 12/16; code-01 12/16 and code-02 14/20 (Plex Mono); body-compact-01 14/18 (short text up to four lines); body-01 14/20 (long text); body-02 16/24; heading-compact-01 14/18 at 600; heading-01 14/20 at 600; heading-02 16/24 at 600; heading-03 20/28 at 400; heading-04 28/36 at 400; heading-05 32/40 at 400; heading-06 42/50 at 300; heading-07 54/64 at 300. Fluid headings and display styles are expressive only and are not placed "inside containers". — [Carbon type sets](https://carbondesignsystem.com/elements/typography/type-sets/)
- Primer: "Don't adjust semantic heading tag order to achieve a specific visual design"; "Use semantic title markup combined with styles"; "Don't use arbitrary weight number values for font-weight"; line heights are unitless and align to a 4 px grid. Named styles live on the typography token page, which was not read. — [Primer typography](https://primer.style/product/getting-started/foundations/typography/) (cut short)
- Atlassian Heading: "There should only be one rank 1 (`<h1>`) heading per page"; it should be "similar (or the same) as the page title"; "Never skip lower heading levels" (h2 should not be followed directly by h4). — [Atlassian Heading](https://atlassian.design/components/heading/usage)
- Primer PageHeader.Title defaults to `h2` but takes an `as` override. — [Primer PageHeader](https://primer.style/product/components/page-header/)

### Inferences
- Role map for a 14 px productive desktop app, taken from Carbon: page title = heading-04 or heading-05 (h1); section = heading-03 (h2); subsection = heading-02 (h3); body = body-01; dense UI text = body-compact-01; caption and field label = label-01. Render the page title as h1, whatever the component's default.

### Gaps
- Primer named styles (title-large and the others) with their values, and the Material type scale, were not read.

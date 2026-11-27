---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Branding
source: https://developer.apple.com/design/human-interface-guidelines/branding
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/branding.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [overview, writing, colour, typography, images, top-bar, app-shell, button, nav-item, surface, accessibility, text-styles, interaction, icons, popover-dialog]
---

# Branding

> Apps and games express their unique brand identity in ways that make them instantly recognizable while feeling at home on the platform and giving people a consistent experience.

## Page structure

A one-paragraph introduction pointing to the app icon and the App Store Marketing Guidelines, then "Best practices" with eight bold rules. One do and don't pair (iPhone airport map, brand colour on all controls versus in the content layer), marked with an X-in-a-circle and a checkmark image. No tables or videos; platform considerations say there is nothing extra for any platform.

## Rules and best practices

### Introduction

- Besides the app icon and the experience itself, the App Store offers several places to highlight the brand (App Store Marketing Guidelines).

### Best practices

- **Use your brand's unique voice and tone in all the written communication you display.** For example, a brand might convey encouragement and optimism with plain words, occasional exclamation marks and emoji, and simple sentence structures.
- **Apply your app's accent color judiciously.** Using the brand colour too broadly overwhelms the interface and dilutes its impact. Minimise it on controls; use it intentionally for primary actions or status indicators, like badges for unread content or the icon for the selected tab in a tab bar. To express the brand through colour, consider moving it into the content layer, where it scrolls beneath Liquid Glass controls and is picked up dynamically.
- Figure (don't): iPhone airport map with the brand colour on all controls. Figure (do): the same map with the brand colour in the content layer.
- **Consider using a custom font.** If the brand is strongly tied to a font, make sure it is legible at all sizes and supports accessibility features like bold text and Dynamic Type. A custom font can work well for headlines and subheadings while system fonts serve body copy and captions, because system fonts are designed for legibility at small sizes.
- **Express your brand with familiar components.** Known components feel reliable and let people focus on the unique content and features. If you customise a component's appearance for the brand, keep sizing, placement and behaviour familiar and appropriate for the platform.
- **Ensure branding always defers to content.** Screen space spent on an element that only shows a brand asset leaves less room for content. Incorporate branding in refined, unobtrusive ways.
- **Help people feel comfortable by using standard patterns consistently.** Even a highly stylised interface is approachable if it keeps familiar behaviours and patterns: UI in expected locations, standard symbols for common actions, established conventions for navigation and modality.
- **Resist the temptation to display your logo throughout your app or game unless it's essential for providing context.** People seldom need reminding which app they are in; use the space for valuable information and controls.
- **Avoid using a launch screen as a branding opportunity.** A launch screen disappears too quickly to convey information; consider a welcome or onboarding screen with branding at the start of the experience instead.
- **Follow Apple's trademark guidelines.** Apple trademarks must not appear in the app name or images (Apple Trademark List; Guidelines for Using Apple Trademarks).

## Platform considerations

### macOS

- No additional considerations for macOS.

### Other platforms

- iOS, iPadOS, tvOS, visionOS, watchOS: no additional considerations.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| branding-01 | Use the brand's own voice and tone in all written communication. | adapt | The voice is the writing page's plain-English rules; emoji and exclamation marks are not part of it. | writing |
| branding-02 | Apply the accent colour judiciously: minimise it on controls; use it for primary actions and status-like indicators such as unread badges or the selected tab icon. | adopt | Magenta only on the primary button, the selected nav item and focus; never across all controls. | colour, button, nav-item |
| branding-03 | Express brand colour in the content layer, beneath the translucent controls, rather than on the controls. | adapt | Accent appears in content (charts, headings marks, images) and shows through the bar and sidebar materials; chrome stays grey. | colour, surface |
| branding-04 | A custom brand font must be legible at all sizes and support bold text and text scaling. | adapt | Archivo and Big Shoulders Display sized in rem, tested to 200% text size and at the minimum sizes. | typography, accessibility |
| branding-05 | Use the custom font for headlines and subheadings, a legibility-tuned font for body copy and captions. | adapt | Big Shoulders Display only for figures and large numbers; Archivo for headings, body and captions; small text never in the display face. | typography, text-styles |
| branding-06 | Express the brand with familiar components; keep sizing, placement and behaviour familiar when customising. | adopt | `c-*` components keep platform-standard behaviour (keyboard, focus, placement) under the cut-corner look. | overview, interaction |
| branding-07 | Branding always defers to content; no space spent on elements that only show a brand asset. | adopt | | overview, app-shell |
| branding-08 | Use standard patterns consistently: UI in expected places, standard symbols for common actions, established navigation and modality conventions. | adopt | | overview, icons, popover-dialog |
| branding-09 | Don't display the logo throughout the app unless essential for context. | adopt | Logo once, in the top bar; not repeated in pages. | top-bar, images |
| branding-10 | Don't use a launch screen for branding; use a welcome or onboarding screen instead. | adapt | No splash screen on load; a branded empty or first-run state if needed. | app-shell |
| branding-11 | Apple trademarks must not appear in the app name or images. | adapt | Third-party trademarks and logos only per their owners' guidelines, in the images and logos page. | images |

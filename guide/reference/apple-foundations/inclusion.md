---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Inclusion
source: https://developer.apple.com/design/human-interface-guidelines/inclusion
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/inclusion.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [writing, accessibility, images, icons, colour, form, overview, tool-page, data-table]
---

# Inclusion

> Inclusive apps and games put people first by prioritizing respectful communication and presenting content and functionality in ways that everyone can access and understand.

## Page structure

A short introduction, then sections in order: Inclusive by design, Welcoming language, Being approachable, Gender identity, People and settings, Avoiding stereotypes, Accessibility, Languages. Most sections are explanatory prose with bulleted lists; Welcoming language and Accessibility carry bold-lead rules. Examples are given in text (rewritten copy, security questions before and after); the only figure is a row of three nongendered SF Symbols with their names as captions. There are no do and don't marks.

## Rules and best practices

### (Introduction)

- Review the words and images you use and the experiences you offer against these goals. Designing inclusively is iterative and takes time; be prepared to examine your assumptions and be open to evolving knowledge.

### Inclusive by design

- Simple, intuitive experiences start by investigating people's goals and perspectives so content resonates.
- Use empathy to understand how people with different perspectives respond; a word or image may be incomprehensible or carry an unintended meaning from some perspectives.
- Perspectives arise from shared characteristics: age; gender and gender identity; race and ethnicity; sexuality; physical attributes; cognitive attributes; permanent, temporary and situational disabilities; language and culture; religion; education; political or philosophical opinions; social and economic context.
- Don't frame the work as only a search for offensive content: an inoffensive app isn't necessarily inclusive. Aim for a welcoming experience everyone can enjoy.

### Welcoming language

- Plain, inclusive language welcomes everyone. Review the writing so tone and words don't exclude people.
- **Consider the tone of your copy from different perspectives.** Style communicates almost as much as words. An academic tone can make an app seem to welcome only the highly educated. Be clear, direct and respectful.
- **Pay attention to how you refer to people.** Use *you* and *your* to address people directly. *The user* or *the player* feels distant and unwelcoming. Reserve *we* and *our* for your software or company; otherwise they suggest a personal relationship that may read as insulting or condescending.
- **Avoid using specialized or technical terms without defining them.** They exclude people who don't know them. If you must use them, define them first and make definitions easy to look up. Plain language is easier to read and translate even for people who know the term.
- **Replace colloquial expressions with plain language.** They are culture-specific, hard to translate, and some have exclusionary meanings: *peanut gallery* and *grandfathered in* arose from oppressive contexts. Even a harmless one excludes everyone who doesn't understand it.
- **Consider carefully before including humor.** Humor is subjective and hard to translate; it risks confusing people who don't get it, irritating people who meet it repeatedly, and insulting people who read it differently.

### Being approachable

- An approachable experience needs no particular skills or knowledge to start, and gives a clear path to deeper understanding over time.
- Present a clear, straightforward interface that fits the platform (see Designing for macOS and the other platform pages).
- Build in ways to learn the app: consider an onboarding flow with a step-by-step approach that also lets people skip straight to the content.

### Gender identity

- Cultures recognize a spectrum of self-identity and expression beyond woman and man.
- Avoid unnecessary references to specific genders. "You can let a subscriber post his or her recipes to your shared folder" becomes "Subscribers can post recipes to your shared folder": a gender-neutral noun and no "his or her", which also stays inclusive when localized into languages with gendered pronouns.
- Avoid a specific gender in avatars, emoji, glyphs and characters; prefer giving people tools to customize them.
- To depict a generic person, use a nongendered human image (generic person means human). Figure: SF Symbols `person.crop.circle`, `person.3.fill`, `figure.wave`.
- Most apps don't need a person's gender. If required (health or legal reasons), offer inclusive options such as *nonbinary*, *self-identify* and *decline to state*, and consider letting people give their pronouns.

### People and settings

- Portray human diversity; people who see others like themselves feel less excluded.
- In copy and images portray a range of characteristics and activities (a fitness app showing different racial backgrounds, body types, ages and physical capabilities). Avoid stereotypical occupations or behaviours (only male doctors, female nurses, heroes and villains that perpetuate racial or gender stereotypes).
- Review settings and objects: high affluence can be unwelcoming and out of touch; prefer places, homes, activities and items familiar and relatable to most people.

### Avoiding stereotypes

- Everyone holds biases, often unconsciously; become aware of them where they influence design decisions.
- Example: a family account app that assumes a woman, a man and their biological children excludes everyone whose family differs.
- Not all assumptions are easy to spot. Security questions such as "favorite subject in college", "make of your first car", "how did you feel when you first saw a rainbow" rest on experiences not everyone has. Prefer universal ones: "favorite activity", "name of your first friend", "what quality describes you best".
- Basing decisions on stereotypes or assumptions inevitably excludes; concentrate on inclusion.

### Accessibility

- An inclusive app is accessible to everyone; support accessibility features such as VoiceOver, Display Accommodations, closed captioning, Switch Control and Speak Screen.
- Never assume a disability prevents someone wanting the experience.
- Each disability is a spectrum: visual disabilities range from low vision to blindness and include color blindness, blurry vision, light sensitivity and peripheral vision loss.
- Everyone can experience disabilities: with age, *temporary* (short-term hearing loss from an infection) and *situational* (unable to hear on a noisy train).
- **Avoid images and language that exclude people with disabilities.** Include people with disabilities when representing a variety of people; avoid language that uses a disability to express a negative quality.
- **Take a people-first approach when writing about people with disabilities.** Describe accomplishments and goals before mentioning a disability; for a specific person or community, find out how they self-identify (see Writing about disability).
- **Prioritize simplicity and perceivability.** Prefer familiar, consistent interactions; ensure everyone can perceive content whether they use sight, hearing or touch. See Accessibility.

### Languages

- People choose a language for text and a region for formatting dates, times and money. Prepare software for other languages and regions (*internationalization*) and provide translated text and resources per locale.
- Inclusive practice (plain language, no unnecessary gender, varied people, no stereotypes or culture-specific content) prepares for localization. SF Symbols helps: language-specific glyphs and glyphs for both left-to-right and right-to-left contexts (see Right to left).
- Colours carry strong culture-specific meanings (white is death or grief in some places, purity or peace in others). Find out how people respond to colours in each locale; if colour communicates, make it communicate the same thing in every version.

## Platform considerations

### macOS

No additional considerations for macOS.

### Other platforms

- No additional considerations for iOS, iPadOS, tvOS, visionOS or watchOS.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| inclusion-01 | Design inclusively as an iterative process; examine assumptions. | adopt | | overview |
| inclusion-02 | Check words and images against the range of perspectives (age, gender, race, sexuality, physical and cognitive attributes, disability, language and culture, religion, education, opinions, social and economic context); inoffensive is not the same as inclusive. | adopt | | writing, images |
| inclusion-03 | Keep tone clear, direct and respectful; avoid an academic tone. | adopt | | writing |
| inclusion-04 | Address people as *you* and *your*, never *the user*; reserve *we* and *our* for the software or company. | adopt | Writing page reconciles with writing-10 (avoid *we* in UI copy, especially errors). | writing |
| inclusion-05 | Define specialized or technical terms first and make definitions easy to look up; prefer plain language. | adopt | | writing |
| inclusion-06 | Replace colloquial expressions with plain language (no *peanut gallery*, *grandfathered in*). | adopt | | writing |
| inclusion-07 | Consider carefully before including humour. | adopt | | writing |
| inclusion-08 | Present a clear, straightforward interface that fits the platform. | adopt | | overview |
| inclusion-09 | Offer step-by-step onboarding that people can skip. | adopt | | tool-page |
| inclusion-10 | Avoid unnecessary gender references in copy ("Subscribers can post recipes"). | adopt | | writing |
| inclusion-11 | No gender in avatars and glyphs; let people customize; depict a generic person with a nongendered figure. | adapt | Person icons in `sprite.html` are nongendered, in place of SF Symbols `person.crop.circle`, `person.3.fill`, `figure.wave`. | icons, images |
| inclusion-12 | Ask gender only when required; offer *nonbinary*, *self-identify*, *decline to state*, and let people give pronouns. | adopt | | form |
| inclusion-13 | Portray a range of people and activities; avoid stereotyped occupations and roles. | adopt | | images |
| inclusion-14 | Prefer relatable settings and objects over shows of affluence. | adopt | | images |
| inclusion-15 | Avoid assumption-based content (narrow definitions of family; culture-specific security questions); use universal experiences. | adopt | | writing, form |
| inclusion-16 | Support accessibility features (screen reader, display accommodations, captions, switch control, speak screen). | adapt | Screen readers, `prefers-contrast`, `prefers-reduced-motion`, captions and keyboard operation; see the accessibility note. | accessibility |
| inclusion-17 | Treat disability as a spectrum and as permanent, temporary or situational; never assume a disability means disinterest. | adopt | | accessibility |
| inclusion-18 | Avoid images and language that exclude people with disabilities or use disability as a negative quality. | adopt | | writing, images |
| inclusion-19 | Write about people with disabilities people-first, using how they self-identify. | adopt | | writing |
| inclusion-20 | Prioritize simplicity and perceivability through sight, hearing or touch. | adopt | | accessibility |
| inclusion-21 | Internationalize: locale-aware formatting of dates, times and money; translatable text. | adapt | Format with `Intl` and the `lang` attribute; no text baked into images. | writing, data-table |
| inclusion-22 | Use icons with language-specific and LTR/RTL variants. | adapt | Directional icons in `sprite.html` get mirrored variants; see the right-to-left note. | icons |
| inclusion-23 | Check that colour meanings hold in every locale. | adopt | Status meaning never rests on colour alone, so locale colour meanings cannot change a message. | colour |

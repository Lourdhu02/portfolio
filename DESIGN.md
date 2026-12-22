# Design brief

A personal site for Lourdu Raju, machine learning engineer in Bengaluru. The readers are engineering leads, founders and researchers. In ten seconds they should know who he is, what he builds and one number that proves it. In one minute they should have seen the best work and know how to write to him.

## The idea

Lourdu's work is teaching machines to read type: digits on an electricity meter become a number a billing system can trust. So the site is built from type alone, and it behaves like a reading. Numbers are treated as readings: each one is set large, and each one carries its source, the way the production system returns a value with a confidence.

Three rules follow from that.

1. **Colour comes in whole fields.** The page is a warm off-white. Red, blue and ink are never used as trim. Each one takes a whole card, band or section.
2. **Everything arrives by moving.** Cards rise into place, drawings assemble, a field of colour sweeps between pages. What moves, moves like a meter register: up into a window, and it settles hard.
3. **One signature.** The hero reads a meter the way the real decoder does, frame by frame.

## Typeface: Archivo

One family for everything: **Archivo** by Omnibus-Type, SIL Open Font License, variable in weight (100 to 900) and width (62 to 125).

I chose it by setting the real hero in nine open-source grotesks at 1280 px and 360 px: Archivo at two widths, Schibsted Grotesk, Host Grotesk, Familjen Grotesk, Mona Sans, Hanken Grotesk, Radio Canada Big and Zalando Sans.

Why Archivo won:

- At width 80 and weight 600 the name reads as a poster, not a web heading. "Lourdu Raju." is 4.45 em wide in that setting, so it fills a 1280 px page at 266 px. The wider faces set the same line smaller and look like large UI text.
- Its full stop is a square. The red full stop after the name is the site's mark, and a square reads as Swiss where a round dot reads as friendly. Schibsted, Familjen, Mona and Radio Canada all have round dots.
- The condensed tabular figures look like a meter register. `4777.1` in Archivo at width 80 is already the hero figure before anything is drawn around it.
- At normal width and weight 400 it is a plain, even text face at 18 px. One family gives two voices, so nothing looks assembled.
- It is not a framework default, and it is rare on engineers' sites.

Settings: display is width 80, weight 600, tracking -0.03 em. Text is width 100, weight 400, with 600 for emphasis. Numbers always use tabular figures.

There is no monospace face for labels. Code blocks in the writing use the system `ui-monospace` stack, so no second font is downloaded.

Loading: one variable woff2 of 34 KB, instanced to the ranges in use (weight 400 to 600, width 80 to 100) and subset to Basic Latin, Latin-1 and the punctuation the content uses. It is self-hosted through `next/font/local`, preloaded, with `font-display: swap` and a size-adjusted fallback so the swap causes no layout shift. A 21 KB italic file is not preloaded: it is fetched only by the two notes that use italics. The OFL text ships beside the font files.

## Grid

Twelve columns from edge to edge, with two fixed axes that every page obeys. The **margin axis** is column 1. The **text axis** is column 5. Meta goes left of the text axis (dates, sources, captions, the numbers). Content starts on it. This is the classic asymmetric Swiss page, and holding it on every page is what makes the grid visible without drawing it.

| Width | Columns | Margin | Gutter | Text axis |
|---|---|---|---|---|
| 360 | 4 | 16 px | 16 px | column 1 (meta stacks above content) |
| 768 | 6 | 32 px | 24 px | column 3 |
| 1280 | 12 | 48 px | 24 px | column 5 |
| 1920 | 12 | 64 px | 32 px | column 5 |

Hairline rules (`--rule`, 1 px) separate sections and the lines inside a card.

**Cards (the whole site, December 2026).** Every page is built from cards of different sizes on the column grid, each doing one job. A card is a rounded field (24 px radius, 20–24 px padding) of paper or of one tone; there are no shadows. The primitives are in `app/styles/cards.css`: `.card`, `.card-label` (an icon and a small label), `.card-cover` (the link that makes the whole card clickable; links inside sit above it) and `.card-arrow`. A whole-card link lifts 6 px and turns 0.6° on hover.

- **Homepage hero:** a bento. On twelve columns the illustration card takes seven columns and two rows, the `23×` card and the line card stack beside it, and three four-column cards follow (Try it, Lannotex, Now). One round red sticker sits on the illustration card's corner, turned 8°.
- **Work index** (home and /work): one tone card per project with its drawing, title, line and number. Spans alternate 7+5, 4+4+4, 5+7 on twelve columns.
- **Project pages:** the title beside the project's drawing card, the headline number as a full-width tone card, numbers as small stat cards, details and tables on paper cards, and a "Next project" card at the end.
- **Other pages:** the page head is an inset tone card with a small cluster of shapes. Now, Elsewhere, Skills, Writing and About lay their items out as cards, one tone card leading each page.

**Illustration.** Drawn in SVG from a few flat shapes (quarter and half circles, triangles, diamonds, dotted squares) in red, blue, ink, white and the ground colour; no photos, no GIFs. The hero's meter illustration plays once (about three seconds) and rests on its last frame. Each project has one diagram of what it does (`components/ProjectArt.tsx`, drawn in `components/art/`), with a column of shapes on its right edge; it assembles once as it scrolls into view. With reduced motion every drawing is only its finished state.

**Icons.** Lucide, 1.75 px stroke, copied as SVG data into `lib/icons.ts` by `pnpm icons`, so they render on the server with no JavaScript. An icon always sits beside a word, never in place of one.

Deliberate breaks, only this one:

1. **Colour fields run edge to edge**, past the margins: the band, contact and the footer. Everything else sits in cards inside the margins.

Pressing `G` shows the column grid as hairlines. It is a small courtesy to designers and it is how alignment was checked.

## Type scale and rhythm

The baseline is one body line, 28 px, divided into 4 px units for small type. Every line height and every vertical space is a multiple of 4, and section spacing is in whole body lines.

Ratio 1.333 (perfect fourth) from an 18 px body:

| Step | Size | Line height | Use |
|---|---|---|---|
| -1 | 14 px | 20 px | Sources, captions, dates, nav (grey or ink) |
| 0 | 18 px (17 under 768) | 28 px | Body |
| 1 | 24 px | 32 px | Lead paragraph, index descriptions |
| 2 | 32 px | 36 px | Small headings |
| 3 | 42 px | 44 px | Section headings, the email address |
| 4 | clamp(44 px, 7.5vw, 112 px) | 0.92 | Project titles in the index, index numbers |
| 5 | clamp(72 px, 13vw, 220 px) | 0.88 | The hero number |
| page title | clamp(48 px, 11vw, 176 px) | 0.88 | The title of every page |
| headline | clamp(112 px, 26vw, 416 px), and never wider than the page: capped by the value's own width in em | 0.86 | The one number set across a project page |
| name | clamp(32 px, 1.4rem + 2.5vw, 56 px) | 1.05 | "Lourdu Raju." on the homepage and in the footer: a calm heading, not a poster |

Paragraphs are capped at 34 em. Hierarchy comes from size, weight and position. Colour only separates ink from grey.

## Colour

Four colours, declared once as custom properties, with `color-scheme: light` on the root.

| Token | Value | Use |
|---|---|---|
| `--c-ground` | `#F2F0EA` | The page |
| `--c-ink` | `#111111` | Text, the type band, the footer, the About head |
| `--c-red` | `#E30613` | The `23×` card, the Writing and Now heads, project numbers, the 404 |
| `--c-blue` | `#1B3CF0` | The illustration card, the Work and Elsewhere heads, project numbers, contact |

A section becomes a field with a tone class: `tone-red`, `tone-blue` or `tone-ink`. The class does not restyle anything inside it. It re-points the same tokens every component already uses (`--ground`, `--ink`, `--grey`, `--rule`, `--paper`, `--accent`), so text, rules, links and focus rings follow on their own. `tone-ground` turns a figure inside a field back to the page colours.

Where each colour goes is fixed, so the page does not look random:

- Red and blue alternate down a page, and ink closes it. The six project pages take red, blue and ink in index order.
- In the work index each project's card takes its own colour, in the same order.
- The menu shows all of them at once: Work red, Writing blue, About ink, Elsewhere paper.
- The full stop after the name and after each page title is red, and white on a red field.

Text on a field is white (4.9:1 on red, 7.1:1 on blue) or off-white on ink. Grey text is `#5C5C57` on the ground (5.9:1). Focus is a 2 px outline in the accent of the field it is on: red on the ground and on ink, white on red and blue.

## Motion

### Language: the register

A mechanical meter shows its reading on drums that roll up into a window. That is the one motion on this site, at three scales:

- **Digits** roll up into their slots (the numbers in the work index).
- **Lines** of display type rise from behind their own baseline mask.
- **Panels** roll: cards rise into place, and pages change by the old content lifting out and the new rising in.

Reading moves left to right. Setting moves bottom to top. Nothing fades in place, nothing drifts, nothing bounces.

| Token | Value | Use |
|---|---|---|
| `--ease-set` | `cubic-bezier(0.16, 1, 0.3, 1)` | Everything that arrives: fast start, hard settle |
| `--ease-lift` | `cubic-bezier(0.7, 0, 0.84, 0)` | Everything that leaves |
| `--t-1` | 120 ms | Underlines, hover |
| `--t-2` | 240 ms | Menu, overlays, figure open, exits |
| `--t-3` | 480 ms | Line and digit rolls, page entrance |
| `--t-4` | 960 ms | The longest single step of the signature |
| Stagger | 60 ms per line or digit, at most 5 | Never the same delay on unrelated elements |

Only `transform`, `opacity` and `clip-path` are animated, with one small exception: the width of a menu column under the pointer. SVG strokes in the drawings also trace in with `stroke-dashoffset`. Text on a card never fades, so it keeps its contrast while the card moves.

### Where it happens

1. **Load.** The name is a plain heading, about 32 px on phones and up to 56 px on wide screens; it does not animate. The red and blue tiles wipe in from the left below it. On other pages the title rises out of a mask. This plays on the first page only, not after a change of page.
2. **The header.** The wordmark shows in the header on every page, the homepage included. Nothing docks into it.
3. **The band.** Under the hero, two rows of display type on ink: the production stack, and the six project names in outline. They slide against each other as the page scrolls.
4. **Cards.** A card wholly below the fold waits; as it comes into view it grows up from its bottom edge while its contents rise into place inside it, on springs, a beat apart across a row (`components/MotionLayer.tsx`: native animations with a spring drawn as a CSS `linear()` easing, so they run on the compositor). The card's box never moves and nothing fades. Its drawing assembles and its number rolls up. A card already on screen is never hidden, and one reached by keyboard is shown at rest at once. The whole card is the link.
4a. **The pointer** (a mouse only). A whole-card link tilts towards the pointer on springs (Motion, formerly Framer Motion), lifts towards the reader, a soft light follows the pointer across it, and the shapes in its drawing drift in front of the drawing. The hero's drawing does the same, more gently. Buttons lean towards the pointer and spring back. Scrolling with a wheel is smoothed by Lenis. None of this runs on touch screens or with reduced motion.
5. **Drawings.** Each project's diagram assembles once as it scrolls into view (CSS `view()` timelines) and is finished before the whole picture is on screen. Nothing loops except the hero meter's small LED. There are no photographs or films.
6. **Project numbers and the footer.** A project's number grows into its field as it scrolls in. The name in the footer rises out of the bottom edge.
7. **Page transitions.** Next's `Link` with React's `ViewTransition`. A field of colour, blue and red in turn, sweeps up the screen and off the top, and the page is swapped while it is covered. The header stays where it is. The project title you clicked travels over the field and becomes the page title. The new page rises in as the field leaves. Without JavaScript the links are ordinary links.
8. **The menu.** A button with two lines at every width. It opens a native `dialog`: announced as a dialog, the page behind inert, Tab kept inside, closed by Escape or the Close button, focus returned to the Menu button. Four fields fall into place one after another, as columns from 768 px and as bands on a phone, and each word rises inside its field. A column widens under the pointer. Each field carries a fact: six projects, the number of notes, the city, eight places. Choosing one leaves the menu open while the page changes behind it, and the menu then lifts away like a curtain. Focus moves to the Close button at once, so the menu is usable before the fields have finished arriving. Without JavaScript the button is a link to the same list in the footer.

What does not move: body text, captions and everything on a writing page below its title.

### The signature: the hero reads a meter

The hero figure decodes a reading the way the production recognizer does. The recognizer is a CTC model: it emits one token per time step, identical neighbours collapse into one, and a blank between two tokens keeps a genuine repeat. The value is `4777.1`, the reading from the post-mortem where a decoder bug turned it into `47.1`. Three sevens in a row is exactly the case that bug broke, so the figure shows the fixed decoder getting it right.

It plays once, in about 2.7 seconds, in four stages. Their names sit in grey under the figure and each turns ink as it begins:

1. **Detect.** A hairline box drawn slightly off-axis snaps square, the way an oriented bounding box is rectified into a crop.
2. **Recognize.** The frames appear left to right in small grey figures: `4 4 _ 7 _ 7 7 _ 7 _ . 1 1`, where `_` is a drawn blank mark.
3. **Verify.** The repeats and the blanks that the decoder drops turn grey, one after another, and a hairline draws under the crop.
4. **Read.** Each surviving frame travels from its place in the row and sets as a digit of the reading, large and in ink: `4777.1`.

The finished figure keeps the frame row above the reading, with the dropped frames in grey, so it still explains itself as a still image. A small "Read again" control replays it. The whole sequence is CSS, so it also plays with JavaScript off. If the figure is below the fold when the page loads, as it is on a phone, it waits and plays when it scrolls into view.

The frame sequence is a diagram built from the two decoding rules in the post, not a logged model output, and the figure's caption says so. The figure is drawn in type and hairlines only. If you have one real field photo you are allowed to publish, the Detect stage can work on it instead; the design does not depend on it.

The line and `23×` never wait for this. The same figure, still, is the Meter OCR figure in the work index and on its project page.

### Reduced motion

`prefers-reduced-motion: reduce` gets its own design:

- The reading is shown finished: the frame row with the dropped frames in grey, the reading, and the four stage names. It tells the whole story without moving.
- Index rows and their numbers are simply in place.
- Nothing plays on load, the band stands still, rows change colour at once and nothing is drawn in.
- The menu opens at once. Page transitions are a 120 ms cross-fade with no field.

### Performance rules for motion

- Scroll-linked motion uses CSS scroll and view timelines on the compositor. No scroll listeners.
- JavaScript runs only for replaying the reading, the menu, choosing the colour of the next field, the copy button and the clock.
- Scrolling is checked at 4× CPU throttling on a 360 px viewport as a stand-in for a mid-range Android phone.

## Pages

**Home** (`/`). Three things.

1. *Hero.* The name as a calm heading, the role and city under it in grey, and a row of links (email, résumé, GitHub) under the line. Below it, the bento of cards (see Cards): the meter illustration on blue, `23×` on red with its source, the line and links, Try it (type a reading, see its tokens, switch on the buggy decoder), Lannotex on ink, and Now. On phones the cards stack in that order. Under the hero, the band of type on ink.
   - Line: "I build and run the OCR that reads electricity meters for two state utilities at Sujanix. I also run spacedrift, a small ML studio in Bengaluru."
   - Caption: "Faster end-to-end p50 on the GPU path: 1,386 ms to 60 ms, on the same 1,000 meter photos. Source."
2. *Selected work.* Four rows, type only. Each has a title at step 4, one sentence, one number and its source.
   - **Meter OCR**: 330,707 requests on the busiest day.
   - **Achilles**: 231 reference tests passing in CI on Windows and macOS (238 on Linux).
   - **SVTRv2-ARD**: 49 tests passing, 17 of them for ARD.
   - **ECHOME**: 92% multi-session memory recall, against 0% with memory off.

   ECHOME takes the fourth place because its number is a measured result against a baseline. FinSentinelAI's number counts a synthetic test corpus and No Final Save's is a page count. A line under the index links to all six.
3. *Contact.* "I'm open to collaborations on OCR, inference and agents, studio projects through spacedrift, and talks or guest posts." This is a blue field. The email runs from margin to margin in white, with a Copy button and the résumé link under it.

**Work** (`/work/`). All six projects in the same index.

**Project pages**: `/work/meter-ocr/`, `/work/achilles/`, `/work/svtrv2-ard/`, `/work/echome/`, `/work/finsentinel/`, `/work/no-final-save/`. One template: title, the headline number in white on a field of red, blue or ink, then Problem, What I built, the figure, Numbers (each with its context and source), Details, Links, and What I'd do differently where the old site had one. Meter OCR keeps its full case study. The other five are written from the facts in their existing write-ups and link to the full write-up under Writing. Achilles and No Final Save get pages for the first time.

Each project's figure is made from its own content:

| Project | Figure |
|---|---|
| Meter OCR | The CTC reading |
| Achilles | The 18 lab names as one typographic column, autograd to mixture of experts |
| SVTRv2-ARD | The training path with routing and distillation beside the unchanged serving path |
| ECHOME | Twelve scenario marks, eleven filled; the same twelve empty with memory off |
| FinSentinelAI | The 1,000-document corpus by document type |
| No Final Save | Its title set as a title page, 23 pages |

**Writing** (`/writing/`, `/writing/[slug]/`). All seven notes as a list: date left of the text axis, title and summary on it. Articles at a 34 em measure. URLs do not change.

**About** (`/about/`). A short first-person account, then the timeline, spacedrift, publications, education and credentials, all on the two axes. A place for your portrait at `public/me.jpg` (4:5, shown in greyscale so it stays inside the palette). The page is complete without it.

**Elsewhere** (`/elsewhere/`). GitHub, Hugging Face, Kaggle, X, LinkedIn, spacedrift, PhilArchive and Instagram as a list with what each is for. The Hugging Face model count is hidden while it is zero.

**Now** (`/now/`). Kept, on the same axes, linked from the footer.

**404.** The system answers an unreadable photo with "NA" rather than a wrong number, and so does the site: a large `NA`, one line ("This page could not be read."), and a link home.

**Chrome.** Header: the wordmark on the left and the Menu button on the right, at every width. Footer: a field of ink with the site links (the résumé among them), the profiles from one list in `components/nav.ts`, Now, where it is hosted (Netlify, or GitHub Pages for that build), the year and the date of the last build, closed by the name at heading size.

## Sources

Every number keeps its source on every page, including the homepage. It is one grey caption line at step -1 under or beside the number: the measurement in a sentence, then the word "Source" as the link. Private sources open a short note in place that names the repository and file. Links have no arrows. External links say where they go in their accessible name.

## Copy

Plain first-person sentences with specific facts. No slogans, no paired taglines, no em dashes, no numbered section labels. Every number, date and link comes from `content/truth.ts` unchanged, and the claims check in CI keeps running. Nothing is invented.

## Stack and code changes

- **Keep** Next.js 16 as a static export, React 19, Velite for the writing, and `content/truth.ts` as the single source of facts. The build command and the `out/` directory stay the same, so the Netlify deployment needs no change.
- **Canonical address** becomes `https://lourdu.netlify.app`. Base-path support stays so the GitHub Pages workflow still builds. That workflow and the Netlify settings are untouched.
- **Remove Tailwind**, its typography plugin and PostCSS. The design is two axes, eight type steps and four colours, which is clearer as plain CSS with custom properties and cascade layers than as utility classes.
- **Remove the `motion` package.** CSS scroll timelines, React view transitions and a few small client components replace it with less JavaScript.
- **Remove** the theme toggle, `public/preferences.js`, the Geist fonts, the custom router-and-exit system, the old project visuals, and the default Next placeholder SVGs.
- **Fix React error #418.** `preferences.js` rewrites the clock's text before React hydrates, so the markup no longer matches. The clock becomes a client component with an empty fixed-width slot on the server that fills in after hydration.
- **The stylesheet is inlined** in each page (`experimental.inlineCss`). It is 8.6 KB gzipped (7.7 KB brotli), and sending it with the HTML removes the one render-blocking request. Measured with real slow-4G throttling, the first paint moved from 1.6 s to 0.9 s.
- **Open Graph images** generated at build time in Archivo and written as PNG files to `/og/`: one for the site, one per project and one per note.
- **Old review records** in `docs/` (screenshots and Lighthouse reports of earlier iterations) are replaced by the new ones. Git history keeps the old files.
- The **"Powered by Netlify" badge** is not in this repository. Netlify injects it, so it has to be switched off in the Netlify dashboard. The footer carries a small text credit.

## How it is checked

`pnpm verify` and `pnpm lighthouse` run against the built site in Chrome. Their results are in `docs/verification.json`, `docs/lighthouse.json` and `docs/screenshots/`.

- Screenshots at 360, 768, 1280 and 1920 px for every page.
- Console output and failed requests on every page.
- Horizontal overflow, and axe (WCAG 2.2 AA and best practices) on every page at every width.
- Keyboard only: the skip link comes first, every stop has a visible focus ring, the menu is a modal dialog that keeps focus inside and returns it.
- Client-side navigation and view transitions between pages, from links and from the menu, with a capture part way through.
- The homepage name stays heading-sized, and the header wordmark shows from the top.
- Reduced motion, and JavaScript disabled.
- Scrolling at 4× CPU throttle on a 360 px screen.
- Lighthouse in its mobile form on eight pages, with both throttling methods. The default method (simulate) loads the page unthrottled and estimates. Against a local server every script arrives before the first paint, so the estimate counts all of the JavaScript as blocking the largest paint and reports it later than it is. The other method (devtools) applies the throttling for real. Both are recorded.

## Open points

1. **A real meter photo.** The reading figure is typographic. If a field photo can be published, the Detect stage could work on it instead.
2. **How Netlify builds.** The build command (`pnpm build`) and the output folder (`out/`) are unchanged, so the deployment should need no change. No Netlify setting was touched.
3. **The portrait.** Add `public/me.jpg` (4:5). The About page picks it up at the next build.
4. **The Netlify badge.** It is injected by Netlify and can only be switched off in the Netlify dashboard.

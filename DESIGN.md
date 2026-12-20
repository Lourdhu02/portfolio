# Design brief

A personal site for Lourdhu Raju, machine learning engineer in Bengaluru. Readers are engineering leads, founders and researchers. In ten seconds they should know who he is, what he builds and one number that proves it. In one minute they should have seen the best work and know how to write to him.

The direction is Swiss typographic minimalism: one typeface, a visible grid, very large type, white paper, one red. The layout stays quiet and the motion carries the richness.

## Typeface: Archivo

One family for everything: **Archivo** by Omnibus-Type (SIL Open Font License), variable on two axes, weight 100 to 900 and width 62 to 125.

Why Archivo:

- It is a grotesque in the nineteenth-century line that the Swiss designers worked from, not a neutral UI sans. The `R`, `a`, `t` and the figures have visible construction at display sizes.
- The width axis gives one family a real display voice and a real text voice. Display is set semi-condensed and heavy (width 80, weight 600), so a two-word name can be set at 20vw on a 360 px phone. Text is set at normal width (width 100, weight 400). The contrast comes from one family, so nothing looks assembled.
- Its tabular figures are good. Numbers are this site's proof, and `23×`, `1,386 ms` and `99.8%` need to align in columns and hold still while digits change in the signature moment.
- It is not a framework default and is rarely used on engineer portfolios.

There is no monospace face. Code blocks in writing use the system `ui-monospace` stack, so no second font is downloaded. Small labels are set in Archivo, not in mono.

Loading: the variable woff2 is subset to Basic Latin plus the punctuation the content uses (`× → – ’ “ ” · ₹ é`), self-hosted through `next/font/local`, preloaded, with `font-display: swap` and a size-adjusted Arial fallback that `next/font` generates, so the swap causes no layout shift. Target weight: under 45 KB.

If Archivo does not hold up in real rendering at 360 px, the fallback choice is Schibsted Grotesk (also OFL), with the same scale. I will note any switch here.

## Grid

A 12-column grid that is drawn, not just implied. A hairline (`--rule`) marks the left edge of columns 1, 4, 7 and 10 in the page margin of the homepage hero and fades out below it, so the reader sees the structure once and then trusts it.

| Width | Columns | Margin | Gutter |
|---|---|---|---|
| 360 | 4 | 16 px | 16 px |
| 768 | 8 | 32 px | 24 px |
| 1280 | 12 | 48 px | 24 px |
| 1920 | 12 | 64 px | 32 px |

The grid runs edge to edge up to 1920 px. Text measure is capped at 34 em for paragraphs, wherever they sit on the grid.

Deliberate breaks, only these:

1. The hero proof number hangs into the left margin by its own figure width, so `23×` reads as a mark, not a line of text.
2. In the work index, the project figure follows the pointer and ignores the columns.
3. On each project page the headline number spans all 12 columns once.

## Type scale and rhythm

Baseline unit 4 px. Every line height and vertical space is a multiple of 4. Body is 18 px on 28 px (17 on 28 under 768 px).

Modular scale, ratio 1.333 (perfect fourth), fluid above step 3:

| Step | Size | Line | Use |
|---|---|---|---|
| -1 | 14 px | 20 | Captions, sources, dates (grey) |
| 0 | 18 px | 28 | Body |
| 1 | 24 px | 32 | Lead paragraphs, project descriptions |
| 2 | 32 px | 36 | Small headings |
| 3 | 42 px | 44 | Section headings |
| 4 | clamp(48, 7.5vw, 104) | 0.95 | Project titles in the index |
| 5 | clamp(64, 14vw, 240) | 0.88 | Project page titles, the proof number |
| 6 | clamp(72, 20vw, 360) | 0.82 | The name, homepage only |

Display steps are tracked tighter (−0.03 em) and use width 80. Hierarchy comes from size, weight and position. Colour does no hierarchical work beyond ink versus grey.

## Colour

Exactly the seven tokens from the brief, declared once as custom properties. No tints, shadows, gradients or opacity tricks that create new colours on screen. `color-scheme: light` on the root, one theme, no toggle. The current dark theme, the theme toggle and its script are removed.

Red (`#E30613`) appears only here, and stays under 2% of any screen:

- The full stop after the name in the hero.
- `23×` on the homepage, the one proof number. On each project page, its single headline number.
- Link hover: the underline turns red, the text stays ink.
- Focus: a 2 px red outline with 3 px offset on every control.
- Text selection: red background, white text.

`--paper` is used only behind code blocks and project figures. `--grey-quiet` is used only for the large figure strokes and icons, never small text.

## Motion language

One idea: **the page reads itself into place**, the way the OCR system reads a meter. Things are measured, then set. Motion is short, decisive and settles hard, like type locking into a forme.

Shared tokens:

| Token | Value | Use |
|---|---|---|
| `--ease-set` | `cubic-bezier(0.16, 1, 0.3, 1)` | Everything that arrives |
| `--ease-lift` | `cubic-bezier(0.7, 0, 0.84, 0)` | Everything that leaves |
| `--t-1` | 120 ms | Colour and underline changes |
| `--t-2` | 240 ms | Menu, overlays, focus |
| `--t-3` | 480 ms | Line unmasking, figure reveal |
| `--t-4` | 960 ms | Signature steps, page transition |
| Pointer spring | stiffness 260, damping 30 | The index figure following the pointer |

Only `transform`, `opacity` and `clip-path` are animated.

Techniques, and how they fit:

1. **Lines unmask.** Display headings are split into lines on the server. Each line rises from behind a mask (`clip-path`) by 100% of its height, staggered by line (70 ms), never by element. Body text does not animate.
2. **Scroll-linked type** with CSS scroll-driven animations (`animation-timeline: view()`), which run off the main thread. In the work index, each project title slides in from a 2-column offset and its number unmasks as the row crosses into the middle of the viewport. Ranges finish by `entry 100%`, so anything already on screen is already set, and fast scrolling never shows a gap. Browsers without support simply show the final state.
3. **Index figure.** On a fine pointer, hovering or focusing a project title reveals a large figure that follows the pointer with the spring above, clipped open from its centre in 240 ms. On touch and keyboard, the figure sits inline beside the title instead. Figures are drawn from the real project: the four OCR stages, the Achilles lab sequence, the ARD routing diagram, the ECHOME memory loop.
4. **Page transitions** with cross-document View Transitions (`@view-transition { navigation: auto }`). The project title in the index morphs into the title on the project page, and the meter figure morphs into the project page figure. Navigation stays real HTML links, so it works without JavaScript and in browsers without View Transitions. Speculation rules prerender a project page on hover, so the transition starts from a ready page.
5. **Menu.** A native `<dialog>`, announced as a dialog, focus trapped by the browser, closed by Escape. It opens in 240 ms: the sheet unmasks from the top edge and the four links set line by line.

What does not move: body copy, captions, the footer, anything on the writing pages beyond their title.

### Signature moment: the reading

The hero shows a meter display being read, using a real reading from the site's own history: `4777.1`, the value the CTC decoder bug once turned into `47.1`.

It runs once, about 2.4 seconds, in the four stages the production system uses, each named in grey beneath the figure as it happens:

1. **Detect.** Four crop corners close from the figure's edges onto the digit window.
2. **Recognize.** Each digit cycles through candidate glyphs, the way CTC frames emit, and settles left to right. Tabular figures keep the width fixed, so nothing shifts.
3. **Verify.** A hairline under the window draws across to show confidence.
4. **Read.** The value locks in ink, and the stage label reads `4777.1, read`.

The same figure is the Meter OCR project figure, so it carries across into the project page through the view transition.

Before JavaScript, and without it, the figure shows its final read state. LCP is the name, which is plain text and never waits on this.

### Reduced motion

`prefers-reduced-motion: reduce` gets its own design, not a switched-off one:

- The reading is shown as a four-frame strip: detect, recognize, verify, read, side by side at small size, final frame large. It tells the same story without movement.
- Line unmasking and scroll-linked motion become a 120 ms opacity change at most.
- The index figure appears and disappears in place, without following the pointer.
- Page transitions become a 120 ms crossfade.

## Pages

**Home** (`/`). Only three things.

1. The name, set at step 6, with the red full stop. One plain line under it: "I build and run production OCR for two state electricity utilities at Sujanix, and I run spacedrift, a small ML studio." The proof number beside it: `23×` faster end-to-end p50, 1,386 ms to 60 ms on the same 1,000 meter photos, with its source note. The reading figure sits on the right half on desktop, below on mobile.
2. Selected work, four projects as a typographic index, not cards. Each row: title at step 4, one sentence, one number with its source note. Meter OCR (`23×`), Achilles (`229` reference tests in CI), SVTRv2-ARD (`49` tests passing, 17 for ARD) and ECHOME (`92%` multi-session memory recall against a 0% baseline). ECHOME takes the fourth place because its number is a measured result against a baseline. FinSentinelAI's number describes a test corpus, and No Final Save's is a page count. Both stay on the work index.
3. Contact. The availability line, the email at step 3 with a copy button, and the résumé link.

**Work** (`/work/`). All six projects in the same index style, including FinSentinelAI and No Final Save.

**Project pages** (`/work/meter-ocr/`, `/work/achilles/`, `/work/svtrv2-ard/`, `/work/echome/`, `/work/finsentinel/`). Title, the headline number at full width, then problem, what I built, the numbers as a table, links. Every number keeps its measurement context and source. Achilles gets its own page, built from the existing Achilles write-up, instead of linking straight to GitHub. No Final Save links to its writing page and to PhilArchive.

**Writing** (`/writing/`, `/writing/[slug]/`). The field notes as a list of title, date and summary. Articles set at a 34 em measure.

**About** (`/about/`). A short first-person account, the timeline, spacedrift, publications, education and credentials. A slot for a portrait (`public/me.jpg`, 4:5, shown in greyscale so it stays inside the palette); the page is designed to stand without it.

**Elsewhere** (`/elsewhere/`). GitHub, Hugging Face, Kaggle, X, LinkedIn, spacedrift, PhilArchive, Instagram, as a list. The Hugging Face model count is hidden while it is zero.

**Now** (`/now/`). Kept, restyled, linked from the footer.

**404**. The name's full stop alone, then one line and a link home.

Navigation: the name links home. Work, Writing, About and Elsewhere sit inline from 768 px up and in the menu dialog below it. The footer carries the profiles, the Now link, the IST clock and a small "Hosted on Netlify" credit.

## Receipts

Every number keeps its source, everywhere, but quietly: a grey caption line under the number at step -1 holding the measurement context in one sentence and the word "source" as the link. Private sources open a short note in place. No arrows on links. External links get `rel="noreferrer"` and are identified in the accessible name.

## Copy

Plain first-person sentences with specific facts. No slogans, no paired taglines, no em dashes. Every number, date and link comes from `content/truth.ts` exactly as it is. Nothing is invented.

## Stack and changes

- Keep Next.js (static export) and Velite. Canonical address becomes `https://lourdu.netlify.app`. Base-path support stays, so the existing GitHub Pages workflow still builds; I do not touch Netlify settings or that workflow.
- Remove Tailwind, its typography plugin and PostCSS. The design system is about 700 lines of plain CSS in cascade layers, which is smaller and easier to read than utility classes for a site this size.
- Remove the `motion` package. CSS scroll-driven animations, View Transitions and a few small hooks (the pointer spring, the reading sequence, copy to clipboard) replace it with less JavaScript.
- Remove the theme toggle, `public/preferences.js`, the Geist fonts, the old project visuals and the default Next placeholder SVGs.
- Fix React error #418. It comes from `preferences.js` rewriting the IST clock's text before React hydrates. The clock becomes a client component that renders an empty, fixed-width slot on the server and fills it after hydration.
- Open Graph images generated at build time in Archivo, one per project page.
- The "Powered by Netlify" badge is not in this repository. It is injected by Netlify, so it has to be turned off in the Netlify dashboard. The footer gets a small text credit instead.

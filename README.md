# Lourdu Raju, portfolio

The personal site of Lourdu Raju, machine learning engineer in Bengaluru. It is a static site set entirely in one typeface, Archivo, on an off-white page with whole fields of red, blue and ink. The design brief is in [DESIGN.md](DESIGN.md).

Built with Next.js 16 (App Router, static export), React 19 and Velite. Styles are plain CSS with custom properties and cascade layers. There is no CSS framework and no animation library.

## Run locally

Use Node.js 22 or newer and the pnpm version declared in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The site is at http://localhost:3000. Press `G` on any page to show the column grid.

To look at the production build:

```sh
pnpm build
pnpm start
```

`pnpm build` writes the static site to `out/`. `pnpm start` serves that folder at http://localhost:3021.

## Content

- `content/truth.ts`: identity, links, career, every metric with its context and source. Change numbers here and nowhere else.
- `content/projects.ts`: the six projects. Each number is read from `truth.ts`.
- `content/writing/*.mdx`: the notes, compiled by Velite. Drafts are left out of the build.
- `content/now.ts`: the Now page.
- `public/me.jpg`: optional portrait for the About page, 4:5. It is shown in greyscale. The page is complete without it.
- `public/LourdhuRaju_Resume.pdf`: the résumé.
- `lib/stats.ts`: GitHub and Hugging Face counts, fetched at build time with a five-second timeout and a recorded fallback.

## Structure

- `app/`: routes. `app/styles/` holds the CSS, one file per layer: `base`, `chrome`, `home`, `figures`, `pages`, `motion`.
- `app/fonts/`: Archivo, subset and self-hosted, with its licence. The two `.ttf` files are static cuts used only to draw the share images.
- `app/og/[name]/route.tsx`: share images, written as PNG files at build time. One for the site, one per project, one per note.
- `components/`: the header, menu, footer, the work index and its pointer figure, the reading figure and the project figures.
- `scripts/`: the build fix described below and the checks.

## Motion

All scroll-linked motion is CSS (`animation-timeline`), so it runs off the main thread and the page reads the same without it. The load animation, the menu's opening and the rows that flood with colour are CSS as well. Page changes use React's `ViewTransition` with Next's `Link`: a field of colour sweeps up the screen between pages, and the menu lifts away like a curtain. JavaScript is used for six small things: the figure that follows the pointer over the work index, replaying the reading, the menu dialog, choosing the colour of the next field, the copy button and the clock.

`prefers-reduced-motion: reduce` has its own still version. Browsers without scroll timelines or view transitions show the finished state.

## Checks

```sh
pnpm lint
pnpm exec tsc --noEmit
pnpm check:claims
pnpm build
pnpm verify
pnpm lighthouse
```

- `check:claims` checks every bold number in the notes against `content/truth.ts`.
- `verify` opens the built site in Chrome at 360, 768, 1280 and 1920 px. For every page it records console output, failed requests, horizontal overflow and axe violations, and saves a screenshot. It also checks the keyboard path, the menu dialog, client-side navigation, the page with JavaScript off, reduced motion, and scrolling at 4x CPU throttle. Results are in `docs/verification.json` and `docs/screenshots/`.
- `lighthouse` runs Lighthouse in its mobile form on eight pages, once with its default simulated throttling and once with the throttling really applied, and writes `docs/lighthouse.json`. Scores vary a little between runs and machines.

Both browser checks need Chrome installed.

## Deployment

The site is published at https://lourdu.netlify.app from the `out/` folder that `pnpm build` produces.

A GitHub Pages workflow is also kept in `.github/workflows/deploy.yml`. It builds with a base path for a project site:

```powershell
$env:NEXT_PUBLIC_BASE_PATH='/portfolio'
pnpm build
```

`lib/path.ts` adds the base path to links and public assets, and the canonical URLs, sitemap and share images use it too.

`scripts/fix-export-paths.mjs` runs at the end of the build. On Windows, Next 16.3 writes some route payload files with a path its own client router does not ask for, and this script adds the names it expects. On Linux it does nothing.

# Opale

The site of the Opale family: free, self-hosted software for the homelab. Each program has its own site
([S.O.K](https://sok.opalehq.dev), [Fret](https://fret.opalehq.dev)); this one tells the story of the
family. It is black and white: the colour comes from the programs.

Built with [Astro](https://astro.build) and Tailwind CSS 4, served as static pages.

## Develop

```sh
pnpm install
pnpm dev           # http://localhost:4321
pnpm build         # the static site in dist/
pnpm check:i18n    # every language has every text of English
pnpm check:journal # every release on GitHub has its note in the journal
```

## How it is made

- **Pages.** One view per page in `src/views/`, used by `src/pages/<page>.astro` (English, at the root) and
  `src/pages/[lang]/<page>.astro` (the other languages, under `/fr`…). The frame shared by every page (grid, header,
  corners, footer) is `src/layouts/BaseLayout.astro`; the tokens are in `src/styles/global.css`.
  The page stops growing at 2240px (`--max`) and stays centred; an element set against the edge of the window uses
  `--page` and `--edge` instead of `vw`, so it follows the page on a wide screen.
- **Texts.** `src/i18n/ui/en.ts` is the reference; each language has the same keys. A language goes live once its file
  is complete: add it to `LANGUAGES` in `src/i18n/config.ts`, to the sitemap in `astro.config.mjs` and to the
  redirects in `vercel.json`.
- **Products and tools.** `src/lib/family.ts` holds the family. `PRODUCTS` are the homelab programs: each has a
  number, a colour and a stone, a section and a row in the table of the colours page, and a place on the home page.
  `TOOLS` are smaller programs published on their own, such as trueflac: each has a colour and a chip of the stone,
  and a short sheet in the tools section of the colours page. `SOURCES` lists both, for the journal.
- **Releases.** The journal, its RSS feed (`/journal.xml`) and the versions on the pages are read from the GitHub
  releases of each product and tool at build time (`src/lib/releases.ts`). The front of the journal always shows the
  latest release of a product. Without network, the last known list is used. A
  `GITHUB_TOKEN` in the environment lifts the API limit. The short note of each release is written in the language
  files (`journal.notes`, key `<id>-<version>`), in the eight languages. Write it before the release: it stays
  hidden from the page until the release is on GitHub. `pnpm check:journal` lists the releases without a note, and
  `pnpm check:journal sok-1.8.0` also checks one that is not out yet. Without a note, the English journal shows the
  first line of the GitHub summary and the other languages show only the version, its date and its kind.
  `journal.featured` holds the longer text of the front, optional.
- **Renders.** The stones are rendered with Blender (`3d/`, see `3d/RENDU.md`). The stills are in `public/img/`, lit
  twice: `<name>.webp` for the dark theme, `<name>-light.webp` for the light one. A tool's chip is the same stone
  broken (`opale.py --shape shard`): its own `--seed` gives its break, its own `--palette` its colour. The image sequences of the home page
  go to `public/img/seq/<name>/`; the page plays a sequence as soon as all its frames are there, and keeps the stills
  until then. The silica, which fills the screen, also has 2880 px frames in `public/img/seq/silice-large/`
  (`render-sequences.sh silice --large`), used where the canvas shows wider than 1600 device pixels.
- **Languages and privacy.** No cookie: a visitor whose browser asks for French and who arrives from another site goes
  to `/fr` (`vercel.json`); the language links of the site are never overridden.

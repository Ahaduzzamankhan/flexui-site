# FlexUI documentation site.

The documentation website for [FlexUI](https://github.com/Ahaduzzamankhan/flexui) 2.0.1. It is a
standalone Next.js project: it has its own `package.json`, lockfile and build, and it consumes the
published `flexui-v2` package rather than the repository's source tree.

## Requirements

- Node.js 20.9 or newer (Next.js 16 requirement).
- npm 10 or newer. pnpm, yarn and bun work for installing, but the scripts below use npm.

## Install and develop

```bash
npm install
npm run dev
```

`npm run dev` does three things before starting the server:

1. `flexui build` compiles `styles/main.css` into `styles/flexui.css`, scanning the app, components
   and MDX content for class usage.
2. `node scripts/build-search-index.mjs` writes `public/search-index.json`.
3. `next dev --hostname 127.0.0.1` starts the server on <http://127.0.0.1:3000>.

The FlexUI CLI is installed locally by `flexui-v2`, so no global command is needed.

Both CSS scripts then run `scripts/normalize-css.mjs`. FlexUI 2.0.1 emits fractional spacing
keys as `--flexui-space-0.5` and similar, and a dot is not valid in a custom property name. Next.js
parses CSS with Lightning CSS, which rejects the file outright. The script rewrites the dot to an
underscore (`--flexui-space-0_5`), so the stylesheet is valid and no token is lost. No generated rule
references these properties; spacing utilities inline their values. The rewrite is confined to this
project and does not modify the compiler.

## Deployment

The public site is published from
[`Ahaduzzamankhan/flexui-site`](https://github.com/Ahaduzzamankhan/flexui-site) at
<https://ahaduzzamankhan.github.io/flexui-site/>.

`.github/workflows/deploy.yml` builds a static export and deploys it to GitHub Pages on every push
to `main`. The export uses `NEXT_PUBLIC_BASE_PATH=/flexui-site`, so local development stays at the
server root. `app/sitemap.ts` and `app/robots.ts` are generated from the same `site.url` value,
which follows `NEXT_PUBLIC_SITE_URL` (or Vercel's production domain) at build time.

To reproduce the Pages build locally:

```bash
NEXT_STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/flexui-site \
NEXT_PUBLIC_SITE_URL=https://ahaduzzamankhan.github.io/flexui-site npm run build
```

The result is written to `out/`.

## Production build

```bash
npm run build
npm start
```

`npm run build` regenerates the stylesheet (minified) and the search index, then runs
`next build`. Documentation routes are statically generated from `generateStaticParams`; the search
index is a static file. `npm start` serves the build with Next.js.

To verify types and lint rules:

```bash
npm run typecheck
npm run lint
```

## Project layout

```
app/                     App Router routes
  docs/[section]/[slug]/ MDX-driven documentation page
  showcase/              live component examples
  comparisons/           objective comparison tables
components/              header, sidebar, TOC, search, theme switch
content/                 MDX documentation, grouped by section
  sections.json          section order and labels shared with the search script
lib/docs.ts              filesystem index: frontmatter, headings, prev/next
lib/search.ts            client-side ranking for the search dialog
mdx-components.tsx       elements and components available to every MDX file
scripts/                 search index generator
styles/main.css          site CSS plus the @flexui directives
flexui.config.json       FlexUI content globs and output path
```

## Authoring a page

Add an `.mdx` file to the relevant directory under `content/`. The file name becomes the URL slug:

```
content/core/variants.mdx  ->  /docs/core/variants
```

Frontmatter is required:

```mdx
---
title: Variants
description: One sentence used for the page header, search results and metadata.
order: 2
---

## First section

Body content.
```

`order` controls the sidebar and previous/next order within the section. Add the section itself to
`content/sections.json` if it is new, then rerun `npm run search` (or restart `npm run dev`, which
regenerates the index).

The page table of contents is generated from `##` and `###` headings. Slugs are produced with
`github-slugger`, the same package `rehype-slug` uses, so TOC links match the rendered heading ids.

Callouts are available without an import:

```mdx
<Callout tone="warning" title="Limitation">
  Watch mode polls every 250 ms.
</Callout>
```

Supported tones: `note`, `warning`, `limitation`, `success`. Code fences are highlighted with Shiki
through `rehype-pretty-code`, with separate light and dark themes. A copy button is added to each
block on the client.

## Search

`scripts/build-search-index.mjs` indexes page titles, descriptions, headings and body text into
`public/search-index.json`. The dialog in `components/SearchDialog.tsx` fetches that file on first
open and ranks results in the browser. Keyboard shortcuts: <kbd>Ctrl</kbd>+<kbd>K</kbd> or
<kbd>⌘</kbd>+<kbd>K</kbd> opens it, arrows move, Enter navigates, Escape closes.

There is no search server and no external search service.

## Theming

Light and dark themes use FlexUI's `class` dark-mode strategy. An inline script in `app/layout.tsx`
applies the stored mode before first paint; the header control calls the theme functions exported by
`flexui-runtime/theme`, so both the site chrome and any FlexUI component share one mode.

## Notes

- The site is intentionally excluded from the FlexUI repository's Git index while it is developed
  here. It contains no submodule or workspace link to the parent project.
- Interactive examples on the showcase page use `flexui-runtime`; the rest of the site needs no
  client-side FlexUI code.

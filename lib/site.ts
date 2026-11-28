// Vercel exposes its production domain at build time; GitHub Pages builds pass
// NEXT_PUBLIC_SITE_URL explicitly, and the GitHub Pages URL is the fallback.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "FlexUI",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "https://ahaduzzamankhan.github.io/flexui-site"),
  version: "2.0.1",
  tagline: "A utility-first CSS compiler written in Go",
  description:
    "FlexUI compiles the utility classes and component classes your markup uses into one deterministic stylesheet. Native binary, no Go toolchain, no runtime styling.",
  github: "https://github.com/Ahaduzzamankhan/flexui",
  npm: "https://www.npmjs.com/package/flexui-v2",
  license: "MIT",
} as const;

export const NAV_LINKS = [
  { href: "/docs/introduction/overview", label: "Docs" },
  { href: "/playground", label: "Playground" },
  { href: "/showcase", label: "Showcase" },
  { href: "/comparisons", label: "Comparisons" },
] as const;

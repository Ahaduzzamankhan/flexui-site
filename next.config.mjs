/** @type {import("next").NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const staticExport = process.env.NEXT_STATIC_EXPORT === "true";

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // next-mdx-remote ships ESM that Turbopack needs to transpile.
  transpilePackages: ["next-mdx-remote"],
  // The GitHub Pages workflow builds a static export under /flexui-site.
  output: staticExport ? "export" : undefined,
  basePath: basePath === "" ? undefined : basePath,
  trailingSlash: staticExport,
  images: { unoptimized: true },
};

export default nextConfig;

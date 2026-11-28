import Link from "next/link";

import { site } from "@/lib/site";

import { LogoMark } from "./LogoMark";

const DOC_LINKS = [
  { href: "/docs/introduction/overview", label: "Overview" },
  { href: "/docs/getting-started/installation", label: "Installation" },
  { href: "/docs/api/cli", label: "CLI reference" },
  { href: "/docs/api/runtime", label: "Runtime API" },
  { href: "/docs/introduction/architecture", label: "Architecture" },
  { href: "/docs/guides/troubleshooting", label: "Troubleshooting" },
];

const PROJECT_LINKS = [
  { href: site.github, label: "GitHub repository", external: true },
  { href: site.github + "/blob/main/CHANGELOG.md", label: "Changelog", external: true },
  { href: site.github + "/blob/main/LICENSE", label: "License", external: true },
  { href: site.github + "/issues", label: "Issues", external: true },
  { href: site.npm, label: "flexui-v2 on npm", external: true },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-brand">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <LogoMark />
            </span>
            <span className="brand-name">{site.name}</span>
          </Link>
          <p>
            A utility-first CSS compiler with a component layer, design tokens and an optional
            accessibility runtime.
          </p>
        </div>

        <div>
          <p className="footer-heading">Documentation</p>
          <ul className="footer-links">
            {DOC_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-heading">Project</p>
          <ul className="footer-links">
            {PROJECT_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} FlexUI contributors. Released under the MIT license.</span>
        <span className="footer-meta">
          <span>Version {site.version}</span>
          <a href={site.github} target="_blank" rel="noreferrer">
            Edit this documentation
          </a>
        </span>
      </div>
    </footer>
  );
}

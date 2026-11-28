import Link from "next/link";
import type { CSSProperties } from "react";

import { CopyCommand } from "@/components/CopyCommand";
import { HeroCode } from "@/components/HeroCode";
import {
  ArrowRightSmallIcon,
  BoltIcon,
  CheckIcon,
  LayersIcon,
  PaletteIcon,
  PlayIcon,
  SparklesIcon,
  TerminalIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

const STATS = [
  { value: "21.7", unit: "ms", label: "Cold build", note: "42 files scanned" },
  { value: "7.1", unit: "ms", label: "Warm rebuild", note: "unchanged sources" },
  { value: "297", unit: "", label: "Rules emitted", note: "deduplicated" },
  { value: "21.4", unit: "kB", label: "Stylesheet", note: "minified" },
];

const FEATURES = [
  {
    title: "Native compiler",
    text: "A Go binary is installed through npm. There is no Go toolchain to manage and no JavaScript step between your markup and the CSS file.",
    color: "#6366f1",
    soft: "rgba(99, 102, 241, 0.12)",
    icon: <BoltIcon />,
    href: "/docs/introduction/architecture",
  },
  {
    title: "Two layers, one token set",
    text: "Utilities and a 150+ class component layer are generated together, so a button and the grid around it share the same spacing, colour and radius scale.",
    color: "#8b5cf6",
    soft: "rgba(139, 92, 246, 0.12)",
    icon: <LayersIcon />,
    href: "/docs/core/components",
  },
  {
    title: "Variants that compose",
    text: "Responsive, state, group, peer, container, ARIA and arbitrary selectors resolve at build time. They nest left to right and emit a single rule.",
    color: "#0ea5e9",
    soft: "rgba(14, 165, 233, 0.12)",
    icon: <SparklesIcon />,
    href: "/docs/core/variants",
  },
  {
    title: "Theme as data",
    text: "Palettes, radii, type scales and semantic roles compile to custom properties, which means one stylesheet can serve several themes at runtime.",
    color: "#10b981",
    soft: "rgba(16, 185, 129, 0.12)",
    icon: <PaletteIcon />,
    href: "/docs/core/theme",
  },
  {
    title: "Optional runtime",
    text: "Dialog, drawer, dropdown, popover, tabs, toast and a command palette ship as a zero-dependency ESM package. Styling never needs it.",
    color: "#f59e0b",
    soft: "rgba(245, 158, 11, 0.14)",
    icon: <TerminalIcon />,
    href: "/docs/api/runtime",
  },
  {
    title: "Deterministic output",
    text: "Rules sort by group, utility order, variant rank and name. Two builds of the same input produce byte-identical CSS, so diffs stay reviewable.",
    color: "#f43f5e",
    soft: "rgba(244, 63, 94, 0.12)",
    icon: <CheckIcon />,
    href: "/docs/introduction/architecture",
  },
];

const CAPABILITIES = [
  "Utility classes with arbitrary values and bracket syntax",
  "Component classes for buttons, cards, inputs, tables and app shells",
  "Responsive, container and pointer variants",
  "Dark mode by class or media query",
  "CSS cascade layers, so unlayered CSS wins",
  "Minified, deduplicated output with a stable rule order",
];

const START_LINKS = [
  { href: "/docs/getting-started/installation", label: "Installation", note: "npm install flexui-v2" },
  { href: "/docs/introduction/quick-start", label: "Quick start", note: "init, build, watch" },
  { href: "/docs/core/utilities", label: "Utilities", note: "what the compiler resolves" },
  { href: "/docs/core/variants", label: "Variants", note: "responsive, state, container" },
  { href: "/docs/api/cli", label: "CLI reference", note: "commands and flags" },
  { href: "/docs/api/runtime", label: "Runtime API", note: "dialogs, menus, tabs, toasts" },
];

export default function HomePage() {
  return (
    <main className="mkt">
      <section className="mkt-hero">
        <div className="mkt-atmosphere" aria-hidden="true">
          <span className="mkt-orb mkt-orb--indigo" />
          <span className="mkt-orb mkt-orb--sky" />
          <span className="mkt-orb mkt-orb--rose" />
          <span className="mkt-grid" />
        </div>

        <div className="mkt-hero-inner">
          <Link href="/docs/introduction/what-is-flexui" className="mkt-pill">
            <span className="mkt-pill-dot" aria-hidden="true" />
            Flexible utilities for the 2.0.1 compiler
            <ArrowRightSmallIcon />
          </Link>

          <h1 className="mkt-title">
            Emit the CSS your
            <br />
            <span className="mkt-gradient">markup actually uses.</span>
          </h1>

          <p className="mkt-lede">
            FlexUI scans your sources, resolves every utility and component class it finds, and
            writes one stylesheet in a fixed order. Native compiler, optional runtime, no Go
            toolchain at build time.
          </p>

          <div className="mkt-actions">
            <Link href="/docs/getting-started/installation" className="mkt-btn mkt-btn-primary">
              Get started
              <ArrowRightSmallIcon />
            </Link>
            <Link href="/playground" className="mkt-btn mkt-btn-ghost">
              <PlayIcon />
              Open the playground
            </Link>
          </div>

          <div className="mkt-install">
            <span className="mkt-install-prompt" aria-hidden="true">
              $
            </span>
            <code>npm install -D flexui-v2</code>
            <CopyCommand text="npm install -D flexui-v2" label="Copy install command" />
          </div>

          <Reveal delay={120}>
            <HeroCode />
          </Reveal>

          <p className="mkt-hero-note">
            Output from <code>examples/basic</code>. Measured on an i5-6500 with{" "}
            <code>GOMAXPROCS=4</code>.
          </p>
        </div>
      </section>

      <section className="mkt-stats" aria-label="Benchmark and build figures">
        <div className="mkt-stats-inner">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 70} className="mkt-stat">
              <span className="mkt-stat-value">
                {stat.value}
                {stat.unit === "" ? null : <em>{stat.unit}</em>}
              </span>
              <span className="mkt-stat-label">{stat.label}</span>
              <span className="mkt-stat-note">{stat.note}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mkt-section">
        <Reveal>
          <p className="mkt-eyebrow">Why FlexUI</p>
          <h2 className="mkt-heading">
            A compiler, a component layer and a theme engine that agree with each other.
          </h2>
          <p className="mkt-sub">
            Every class in the stylesheet comes from your source. Nothing is generated at render
            time, and nothing is shipped that the markup does not use.
          </p>
        </Reveal>

        <div className="mkt-features">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={(index % 3) * 80}>
              <Link
                href={feature.href}
                className="mkt-card"
                style={
                  {
                    "--feature-color": feature.color,
                    "--feature-soft": feature.soft,
                  } as CSSProperties
                }
              >
                <span className="mkt-card-icon" aria-hidden="true">
                  {feature.icon}
                </span>
                <h3 className="mkt-card-title">{feature.title}</h3>
                <p className="mkt-card-text">{feature.text}</p>
                <span className="mkt-card-more">
                  Read more
                  <ArrowRightSmallIcon />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-play">
          <div className="mkt-play-copy">
            <p className="mkt-eyebrow mkt-eyebrow--light">Playground</p>
            <h2 className="mkt-heading mkt-heading--light">Change the tokens. Watch the page answer.</h2>
            <p className="mkt-sub mkt-sub--light">
              Adjust the accent, corner radius and colour mode of a real component tree. The
              preview is the published 2.0.1 stylesheet, not a picture of it.
            </p>
            <div className="mkt-play-actions">
              <Link href="/playground" className="mkt-btn mkt-btn-light">
                <PlayIcon />
                Try the playground
              </Link>
              <span className="mkt-play-meta">No install required</span>
            </div>
          </div>

          <div className="mkt-play-visual" aria-hidden="true">
            <div className="mkt-float mkt-float--a">
              <span className="mkt-swatch" style={{ background: "#6366f1" }} />
              indigo-500
            </div>
            <div className="mkt-float mkt-float--b">
              <span className="mkt-token-pill">--flexui-radius-md</span>
              <span className="mkt-token-value">12px</span>
            </div>
            <div className="mkt-play-card">
              <div className="mkt-play-card-head">
                <span>Deployments</span>
                <span className="mkt-mini-badge">Live</span>
              </div>
              <div className="mkt-play-bars">
                {[46, 62, 54, 74, 68, 86, 78, 92].map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="mkt-play-card-foot">
                <span className="mkt-mini-btn">Deploy</span>
                <span className="mkt-mini-btn mkt-mini-btn--ghost">Cancel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-split">
          <Reveal>
            <p className="mkt-eyebrow">Coverage</p>
            <h2 className="mkt-heading">Everything resolves to one stylesheet.</h2>
            <p className="mkt-sub">
              FlexUI is a small project with a deliberately narrow scope. These are the things it
              does today, each covered in the documentation.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="mkt-checks">
              {CAPABILITIES.map((item) => (
                <li key={item}>
                  <span className="mkt-check" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="mkt-section">
        <Reveal>
          <p className="mkt-eyebrow">Start reading</p>
        </Reveal>
        <div className="mkt-links">
          {START_LINKS.map((link, index) => (
            <Reveal key={link.href} delay={index * 50}>
              <Link href={link.href} className="mkt-link">
                <span>
                  <strong>{link.label}</strong>
                  <small>{link.note}</small>
                </span>
                <ArrowRightSmallIcon />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mkt-final">
        <div className="mkt-final-inner">
          <h2 className="mkt-final-title">Start with one command.</h2>
          <p className="mkt-final-text">
            Install the compiler, point it at your sources, and import the stylesheet it writes.
          </p>
          <div className="mkt-final-actions">
            <div className="mkt-install mkt-install--onColor">
              <span className="mkt-install-prompt" aria-hidden="true">
                $
              </span>
              <code>npm install -D flexui-v2</code>
              <CopyCommand text="npm install -D flexui-v2" label="Copy install command" />
            </div>
            <Link href="/docs/getting-started/installation" className="mkt-btn mkt-btn-light">
              Read the installation guide
              <ArrowRightSmallIcon />
            </Link>
          </div>
          <p className="mkt-final-meta">
            {site.version} · {site.license} · maintained by {site.name}
          </p>
        </div>
      </section>
    </main>
  );
}

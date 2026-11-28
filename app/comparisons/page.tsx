import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Comparisons",
  description:
    "An objective comparison of FlexUI 2.0.1 with Tailwind CSS, UnoCSS and Bootstrap: build model, architecture, developer experience, customisation and ecosystem.",
};

const COLUMNS = ["FlexUI 2.0.1", "Tailwind CSS", "UnoCSS", "Bootstrap"];

const ROWS: Array<{ label: string; values: [string, string, string, string] }> = [
  {
    label: "Build model",
    values: [
      "Go binary called by the CLI or a bundler plugin",
      "Node.js toolchain (CLI, PostCSS or framework plugin)",
      "Node.js engine with configurable presets",
      "Distributed CSS; Sass sources for custom builds",
    ],
  },
  {
    label: "Runtime for styling",
    values: ["None", "None", "None", "Bootstrap JS for interactive components"],
  },
  {
    label: "Utility generation",
    values: [
      "Scanned at build time; unused utilities are never emitted",
      "Scanned at build time",
      "Generated on demand from scanned content",
      "Not generated; a fixed class set",
    ],
  },
  {
    label: "Component layer",
    values: [
      "Component classes for forms, navigation, overlays, data display and shells",
      "None built in",
      "None built in; available through presets",
      "Large component set with JavaScript behaviours",
    ],
  },
  {
    label: "Extension model",
    values: [
      "JSON config: tokens, variants, animations, components, fonts",
      "JavaScript config and a plugin API",
      "Presets, transformers and rules",
      "Sass variables, CSS overrides, JavaScript plugins",
    ],
  },
  {
    label: "Dark mode",
    values: [
      "class, media or both, with token blocks",
      "class or media strategy",
      "Preset dependent",
      "data-bs-theme attribute",
    ],
  },
  {
    label: "Deterministic output",
    values: [
      "Documented ordering, asserted by tests",
      "Not stated as a guarantee in the documentation reviewed",
      "Not stated as a guarantee in the documentation reviewed",
      "Not applicable: CSS is distributed prebuilt",
    ],
  },
  {
    label: "Editor tooling",
    values: ["None shipped", "First-party editor extension", "First-party editor extension", "Not verified here"],
  },
  {
    label: "Framework integrations",
    values: [
      "Vite plugin; React, Vue and Svelte helpers",
      "First-party integrations for common frameworks",
      "Vite, Webpack and other bundler integrations",
      "Framework-agnostic markup and JavaScript",
    ],
  },
  {
    label: "License",
    values: ["MIT", "MIT", "MIT", "MIT"],
  },
];

export default function ComparisonsPage() {
  return (
    <main>
      <header className="page-header">
        <div className="page-header-inner">
          <p className="home-heading">Comparisons</p>
          <h1 className="page-title" style={{ marginTop: "0.75rem" }}>
            FlexUI and the alternatives
          </h1>
          <p className="page-lede">
            FlexUI is not the default choice for every project. This page states where its design
            differs from Tailwind CSS, UnoCSS and Bootstrap, where it is weaker, and when one of
            those tools is the better decision.
          </p>
        </div>
      </header>

      <div className="showcase-body">
        <div className="prose" style={{ paddingTop: "2.25rem" }}>
          <h2 id="at-a-glance">At a glance</h2>
          <p>
            The table summarises characteristics that the projects document publicly. Entries marked
            “not verified here” were not checked for this page and should not be read as a claim
            either way. Competitor features change between releases; consult their documentation for
            the version you intend to use.
          </p>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Characteristic</th>
                  {COLUMNS.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((value, index) => (
                      <td key={COLUMNS[index]}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 id="architecture">Architecture differences</h2>
          <p>
            FlexUI compiles in a native Go binary. The CLI, the Vite plugin and the framework
            packages all spawn that binary, so there is no second implementation of the compiler in
            JavaScript. Scanning, extraction, parsing, resolution and generation happen in one
            process, and the npm package exists to locate the right binary for the platform.
          </p>
          <p>
            Tailwind CSS and UnoCSS are Node.js toolchains. They integrate with bundlers and
            post-processors and are configured in JavaScript or TypeScript, which allows computed
            values, functions and plugins. Bootstrap distributes compiled CSS and JavaScript;
            customisation normally means overriding CSS variables or rebuilding from Sass.
          </p>
          <p>
            The practical consequence is dependency shape. A FlexUI project installs a wrapper and a
            platform binary and runs one executable. A Tailwind or UnoCSS project installs a package
            graph that participates in the bundler pipeline. Neither approach is inherently faster;
            they fail in different ways.
          </p>

          <h2 id="developer-experience">Developer experience</h2>
          <p>
            FlexUI configuration is JSON. Unknown fields are rejected, so a typo fails the build
            instead of being ignored. Command-line flags override a config value only when the flag
            is actually passed. <code>flexui inspect</code> prints every resolved rule in emission
            order without writing a file, which is the fastest way to answer “why does this class
            look like that”.
          </p>
          <p>
            That strictness is also a constraint. A JSON file cannot compute values, import shared
            configuration or load a plugin, and FlexUI has no plugin API. Tailwind CSS and UnoCSS
            both support programmatic configuration and a wider set of extensions. FlexUI also ships
            no editor extension, so there is no class autocomplete or hover preview; Tailwind CSS and
            UnoCSS both publish first-party editor tooling.
          </p>
          <p>
            Framework support is narrower. FlexUI provides a Vite plugin and hooks, composables and
            actions for React, Vue and Svelte. There is no first-party Next.js, Webpack, Rollup or
            Astro integration, although the scanner understands <code>.astro</code>,{" "}
            <code>.vue</code> and <code>.svelte</code> source files.
          </p>

          <h2 id="performance">Performance</h2>
          <p>
            FlexUI publishes measurements for its own pipeline only: a cold build of 200 HTML files
            at 21.7 ms, a warm cache hit at 7.1 ms and an incremental build after one edit at 20.4 ms,
            measured on an Intel Core i5-6500 with <code>GOMAXPROCS=4</code>. Those numbers, the
            fixture and the command used to reproduce them are in the repository&apos;s benchmark
            document.
          </p>
          <p>
            No cross-framework benchmark has been published. Build-time comparisons with Tailwind
            CSS, UnoCSS or Bootstrap are therefore unknown here, and this page does not claim one
            tool is faster. All four produce static CSS, so browser rendering cost depends on the
            generated rules and the page, not on the compiler that wrote them.
          </p>

          <h2 id="customisation">Customisation</h2>
          <p>
            FlexUI exposes design tokens through CSS custom properties and a <code>theme</code> block
            in the config: colours, spacing, type scales, radii, shadows, easing, breakpoints,
            container sizes and semantic roles. Custom variants map a name to a selector template or
            an at-rule. Custom animations define keyframes and timing. Custom components define base
            declarations, variants, parts, states and inheritance, and can replace a built-in
            component of the same name.
          </p>
          <p>
            Tailwind CSS offers comparable token customisation plus a plugin API that can generate new
            utilities. UnoCSS exposes presets, transformers and rules, which makes it the most
            flexible of the four for non-standard utility syntax. Bootstrap&apos;s customisation is
            centred on Sass variables and CSS variable overrides rather than generated utilities.
          </p>

          <h2 id="ecosystem">Ecosystem and maturity</h2>
          <p>
            FlexUI 2.0.1 is distributed as thirteen npm packages: the installer, the compiler, the
            runtime, three framework helpers, the Vite plugin and six platform binaries. There is no
            plugin marketplace, no third-party component library and no published adoption data.
            Tailwind CSS, UnoCSS and Bootstrap have larger ecosystems, more third-party material and
            more people who have used them in production.
          </p>
          <p>
            If your team needs answers from a large body of existing experience, that difference
            matters more than any feature in the table above.
          </p>

          <h2 id="when-others-fit">When another tool is the better choice</h2>
          <p>
            <strong>Choose Tailwind CSS</strong> when you need a mature plugin ecosystem, first-party
            editor tooling, broad framework integrations and a large pool of existing documentation
            and experience. It is the safer default for a team that has not standardised on a CSS
            toolchain.
          </p>
          <p>
            <strong>Choose UnoCSS</strong> when you want an atomic CSS engine you can reshape:
            presets, transformers, attributify mode and custom rules. It is a better fit when the
            utility syntax itself needs to vary per project.
          </p>
          <p>
            <strong>Choose Bootstrap</strong> when you want ready-made components with JavaScript
            behaviour and a consistent default appearance without designing a system first. It is
            also reasonable when a project cannot add a CSS build step at all.
          </p>
          <p>
            <strong>Choose plain CSS</strong> for a small site. A compiler, a config file and a build
            step are overhead that a few hundred lines of CSS do not repay.
          </p>

          <h2 id="when-flexui-fits">When FlexUI fits</h2>
          <p>
            FlexUI is a reasonable choice when the toolchain should stay close to a single native
            binary, when deterministic output matters because stylesheets are reviewed in diffs, and
            when utility classes, semantic component classes and design tokens should come from one
            pipeline rather than three. It also fits projects that want accessible interactive
            components without adopting a JavaScript framework.
          </p>

          <CalloutNote />
        </div>
      </div>
    </main>
  );
}

function CalloutNote() {
  return (
    <div className="callout" data-tone="note">
      <span className="callout-title">Scope of this comparison</span>
      <p>
        The FlexUI entries are drawn from its source code and documentation at version 2.0.1. The
        competitor entries describe publicly documented characteristics, not measurements taken for
        this page. Read the{" "}
        <Link href="/docs/introduction/architecture">architecture page</Link> and the{" "}
        <Link href="/docs/core/performance">performance page</Link> before treating any row as a
        benchmark.
      </p>
    </div>
  );
}

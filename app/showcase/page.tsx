import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { ShowcaseRuntime } from "@/components/ShowcaseRuntime";

export const metadata: Metadata = {
  title: "Showcase",
  description:
    "Live examples of FlexUI components, layout shells and runtime behaviour, rendered with the published 2.0.1 stylesheet.",
};

function Demo({
  title,
  description,
  code,
  children,
}: {
  title: string;
  description: string;
  code: string;
  children: ReactNode;
}) {
  return (
    <section className="home-section" style={{ paddingInline: 0 }}>
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
        {description}
      </p>
      <div className="demo">
        <div className="demo-canvas">{children}</div>
        <div className="demo-code">
          <pre>
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

export default function ShowcasePage() {
  return (
    <main>
      <header className="page-header">
        <div className="page-header-inner">
          <p className="home-heading">Showcase</p>
          <h1 className="page-title" style={{ marginTop: "0.75rem" }}>
            Interfaces rendered with FlexUI
          </h1>
          <p className="page-lede">
            Every example on this page is live markup compiled by the FlexUI CLI and rendered in
            your browser. There are no screenshots and no mockups; if a control looks wrong here, the
            stylesheet is wrong.
          </p>
        </div>
      </header>

      <div className="showcase-body">
        <Demo
          title="Buttons, badges and form controls"
          description="Component classes carry the visual design; utilities remain available for one-off adjustments such as width or spacing."
          code={`<button class="fui-btn fui-btn--primary">Save changes</button>
<button class="fui-btn fui-btn--outline">Cancel</button>
<button class="fui-btn fui-btn--danger fui-btn--sm">Delete</button>
<span class="fui-badge fui-badge--success">Active</span>

<div class="fui-field">
  <label class="fui-label" for="showcase-email">Email</label>
  <input class="fui-input" id="showcase-email" type="email" placeholder="you@example.com" />
  <p class="fui-help">We only use this address for receipts.</p>
</div>`}
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="fui-btn fui-btn--primary">
                Save changes
              </button>
              <button type="button" className="fui-btn fui-btn--outline">
                Cancel
              </button>
              <button type="button" className="fui-btn fui-btn--danger fui-btn--sm">
                Delete
              </button>
              <span className="fui-badge fui-badge--success">Active</span>
              <span className="fui-badge fui-badge--warning">Pending</span>
            </div>
            <div className="fui-field" style={{ maxWidth: "24rem" }}>
              <label className="fui-label" htmlFor="showcase-email">
                Email
              </label>
              <input
                className="fui-input"
                id="showcase-email"
                type="email"
                placeholder="you@example.com"
              />
              <p className="fui-help">We only use this address for receipts.</p>
            </div>
          </div>
        </Demo>

        <Demo
          title="Metrics and cards"
          description="Data display components use the same tokens as utilities, so a card and the surrounding grid share spacing, radii and colour roles."
          code={`<article class="fui-card">
  <div class="fui-card-header">
    <h3 class="fui-card-title">Monthly revenue</h3>
  </div>
  <div class="fui-card-body">
    <div class="fui-stat">
      <span class="fui-stat-label">This month</span>
      <span class="fui-stat-value">$24,800</span>
      <span class="fui-stat-delta" data-trend="up">12.4%</span>
    </div>
  </div>
</article>`}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="fui-card">
              <div className="fui-card-header">
                <h3 className="fui-card-title">Monthly revenue</h3>
              </div>
              <div className="fui-card-body">
                <div className="fui-stat">
                  <span className="fui-stat-label">This month</span>
                  <span className="fui-stat-value">$24,800</span>
                  <span className="fui-stat-delta" data-trend="up">
                    12.4%
                  </span>
                </div>
              </div>
            </article>
            <article className="fui-card">
              <div className="fui-card-header">
                <h3 className="fui-card-title">Open incidents</h3>
              </div>
              <div className="fui-card-body">
                <div className="fui-stat">
                  <span className="fui-stat-label">Last 24 hours</span>
                  <span className="fui-stat-value">3</span>
                  <span className="fui-stat-delta" data-trend="down">
                    2 resolved
                  </span>
                </div>
              </div>
            </article>
          </div>
        </Demo>

        <Demo
          title="Application shell"
          description="Layout presets compose the same primitives. This dashboard shell uses fui-app, fui-dashboard and ordinary utilities for the chart placeholder."
          code={`<div class="fui-app">
  <header class="fui-app-header">Console</header>
  <aside class="fui-app-sidebar">
    <a class="fui-sidebar-link" href="#">Overview</a>
  </aside>
  <main class="fui-app-main">
    <div class="fui-dashboard">
      <div class="fui-dashboard-grid">
        <article class="fui-card fui-dashboard-span-2">Usage</article>
      </div>
    </div>
  </main>
</div>`}
        >
          <div className="fui-app" style={{ minHeight: "18rem", border: "1px solid var(--line)", borderRadius: "6px" }}>
            <header className="fui-app-header">
              <span className="text-sm font-semibold">Console</span>
              <span className="fui-badge fui-badge--accent">Production</span>
            </header>
            <aside className="fui-app-sidebar">
              <a className="fui-sidebar-link" href="#showcase">
                Overview
              </a>
              <a className="fui-sidebar-link" href="#showcase">
                Deployments
              </a>
              <a className="fui-sidebar-link" href="#showcase">
                Settings
              </a>
            </aside>
            <main className="fui-app-main">
              <div className="fui-dashboard">
                <div className="fui-dashboard-grid">
                  <article className="fui-card fui-dashboard-span-2">
                    <div className="fui-card-header">
                      <h3 className="fui-card-title">Requests per minute</h3>
                    </div>
                    <div className="fui-card-body">
                      <div className="flex h-24 items-end gap-1" aria-hidden="true">
                        {[38, 52, 44, 61, 72, 58, 66, 81, 74, 69, 88, 92].map((height, index) => (
                          <span
                            key={index}
                            style={{
                              display: "block",
                              flex: 1,
                              height: `${height}%`,
                              background: "var(--flexui-accent, #2563eb)",
                              opacity: 0.28 + index * 0.05,
                              borderRadius: "2px 2px 0 0",
                            }}
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-xs" style={{ color: "var(--fg-subtle)" }}>
                        Sample data, rendered as plain elements.
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            </main>
          </div>
        </Demo>

        <section className="home-section" style={{ paddingInline: 0 }}>
          <h2 className="text-lg font-semibold tracking-tight">Interactive components</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
            These controls are bound by <code className="text-xs">flexui-runtime</code> when the page
            mounts. Keyboard behaviour, focus restoration, scroll locking, ARIA state and the events
            behind them come from the published package.
          </p>
          <div className="demo">
            <div className="demo-canvas">
              <ShowcaseRuntime />
            </div>
            <div className="demo-code">
              <pre>
                <code>{`import { init } from "flexui-runtime";
import { toast } from "flexui-runtime/toast";

const dispose = init(document);

<button data-fui-open="#dialog">Open</button>
<dialog class="fui-dialog" data-fui-dialog>…</dialog>
<button data-fui-dropdown="#menu">Account menu</button>
<div class="fui-tabs" data-fui-tabs>…</div>

toast({ title: "Workspace created", variant: "success" });`}</code>
              </pre>
            </div>
          </div>
          <p className="mt-4 text-sm" style={{ color: "var(--fg-muted)" }}>
            See the <Link href="/docs/api/runtime" className="underline">runtime API</Link> for the
            full markup contract and every event.
          </p>
        </section>

        <section className="home-section" style={{ paddingInline: 0 }}>
          <h2 className="text-lg font-semibold tracking-tight">A marketing section, built from utilities</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
            The repository contains a complete marketing page in <code className="text-xs">examples/basic</code>.
            The block below uses the same approach with a subset of utilities.
          </p>
          <div className="demo">
            <div className="demo-canvas">
              <div className="mx-auto max-w-2xl text-center">
                <span className="fui-badge fui-badge--accent">Release 2.0.1</span>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight text-balance">
                  Ship interfaces, not stylesheets.
                </h3>
                <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  Utilities are resolved at build time and emitted once. The same markup produces the
                  same CSS on every machine.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button type="button" className="fui-btn fui-btn--primary">
                    Start building
                  </button>
                  <button type="button" className="fui-btn fui-btn--outline">
                    Read the docs
                  </button>
                </div>
              </div>
            </div>
            <div className="demo-code">
              <pre>
                <code>{`<section class="mx-auto max-w-2xl text-center">
  <span class="fui-badge fui-badge--accent">Release 2.0.1</span>
  <h2 class="mt-4 text-3xl font-semibold tracking-tight text-balance">
    Ship interfaces, not stylesheets.
  </h2>
  <p class="mt-3 text-base leading-relaxed text-slate-600">
    Utilities are resolved at build time and emitted once.
  </p>
  <div class="mt-6 flex flex-wrap justify-center gap-3">
    <button class="fui-btn fui-btn--primary">Start building</button>
    <button class="fui-btn fui-btn--outline">Read the docs</button>
  </div>
</section>`}</code>
              </pre>
            </div>
          </div>
        </section>

        <p className="text-sm" style={{ color: "var(--fg-subtle)" }}>
          The examples above are written for this page. They are not customer work and do not
          represent adoption by any organisation.
        </p>
      </div>
    </main>
  );
}

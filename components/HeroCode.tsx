"use client";

import { useState } from "react";

const TABS = [
  {
    id: "markup",
    label: "app/page.tsx",
    code: `<button class="fui-btn fui-btn--primary md:hover:bg-indigo-600">
  Save changes
</button>

<article class="fui-card mt-6">
  <div class="fui-card-header">
    <h2 class="fui-card-title">Deployments</h2>
    <span class="fui-badge fui-badge--success">Live</span>
  </div>
  <div class="fui-card-body">
    <p class="text-sm text-slate-600">Built 12 seconds ago.</p>
  </div>
</article>`,
  },
  {
    id: "config",
    label: "flexui.config.json",
    code: `{
  "content": ["./app/**/*.{ts,tsx}"],
  "input": "styles/main.css",
  "output": "dist/flexui.css",
  "darkMode": "class",
  "minify": true
}`,
  },
  {
    id: "output",
    label: "dist/flexui.css",
    code: `@layer flexui.theme, flexui.base,
       flexui.components, flexui.utilities;

.fui-btn--primary {
  background-color: var(--flexui-accent);
  color: var(--flexui-accent-fg);
}

@media (min-width: 768px) {
  .md\\:hover\\:bg-indigo-600:hover {
    background-color: #4f46e5;
  }
}`,
  },
] as const;

export function HeroCode() {
  const [active, setActive] = useState<string>(TABS[0].id);
  const current = TABS.find((tab) => tab.id === active) ?? TABS[0];

  return (
    <div className="code-window hero-window">
      <div className="code-window-bar">
        <span className="code-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div className="code-tabs" role="tablist" aria-label="Build example">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              className="code-tab"
              aria-selected={tab.id === active}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="code-window-meta">2.0.1</span>
      </div>
      <pre className="code-body" key={current.id}>
        <code>{current.code}</code>
      </pre>
    </div>
  );
}

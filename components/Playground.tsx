"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

import { CopyCommand } from "./CopyCommand";
import { CheckIcon } from "./Icons";

const ACCENTS = [
  { name: "Indigo", value: "#6366f1", fg: "#ffffff" },
  { name: "Violet", value: "#8b5cf6", fg: "#ffffff" },
  { name: "Sky", value: "#0ea5e9", fg: "#04283a" },
  { name: "Emerald", value: "#10b981", fg: "#04291d" },
  { name: "Amber", value: "#f59e0b", fg: "#2b1a02" },
  { name: "Rose", value: "#f43f5e", fg: "#ffffff" },
] as const;

const STARTER = `<article class="fui-card pg-demo-card">
  <div class="fui-card-header">
    <h3 class="fui-card-title">Deployments</h3>
    <span class="fui-badge fui-badge--success">Live</span>
  </div>
  <div class="fui-card-body">
    <p class="pg-demo-label">Requests this month</p>
    <p class="pg-demo-value">
      1,284,920
      <span class="fui-badge fui-badge--accent">+12.4%</span>
    </p>
    <div class="fui-field pg-demo-field">
      <label class="fui-label" for="workspace">Workspace</label>
      <input class="fui-input" id="workspace" value="acme-inc" />
    </div>
    <div class="pg-demo-actions">
      <button type="button" class="fui-btn fui-btn--primary">Deploy</button>
      <button type="button" class="fui-btn fui-btn--outline">Cancel</button>
    </div>
  </div>
</article>`;

function readableOn(hex: string): string {
  const value = hex.replace("#", "");
  if (value.length !== 6) {
    return "#ffffff";
  }
  const [r, g, b] = [0, 2, 4].map((offset) => Number.parseInt(value.slice(offset, offset + 2), 16));
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.66 ? "#101014" : "#ffffff";
}

/** Strips active content before the markup is inserted into the preview. */
function sanitize(markup: string): string {
  return markup
    .replace(/<\s*(script|style|iframe|object|embed|link|meta|base|form)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|link|meta|base)[^>]*\/?\s*>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(srcdoc)\s*=\s*("[^"]*"|'[^']*')/gi, "")
    .replace(/(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi, "");
}

export function Playground() {
  const [accent, setAccent] = useState<string>(ACCENTS[0].value);
  const [dark, setDark] = useState(false);
  const [code, setCode] = useState(STARTER);

  const foreground = ACCENTS.find((item) => item.value === accent)?.fg ?? readableOn(accent);
  const preview = sanitize(code);

  const reset = (): void => {
    setAccent(ACCENTS[0].value);
    setDark(false);
    setCode(STARTER);
  };

  return (
    <div className="pg">
      <div className="pg-toolbar">
        <div className="pg-control">
          <span className="pg-label">Accent</span>
          <div className="pg-swatches" role="group" aria-label="Accent colour">
            {ACCENTS.map((item) => (
              <button
                key={item.value}
                type="button"
                className="pg-swatch"
                style={{ background: item.value }}
                aria-label={item.name}
                aria-pressed={accent === item.value}
                title={item.name}
                onClick={() => setAccent(item.value)}
              >
                {accent === item.value ? <CheckIcon /> : null}
              </button>
            ))}
            <label className="pg-custom" title="Custom accent">
              <input
                type="color"
                value={accent}
                aria-label="Custom accent colour"
                onChange={(event) => setAccent(event.target.value)}
              />
            </label>
          </div>
        </div>

        <div className="pg-control">
          <span className="pg-label">Preview mode</span>
          <div className="pg-segments" role="group" aria-label="Preview mode">
            <button
              type="button"
              className="pg-segment"
              aria-pressed={!dark}
              onClick={() => setDark(false)}
            >
              Light
            </button>
            <button
              type="button"
              className="pg-segment"
              aria-pressed={dark}
              onClick={() => setDark(true)}
            >
              Dark
            </button>
          </div>
        </div>

        <div className="pg-control pg-control--grow">
          <span className="pg-label">How it works</span>
          <p className="pg-hint">Edit the markup; the preview updates as you type.</p>
        </div>

        <button type="button" className="pg-reset" onClick={reset}>
          Reset sample
        </button>
      </div>

      <div className="pg-panels">
        <div
          className={dark ? "pg-canvas pg-canvas--dark dark" : "pg-canvas"}
          style={
            {
              "--flexui-accent": accent,
              "--flexui-accent-fg": foreground,
            } as CSSProperties
          }
        >
          <div className="pg-preview" dangerouslySetInnerHTML={{ __html: preview }} />
          <p className="pg-canvas-note">
            Rendered with <code>flexui.css</code>
          </p>
        </div>

        <div className="pg-code">
          <div className="pg-code-head">
            <span>HTML · editable</span>
            <CopyCommand text={code} label="Copy playground markup" className="pg-copy" />
          </div>
          <textarea
            className="pg-editor"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            spellCheck={false}
            aria-label="Playground markup"
          />
        </div>
      </div>

      <p className="pg-note">
        The accent is written to <code>--flexui-accent</code> and the preview renders whatever markup
        you write. Classes are resolved by the compiled stylesheet this page loads; the editor does
        not run a compiler in the browser.
      </p>
    </div>
  );
}

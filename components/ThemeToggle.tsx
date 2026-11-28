"use client";

import { toggleTheme } from "flexui-runtime/theme";

import { MoonIcon, SunIcon } from "./Icons";

/**
 * Cycles light → dark → system through the runtime's theme store.
 *
 * The icon is chosen by the `dark` class on <html> rather than by React state,
 * so the control is correct on the first paint without a hydration pass.
 */
export function ThemeToggle() {
  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={() => toggleTheme()}
      title="Switch theme: light, dark, or system"
      aria-label="Switch theme: light, dark, or system"
    >
      <span className="theme-icon theme-icon-light">
        <SunIcon />
      </span>
      <span className="theme-icon theme-icon-dark">
        <MoonIcon />
      </span>
    </button>
  );
}

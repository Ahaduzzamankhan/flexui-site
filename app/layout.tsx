import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { CopyButtons } from "@/components/CopyButtons";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getNav } from "@/lib/docs";
import { site } from "@/lib/site";

import "../styles/flexui.css";
import "../styles/marketing.css";
import "../styles/docs.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} documentation`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  verification: {
    google: "SiZX6ONhCbz9Vn0jxHrdgO9PWvdckFnnmtZgs8AGzm8",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0d" },
  ],
};

/**
 * Resolves the stored or system theme before first paint. FlexUI stores the
 * mode under `flexui-theme`, so the runtime and this script agree.
 */
const THEME_SCRIPT = `
(function () {
  try {
    var stored = window.localStorage.getItem("flexui-theme");
    var mode = stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
    var dark = mode === "dark" || (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.setAttribute("data-fui-theme-mode", mode);
    root.style.colorScheme = dark ? "dark" : "light";
  } catch (error) {
    /* localStorage can be unavailable; the default light theme still applies. */
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const nav = getNav();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Header nav={nav} />
        <div id="content">{children}</div>
        <Footer />
        <CopyButtons />
      </body>
    </html>
  );
}

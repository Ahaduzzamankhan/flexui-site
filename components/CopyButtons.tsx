"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Adds a copy control to every highlighted code block on the page.
 *
 * rehype-pretty-code emits a static figure, and a client-side pass keeps the
 * MDX pipeline free of React components that would need hydration per block.
 */
export function CopyButtons() {
  const pathname = usePathname();

  useEffect(() => {
    const figures = Array.from(
      document.querySelectorAll<HTMLElement>("figure[data-rehype-pretty-code-figure]"),
    );
    const cleanups: Array<() => void> = [];

    for (const figure of figures) {
      if (figure.querySelector(".code-copy") !== null) {
        continue;
      }
      const pre = figure.querySelector("pre");
      if (pre === null) {
        continue;
      }

      const button = document.createElement("button");
      button.type = "button";
      button.className = "code-copy";
      button.textContent = "Copy";
      button.setAttribute("aria-label", "Copy code to clipboard");

      let timer = 0;
      const onClick = (): void => {
        navigator.clipboard
          .writeText(pre.innerText)
          .then(() => {
            button.textContent = "Copied";
          })
          .catch(() => {
            button.textContent = "Press Ctrl+C";
          })
          .finally(() => {
            window.clearTimeout(timer);
            timer = window.setTimeout(() => {
              button.textContent = "Copy";
            }, 1600);
          });
      };

      button.addEventListener("click", onClick);
      figure.appendChild(button);
      cleanups.push(() => {
        window.clearTimeout(timer);
        button.removeEventListener("click", onClick);
        button.remove();
      });
    }

    return () => {
      for (const cleanup of cleanups) {
        cleanup();
      }
    };
  }, [pathname]);

  return null;
}

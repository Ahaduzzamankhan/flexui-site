"use client";

import { useEffect, useState } from "react";

import type { Heading } from "@/lib/docs";

/** Tracks the heading currently at the top of the viewport. */
export function useActiveHeading(items: Heading[]): string {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) {
      return;
    }
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    let frame = 0;
    const update = (): void => {
      frame = 0;
      let current = elements[0]?.id ?? "";
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= 132) {
          current = element.id;
        } else {
          break;
        }
      }
      setActive(current);
    };
    const onScroll = (): void => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [items]);

  return active;
}

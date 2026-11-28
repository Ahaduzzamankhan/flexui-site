"use client";

import type { MouseEvent } from "react";

import type { Heading } from "@/lib/docs";

import { ChevronDownIcon, ListIcon } from "./Icons";
import { useActiveHeading } from "./useActiveHeading";

interface TocProps {
  items: Heading[];
}

export function Toc({ items }: TocProps) {
  const active = useActiveHeading(items);

  if (items.length === 0) {
    return null;
  }

  return (
    <aside className="doc-toc" aria-label="On this page">
      <p className="toc-title">On this page</p>
      <ul className="toc-list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`toc-link${active === item.id ? " is-active" : ""}`}
              data-level={item.level}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function TocMobile({ items }: TocProps) {
  const active = useActiveHeading(items);

  if (items.length === 0) {
    return null;
  }

  const close = (event: MouseEvent<HTMLAnchorElement>): void => {
    event.currentTarget.closest("details")?.removeAttribute("open");
  };

  return (
    <details className="doc-toc-mobile">
      <summary>
        <span className="toc-mobile-label">
          <ListIcon />
          On this page
          <span className="toc-count">{items.length}</span>
        </span>
        <ChevronDownIcon />
      </summary>
      <ul className="toc-list toc-mobile-list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`toc-link${active === item.id ? " is-active" : ""}`}
              data-level={item.level}
              aria-current={active === item.id ? "location" : undefined}
              onClick={close}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

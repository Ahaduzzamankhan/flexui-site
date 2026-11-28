"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import type { NavSection } from "@/lib/docs";

import { ChevronDownIcon, SearchIcon } from "./Icons";

interface DocsNavProps {
  nav: NavSection[];
  onNavigate?: () => void;
}

export function DocsNav({ nav, onNavigate }: DocsNavProps) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<string[]>([]);

  const term = query.trim().toLowerCase();
  const activeSection = nav.find((section) =>
    section.items.some((item) => item.href === pathname),
  )?.slug;

  const sections = nav
    .map((section) => ({
      ...section,
      items:
        term === ""
          ? section.items
          : section.items.filter((item) => item.title.toLowerCase().includes(term)),
    }))
    .filter((section) => section.items.length > 0);

  const toggle = (slug: string): void => {
    setCollapsed((current) =>
      current.includes(slug) ? current.filter((entry) => entry !== slug) : [...current, slug],
    );
  };

  return (
    <nav aria-label="Documentation" className="docs-nav">
      <div className="sidebar-filter">
        <SearchIcon />
        <input
          type="search"
          value={query}
          placeholder="Filter pages"
          aria-label="Filter documentation pages"
          onChange={(event) => setQuery(event.target.value)}
        />
        {query === "" ? null : (
          <button
            type="button"
            className="sidebar-filter-clear"
            onClick={() => setQuery("")}
            aria-label="Clear page filter"
          >
            &times;
          </button>
        )}
      </div>

      {sections.length === 0 ? (
        <p className="sidebar-empty">No pages match &ldquo;{query.trim()}&rdquo;.</p>
      ) : null}

      {sections.map((section) => {
        const expanded =
          term !== "" || !collapsed.includes(section.slug) || section.slug === activeSection;

        return (
          <div className="sidebar-section" key={section.slug}>
            <button
              type="button"
              className="sidebar-toggle"
              aria-expanded={expanded}
              aria-controls={`nav-${section.slug}`}
              onClick={() => toggle(section.slug)}
            >
              <span className="sidebar-heading">{section.title}</span>
              <ChevronDownIcon />
            </button>

            <div id={`nav-${section.slug}`} className="sidebar-group" hidden={!expanded}>
              <ul className="sidebar-list">
                {section.items.map((item) => (
                  <li className="sidebar-item" key={item.href}>
                    <Link
                      href={item.href}
                      className="sidebar-link"
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={onNavigate}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </nav>
  );
}

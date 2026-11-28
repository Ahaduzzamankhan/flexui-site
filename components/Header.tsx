"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import type { NavSection } from "@/lib/docs";
import { NAV_LINKS, site } from "@/lib/site";

import { DocsNav } from "./DocsNav";
import { CloseIcon, GithubIcon, MenuIcon, SearchIcon } from "./Icons";
import { LogoMark } from "./LogoMark";
import { SearchDialog } from "./SearchDialog";
import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  nav: NavSection[];
}

export function Header({ nav }: HeaderProps) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handle = (event: KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const isActive = (href: string): boolean =>
    href.startsWith("/docs") ? pathname.startsWith("/docs") : pathname === href;

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <span className="brand-mark" aria-hidden="true">
            <LogoMark />
          </span>
          <span className="brand-name">{site.name}</span>
          <span className="brand-version">{site.version}</span>
        </Link>

        <nav className="header-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-button search-trigger"
            onClick={() => setSearchOpen(true)}
            aria-haspopup="dialog"
          >
            <SearchIcon />
            <span className="search-trigger-label">Search</span>
            <kbd className="kbd">Ctrl K</kbd>
          </button>

          <ThemeToggle />

          <a
            className="icon-button github-link"
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="FlexUI on GitHub"
          >
            <GithubIcon />
            <span>GitHub</span>
          </a>

          <span className="header-divider" aria-hidden="true" />

          <button
            type="button"
            className="icon-button menu-button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <>
          <div className="mobile-nav-backdrop" aria-hidden="true" onClick={() => setMenuOpen(false)} />
          <div className="mobile-nav" id="mobile-nav">
            <button
              type="button"
              className="icon-button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              style={{ width: "100%", justifyContent: "flex-start", borderColor: "var(--line)", marginBottom: "1.25rem" }}
            >
              <SearchIcon />
              <span className="search-trigger-label">Search documentation</span>
              <kbd className="kbd">Ctrl K</kbd>
            </button>
            <DocsNav nav={nav} onNavigate={() => setMenuOpen(false)} />
          </div>
        </>
      ) : null}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}

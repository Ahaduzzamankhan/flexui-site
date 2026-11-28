"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

import { searchDocs, type SearchEntry, type SearchHit } from "@/lib/search";

import { SearchIcon } from "./Icons";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open || entries !== null || failed) {
      return;
    }
    let cancelled = false;
    fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/search-index.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`search index returned ${response.status}`);
        }
        return response.json() as Promise<SearchEntry[]>;
      })
      .then((data) => {
        if (!cancelled) {
          setEntries(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [open, entries, failed]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    if (open && !dialog.open) {
      setQuery("");
      setActiveIndex(0);
      dialog.showModal();
      window.setTimeout(() => inputRef.current?.focus(), 0);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const hits = useMemo<SearchHit[]>(() => {
    if (entries === null || query.trim() === "") {
      return [];
    }
    return searchDocs(entries, query);
  }, [entries, query]);

  const go = useCallback(
    (hit: SearchHit) => {
      const url = hit.anchor === null ? hit.entry.href : `${hit.entry.href}#${hit.anchor}`;
      onClose();
      router.push(url);
    },
    [onClose, router],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>): void => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (hits.length === 0 ? 0 : (current + 1) % hits.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => (hits.length === 0 ? 0 : (current - 1 + hits.length) % hits.length));
    } else if (event.key === "Enter") {
      const hit = hits[activeIndex];
      if (hit !== undefined) {
        event.preventDefault();
        go(hit);
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      aria-label="Search documentation"
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      <div className="search-form">
        <SearchIcon />
        <input
          ref={inputRef}
          className="search-input"
          type="search"
          role="combobox"
          aria-expanded={hits.length > 0}
          aria-controls="search-results"
          aria-autocomplete="list"
          aria-activedescendant={hits[activeIndex] ? `search-hit-${activeIndex}` : undefined}
          placeholder="Search documentation"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
        />
        <kbd className="kbd">Esc</kbd>
      </div>

      {query.trim() === "" ? (
        <p className="search-empty">
          {entries === null && !failed
            ? "Loading the index…"
            : "Search page titles, headings and content."}
        </p>
      ) : hits.length === 0 ? (
        <p className="search-empty">
          {failed
            ? "The search index could not be loaded. Run npm run search, then reload."
            : `No matches for “${query.trim()}”.`}
        </p>
      ) : (
        <ul className="search-results" id="search-results" role="listbox" aria-label="Search results">
          {hits.map((hit, index) => (
            <li key={`${hit.entry.href}-${hit.anchor ?? "page"}`}>
              <div
                id={`search-hit-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                className="search-result"
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => go(hit)}
              >
                <div className="search-result-title">
                  <span>{hit.entry.title}</span>
                  <span className="search-result-section">
                    {hit.anchor === null ? hit.entry.sectionTitle : hit.anchor.replace(/-/g, " ")}
                  </span>
                </div>
                <p className="search-result-context">
                  {hit.entry.description === "" ? hit.snippet : `${hit.entry.description} — ${hit.snippet}`}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="search-footer">
        <span>
          <kbd className="kbd">↑</kbd>
          <kbd className="kbd">↓</kbd> navigate
        </span>
        <span>
          <kbd className="kbd">↵</kbd> open
        </span>
        <span>
          <kbd className="kbd">esc</kbd> close
        </span>
        <span style={{ marginInlineStart: "auto" }}>
          {entries === null ? "index" : `${entries.length} pages`}
        </span>
      </div>
    </dialog>
  );
}

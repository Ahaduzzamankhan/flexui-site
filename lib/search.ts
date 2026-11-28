export interface SearchEntry {
  title: string;
  description: string;
  section: string;
  sectionTitle: string;
  href: string;
  headings: Array<{ id: string; text: string; level: number }>;
  body: string;
}

export interface SearchHit {
  entry: SearchEntry;
  anchor: string | null;
  snippet: string;
}

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 0);
}

function occurrenceCount(haystack: string, needle: string): number {
  if (needle === "") {
    return 0;
  }
  let count = 0;
  let position = haystack.indexOf(needle);
  while (position !== -1 && count < 4) {
    count += 1;
    position = haystack.indexOf(needle, position + needle.length);
  }
  return count;
}

function snippetFor(entry: SearchEntry, tokens: string[]): string {
  const body = entry.body;
  const lower = body.toLowerCase();
  let position = -1;
  for (const token of tokens) {
    const found = lower.indexOf(token);
    if (found !== -1 && (position === -1 || found < position)) {
      position = found;
    }
  }
  if (position === -1) {
    return entry.description;
  }
  const start = Math.max(0, position - 50);
  const end = Math.min(body.length, position + 110);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < body.length ? "…" : "";
  return `${prefix}${body.slice(start, end).trim()}${suffix}`;
}

/**
 * Ranks documentation pages against a query.
 *
 * Title and heading matches outrank body matches, and every page that matches
 * all tokens scores higher than a page that only matches one. The index is
 * small (one entry per page), so a linear scan stays well below a frame.
 */
export function searchDocs(entries: SearchEntry[], query: string, limit = 12): SearchHit[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) {
    return [];
  }

  const scored: Array<{ hit: SearchHit; score: number }> = [];

  for (const entry of entries) {
    const title = entry.title.toLowerCase();
    const description = entry.description.toLowerCase();
    const body = entry.body.toLowerCase();
    let score = 0;
    let matchedTokens = 0;
    let anchor: string | null = null;

    for (const token of tokens) {
      let tokenScore = 0;
      if (title.includes(token)) {
        tokenScore += 14;
        if (title === token) {
          tokenScore += 20;
        }
      }
      if (description.includes(token)) {
        tokenScore += 5;
      }
      const heading = entry.headings.find((item) => item.text.toLowerCase().includes(token));
      if (heading !== undefined) {
        tokenScore += 8;
        if (anchor === null) {
          anchor = heading.id;
        }
      }
      tokenScore += Math.min(occurrenceCount(body, token), 4);
      if (tokenScore > 0) {
        matchedTokens += 1;
        score += tokenScore;
      }
    }

    if (matchedTokens === 0) {
      continue;
    }

    if (matchedTokens === tokens.length) {
      score += 10;
    }
    if (title.includes(query.toLowerCase())) {
      score += 25;
    }

    scored.push({
      score,
      hit: { entry, anchor, snippet: snippetFor(entry, tokens) },
    });
  }

  scored.sort((a, b) => b.score - a.score || a.hit.entry.title.localeCompare(b.hit.entry.title));
  return scored.slice(0, limit).map((item) => item.hit);
}

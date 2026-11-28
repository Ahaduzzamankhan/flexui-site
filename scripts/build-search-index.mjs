#!/usr/bin/env node
/**
 * Builds public/search-index.json from the MDX documentation.
 *
 * The index is generated before `next dev` and `next build` so the browser
 * fetches a static file and no search server is required. Each entry carries the
 * page title, description, section and body text; headings are indexed
 * separately so results can link to the matching anchor.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import GithubSlugger from "github-slugger";
import matter from "gray-matter";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "content");
const outFile = path.join(root, "public", "search-index.json");

const sections = JSON.parse(fs.readFileSync(path.join(contentDir, "sections.json"), "utf8"));

function plainText(value) {
  return value
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/\*([^*]*)\*/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parsePage(source) {
  const headings = [];
  const bodyLines = [];
  const slugger = new GithubSlugger();
  let fence = null;
  let inFrontmatter = false;

  for (const line of source.split(/\r?\n/)) {
    if (line.trim() === "---") {
      inFrontmatter = !inFrontmatter;
      continue;
    }
    if (inFrontmatter) continue;

    const fenceMatch = line.match(/^\s*(```+|~~~+)/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (fence === null) fence = marker;
      else if (fence === marker) fence = null;
      bodyLines.push(line.replace(/^\s*(```+|~~~+).*$/, ""));
      continue;
    }

    if (fence === null) {
      const heading = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
      if (heading) {
        const text = plainText(heading[2]);
        headings.push({ id: slugger.slug(text), text, level: heading[1].length });
      }
    }
    bodyLines.push(line);
  }

  const body = bodyLines
    .join(" ")
    .replace(/[|>#*_`{}[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return { headings, body };
}

const entries = [];
for (const section of sections) {
  const dir = path.join(contentDir, section.slug);
  if (!fs.existsSync(dir)) continue;

  const files = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".mdx") || name.endsWith(".md"))
    .map((name) => {
      const raw = fs.readFileSync(path.join(dir, name), "utf8");
      const { data, content } = matter(raw);
      return {
        name,
        data,
        content,
        order: typeof data.order === "number" ? data.order : Number.MAX_SAFE_INTEGER,
      };
    })
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));

  for (const file of files) {
    const slug = file.name.replace(/\.mdx?$/, "").replace(/^\d+[-_]/, "");
    const { headings, body } = parsePage(file.content);
    entries.push({
      title: typeof file.data.title === "string" ? file.data.title : slug,
      description: typeof file.data.description === "string" ? file.data.description : "",
      section: section.slug,
      sectionTitle: section.title,
      href: `/docs/${section.slug}/${slug}`,
      headings,
      body,
    });
  }
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(entries));
console.log(`search index: ${entries.length} pages -> ${path.relative(root, outFile)}`);

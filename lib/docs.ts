import fs from "node:fs";
import path from "node:path";

import GithubSlugger from "github-slugger";
import matter from "gray-matter";

import sectionsConfig from "@/content/sections.json";

export interface Section {
  slug: string;
  title: string;
}

export interface DocFrontmatter {
  title: string;
  description: string;
  order?: number;
}

export interface Heading {
  id: string;
  text: string;
  level: number;
}

export interface DocMeta extends DocFrontmatter {
  section: string;
  sectionTitle: string;
  slug: string;
  href: string;
  order: number;
}

export interface Doc extends DocMeta {
  body: string;
  headings: Heading[];
}

export interface NavSection {
  slug: string;
  title: string;
  items: Array<Pick<DocMeta, "title" | "slug" | "href" | "section">>;
}

export const SECTIONS = sectionsConfig as Section[];
export const CONTENT_DIR = path.join(process.cwd(), "content");

const DATE_PREFIX = /^\d+[-_]/;

export function stripDatePrefix(value: string): string {
  return value.replace(DATE_PREFIX, "");
}

/** Removes inline Markdown so heading text can be used in the TOC and search. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/\*([^*]*)\*/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Extracts h2/h3 headings from MDX, skipping fenced code blocks. */
export function extractHeadings(source: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let fence: string | null = null;

  for (const line of source.split(/\r?\n/)) {
    const fenceMatch = line.match(/^\s*(```+|~~~+)/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (fence === null) {
        fence = marker;
      } else if (fence === marker) {
        fence = null;
      }
      continue;
    }
    if (fence !== null) {
      continue;
    }
    const heading = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
    if (!heading) {
      continue;
    }
    const text = plainText(heading[2]);
    if (text === "") {
      continue;
    }
    headings.push({ id: slugger.slug(text), text, level: heading[1].length });
  }

  return headings;
}

function isMdxFile(name: string): boolean {
  return name.endsWith(".mdx") || name.endsWith(".md");
}

function readSection(section: Section): DocMeta[] {
  const dir = path.join(CONTENT_DIR, section.slug);
  if (!fs.existsSync(dir)) {
    return [];
  }

  const docs: DocMeta[] = [];
  for (const entry of fs.readdirSync(dir)) {
    if (!isMdxFile(entry)) {
      continue;
    }
    const file = path.join(dir, entry);
    const raw = fs.readFileSync(file, "utf8");
    const { data } = matter(raw);
    const slug = stripDatePrefix(entry.replace(/\.mdx?$/, ""));
    const title = typeof data.title === "string" ? data.title : slug;
    const description = typeof data.description === "string" ? data.description : "";
    const order = typeof data.order === "number" ? data.order : Number.MAX_SAFE_INTEGER;
    docs.push({
      section: section.slug,
      sectionTitle: section.title,
      slug,
      href: `/docs/${section.slug}/${slug}`,
      title,
      description,
      order,
    });
  }

  docs.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  return docs;
}

export function getAllDocs(): DocMeta[] {
  return SECTIONS.flatMap(readSection);
}

export function getNav(): NavSection[] {
  return SECTIONS.map((section) => ({
    slug: section.slug,
    title: section.title,
    items: readSection(section).map(({ title, slug, href, section: sectionSlug }) => ({
      title,
      slug,
      href,
      section: sectionSlug,
    })),
  }));
}

export function getDocSlugs(): Array<{ section: string; slug: string }> {
  return getAllDocs().map(({ section, slug }) => ({ section, slug }));
}

export function getDoc(section: string, slug: string): Doc | null {
  const dir = path.join(CONTENT_DIR, section);
  const candidates = [path.join(dir, `${slug}.mdx`), path.join(dir, `${slug}.md`)];
  const file = candidates.find((candidate) => fs.existsSync(candidate));
  if (file === undefined) {
    return null;
  }

  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const meta = getAllDocs().find((doc) => doc.section === section && doc.slug === slug);
  if (meta === undefined) {
    return null;
  }

  return {
    ...meta,
    title: typeof data.title === "string" ? data.title : meta.title,
    description: typeof data.description === "string" ? data.description : meta.description,
    body: content,
    headings: extractHeadings(content),
  };
}

export interface Adjacent {
  previous: DocMeta | null;
  next: DocMeta | null;
}

export function getAdjacent(doc: DocMeta): Adjacent {
  const docs = getAllDocs();
  const index = docs.findIndex((entry) => entry.section === doc.section && entry.slug === doc.slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? docs[index - 1] : null,
    next: index < docs.length - 1 ? docs[index + 1] : null,
  };
}

/** Breadcrumb trail for a documentation page. */
export function getTrail(doc: DocMeta): Array<{ label: string; href: string }> {
  return [
    { label: "Docs", href: "/docs/introduction/overview" },
    { label: doc.sectionTitle, href: `/docs/${doc.section}/${doc.slug}` },
    { label: doc.title, href: doc.href },
  ];
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DocsNav } from "@/components/DocsNav";
import { ClockIcon } from "@/components/Icons";
import { Pager } from "@/components/Pager";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Toc, TocMobile } from "@/components/Toc";
import { getAdjacent, getDoc, getDocSlugs, getNav, getTrail } from "@/lib/docs";
import { mdxComponents } from "@/mdx-components";

interface DocParams {
  section: string;
  slug: string;
}

export const dynamicParams = false;

export function generateStaticParams(): DocParams[] {
  return getDocSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<DocParams>;
}): Promise<Metadata> {
  const { section, slug } = await params;
  const doc = getDoc(section, slug);
  if (doc === null) {
    return {};
  }
  return { title: doc.title, description: doc.description };
}

export default async function DocPage({ params }: { params: Promise<DocParams> }) {
  const { section, slug } = await params;
  const doc = getDoc(section, slug);
  if (doc === null) {
    notFound();
  }

  const { content } = await compileMDX({
    source: doc.body,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: "append",
              properties: {
                className: ["heading-anchor"],
                ariaHidden: true,
                tabIndex: -1,
              },
            },
          ],
          [
            rehypePrettyCode,
            {
              theme: { light: "github-light", dark: "github-dark" },
              keepBackground: false,
            },
          ],
        ],
      },
    },
  });

  const { previous, next } = getAdjacent(doc);
  const proseText = doc.body.replace(/```[\s\S]*?```/g, " ").replace(/<[^>]+>/g, " ");
  const words = proseText.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));

  return (
    <div className="doc-shell">
      <div className="doc-grid">
        <aside className="doc-sidebar">
          <DocsNav nav={getNav()} />
        </aside>

        <main className="doc-main">
          <ReadingProgress />

          <header className="doc-header">
            <Breadcrumbs trail={getTrail(doc)} />
            <span className="doc-chip">{doc.sectionTitle}</span>
            <h1 className="doc-title">{doc.title}</h1>
            {doc.description === "" ? null : <p className="doc-lede">{doc.description}</p>}
            <div className="doc-meta">
              <span>
                <ClockIcon />
                {minutes} min read
              </span>
              <span className="doc-meta-dot" aria-hidden="true" />
              <span>{doc.headings.length} sections</span>
            </div>
          </header>

          <TocMobile items={doc.headings} />
          <div className="prose">{content}</div>
          <Pager previous={previous} next={next} />
        </main>

        <Toc items={doc.headings} />
      </div>
    </div>
  );
}

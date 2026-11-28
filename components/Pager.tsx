import Link from "next/link";

import type { DocMeta } from "@/lib/docs";

import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";

interface PagerProps {
  previous: DocMeta | null;
  next: DocMeta | null;
}

export function Pager({ previous, next }: PagerProps) {
  if (previous === null && next === null) {
    return null;
  }

  return (
    <nav className="doc-pager" aria-label="Documentation pages">
      {previous !== null ? (
        <Link href={previous.href} className="pager-link is-previous" rel="prev">
          <span className="pager-label">
            <ArrowLeftIcon /> Previous
          </span>
          <span className="pager-title">{previous.title}</span>
        </Link>
      ) : null}
      {next !== null ? (
        <Link href={next.href} className="pager-link is-next" rel="next">
          <span className="pager-label">
            Next <ArrowRightIcon />
          </span>
          <span className="pager-title">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}

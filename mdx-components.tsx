import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { Callout } from "@/components/Callout";

type AnchorProps = ComponentPropsWithoutRef<"a">;
type TableProps = ComponentPropsWithoutRef<"table">;

function MdxLink({ href = "", children, ...rest }: AnchorProps) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" {...rest}>
      {children}
    </a>
  );
}

function MdxTable({ children, ...rest }: TableProps) {
  return (
    <div className="table-scroll">
      <table {...rest}>{children}</table>
    </div>
  );
}

/** Components available to every MDX file without an import. */
export const mdxComponents = {
  a: MdxLink,
  table: MdxTable,
  Callout,
};

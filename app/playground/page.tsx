import type { Metadata } from "next";
import Link from "next/link";

import { Playground } from "@/components/Playground";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Adjust FlexUI theme tokens and see a component tree rendered with the published 2.0.1 stylesheet.",
};

export default function PlaygroundPage() {
  return (
    <main>
      <header className="page-header playground-header">
        <div className="page-header-inner">
          <p className="mkt-eyebrow">Playground</p>
          <h1 className="page-title pg-title">Change the tokens. Watch the page answer.</h1>
          <p className="page-lede">
            The preview below uses the same compiled stylesheet as the rest of this site. Edit the
            markup directly, switch the accent and the preview mode, and the component tree updates
            as you type.
          </p>
        </div>
      </header>

      <div className="pg-body">
        <Playground />
        <p className="pg-links">
          Read how tokens resolve in the{" "}
          <Link href="/docs/core/theme">theme documentation</Link>, or see more components on the{" "}
          <Link href="/showcase">showcase page</Link>.
        </p>
      </div>
    </main>
  );
}

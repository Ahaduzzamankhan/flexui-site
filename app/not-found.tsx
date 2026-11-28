import Link from "next/link";

export default function NotFound() {
  return (
    <main className="doc-shell" style={{ paddingBlock: "5rem" }}>
      <p className="home-heading">404</p>
      <h1 className="doc-title" style={{ marginTop: "0.75rem" }}>
        This page does not exist.
      </h1>
      <p className="doc-lede">
        The link may be outdated, or the page may have moved within the documentation.
      </p>
      <div className="hero-actions">
        <Link href="/docs/introduction/overview" className="button button-primary">
          Open the documentation
        </Link>
        <Link href="/" className="button">
          Home
        </Link>
      </div>
    </main>
  );
}

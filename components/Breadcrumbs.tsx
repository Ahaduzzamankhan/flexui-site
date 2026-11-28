import Link from "next/link";

interface BreadcrumbsProps {
  trail: Array<{ label: string; href: string }>;
}

export function Breadcrumbs({ trail }: BreadcrumbsProps) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {trail.map((item, index) => {
        const isLast = index === trail.length - 1;
        return (
          <span key={`${item.href}-${item.label}`} style={{ display: "contents" }}>
            {index > 0 ? (
              <span className="breadcrumbs-sep" aria-hidden="true">
                /
              </span>
            ) : null}
            {isLast ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <Link href={item.href}>{item.label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

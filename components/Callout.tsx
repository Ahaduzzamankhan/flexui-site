import type { ReactNode } from "react";

export type CalloutTone = "note" | "warning" | "limitation" | "success";

const DEFAULT_TITLES: Record<CalloutTone, string> = {
  note: "Note",
  warning: "Warning",
  limitation: "Limitation",
  success: "Result",
};

interface CalloutProps {
  tone?: CalloutTone;
  title?: string;
  children: ReactNode;
}

/** Inline note block for MDX. */
export function Callout({ tone = "note", title, children }: CalloutProps) {
  return (
    <div className="callout" data-tone={tone}>
      <span className="callout-title">{title ?? DEFAULT_TITLES[tone]}</span>
      {children}
    </div>
  );
}

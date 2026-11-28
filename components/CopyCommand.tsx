"use client";

import { useRef, useState } from "react";

import { CheckIcon, CopyIcon } from "./Icons";

export function CopyCommand({
  text,
  label = "Copy",
  className = "copy-command",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(0);

  const copy = (): void => {
    navigator.clipboard
      .writeText(text)
      .then(() => setState("copied"))
      .catch(() => setState("failed"))
      .finally(() => {
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setState("idle"), 1600);
      });
  };

  return (
    <button
      type="button"
      className={className}
      onClick={copy}
      aria-label={state === "copied" ? "Copied" : label}
      data-state={state}
    >
      {state === "copied" ? <CheckIcon /> : <CopyIcon />}
    </button>
  );
}

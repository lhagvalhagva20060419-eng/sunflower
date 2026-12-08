"use client";

import type { ReactNode } from "react";
import { useMissionStore } from "@/store/useMissionStore";

export function NextAction({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const next = useMissionStore((state) => state.next);
  return (
    <button
      type="button"
      className={`button button-primary ${className}`}
      onClick={next}
    >
      {children}
    </button>
  );
}

export function ChapterHeading({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className="chapter-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h1 id="scene-title" tabIndex={-1}>
        {children}
      </h1>
    </div>
  );
}

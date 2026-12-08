"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import type { DownloadKind } from "@/utils/downloads";

export function DownloadButton({
  kind,
  onSaved,
}: {
  kind: DownloadKind;
  onSaved?: () => void;
}) {
  const [state, setState] = useState<"idle" | "saving" | "error">("idle");
  const label =
    kind === "voucher" ? "Ваучер хадгалах (PNG)" : "Мэндчилгээг хадгалах (PNG)";
  async function save() {
    setState("saving");
    try {
      const { downloadPng } = await import("@/utils/downloads");
      await downloadPng(kind);
      onSaved?.();
      setState("idle");
    } catch {
      setState("error");
    }
  }
  return (
    <div className="download-control">
      <button
        type="button"
        className="button button-secondary"
        onClick={() => void save()}
        disabled={state === "saving"}
      >
        <Download size={17} aria-hidden="true" />
        {state === "saving" ? "Зургийг бэлдэж байна…" : label}
      </button>
      {state === "error" && (
        <p role="alert" className="input-error">
          Зургийг хадгалж чадсангүй. Дахин оролдоорой.
        </p>
      )}
    </div>
  );
}

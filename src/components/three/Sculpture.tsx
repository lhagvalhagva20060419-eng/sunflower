"use client";

import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { useMotionSettings } from "@/hooks/useMotionSettings";
import { useMissionStore } from "@/store/useMissionStore";
import type { ModelKind } from "./models";
import type { ThreeStageProps } from "./ThreeStage";

export function Sculpture({
  kind,
  value,
  rotation = 0,
  children,
}: {
  kind: ModelKind;
  value: number;
  rotation?: number;
  children: ReactNode;
}) {
  const quality = useMissionStore((state) => state.settings.graphics);
  const { paused, reduced } = useMotionSettings();
  const [Renderer, setRenderer] = useState<ComponentType<ThreeStageProps>>();

  useEffect(() => {
    if (quality === "low" || Renderer) return;
    let active = true;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        void import("./ThreeStage").then(
          ({ default: renderStage }) => {
            if (active) setRenderer(() => renderStage);
          },
          () => undefined,
        );
      });
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, [quality, Renderer]);

  return (
    <>
      {quality !== "low" && Renderer && (
        <Renderer
          kind={kind}
          quality={quality}
          paused={paused}
          reduced={reduced}
          value={value}
          rotation={rotation}
        />
      )}
      <div className="sculpture-fallback" data-fallback={kind}>
        {children}
      </div>
    </>
  );
}

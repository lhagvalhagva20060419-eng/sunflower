"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { scenes, sceneIndex } from "@/data/scenes";
import { useMissionStore } from "@/store/useMissionStore";

export function SceneNavigation() {
  const { scene, interactions, completed } = useMissionStore(
    (state) => state.progress,
  );
  const next = useMissionStore((state) => state.next);
  const previous = useMissionStore((state) => state.previous);
  const index = sceneIndex(scene);
  const max = scenes.length;
  const finished = completed.includes("final");
  const canAdvance =
    scene !== "final" &&
    (scene !== "intro" || interactions.includes("intro-verified"));

  return (
    <nav className="scene-nav" aria-label="Аяллын хэсгүүд">
      <div className="scene-nav-status">
        <p>
          <strong>{String(index + 1).padStart(2, "0")}</strong>
          <span> / {String(max).padStart(2, "0")}</span>
        </p>
        <div className="scene-nav-divider" />
        <span className="scene-nav-title">{scenes[index].title}</span>
      </div>
      <div
        className="scene-rail"
        role="progressbar"
        aria-label="Аяллын явц"
        aria-valuenow={index + 1}
        aria-valuemin={1}
        aria-valuemax={max}
        aria-valuetext={`${index + 1} / ${max} · ${scenes[index].title}`}
      >
        {scenes.map(({ id }, step) => (
          <span
            key={id}
            data-current={step === index}
            data-passed={finished || completed.includes(id)}
          />
        ))}
      </div>
      <div className="scene-nav-controls">
        <button
          type="button"
          className="icon-button"
          title="Өмнөх хэсэг"
          aria-label="Өмнөх хэсэг"
          disabled={index === 0}
          onClick={previous}
        >
          <ChevronLeft size={21} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="icon-button"
          title="Дараах хэсэг"
          aria-label="Дараах хэсэг"
          disabled={!canAdvance}
          onClick={next}
        >
          <ChevronRight size={21} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}

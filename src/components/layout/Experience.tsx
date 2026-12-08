"use client";

import {
  Component,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import { sceneDefinitions, type SceneId } from "@/data/scenes";
import { useMotionSettings } from "@/hooks/useMotionSettings";
import {
  connectProgressStorage,
  useMissionStore,
} from "@/store/useMissionStore";
import { audio, type AudioCue } from "@/utils/audio";
import { BrandMark } from "../art/BrandMark";
import { IntroScene } from "../scenes/IntroScene";
import { SceneNavigation } from "./SceneNavigation";
import { TopBar } from "./TopBar";

const loadScene = {
  semester: () => import("../scenes/SemesterScene"),
  network: () => import("../scenes/NetworkScene"),
  career: () => import("../scenes/CareerScene"),
  level: () => import("../scenes/LevelUpScene"),
  sunflower: () => import("../scenes/SunflowerScene"),
  cafe: () => import("../scenes/CafeScene"),
  wish: () => import("../scenes/WishScene"),
  gift: () => import("../scenes/GiftScene"),
  final: () => import("../scenes/FinalScene"),
} satisfies Record<
  Exclude<SceneId, "intro">,
  () => Promise<{ default: ComponentType }>
>;

type SceneResult = { scene: SceneId; content: ComponentType | null };
type Navigation = { previous: () => void; next: () => void };

const arrivalCues: Partial<Record<SceneId, AudioCue>> = {
  semester: "achievement",
  level: "level",
  cafe: "cafe",
  final: "finale",
};

function SceneEntrance({
  children,
  focus,
}: {
  children: ReactNode;
  focus: boolean;
}) {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!focus) return;
    section.current
      ?.querySelector<HTMLElement>("#scene-title")
      ?.focus({ preventScroll: true });
  }, [focus]);

  return (
    <section
      ref={section}
      className="scene-enter"
      aria-labelledby="scene-title"
    >
      {children}
    </section>
  );
}

function LoadingScene() {
  return (
    <div className="scene-loader" role="status">
      <BrandMark size={68} />
      <span>Хэсгийг ачаалж байна…</span>
    </div>
  );
}

function SceneError({ previous, next }: Navigation) {
  return (
    <div className="scene-loader" role="alert">
      <BrandMark size={68} />
      <p>Энэ хэсгийг нээхэд алдаа гарлаа.</p>
      <div className="action-row">
        <button
          type="button"
          className="button button-secondary"
          onClick={() => window.location.reload()}
        >
          Дахин ачаалах
        </button>
        <button
          type="button"
          className="button button-secondary"
          onClick={previous}
        >
          Өмнөх хэсэг
        </button>
        <button type="button" className="button button-primary" onClick={next}>
          Үргэлжлүүлэх
        </button>
      </div>
    </div>
  );
}

class SceneBoundary extends Component<
  Navigation & { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? (
      <SceneError previous={this.props.previous} next={this.props.next} />
    ) : (
      this.props.children
    );
  }
}

export function Experience() {
  const scene = useMissionStore((state) => state.progress.scene);
  const revision = useMissionStore((state) => state.revision);
  const settings = useMissionStore((state) => state.settings);
  const previous = useMissionStore((state) => state.previous);
  const next = useMissionStore((state) => state.next);
  const { reduced, paused, hidden } = useMotionSettings();
  const [loaded, setLoaded] = useState<SceneResult>();
  const result = loaded?.scene === scene ? loaded : undefined;
  const CurrentScene = scene === "intro" ? IntroScene : result?.content;

  useEffect(() => {
    if (scene === "intro") return;
    let active = true;
    void loadScene[scene]().then(
      ({ default: content }) => {
        if (active) setLoaded({ scene, content });
      },
      () => {
        if (active) setLoaded({ scene, content: null });
      },
    );
    return () => {
      active = false;
    };
  }, [scene]);

  useEffect(connectProgressStorage, []);
  useEffect(() => () => audio.dispose(), []);

  useEffect(() => {
    audio.update(scene, settings, hidden);
  }, [scene, settings, hidden]);

  useEffect(() => {
    const arm = () => {
      const { music, effects } = useMissionStore.getState().settings;
      if (music || effects) audio.arm();
    };
    window.addEventListener("pointerdown", arm);
    window.addEventListener("keydown", arm);
    return () => {
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
    };
  }, []);

  useEffect(() => {
    const cue = arrivalCues[scene];
    if (cue) audio.play(cue);
  }, [scene]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [scene, revision]);

  useEffect(() => {
    function navigate(event: KeyboardEvent) {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey ||
        event.defaultPrevented ||
        document.querySelector("dialog[open]")
      )
        return;
      if (
        event.target instanceof Element &&
        event.target.closest(
          "input, textarea, select, [contenteditable], [role='slider']",
        )
      )
        return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      }
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [next, previous]);

  return (
    <div
      className="experience"
      data-scene={scene}
      data-tone={sceneDefinitions[scene].tone}
      data-reduced={reduced}
      data-paused={paused}
    >
      <a href="#journey-main" className="skip-link">
        Үндсэн хэсэг рүү
      </a>
      <TopBar />
      {revision > 0 && !reduced && !paused && (
        <div
          key={revision}
          className="film-cut"
          data-camera={scene === "semester" ? "push" : "dissolve"}
          aria-hidden="true"
        />
      )}
      <main
        id="journey-main"
        className={`journey-main scene-${scene}`}
        tabIndex={-1}
      >
        <SceneBoundary
          key={`${scene}-${revision}`}
          next={next}
          previous={previous}
        >
          {CurrentScene ? (
            <SceneEntrance focus={revision > 0}>
              <CurrentScene />
            </SceneEntrance>
          ) : result ? (
            <SceneError previous={previous} next={next} />
          ) : (
            <LoadingScene />
          )}
        </SceneBoundary>
      </main>
      <SceneNavigation />
    </div>
  );
}

import type { GraphicsQuality } from "@/data/personalization";
import { sceneIndex, scenes, type SceneId } from "@/data/scenes";

const interactions = [
  "intro-verified",
  "network-solved",
  "network-skipped",
  "seed",
  "planted",
  "watered",
  "bloomed",
  "latte",
  "chocolate",
  "book",
  "vase",
  "wish-launched",
  "wish-skipped",
  "gift-opened",
  "gift-skipped",
] as const;
export type Interaction = (typeof interactions)[number];
export type GrowthStage = 0 | 1 | 2 | 3;
const nextGrowth = ["planted", "watered", "bloomed"] as const;

export type Settings = {
  music: boolean;
  effects: boolean;
  volume: number;
  reducedMotion: boolean;
  graphics: GraphicsQuality;
};

export const defaultSettings: Settings = {
  music: false,
  effects: false,
  volume: 0.45,
  reducedMotion: false,
  graphics: "auto",
};

export type Progress = {
  scene: SceneId;
  completed: SceneId[];
  interactions: Interaction[];
};
export type Snapshot = { progress: Progress; settings: Settings };
export const storageKey = "operation-sunflower.v1";

export const freshProgress = (): Progress => ({
  scene: "intro",
  completed: [],
  interactions: [],
});

function add<T>(items: T[], value: T): T[] {
  return items.includes(value) ? items : [...items, value];
}

export function recordInteraction(
  progress: Progress,
  event: Interaction,
): Progress {
  let recorded = add(progress.interactions, event);
  if (event === "network-solved" || event === "network-skipped")
    recorded = add(recorded, "seed");
  return recorded === progress.interactions
    ? progress
    : { ...progress, interactions: recorded };
}

export function getGrowthStage(ids: Interaction[]): GrowthStage {
  if (ids.includes("bloomed")) return 3;
  if (ids.includes("watered")) return 2;
  return ids.includes("planted") ? 1 : 0;
}

export function grow(progress: Progress): Progress {
  const stage = getGrowthStage(progress.interactions);
  if (progress.scene !== "sunflower" || stage === 3) return progress;
  return recordInteraction(progress, nextGrowth[stage]);
}

export function advance(progress: Progress): Progress {
  if (
    progress.scene === "intro" &&
    !progress.interactions.includes("intro-verified")
  )
    return progress;
  const next = scenes[sceneIndex(progress.scene) + 1];
  if (!next) return progress;

  if (progress.scene === "network" && !progress.interactions.includes("seed")) {
    progress = recordInteraction(progress, "network-skipped");
  }
  if (
    progress.scene === "wish" &&
    !progress.interactions.includes("wish-launched")
  ) {
    progress = recordInteraction(progress, "wish-skipped");
  }
  if (
    progress.scene === "gift" &&
    !progress.interactions.includes("gift-opened")
  ) {
    progress = recordInteraction(progress, "gift-skipped");
  }
  const completed = add(progress.completed, progress.scene);
  return {
    ...progress,
    scene: next.id,
    completed: next.id === "final" ? add(completed, next.id) : completed,
  };
}

export function rewind(progress: Progress): Progress {
  const previous = scenes[sceneIndex(progress.scene) - 1];
  return previous ? { ...progress, scene: previous.id } : progress;
}

export function visit(progress: Progress, scene: SceneId): Progress {
  return scene !== progress.scene &&
    progress.completed.includes(scene) &&
    sceneIndex(scene) >= 0
    ? { ...progress, scene }
    : progress;
}

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export function parseSnapshot(raw: string | null): Snapshot {
  let root: Record<string, unknown> = {};
  try {
    root = raw ? object(JSON.parse(raw)) : {};
  } catch {
    // A stale or damaged record starts a fresh visit.
  }
  const stored = object(root.progress);
  const savedInteractions = Array.isArray(stored.interactions)
    ? stored.interactions
    : [];
  const allowed = interactions.filter((id) => savedInteractions.includes(id));
  const storedScenes = Array.isArray(stored.completed) ? stored.completed : [];
  const verified = allowed.includes("intro-verified");
  const completed = verified
    ? scenes.map(({ id }) => id).filter((id) => storedScenes.includes(id))
    : [];
  const last = scenes.find(({ id }) => id === stored.scene)?.id ?? "intro";
  const canResume =
    verified &&
    (completed.includes(last) ||
      sceneIndex(last) === 0 ||
      completed.includes(scenes[sceneIndex(last) - 1]?.id));
  const settings = object(root.settings);
  const boolean = (key: keyof Settings, fallback: boolean) =>
    typeof settings[key] === "boolean" ? settings[key] : fallback;

  return {
    progress: {
      scene: canResume ? last : "intro",
      completed,
      interactions: verified ? allowed : [],
    },
    settings: {
      music: boolean("music", defaultSettings.music),
      effects: boolean("effects", defaultSettings.effects),
      volume:
        typeof settings.volume === "number" && Number.isFinite(settings.volume)
          ? Math.max(0, Math.min(1, settings.volume))
          : defaultSettings.volume,
      reducedMotion: boolean("reducedMotion", defaultSettings.reducedMotion),
      graphics:
        settings.graphics === "low" || settings.graphics === "high"
          ? settings.graphics
          : "auto",
    },
  };
}

export function serializeSnapshot({ progress, settings }: Snapshot) {
  return JSON.stringify({ progress, settings });
}

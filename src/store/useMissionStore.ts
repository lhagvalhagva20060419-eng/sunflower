"use client";

import { create } from "zustand";
import type { SceneId } from "@/data/scenes";
import {
  advance,
  defaultSettings,
  freshProgress,
  grow,
  parseSnapshot,
  recordInteraction,
  rewind,
  serializeSnapshot,
  storageKey,
  visit,
  type Interaction,
  type Settings,
  type Snapshot,
} from "./missionState";

type Mission = Snapshot & {
  paused: boolean;
  countdownVisible: boolean;
  revision: number;
  hydrate: (snapshot: Snapshot) => void;
  next: () => void;
  previous: () => void;
  jump: (scene: SceneId) => void;
  record: (event: Interaction) => void;
  growFlower: () => void;
  restart: () => void;
  updateSettings: (change: Partial<Settings>) => void;
  togglePause: () => void;
  setCountdownVisible: (visible: boolean) => void;
};

function navigate(state: Mission, progress: Snapshot["progress"]) {
  return progress === state.progress
    ? state
    : { progress, revision: state.revision + 1 };
}

export const useMissionStore = create<Mission>()((set) => ({
  progress: freshProgress(),
  settings: defaultSettings,
  paused: false,
  countdownVisible: true,
  revision: 0,
  hydrate: (snapshot) => set(snapshot),
  next: () => set((state) => navigate(state, advance(state.progress))),
  previous: () => set((state) => navigate(state, rewind(state.progress))),
  jump: (scene) =>
    set((state) => navigate(state, visit(state.progress, scene))),
  record: (event) =>
    set(({ progress }) => ({ progress: recordInteraction(progress, event) })),
  growFlower: () => set(({ progress }) => ({ progress: grow(progress) })),
  restart: () =>
    set(({ revision }) => ({
      progress: freshProgress(),
      paused: false,
      revision: revision + 1,
    })),
  updateSettings: (change) =>
    set(({ settings }) => ({ settings: { ...settings, ...change } })),
  togglePause: () => set(({ paused }) => ({ paused: !paused })),
  setCountdownVisible: (countdownVisible) => set({ countdownVisible }),
}));

export function connectProgressStorage() {
  try {
    const storage = window.localStorage;
    const raw = storage.getItem(storageKey);
    const snapshot = parseSnapshot(raw);

    function save(value: string) {
      try {
        storage.setItem(storageKey, value);
      } catch {
        // The journey also runs with storage disabled.
      }
    }

    useMissionStore.getState().hydrate(snapshot);
    const clean = serializeSnapshot(snapshot);
    if (raw !== null && raw !== clean) save(clean);

    return useMissionStore.subscribe((next, previous) => {
      if (
        next.settings === previous.settings &&
        next.progress === previous.progress
      )
        return;
      save(serializeSnapshot(next));
    });
  } catch {
    return undefined;
  }
}

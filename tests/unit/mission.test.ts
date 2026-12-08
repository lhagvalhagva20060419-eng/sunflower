import { beforeEach, describe, expect, it, vi } from "vitest";
import { gift } from "@/data/personalization";
import {
  isCompleteRoute,
  isValidPrefix,
  networkRoute,
} from "@/data/networkTopology";
import { sceneIndex, scenes } from "@/data/scenes";
import {
  advance,
  defaultSettings,
  freshProgress,
  getGrowthStage,
  grow,
  parseSnapshot,
  recordInteraction,
  rewind,
  serializeSnapshot,
  storageKey,
  visit,
  type Progress,
} from "@/store/missionState";
import {
  connectProgressStorage,
  useMissionStore,
} from "@/store/useMissionStore";
import { countdownAt, isRecipientName, normalizeName } from "@/utils/mission";

describe("decorative name interaction", () => {
  it("normalizes case, Unicode, spacing, and punctuation", () => {
    expect(normalizeName("  Б .АНХТОГОС  ")).toBe("банхтогос");
    expect(normalizeName("Ｂ.  Ａｎｈｔｏｇｏｓ")).toBe("banhtogos");
  });

  it.each(gift.recipient.aliases)("accepts %s", (alias) =>
    expect(isRecipientName(alias)).toBe(true),
  );

  it.each(["", " ", "Бат", "Анхтогос2", "Анх", "<script>Анхтогос</script>"])(
    "rejects %j",
    (input) => {
      expect(isRecipientName(input)).toBe(false);
    },
  );
});

describe("fictional packet route", () => {
  it("accepts valid prefixes and the ordered route", () => {
    expect(isValidPrefix([])).toBe(true);
    expect(isValidPrefix(["pc", "switch"])).toBe(true);
    expect(isCompleteRoute(networkRoute)).toBe(true);
  });

  it("rejects a wrong endpoint, repeated node, and bypassed firewall", () => {
    expect(isValidPrefix(["server"])).toBe(false);
    expect(isValidPrefix(["pc", "switch", "archive"])).toBe(false);
    expect(isValidPrefix(["pc", "pc"])).toBe(false);
    expect(isCompleteRoute(["pc", "switch", "router", "server"])).toBe(false);
    expect(isCompleteRoute([...networkRoute, "archive"])).toBe(false);
  });
});

function verified() {
  return recordInteraction(freshProgress(), "intro-verified");
}

describe("journey progression", () => {
  it("waits for the decorative check and bounds navigation at the ends", () => {
    const start = freshProgress();
    expect(advance(start)).toBe(start);
    expect(rewind(start)).toBe(start);
    const second = advance(verified());
    expect(second.scene).toBe("semester");
    expect(second.completed).toEqual(["intro"]);
    expect(rewind(second).scene).toBe("intro");
    expect(visit(second, "gift")).toBe(second);
  });

  it("grants a seed on either ending of the puzzle", () => {
    const network = advance(advance(verified()));
    expect(advance(network).interactions).toContain("network-skipped");
    expect(advance(network).interactions).toContain("seed");
    const solved = recordInteraction(network, "network-solved");
    expect(advance(solved).interactions).toEqual([
      "intro-verified",
      "network-solved",
      "seed",
    ]);
  });

  it("reaches the final scene and retains visited chapters", () => {
    let progress = verified();
    for (let i = 0; i < scenes.length - 1; i++) {
      progress = advance(progress);
      expect(sceneIndex(progress.scene)).toBe(i + 1);
    }
    expect(progress.completed).toEqual(scenes.map(({ id }) => id));
    expect(progress.interactions).toContain("wish-skipped");
    expect(progress.interactions).toContain("gift-skipped");
    expect(advance(progress)).toBe(progress);
    expect(visit(progress, "network").scene).toBe("network");
    expect(rewind(progress).scene).toBe("gift");
  });

  it("grows through exactly four stages in the sunflower scene", () => {
    const first = verified();
    expect(grow(first)).toBe(first);
    let active: Progress = { ...first, scene: "sunflower" };
    for (let stage = 0; stage < 4; stage++) {
      expect(getGrowthStage(active.interactions)).toBe(stage);
      active = grow(active);
    }
    expect(active.interactions).toEqual([
      "intro-verified",
      "planted",
      "watered",
      "bloomed",
    ]);
    expect(grow(active)).toBe(active);
  });
});

describe("Ulaanbaatar countdown", () => {
  const target = Date.parse("2026-12-31T16:00:00.000Z");

  it("decomposes a pre-midnight duration in the configured timezone", () => {
    expect(Date.parse(gift.countdownAt)).toBe(target);
    expect(countdownAt(target - 90061000)).toEqual({
      elapsed: false,
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
    });
  });

  it("never reaches negative values, including the fractional final second", () => {
    expect(countdownAt(target - 1).seconds).toBe(1);
    for (const now of [target, target + 25 * 86400000]) {
      expect(countdownAt(now)).toEqual({
        elapsed: true,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      });
    }
  });
});

describe("anonymous persistence and restart", () => {
  beforeEach(() => {
    useMissionStore
      .getState()
      .hydrate({ progress: freshProgress(), settings: defaultSettings });
  });

  it("round-trips the allowed snapshot and resumes", () => {
    const progress = advance(advance(verified()));
    const settings = {
      ...defaultSettings,
      effects: true,
      graphics: "low" as const,
    };
    expect(parseSnapshot(serializeSnapshot({ progress, settings }))).toEqual({
      progress,
      settings,
    });
  });

  it("ignores damaged records and discards fields and interaction values outside the allowlist", () => {
    expect(parseSnapshot("{")).toEqual({
      progress: freshProgress(),
      settings: defaultSettings,
    });
    const corrupt = {
      progress: {
        scene: "wish",
        completed: ["intro", "unknown"],
        interactions: ["intro-verified", "text-that-should-be-discarded"],
      },
      settings: {
        music: true,
        countdown: "invalid",
        volume: 5,
        graphics: "invalid",
      },
      name: "example name",
      wish: "example wish",
    };
    expect(parseSnapshot(JSON.stringify(corrupt))).toEqual({
      progress: {
        scene: "intro",
        completed: ["intro"],
        interactions: ["intro-verified"],
      },
      settings: { ...defaultSettings, music: true, volume: 1 },
    });
  });

  it("restarts progress and animation state while maintaining preferences", () => {
    const store = useMissionStore.getState();
    store.updateSettings({ volume: 0.2, graphics: "low" });
    store.record("intro-verified");
    store.next();
    store.togglePause();
    const revision = useMissionStore.getState().revision;
    store.restart();
    expect(useMissionStore.getState()).toMatchObject({
      progress: freshProgress(),
      paused: false,
      revision: revision + 1,
      settings: { ...defaultSettings, volume: 0.2, graphics: "low" },
    });
  });

  it("writes only the snapshot to storage and tolerates unavailable storage", () => {
    const setItem = vi.fn();
    vi.stubGlobal("window", { localStorage: { getItem: () => null, setItem } });
    try {
      const dispose = connectProgressStorage();
      const store = useMissionStore.getState();
      store.togglePause();
      store.setCountdownVisible(false);
      expect(setItem).not.toHaveBeenCalled();
      store.record("intro-verified");
      expect(setItem).toHaveBeenCalledOnce();
      expect(setItem).toHaveBeenLastCalledWith(
        storageKey,
        expect.not.stringContaining("paused"),
      );
      dispose?.();

      setItem.mockClear();
      vi.stubGlobal("window", {
        localStorage: {
          getItem: () => '{"settings":{"countdown":false},"wish":"old input"}',
          setItem,
        },
      });
      const disposeMigrated = connectProgressStorage();
      expect(setItem).toHaveBeenCalledWith(
        storageKey,
        serializeSnapshot({
          progress: freshProgress(),
          settings: defaultSettings,
        }),
      );
      disposeMigrated?.();

      vi.stubGlobal("window", {
        get localStorage() {
          throw new Error("blocked");
        },
      });
      expect(connectProgressStorage).not.toThrow();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

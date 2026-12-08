import type { SceneId } from "@/data/scenes";
import type { Settings } from "@/store/missionState";

type Color = "glass" | "wood" | "gold";
type Arrangement = {
  chord: readonly [number, number, number];
  melody: readonly (number | null)[];
  step: number;
  color: Color;
};

const arrangements: Record<SceneId, Arrangement> = {
  intro: {
    chord: [38, 45, 53],
    melody: [62, null, 69, 65, null, 60, 62, null],
    step: 1.09,
    color: "glass",
  },
  semester: {
    chord: [41, 48, 57],
    melody: [65, 69, 72, null, 67, 69, 77, null],
    step: 0.86,
    color: "gold",
  },
  network: {
    chord: [43, 50, 58],
    melody: [67, 74, null, 70, 77, null, 74, 65],
    step: 0.64,
    color: "glass",
  },
  career: {
    chord: [39, 46, 53],
    melody: [67, 70, 65, null, 75, 70, 67, null],
    step: 0.79,
    color: "glass",
  },
  level: {
    chord: [38, 45, 54],
    melody: [69, 74, 78, 81, null, 76, 78, null],
    step: 0.6,
    color: "gold",
  },
  sunflower: {
    chord: [43, 50, 59],
    melody: [67, null, 74, 71, 69, null, 79, 74],
    step: 0.94,
    color: "wood",
  },
  cafe: {
    chord: [36, 43, 52],
    melody: [64, 67, null, 72, 71, 67, 64, null],
    step: 1.12,
    color: "wood",
  },
  wish: {
    chord: [40, 47, 55],
    melody: [67, null, 71, 76, null, 74, 71, null],
    step: 1.2,
    color: "wood",
  },
  gift: {
    chord: [43, 50, 59],
    melody: [67, 71, 74, null, 78, 74, 79, null],
    step: 0.86,
    color: "gold",
  },
  final: {
    chord: [38, 45, 54],
    melody: [66, 73, 69, 74, 78, null, 76, 81],
    step: 0.91,
    color: "gold",
  },
};

type Cue = {
  notes: readonly number[];
  spacing: number;
  tail: number;
  attack: number;
  shape: OscillatorType;
  strength: number;
};

const cues = {
  connect: {
    notes: [62, 69, 74],
    spacing: 0.067,
    tail: 0.56,
    attack: 0.028,
    shape: "triangle",
    strength: 0.088,
  },
  verify: {
    notes: [74, 78, 81],
    spacing: 0.052,
    tail: 0.54,
    attack: 0.013,
    shape: "sine",
    strength: 0.071,
  },
  achievement: {
    notes: [53, 60, 65, 69, 77],
    spacing: 0.105,
    tail: 0.87,
    attack: 0.04,
    shape: "triangle",
    strength: 0.123,
  },
  packet: {
    notes: [76, 81],
    spacing: 0.04,
    tail: 0.22,
    attack: 0.012,
    shape: "sine",
    strength: 0.069,
  },
  reward: {
    notes: [67, 74, 79, 83],
    spacing: 0.069,
    tail: 0.81,
    attack: 0.025,
    shape: "triangle",
    strength: 0.096,
  },
  level: {
    notes: [45, 62, 66, 69, 74, 78],
    spacing: 0.084,
    tail: 1.09,
    attack: 0.029,
    shape: "triangle",
    strength: 0.144,
  },
  bloom: {
    notes: [55, 62, 71, 74, 79],
    spacing: 0.127,
    tail: 1.24,
    attack: 0.075,
    shape: "sine",
    strength: 0.092,
  },
  cafe: {
    notes: [60, 64, 67],
    spacing: 0.11,
    tail: 0.6,
    attack: 0.05,
    shape: "sine",
    strength: 0.067,
  },
  wish: {
    notes: [64, 71, 76, 79],
    spacing: 0.15,
    tail: 1.08,
    attack: 0.073,
    shape: "sine",
    strength: 0.072,
  },
  gift: {
    notes: [55, 62, 67, 71, 79],
    spacing: 0.093,
    tail: 0.99,
    attack: 0.047,
    shape: "triangle",
    strength: 0.118,
  },
  envelope: {
    notes: [62, 66, 69, 73],
    spacing: 0.087,
    tail: 0.76,
    attack: 0.049,
    shape: "sine",
    strength: 0.08,
  },
  finale: {
    notes: [50, 57, 66, 69, 74, 78, 81],
    spacing: 0.119,
    tail: 1.36,
    attack: 0.044,
    shape: "triangle",
    strength: 0.123,
  },
} as const satisfies Record<string, Cue>;

export type AudioCue = keyof typeof cues;

const toFrequency = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

const harmonics: Record<Color, readonly [number, number, number]> = {
  glass: [2.02, 0.29, 0.09],
  wood: [2, 0.14, 0.035],
  gold: [2, 0.34, 0.16],
};

function makeTexture(context: AudioContext, arrangement: Arrangement) {
  const { color, melody, step } = arrangement;
  const sampleRate = Math.min(context.sampleRate, 16000);
  const frameCount = Math.round(sampleRate * step * melody.length);
  const buffer = context.createBuffer(2, frameCount, sampleRate);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);
  const [overtone, overtoneGain, shimmerGain] = harmonics[color];
  const length = Math.round(
    sampleRate * step * (color === "wood" ? 1.35 : 1.8),
  );
  const echoDelay = Math.round(sampleRate * 0.206);

  melody.forEach((note, index) => {
    if (note === null) return;
    const omega = (toFrequency(note) * 2 * Math.PI) / sampleRate;
    const start = Math.round(index * step * sampleRate);
    const leftPan = index % 2 === 0 ? 0.76 : 0.5;
    const rightPan = index % 2 === 0 ? 0.5 : 0.76;
    for (let i = 0; i < length; i += 1) {
      const position = i / length;
      const envelope =
        Math.min(1, position * 49, (1 - position) * 11) *
        Math.exp(-position * (color === "wood" ? 5.3 : 4.6));
      const time = omega * i;
      const sample =
        (Math.sin(time) +
          Math.sin(time * overtone) * overtoneGain +
          Math.sin(time * 3.97) * shimmerGain * (1 - position)) *
        envelope *
        (index % 3 === 0 ? 0.124 : 0.086);
      const frame = (start + i) % frameCount;
      const echo = (frame + echoDelay) % frameCount;
      left[frame] += sample * leftPan;
      right[frame] += sample * rightPan;
      left[echo] += sample * rightPan * 0.16;
      right[echo] += sample * leftPan * 0.16;
    }
  });

  if (color === "wood") {
    let seed = 779;
    let hush = 0;
    for (let i = 0; i < frameCount; i += 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      hush = hush * 0.97 + (seed / 2147483648) * 0.03;
      const fade = Math.min(1, i / 600, (frameCount - i - 1) / 600);
      const sample =
        hush * fade * (0.11 + 0.07 * Math.sin((i * 2 * Math.PI) / frameCount));
      left[i] += sample;
      right[i] += sample;
    }
  }

  return buffer;
}

type Ambient = {
  tones: OscillatorNode[];
  texture: AudioBufferSourceNode;
  gain: GainNode;
};

class Soundtrack {
  private context?: AudioContext;
  private master?: GainNode;
  private effects?: GainNode;
  private ambient?: Ambient;
  private scene?: SceneId;
  private settings?: Settings;
  private hidden = false;

  arm() {
    try {
      const Audio =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Audio) return;
      if (!this.context || this.context.state === "closed") {
        this.context = new Audio();
        this.master = this.context.createGain();
        this.effects = this.context.createGain();
        this.master.gain.value = 0;
        this.effects.gain.value = 0;
        this.effects.connect(this.master).connect(this.context.destination);
      }
      if (this.context.state === "running") this.sync();
      else
        void this.context
          .resume()
          .then(() => this.sync())
          .catch(() => undefined);
    } catch {
      // Audio is optional on browsers that block Web Audio.
    }
  }

  update(scene: SceneId, settings: Settings, hidden: boolean) {
    if (this.scene !== scene) this.fadeAmbient();
    this.scene = scene;
    this.settings = settings;
    this.hidden = hidden;
    this.sync();
  }

  play(cue: AudioCue) {
    const context = this.context;
    const effects = this.effects;
    if (
      !context ||
      context.state !== "running" ||
      !effects ||
      !this.settings?.effects ||
      this.hidden
    )
      return;

    const { notes, spacing, tail, attack, shape, strength } = cues[cue];
    const start = context.currentTime + 0.016;
    notes.forEach((midi, index) => {
      const oscillator = context.createOscillator();
      const envelope = context.createGain();
      const note = start + index * spacing;
      const frequency = toFrequency(midi);
      oscillator.type = index % 3 === 0 ? shape : "sine";
      oscillator.frequency.setValueAtTime(
        cue === "packet" ? frequency * 0.92 : frequency,
        note,
      );
      if (cue === "packet")
        oscillator.frequency.exponentialRampToValueAtTime(
          frequency,
          note + 0.065,
        );
      envelope.gain.setValueAtTime(0.0001, note);
      envelope.gain.exponentialRampToValueAtTime(
        strength / (1 + index * 0.17),
        note + attack,
      );
      envelope.gain.exponentialRampToValueAtTime(0.0001, note + tail);
      oscillator.connect(envelope).connect(effects);
      oscillator.onended = () => {
        oscillator.disconnect();
        envelope.disconnect();
      };
      oscillator.start(note);
      oscillator.stop(note + tail + 0.015);
    });
  }

  dispose() {
    this.fadeAmbient();
    if (this.context) void this.context.close().catch(() => undefined);
    this.context = undefined;
    this.master = undefined;
    this.effects = undefined;
  }

  private sync() {
    const context = this.context;
    if (
      !context ||
      context.state !== "running" ||
      !this.master ||
      !this.effects ||
      !this.settings ||
      !this.scene
    )
      return;

    this.master.gain.setTargetAtTime(
      this.hidden ? 0 : this.settings.volume,
      context.currentTime,
      0.14,
    );
    this.effects.gain.setTargetAtTime(
      this.settings.effects ? 1 : 0,
      context.currentTime,
      0.08,
    );

    if (!this.settings.music || this.hidden) {
      this.fadeAmbient();
      return;
    }
    if (this.ambient) return;

    const arrangement = arrangements[this.scene];
    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = arrangement.color === "wood" ? 1050 : 1700;
    filter.Q.value = 0.2;
    gain.gain.value = 0;
    filter.connect(gain).connect(this.master);
    gain.gain.setTargetAtTime(0.27, context.currentTime, 0.72);
    const tones = arrangement.chord.map((midi, index) => {
      const oscillator = context.createOscillator();
      const balance = context.createGain();
      oscillator.type = index === 0 ? "triangle" : "sine";
      oscillator.frequency.value = toFrequency(midi);
      oscillator.detune.value = (index - 1) * 2;
      balance.gain.value = 0.066 / (1 + index * 0.36);
      oscillator.connect(balance).connect(filter);
      oscillator.onended = () => {
        oscillator.disconnect();
        balance.disconnect();
      };
      oscillator.start();
      return oscillator;
    });
    const texture = context.createBufferSource();
    texture.buffer = makeTexture(context, arrangement);
    texture.loop = true;
    texture.connect(gain);
    texture.onended = () => {
      texture.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    texture.start();
    this.ambient = { tones, texture, gain };
  }

  private fadeAmbient() {
    if (!this.context || !this.ambient) return;
    const { tones, texture, gain } = this.ambient;
    const now = this.context.currentTime;
    const stop = now + 1.8;
    gain.gain.setTargetAtTime(0, now, 0.36);
    for (const tone of tones) tone.stop(stop);
    texture.stop(stop);
    this.ambient = undefined;
  }
}

export const audio = new Soundtrack();

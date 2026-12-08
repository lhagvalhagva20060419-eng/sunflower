"use client";

import { useEffect, useRef } from "react";
import { animationQuality } from "@/data/personalization";
import { useMotionSettings } from "@/hooks/useMotionSettings";
import { useMissionStore } from "@/store/useMissionStore";
import { seededRandom } from "@/utils/mission";

type Effect = "snow" | "gold" | "fireworks";

const bursts = [
  { x: 0.18, y: 0.29, offset: -0.77, scale: 0.214, style: "crown" },
  { x: 0.79, y: 0.24, offset: -0.33, scale: 0.234, style: "willow" },
  { x: 0.88, y: 0.49, offset: 0.95, scale: 0.126, style: "ring" },
  { x: 0.33, y: 0.18, offset: 2.4, scale: 0.143, style: "crown" },
  { x: 0.66, y: 0.32, offset: 3.84, scale: 0.165, style: "ring" },
  { x: 0.16, y: 0.45, offset: 5.1, scale: 0.153, style: "willow" },
];
const fireworkPalette = ["#d88a43", "#f7bf67", "#fff1b1"];
const cycle = 7.35;

export function Atmosphere({
  effect,
  stopped = false,
}: {
  effect: Effect;
  stopped?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const controller = useRef<(pause: boolean) => void>(null);
  const { paused, reduced } = useMotionSettings();
  const quality = useMissionStore((state) => state.settings.graphics);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d", { alpha: true });
    if (!element || !context) return;

    const rng = seededRandom(effect === "snow" ? 616 : 2046);
    const particles = Array.from({ length: 154 }, () => ({
      x: rng(),
      y: rng(),
      size: 0.45 + rng() ** 2 * 2.35,
      alpha: 0.25 + rng() * 0.6,
      speed: 0.025 + rng() * 0.09,
      phase: rng() * 7,
    }));
    const rays = Array.from({ length: 126 }, (_, i) => ({
      angle: (i / 126) * Math.PI * 2 + rng() * 0.14,
      length: 0.38 + rng() * 0.62,
      size: 0.6 + rng() * 1.55,
      phase: rng() * Math.PI * 2,
    }));
    const options = animationQuality[quality];

    let width = 1;
    let height = 1;
    let time = 0;
    let last = 0;
    let frame = 0;
    let frozen = true;

    function draw() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const ratio =
        options.particles * (width < 530 ? 0.62 : 1) * (reduced ? 0.48 : 1);
      const fallingCount = Math.min(
        particles.length,
        Math.round((effect === "gold" ? 61 : 104) * ratio),
      );

      for (let i = 0; i < fallingCount; i++) {
        const flake = particles[i];
        const gold =
          effect === "gold" || (effect === "fireworks" && i % 6 === 0);
        const drift =
          Math.sin(time * 0.54 + flake.phase) * (0.015 + flake.size * 0.006);
        const x = ((flake.x + drift + 1) % 1) * width;
        const y = ((flake.y + time * flake.speed + 1) % 1) * height;
        context.globalAlpha = flake.alpha * (gold ? 0.68 : 0.65);
        context.fillStyle = gold ? (i % 3 ? "#f5c451" : "#ffe1a1") : "#cce8f6";
        if (gold && effect === "fireworks") {
          context.save();
          context.translate(x, y);
          context.rotate(flake.phase + time * 0.53);
          context.beginPath();
          const petal = flake.size * 2.6;
          context.moveTo(-petal, 0);
          context.quadraticCurveTo(0, -petal * 0.72, petal, 0);
          context.quadraticCurveTo(0, petal * 0.62, -petal, 0);
          context.fill();
          context.restore();
        } else {
          context.beginPath();
          context.arc(x, y, flake.size, 0, 2 * Math.PI);
          context.fill();
        }
      }

      if (effect === "fireworks") {
        const limit = Math.min(rays.length, Math.round(121 * ratio));
        const step = Math.max(1, Math.round(rays.length / Math.max(1, limit)));
        for (const [index, burst] of bursts.entries()) {
          let stage = reduced
            ? 0.77 + index * 0.2
            : (time + cycle - burst.offset) % cycle;
          if (stage > cycle - 0.85) stage -= cycle;
          if (stage > 3.15 || (reduced && index > 2)) continue;
          const originX = burst.x * width;
          const originY = burst.y * height;
          if (stage < 0) {
            const launch = (stage + 0.85) / 0.85;
            const flightX = originX - Math.cos(index) * 32 * (1 - launch);
            const flightY =
              originY + (height * 0.82 - originY) * (1 - launch) ** 2;
            context.globalAlpha = launch * 0.76;
            context.strokeStyle = "#ffd59d";
            context.lineWidth = 1.1;
            context.beginPath();
            context.moveTo(flightX, flightY);
            context.lineTo(flightX - 2, flightY + 15 + launch * 12);
            context.stroke();
            continue;
          }
          const radius =
            Math.min(width, height * 2.25) *
            burst.scale *
            (1 - Math.exp(-stage * 2.25));
          const fade = Math.max(0, 1 - stage / 3.15);
          if (stage < 0.82) {
            const spread = 34 + radius * 0.52;
            const glow = context.createRadialGradient(
              originX,
              originY,
              0,
              originX,
              originY,
              spread,
            );
            glow.addColorStop(0, "#ffe1a0");
            glow.addColorStop(0.26, "#e8ac6340");
            glow.addColorStop(1, "#e8ac6300");
            context.globalAlpha = Math.max(0, 0.62 - stage * 0.74);
            context.fillStyle = glow;
            context.fillRect(
              originX - spread,
              originY - spread,
              spread * 2,
              spread * 2,
            );
          }

          for (const [tone, color] of fireworkPalette.entries()) {
            context.beginPath();
            for (let i = tone; i < rays.length; i += step * 3) {
              const ray = rays[i];
              const distance =
                burst.style === "ring"
                  ? radius *
                    (i % 2 === 0 ? 0.94 : 0.58) *
                    (0.94 + ray.length * 0.06)
                  : radius * ray.length;
              const angle = ray.angle + burst.offset;
              const side = Math.cos(angle);
              const vertical = Math.sin(angle);
              const gravity = burst.style === "willow" ? 13 : 5;
              const x = originX + side * distance;
              const y = originY + vertical * distance + stage ** 2 * gravity;
              const trail =
                (2 + distance * (burst.style === "willow" ? 0.31 : 0.17)) *
                fade;

              context.moveTo(
                x - side * trail,
                y - vertical * trail - stage * gravity * 0.7,
              );
              context.quadraticCurveTo(
                x - side * trail * 0.36,
                y - vertical * trail * 0.42 - stage * gravity * 0.63,
                x,
                y,
              );
              if (
                tone === 2 &&
                i % 4 === 0 &&
                Math.sin(stage * 9 + ray.phase) > -0.32
              ) {
                context.moveTo(x + 2, y);
                context.lineTo(x + 2 + ray.size, y - 1.1);
              }
            }
            context.lineWidth = (tone === 2 ? 1.65 : 1.05) * fade + 0.38;
            context.globalAlpha = fade ** 0.82 * (tone === 2 ? 0.98 : 0.87);
            context.strokeStyle = color;
            context.stroke();
          }
        }
      }
      context.globalAlpha = 1;
    }

    function tick(now: number) {
      if (last) time += Math.min(now - last, 50) / 1000;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function resize() {
      if (!element || !context) return;
      const rect = element.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpi = Math.min(
        window.devicePixelRatio || 1,
        width < 530 ? options.mobilePixelRatio : options.pixelRatio,
      );
      element.width = Math.ceil(width * dpi);
      element.height = Math.ceil(height * dpi);
      context.setTransform(dpi, 0, 0, dpi, 0, 0);
      draw();
    }

    controller.current = (pause) => {
      const freeze = pause || reduced;
      if (frozen === freeze) return;
      frozen = freeze;
      cancelAnimationFrame(frame);
      last = 0;
      if (!frozen) frame = requestAnimationFrame(tick);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      controller.current = null;
    };
  }, [effect, quality, reduced]);

  useEffect(
    () => controller.current?.(paused || stopped),
    [paused, stopped, effect, quality, reduced],
  );

  return <canvas className="atmosphere" ref={canvas} aria-hidden="true" />;
}

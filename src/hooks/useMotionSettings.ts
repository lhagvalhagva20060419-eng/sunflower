"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useMissionStore } from "@/store/useMissionStore";

const motionQuery = "(prefers-reduced-motion: reduce)";
const serverFalse = () => false;

function subscribeMotion(notify: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function subscribeVisibility(notify: () => void) {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
}

export function useMotionSettings() {
  const systemReduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(motionQuery).matches,
    serverFalse,
  );
  const hidden = useSyncExternalStore(
    subscribeVisibility,
    () => document.hidden,
    serverFalse,
  );
  const preference = useMissionStore((state) => state.settings.reducedMotion);
  const paused = useMissionStore((state) => state.paused);
  return {
    reduced: systemReduced || preference,
    systemReduced,
    paused: paused || hidden,
    hidden,
  };
}

export function useTimedProgress(duration: number, enabled = true) {
  const { reduced, paused } = useMotionSettings();
  const [elapsed, setElapsed] = useState(0);
  const time = useRef(0);

  if (enabled && reduced && elapsed < duration) {
    setElapsed(duration);
  }

  useEffect(() => {
    if (!enabled) return;
    if (reduced) {
      time.current = duration;
      return;
    }
    if (paused || time.current >= duration) return;
    let frame = 0;
    let previous = performance.now();
    let painted = previous;

    function animate(now: number) {
      time.current = Math.min(
        duration,
        time.current + Math.max(0, Math.min(now - previous, 80)),
      );
      if (now - painted >= 28 || time.current >= duration) {
        painted = now;
        setElapsed(time.current);
      }
      previous = now;
      if (time.current < duration) frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [duration, enabled, paused, reduced]);

  return enabled ? (reduced ? 1 : elapsed / duration) : 0;
}

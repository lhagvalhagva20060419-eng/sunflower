"use client";

import { useEffect, useState } from "react";
import { countdownAt } from "@/utils/mission";

export function useCountdown() {
  const [value, setValue] = useState<ReturnType<typeof countdownAt>>();
  useEffect(() => {
    const update = () => setValue(countdownAt(Date.now()));
    const first = window.requestAnimationFrame(update);
    const interval = window.setInterval(update, 1000);
    return () => {
      window.cancelAnimationFrame(first);
      window.clearInterval(interval);
    };
  }, []);
  return value;
}

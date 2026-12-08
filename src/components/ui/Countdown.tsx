"use client";

import { Clock3 } from "lucide-react";
import { gift } from "@/data/personalization";
import { useCountdown } from "@/hooks/useCountdown";

export function Countdown() {
  const countdown = useCountdown();
  const fields = [
    ["Өдөр", countdown?.days],
    ["Цаг", countdown?.hours],
    ["Минут", countdown?.minutes],
    ["Секунд", countdown?.seconds],
  ] as const;

  return (
    <div
      className="countdown"
      role="group"
      aria-label="Улаанбаатарын цагаар шинэ он хүртэл"
    >
      <Clock3 size={17} aria-hidden="true" />
      {countdown?.elapsed ? (
        <strong>{gift.celebrationYear} он эхэллээ!</strong>
      ) : (
        fields.map(([label, value]) => (
          <span className="countdown-unit" key={label}>
            <strong>
              {value === undefined ? "–" : String(value).padStart(2, "0")}
            </strong>
            <span>{label}</span>
          </span>
        ))
      )}
    </div>
  );
}

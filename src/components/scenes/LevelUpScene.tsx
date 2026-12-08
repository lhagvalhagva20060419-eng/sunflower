"use client";

import { ArrowDown, ArrowUp, Infinity as InfinityIcon } from "lucide-react";
import { useId } from "react";
import { gift } from "@/data/personalization";
import { useTimedProgress } from "@/hooks/useMotionSettings";
import { Atmosphere } from "../effects/Atmosphere";
import { ChapterHeading, NextAction } from "../ui/Actions";

const stats = [
  { label: "Мэдлэг", direction: "up" },
  { label: "Ур чадвар", direction: "up" },
  { label: "Өөртөө итгэх итгэл", direction: "up" },
  { label: "Аз жаргал", direction: "up" },
  { label: "Амжилт", direction: "up" },
  { label: "Стресс", direction: "down" },
  { label: "Амралт", direction: "up" },
  { label: "Caramel latte", direction: "infinite" },
] as const;

const rays = Array.from({ length: 24 }, (_, index) => index * 15);

export default function LevelUpScene() {
  const id = useId();
  const progress = useTimedProgress(2350);
  const count = Math.round(100 * (1 - (1 - progress) ** 3));
  const phase =
    progress < 0.22 ? "outgoing" : progress < 0.6 ? "surge" : "arrived";

  return (
    <div className="level-cinema">
      <div className="level-rising">
        <ChapterHeading label="SYSTEM NOTIFICATION · NEW YEAR UPDATE">
          LEVEL UP!
        </ChapterHeading>
        <p className="chapter-text">Шинэ бүлэг нээгдлээ.</p>
      </div>

      <div className="level-passage" data-year-phase={phase}>
        <Atmosphere effect="gold" />
        <div className="level-energy" aria-hidden="true" />
        <svg
          className="level-field"
          viewBox="0 0 1280 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={`${id}-halo`}>
              <stop stopColor="#f6d095" stopOpacity=".46" />
              <stop offset=".29" stopColor="#f5ae66" stopOpacity=".14" />
              <stop offset="1" stopColor="#f5ae66" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${id}-arc`} x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#60c2ec" stopOpacity="0" />
              <stop offset=".24" stopColor="#8acbe3" stopOpacity=".34" />
              <stop offset=".51" stopColor="#f9cf84" stopOpacity=".67" />
              <stop offset=".85" stopColor="#f9c36a" stopOpacity=".49" />
              <stop offset="1" stopColor="#f9c36a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse
            cx="640"
            cy="204"
            rx="609"
            ry="180"
            fill={`url(#${id}-halo)`}
          />
          <g stroke={`url(#${id}-arc)`}>
            <ellipse cx="640" cy="204" rx="516" ry="142" opacity=".82" />
            <ellipse
              cx="640"
              cy="204"
              rx="478"
              ry="127"
              strokeDasharray="2 9"
            />
            <ellipse cx="640" cy="204" rx="428" ry="116" opacity=".63" />
            <ellipse
              cx="640"
              cy="204"
              rx="389"
              ry="101"
              strokeDasharray="16 48 3 19"
            />
            <path
              d="M120 320 640 25l520 295m-1040-222 520 284 520-284"
              opacity=".42"
            />
            <path
              d="M0 123h135l82 32h99m964-32h-135l-82 32h-99M0 301h200l88-55h42m950 55h-200l-88-55h-42"
              opacity=".66"
            />
          </g>
          <g className="level-waves" stroke={`url(#${id}-arc)`}>
            <ellipse cx="640" cy="204" rx="402" ry="103" strokeWidth="2" />
            <ellipse cx="640" cy="204" rx="376" ry="91" strokeDasharray="3 8" />
            <ellipse cx="640" cy="204" rx="336" ry="80" />
          </g>
          <g stroke="#f4cd81" opacity=".65">
            {rays.map((rotation) => (
              <path
                key={rotation}
                d="M841 204h3m13 0h14m29 0h3"
                transform={`translate(640 204) scale(2.1 .65) rotate(${rotation}) translate(-640 -204)`}
              />
            ))}
          </g>
        </svg>
        <div
          className="level-years"
          role="img"
          aria-label={`${gift.previousYear} → ${gift.celebrationYear}`}
        >
          <span className="level-outgoing" aria-hidden="true">
            {gift.previousYear}
          </span>
          <strong aria-hidden="true">{gift.celebrationYear}</strong>
        </div>
      </div>

      <div className="level-wishes">
        <ul className="stats-grid" aria-label="Шинэ оны ерөөл">
          {stats.map(({ label, direction }) => {
            const Icon =
              direction === "up"
                ? ArrowUp
                : direction === "down"
                  ? ArrowDown
                  : InfinityIcon;
            return (
              <li key={label} data-direction={direction}>
                <span>{label}</span>
                <strong>
                  <Icon size={15} aria-hidden="true" />
                  {direction === "infinite" ? (
                    <span>∞</span>
                  ) : (
                    <>
                      <span aria-hidden="true">
                        {direction === "down" ? "−" : "+"}
                        {count}
                      </span>
                      <span className="sr-only">
                        {direction === "down" ? "−" : "+"}100
                      </span>
                    </>
                  )}
                </strong>
              </li>
            );
          })}
        </ul>
        <NextAction>{gift.celebrationYear} оны аяллаа үргэлжлүүлэх</NextAction>
      </div>
    </div>
  );
}

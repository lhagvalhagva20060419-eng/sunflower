"use client";

import { memo, useId } from "react";
import { seededRandom } from "@/utils/mission";

const random = seededRandom(1827);
const stars = Array.from({ length: 136 }, () => ({
  x: random() * 900,
  y: random() * 369,
  r: 0.3 + random() ** 2.6 * 2.1,
  opacity: 0.17 + random() * 0.63,
}));
const forests = [0, 1, 2].map((depth) =>
  Array.from({ length: depth === 2 ? 23 : 37 }, (_, i) => {
    const x = -15 + i * (depth === 2 ? 43 : 26) + random() * 17;
    const y = 369 + depth * 51 + random() * 21 + Math.sin(x / 140) * 11;
    const edge = Math.min(1, Math.abs(450 - x) / 450);
    const h = 20 + random() ** 1.4 * (49 + edge * 81 + 15 * depth);
    const w = h * (0.22 + random() * 0.17);
    return { x, y, h, w };
  }),
);
const sparks = Array.from({ length: 28 }, (_, i) => ({
  x: (random() - 0.5) * 75,
  distance: 18 + random() ** 0.8 * 166,
  r: 0.7 + random() ** 2 * 2.4,
  phase: random() * Math.PI * 2,
  color: i % 3 === 0 ? "#fff2c3" : "#f4b161",
}));

const landscapeColors = ["#20394c", "#192e42", "#132438"];

const Landscape = memo(function Landscape({ id }: { id: string }) {
  return (
    <g>
      <rect width="900" height="520" fill={`url(#${id}-sky)`} />
      <ellipse
        cx="654"
        cy="155"
        rx="303"
        ry="177"
        fill={`url(#${id}-haze)`}
        opacity=".61"
      />
      <g className="wish-stars">
        {stars.map(({ x, y, r, opacity }, i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill={i % 11 ? "#cde5fa" : "#f8e6b4"}
            opacity={opacity}
          />
        ))}
        <path
          d="M161 83v12m-6-6h12m309-28v12m-6-6h12m167 172v15m-7.5-7.5h15m-381-42v9m-4.5-4.5h9m536-108v17m-8.5-8.5h17"
          stroke="#e5eef8"
          strokeOpacity=".75"
          strokeWidth="1"
        />
      </g>
      <g className="wish-moon">
        <circle cx="729" cy="115" r="116" fill={`url(#${id}-moon)`} />
        <path
          d="M751 85c-18 2-28 17-26 33 2 13 11 22 24 25-16 9-38 0-45-14-10-19 0-42 19-48 9-3 19-2 28 4Z"
          fill="#d8ebfb"
        />
        <path
          d="M751 85c-18 2-28 17-26 33 2 13 11 22 24 25-16 9-38 0-45-14-10-19 0-42 19-48 9-3 19-2 28 4Z"
          fill="#abcbe0"
          opacity=".31"
        />
      </g>
      <path
        d="M0 366 93 289l62 32 81-79 61 52 34-16 97 75 106-88 39 35 52-63 96 86 38-23 141 69v151H0Z"
        fill="#1b3046"
      />
      <path
        d="m133 306 103-64 61 52 34-16 67 53-69-37-32 13-60-41zm418-22 22 16 52-63 96 86-97-63-49 55Z"
        fill="#839ab4"
        opacity=".38"
      />
      <path
        d="M0 415 76 354l61 22 88-61 76 38 79-6 83 65 65-54 58 32 86-55 151 40 77 38v107H0Z"
        fill="#20364b"
      />
      {forests.map((band, depth) => (
        <g key={depth} className={depth === 2 ? "wish-foreground" : undefined}>
          {band.map(({ x, y, h, w }, i) => (
            <g key={i}>
              <path
                d={`M${x} ${y - h}l${w * 0.28} ${h * 0.37}
                  -.1 ${h * 0.025} ${w * 0.33} ${h * 0.24}
                  -${w * 0.13} -${h * 0.025} ${w * 0.53} ${h * 0.41}
                  q-${w * 0.96} ${h * 0.15} -${w * 2} 0
                  l${w * 0.53} -${h * 0.41}-${w * 0.13} ${h * 0.025}
                  ${w * 0.32} -${h * 0.24}-${w * 0.13} -${h * 0.025}Z`}
                fill={landscapeColors[depth]}
                stroke="#8ca6b2"
                strokeOpacity={0.1 + depth * 0.055}
              />
              {depth === 2 && (
                <path
                  d={`M${x - w * 0.29} ${y - h * 0.59}l${w * 0.12} -${h * 0.025}m-${w * 0.39} ${h * 0.26}l${w * 0.38} -${h * 0.05}m-${w * 0.62} ${h * 0.29}l${w * 0.42} ${h * 0.02}`}
                  stroke="#acc0ca"
                  strokeOpacity=".42"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              )}
            </g>
          ))}
          <path
            d={`M0 ${381 + depth * 50}q106 -14 229 -3t220 -3q135 -8 224 7t227 -8v${150 - depth * 33}H0Z`}
            fill={landscapeColors[depth]}
          />
        </g>
      ))}
      <path
        d="M0 488q150-27 279-11 148 16 248-4 176-21 373 11v36H0Z"
        fill="#162b3e"
      />
      <path
        d="M0 484c89-21 182-11 251-5 127 19 203-1 286-12 140-19 260 3 363 7"
        stroke="#9fb6c5"
        opacity=".25"
      />
      <path
        d="M0 511c133-14 234-4 332 4 123 10 215-22 337-19 89 2 162 8 231 12v12H0Z"
        fill="#101e31"
      />
    </g>
  );
});

export function LanternArtwork({
  progress,
  visible,
}: {
  progress: number;
  visible: boolean;
}) {
  const id = useId();
  const ease = 1 - (1 - progress) ** 1.4;
  const x = 565 + 67 * ease + Math.sin(progress * Math.PI * 2.4) * 25;
  const y = 380 - ease * 264;
  const size = 1.08 - ease * 0.47;
  const turn = Math.sin(progress * Math.PI * 3.4) * 8 - 3;
  return (
    <svg
      className="lantern-artwork"
      viewBox="0 0 900 520"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop stopColor="#0c1528" />
          <stop offset=".59" stopColor="#243855" />
          <stop offset="1" stopColor="#556272" />
        </linearGradient>
        <radialGradient id={`${id}-moon`}>
          <stop stopColor="#b8d8fe" stopOpacity=".45" />
          <stop offset=".35" stopColor="#a7c9ed" stopOpacity=".18" />
          <stop offset="1" stopColor="#a7c9ed" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-haze`}>
          <stop stopColor="#8e8aab" stopOpacity=".24" />
          <stop offset="1" stopColor="#83849e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-glow`}>
          <stop stopColor="#f8ce8a" stopOpacity=".68" />
          <stop offset=".31" stopColor="#e9a459" stopOpacity=".39" />
          <stop offset="1" stopColor="#ed9c52" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-paper`} x2="1" y2=".15">
          <stop stopColor="#8c452d" />
          <stop offset=".24" stopColor="#e99951" />
          <stop offset=".48" stopColor="#ffe9b0" />
          <stop offset=".66" stopColor="#ffc678" />
          <stop offset="1" stopColor="#9c4d31" />
        </linearGradient>
        <radialGradient id={`${id}-inner`} cy=".78" r=".75">
          <stop stopColor="#fff9d1" stopOpacity=".81" />
          <stop offset="1" stopColor="#fdd284" stopOpacity=".06" />
        </radialGradient>
      </defs>
      <Landscape id={id} />
      <ellipse
        cx={x}
        cy={y}
        rx={176 * size}
        ry={152 * size}
        opacity={visible ? 0.93 : 0.2}
        fill={`url(#${id}-glow)`}
      />
      {visible &&
        sparks.map(({ x: shift, distance, r, phase, color }, i) => {
          const exposed = Math.max(
            0,
            Math.min(1, (ease * 227 - distance + 18) / 86),
          );
          return (
            <circle
              key={i}
              cx={
                x +
                shift * (0.35 + distance / 170) +
                Math.sin(phase + progress * 6) * 13
              }
              cy={y + distance + Math.cos(phase + progress * 4) * 6}
              r={r * (1 - 0.39 * ease)}
              opacity={exposed * (0.23 + (1 - distance / 190) * 0.63)}
              fill={color}
            />
          );
        })}
      <g
        className="wish-lantern"
        transform={`translate(${x} ${y}) scale(${size}) rotate(${turn})`}
      >
        <path
          d="M-37-44q3-12 22-14t43 2q18 4 19 25 5 26-6 53L24 43q-22 9-48-1C-40 30-54-21-37-44Z"
          fill={`url(#${id}-paper)`}
          stroke="#ffdb96"
          strokeWidth="1.4"
        />
        <path
          className="wish-lantern-glow"
          d="M-37-44q3-12 22-14t43 2q18 4 19 25 5 26-6 53L24 43q-22 9-48-1C-40 30-54-21-37-44Z"
          fill={`url(#${id}-inner)`}
          opacity={visible ? 0.79 : 0.19}
        />
        <ellipse
          cy="-43"
          rx="37"
          ry="8"
          fill="#b66d43"
          fillOpacity=".3"
          stroke="#af6b44"
          strokeOpacity=".63"
        />
        <path
          d="M-27-47Q-43-25-19 40M-13-51Q-23-20-9 41M4-52Q9-29 5 44m15-93q12 41-1 89m13-83q19 37-9 84"
          stroke="#945130"
          strokeOpacity=".4"
          strokeWidth="1.5"
        />
        <path
          d="M-36-25Q-2-16 44-23m-36 34q19 0 34-5"
          stroke="#f9db99"
          strokeWidth="1"
          strokeOpacity=".39"
        />
        <ellipse
          cy="42"
          rx="25"
          ry="7"
          fill="#754229"
          stroke="#e9ae70"
          strokeWidth="1.8"
        />
        <path
          d="M-20 41 1 40l21 3M-1 38l-7 9"
          stroke="#e1ad77"
          strokeWidth="1.1"
        />
        {visible && (
          <path
            className="wish-lantern-flame"
            d="M-6 40c-9-11 8-12 9-25 7 8 14 18 6 25-4 3-12 2-15 0Z"
            fill="#fff6cc"
          />
        )}
      </g>
    </svg>
  );
}

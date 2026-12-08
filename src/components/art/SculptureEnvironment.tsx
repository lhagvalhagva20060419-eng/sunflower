"use client";

import { useId } from "react";
import { seededRandom } from "@/utils/mission";

const firs = [
  [56, 486, 0.85],
  [127, 491, 0.56],
  [263, 500, 0.62],
  [330, 472, 0.99],
  [425, 491, 0.53],
  [615, 491, 0.6],
  [692, 498, 0.34],
  [754, 498, 0.55],
  [904, 488, 0.6],
  [959, 493, 0.46],
  [1106, 489, 0.77],
  [1278, 481, 1.2],
  [1372, 487, 1.47],
];

export function GreenhouseEnvironment() {
  const id = useId();

  return (
    <svg
      className="greenhouse-set sculpture-set"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-glass`} x1=".12" y1="0" x2=".91" y2=".89">
          <stop stopColor="#143342" stopOpacity=".17" />
          <stop offset=".57" stopColor="#264961" stopOpacity=".47" />
          <stop offset="1" stopColor="#091724" stopOpacity=".03" />
        </linearGradient>
        <linearGradient id={`${id}-frame`} x1=".23" y1="0" x2=".62" y2="1">
          <stop stopColor="#abc4d6" stopOpacity=".38" />
          <stop offset=".48" stopColor="#6e97ab" stopOpacity=".34" />
          <stop offset="1" stopColor="#547383" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id={`${id}-floor`} x1=".25" y1="0" x2=".35" y2="1">
          <stop stopColor="#5b7791" stopOpacity=".12" />
          <stop offset="1" stopColor="#142633" stopOpacity="0" />
        </linearGradient>
        <path
          id={`${id}-fir`}
          d="M0-179 13-146 7-148 25-118 17-122 39-92 31-94 58-63 44-66 75-38 62-41 94-12 13-21 8 3-7 3-12-21-86-11-61-36-72-32-44-61-52-57-31-84-39-81-21-109-27-106-12-133-17-127Z"
        />
      </defs>
      <path
        d="M55 498V366C55 151 335 14 720 14s665 137 665 352v132Z"
        fill={`url(#${id}-glass)`}
      />
      <path
        d="M0 482c70 6 106 7 167 0 103-12 153 10 217 7 109-5 163-21 237-15 116 11 194 9 267 3 89-9 183-16 282-1 98 16 169 22 270 7v58H0Z"
        fill="#a9c6db"
        fillOpacity=".065"
      />
      <g fill="#071622" opacity=".66">
        {firs.map(([x, y, scale]) => (
          <use
            key={x}
            href={`#${id}-fir`}
            transform={`translate(${x} ${y}) scale(${scale})`}
          />
        ))}
      </g>
      <g fill="#c8e6fd" opacity=".41">
        <circle cx="635" cy="137" r="1.3" />
        <circle cx="887" cy="97" r="1.1" />
        <circle cx="1112" cy="141" r="1.8" />
        <circle cx="951" cy="248" r="1.2" />
        <circle cx="1214" cy="285" r="1.5" />
        <circle cx="495" cy="211" r="1.2" />
        <circle cx="771" cy="254" r="1.1" />
      </g>
      <g stroke={`url(#${id}-frame)`}>
        <path
          d="M55 546V366C55 151 335 14 720 14s665 137 665 352v180"
          strokeWidth="3.2"
        />
        <path
          d="M88 529V371C88 175 347 42 720 42s632 133 632 329v158"
          strokeWidth="1.2"
        />
        <path
          d="M247 507V361c0-145 207-314 473-314s473 169 473 314v146M431 499V357c0-129 108-282 289-309 181 27 289 180 289 309v142M612 492V347c0-99 24-245 108-298 84 53 108 199 108 298v145M720 46v453M75 337h1290M62 408h1317M59 477h1322"
          strokeWidth="1.35"
        />
        <path d="M173 238h1094M265 152h909M434 85h571" strokeWidth=".9" />
      </g>
      <path d="M0 502h1440v218H0Z" fill={`url(#${id}-floor)`} />
      <g stroke="#92b9c9" opacity=".13">
        {Array.from({ length: 17 }, (_, index) => (
          <path
            key={index}
            d={`M${720 + (index - 8) * 34} 501 ${720 + (index - 8) * 126} 719`}
          />
        ))}
        <path d="M0 536h1440M0 580h1440M0 641h1440" />
      </g>
      <path d="M0 502h1440" stroke="#8caac2" strokeOpacity=".18" />
    </svg>
  );
}

const sparkRandom = seededRandom(120127);
const stageDust = Array.from({ length: 29 }, () => {
  const x = 270 + sparkRandom() * 900;
  const y = 64 + sparkRandom() * 594;
  return {
    x,
    y,
    size: 0.5 + sparkRandom() ** 2 * 2.2,
    alpha: 0.19 + sparkRandom() * 0.62,
  };
});

export function GiftEnvironment() {
  const id = useId();

  return (
    <svg
      className="gift-set sculpture-set"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-bokeh`}>
          <stop stopColor="#ffd786" stopOpacity=".6" />
          <stop offset=".32" stopColor="#c99557" stopOpacity=".42" />
          <stop offset="1" stopColor="#b28045" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-ornament`} cx=".32" cy=".23" r=".72">
          <stop stopColor="#ffe6aa" />
          <stop offset=".29" stopColor="#dcad6d" />
          <stop offset=".66" stopColor="#895d38" />
          <stop offset="1" stopColor="#292127" />
        </radialGradient>
        <path
          id={`${id}-pine`}
          d="M0 13Q86 58 186 107M23 20 62 10M34 29 84 28M47 38 99 37M66 47 124 43M76 54 131 58M98 65 158 66M112 73 170 78M134 85 191 94M16 19 51 58M30 27 61 71M48 38 77 84M68 49 93 97M84 58 114 114M104 71 134 127M123 78 152 136M146 91 165 143"
        />
      </defs>
      <g stroke="#405e66" strokeLinecap="round" opacity=".3">
        <use
          href={`#${id}-pine`}
          transform="translate(0 27) rotate(9) scale(2.12)"
        />
        <use
          href={`#${id}-pine`}
          transform="translate(1440 26) scale(-1.87 1.87) rotate(4)"
        />
        <use
          href={`#${id}-pine`}
          transform="translate(1437 693) rotate(174) scale(1.55)"
        />
      </g>
      <g className="gift-ornaments">
        <g transform="translate(240 151)">
          <path d="M0-160V-26" stroke="#cbb37c" strokeOpacity=".65" />
          <circle r="42" fill={`url(#${id}-bokeh)`} />
          <path d="M-5-26h10v8H-5Z" fill="#c69a67" />
          <circle
            r="19"
            fill={`url(#${id}-ornament)`}
            stroke="#d1a35f"
            strokeOpacity=".63"
          />
          <path
            d="M-14 4c9-1 19-6 28-13M-13 10c8 0 18-3 29-13"
            stroke="#ffe3a5"
            strokeOpacity=".37"
          />
        </g>
        <g transform="translate(1185 235)">
          <path d="M0-237v218" stroke="#cbb37c" strokeOpacity=".53" />
          <circle r="28" fill={`url(#${id}-bokeh)`} />
          <path d="M-4-19h8v6h-8Z" fill="#ad8959" />
          <circle
            r="14"
            fill={`url(#${id}-ornament)`}
            stroke="#d1a35f"
            strokeOpacity=".56"
          />
        </g>
        <g transform="translate(1266 172)">
          <path d="M0-190v156" stroke="#cbb37c" strokeOpacity=".59" />
          <circle r="52" fill={`url(#${id}-bokeh)`} />
          <path d="M-5-34h10v10H-5Z" fill="#b39464" />
          <circle
            r="25"
            fill={`url(#${id}-ornament)`}
            stroke="#dbad73"
            strokeOpacity=".6"
          />
          <path
            d="M-20 7c14 1 31-8 41-19M-17 14c14 0 31-7 39-18"
            stroke="#ffe3a5"
            strokeOpacity=".29"
          />
        </g>
      </g>
      <g className="sculpture-dust" fill="#fdcb80">
        {stageDust.map(({ x, y, size, alpha }) => (
          <circle key={x} cx={x} cy={y} r={size} opacity={alpha} />
        ))}
      </g>
      <g opacity=".24">
        <circle cx="344" cy="371" r="30" fill={`url(#${id}-bokeh)`} />
        <circle cx="156" cy="263" r="58" fill={`url(#${id}-bokeh)`} />
        <circle cx="1060" cy="140" r="21" fill={`url(#${id}-bokeh)`} />
        <circle cx="1087" cy="482" r="34" fill={`url(#${id}-bokeh)`} />
        <circle cx="1280" cy="436" r="55" fill={`url(#${id}-bokeh)`} />
      </g>
    </svg>
  );
}

"use client";

import { useId } from "react";

const tones = ["#68cced", "#8dbdfb", "#99e0db", "#f1cc88"];
const shield =
  "M360 66C325 94 278 107 232 108v96c0 75 50 133 128 175 78-42 128-100 128-175v-96c-46-1-93-14-128-42Z";
const stars = Array.from({ length: 32 }, (_, index) => ({
  x: 36 + ((index * 137 + 43) % 648),
  y: 15 + ((index * 103 + 6) % 360),
  r: index % 5 === 0 ? 1.6 : 0.8,
}));

export function ShieldArtwork({
  signal,
  tier,
}: {
  signal: string;
  tier: number;
}) {
  const id = useId();
  const hue = tones[tier] ?? tones[0];

  return (
    <svg
      className="shield-art"
      viewBox="0 0 720 490"
      role="img"
      aria-label="Холограм хамгаалалтын бамбай"
      fill="none"
    >
      <defs>
        <radialGradient id={`${id}-atmosphere`}>
          <stop stopColor={hue} stopOpacity=".23" />
          <stop offset=".58" stopColor={hue} stopOpacity=".09" />
          <stop offset="1" stopColor={hue} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-glass`} x2="1" y2="1">
          <stop stopColor={hue} stopOpacity=".3" />
          <stop offset=".52" stopColor="#102741" stopOpacity=".82" />
          <stop offset="1" stopColor={hue} stopOpacity=".09" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f0f8f7" />
          <stop offset=".36" stopColor={hue} stopOpacity=".92" />
          <stop offset=".68" stopColor={hue} stopOpacity=".24" />
          <stop offset="1" stopColor="#f3d49a" stopOpacity=".84" />
        </linearGradient>
        <linearGradient id={`${id}-projection`} x1="0" y1="1" x2="0" y2="0">
          <stop stopColor={hue} stopOpacity=".34" />
          <stop offset="1" stopColor={hue} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={hue} stopOpacity="0" />
          <stop offset=".8" stopColor={hue} stopOpacity=".23" />
          <stop offset=".92" stopColor="#cafaff" stopOpacity=".4" />
          <stop offset="1" stopColor={hue} stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-plate`}>
          <path d={shield} />
        </clipPath>
      </defs>
      <ellipse
        cx="360"
        cy="243"
        rx="343"
        ry="240"
        fill={`url(#${id}-atmosphere)`}
      />
      <g fill={hue} opacity=".52">
        {stars.map(({ x, y, r }) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
        <path
          d="M122 117h16m-8-8v16m440 11h18m-9-9v18m-457 177h17m-8-8v16m453 12h16m-8-8v16"
          stroke={hue}
        />
      </g>
      <g stroke={hue}>
        <ellipse
          cx="360"
          cy="233"
          rx="257"
          ry="182"
          opacity=".16"
          strokeDasharray="3 8"
          transform="rotate(-15 360 233)"
        />
        <ellipse
          cx="360"
          cy="211"
          rx="235"
          ry="154"
          opacity=".17"
          transform="rotate(17 360 211)"
        />
        <ellipse
          cx="360"
          cy="249"
          rx="282"
          ry="108"
          opacity=".16"
          transform="rotate(-32 360 249)"
        />
        <path
          d="M94 276h48l52-39h36m264 0h32l50-40h61"
          opacity=".38"
          strokeDasharray="6 8"
        />
        <path
          d="M128 164h41l35 32m326-66h39l41-30M91 306h67l33 25m355-57 62 25h46"
          opacity=".26"
        />
        <circle cx="194" cy="237" r="4" fill="#071321" opacity=".8" />
        <circle cx="576" cy="197" r="4" fill="#071321" opacity=".8" />
      </g>
      <path
        d="M224 413 283 267h154l59 146Z"
        fill={`url(#${id}-projection)`}
        opacity=".5"
      />
      <g className="shield-platform" stroke={hue}>
        <ellipse cx="360" cy="419" rx="253" ry="48" opacity=".27" />
        <ellipse
          cx="360"
          cy="419"
          rx="228"
          ry="40"
          opacity=".46"
          strokeDasharray="2 8"
        />
        <ellipse cx="360" cy="419" rx="188" ry="29" opacity=".53" />
        <ellipse cx="360" cy="419" rx="156" ry="21" opacity=".32" />
        <path
          d="M135 397h-44l-15-8H38m547 8h44l15-8h38m-380 77h116"
          opacity=".35"
        />
        <path
          d="M158 440c30 12 70 18 118 21m168 0c48-3 88-9 118-21"
          stroke="#f3d49a"
          opacity=".64"
        />
      </g>
      <g className="shield-float">
        <path
          d={shield}
          fill="#11243a"
          stroke={hue}
          opacity=".35"
          transform="translate(15 10)"
        />
        <path
          d={shield}
          fill={`url(#${id}-glass)`}
          stroke={`url(#${id}-edge)`}
          strokeWidth="2.5"
        />
        <path
          d="M360 83c-32 23-72 35-112 39v82c0 66 42 118 112 158 70-40 112-92 112-158v-82c-40-4-80-16-112-39Z"
          stroke={hue}
          strokeOpacity=".5"
          strokeDasharray="2 5"
          strokeWidth="1.6"
        />
        <g clipPath={`url(#${id}-plate)`}>
          <path d="M224 285 494 126v45L232 320Z" fill={hue} opacity=".06" />
          <g className="shield-scan" key={signal}>
            <path d="M225 24h270v97H225Z" fill={`url(#${id}-beam)`} />
            <path d="M228 111h264" stroke="#cef9fb" strokeOpacity=".62" />
          </g>
        </g>
        <circle
          cx="360"
          cy="221"
          r="71"
          stroke={hue}
          opacity=".55"
          strokeDasharray="2 6"
        />
        <circle cx="360" cy="221" r="59" stroke={hue} opacity=".26" />
        <path
          d="M339 216v-14a21 21 0 0 1 42 0v14m-47 0h52v39h-52zm26 16v12"
          stroke="#d7fcff"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M276 169h24v22m144-22h-24v22m-144 77h24v-21m144 21h-24v-21"
          stroke={hue}
          strokeOpacity=".74"
        />
        <circle cx="276" cy="169" r="3.2" fill="#f2c76a" />
        <circle cx="444" cy="169" r="3.2" fill="#f2c76a" />
      </g>
    </svg>
  );
}

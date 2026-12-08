"use client";

import { useId } from "react";

export function TrophyArtwork() {
  const id = useId();
  return (
    <svg
      viewBox="0 0 560 520"
      className="trophy-art"
      role="img"
      aria-label="Алтан цом"
    >
      <defs>
        <linearGradient id={`${id}-gold`} x2="1" y2=".7">
          <stop stopColor="#7b502b" />
          <stop offset=".3" stopColor="#e3ab4b" />
          <stop offset=".49" stopColor="#fff0aa" />
          <stop offset=".63" stopColor="#b17c30" />
          <stop offset=".86" stopColor="#edb853" />
          <stop offset="1" stopColor="#895021" />
        </linearGradient>
        <linearGradient id={`${id}-side`} x2="0" y2="1">
          <stop stopColor="#f3cb70" />
          <stop offset="1" stopColor="#3a281e" />
        </linearGradient>
        <radialGradient id={`${id}-aura`}>
          <stop stopColor="#cf9a48" stopOpacity=".29" />
          <stop offset="1" stopColor="#9d6530" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="280" cy="252" r="247" fill={`url(#${id}-aura)`} />
      <g fill="none" opacity=".61">
        <circle
          cx="280"
          cy="240"
          r="186"
          stroke="#8aa3a7"
          strokeOpacity=".36"
        />
        <circle
          cx="280"
          cy="240"
          r="163"
          stroke="#dcc586"
          strokeDasharray="1 8"
        />
        <circle
          cx="280"
          cy="240"
          r="143"
          stroke="#b58a54"
          strokeOpacity=".62"
        />
        <path
          d="M44 240h43m386 0h43M280 35v25m0 360v25M136 97l25 25m241 234 25 25m0-284-25 25M161 356l-25 25"
          stroke="#97d2d8"
        />
        <path
          d="M30 462h500M80 488h400M129 510h302m-265-48-42 52m90-52-22 52m163-52 22 52m29-52 42 52"
          stroke="#759aa5"
          strokeOpacity=".3"
        />
        <ellipse
          cx="280"
          cy="457"
          rx="137"
          ry="23"
          stroke="#e0b468"
          strokeDasharray="3 7"
        />
        <ellipse
          cx="280"
          cy="457"
          rx="97"
          ry="14"
          stroke="#e0b468"
          strokeOpacity=".7"
        />
      </g>
      <g className="trophy-float" strokeLinejoin="round">
        <path
          d="M190 182h-43v28c0 47 36 64 71 59m152-87h43v28c0 47-36 64-71 59"
          fill="none"
          stroke={`url(#${id}-side)`}
          strokeWidth="15"
        />
        <path
          d="M190 178h-43v30c0 39 30 59 64 57m159-87h43v30c0 39-30 59-64 57"
          fill="none"
          stroke="#ffe39e"
          strokeOpacity=".65"
          strokeWidth="1.3"
        />
        <path
          d="M188 157h184l-8 67c-4 48-40 84-73 94l5 32 31 25h-94l31-25 5-32c-33-10-69-46-73-94Z"
          fill={`url(#${id}-gold)`}
          stroke="#ffe6a5"
          strokeOpacity=".74"
        />
        <path
          d="M203 173h154l-7 57c-7 39-30 66-70 78-40-12-63-39-70-78Z"
          fill="#543725"
          fillOpacity=".46"
          stroke="#ffda86"
          strokeOpacity=".55"
        />
        <path
          d="M207 166h146m-119 211h92l17 20H217Z"
          fill={`url(#${id}-gold)`}
          stroke="#ffe3a2"
        />
        <path d="M208 397h144v19H208Z" fill="#362822" stroke="#ca9854" />
        <path d="M240 403h80v7h-80Z" fill="#c3904c" opacity=".8" />
        <path
          d="m280 197 12 28 31 3-24 20 7 30-26-16-26 16 7-30-24-20 31-3Z"
          fill="#ffe28b"
          stroke="#fff4b6"
          strokeWidth="1.5"
        />
        <path
          d="M188 157h184m-175 13h165"
          stroke="#fff0b3"
          strokeWidth="1.5"
          opacity=".75"
        />
      </g>
      <g stroke="#ffe4a1" strokeWidth="1.4">
        <path d="M115 153v14m-7-7h14M420 114v22m-11-11h22M449 317v13m-6-7h13m-325 2v20m-10-10h20" />
      </g>
    </svg>
  );
}

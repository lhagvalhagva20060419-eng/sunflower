"use client";

import { useId } from "react";

export function GiftArtwork({ open }: { open: boolean }) {
  const id = useId();

  return (
    <svg
      className="gift-illustration"
      data-open={open}
      viewBox="0 0 660 530"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-front`} x2="1" y2="1">
          <stop stopColor="#2d4b74" />
          <stop offset=".35" stopColor="#233754" />
          <stop offset="1" stopColor="#102039" />
        </linearGradient>
        <linearGradient id={`${id}-side`} x2="1" y2="1">
          <stop stopColor="#152a44" />
          <stop offset="1" stopColor="#080f1d" />
        </linearGradient>
        <linearGradient id={`${id}-top`} x2=".8" y2=".7">
          <stop stopColor="#40607b" />
          <stop offset="1" stopColor="#1f304d" />
        </linearGradient>
        <linearGradient id={`${id}-ribbon`} x2="1" y2=".41">
          <stop stopColor="#805022" />
          <stop offset=".24" stopColor="#e5a94b" />
          <stop offset=".47" stopColor="#ffe397" />
          <stop offset=".76" stopColor="#c08233" />
          <stop offset="1" stopColor="#af742e" />
        </linearGradient>
        <radialGradient id={`${id}-light`}>
          <stop stopColor="#ffeea5" stopOpacity=".8" />
          <stop offset=".43" stopColor="#d49b51" stopOpacity=".36" />
          <stop offset="1" stopColor="#f5c451" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx="330"
        cy="421"
        rx="207"
        ry="53"
        fill="#070b14"
        fillOpacity=".83"
        stroke="#55717b"
        strokeOpacity=".55"
      />
      <ellipse
        cx="330"
        cy="420"
        rx="192"
        ry="43"
        fill="#122536"
        stroke="#d3a760"
        strokeDasharray="3 8"
        strokeOpacity=".77"
      />
      <ellipse
        cx="330"
        cy="418"
        rx="158"
        ry="32"
        fill="#0d1c28"
        stroke="#ba9b71"
        strokeOpacity=".35"
      />
      <g className="gift-fallback-glow">
        <ellipse
          cx="335"
          cy="220"
          rx="190"
          ry="175"
          fill={`url(#${id}-light)`}
        />
        <path
          d="m237 255-40-173 86 167 14-204 28 197 103-154-53 158 135-109-98 130Z"
          fill="#ffc769"
          fillOpacity=".19"
        />
      </g>
      <path
        d="M189 253 333 182l142 64-140 83Z"
        fill="#07111e"
        stroke="#9d8158"
        strokeWidth="1.3"
      />
      <g className="gift-fallback-bloom">
        <path d="M337 232c-2 25 13 39 0 69" stroke="#acb36b" strokeWidth="3" />
        <path
          d="M342 274c13-26 43-21 54-30-4 25-25 41-54 30Z"
          fill="#758447"
          stroke="#adad66"
        />
        <g transform="translate(336 213)">
          {Array.from({ length: 21 }, (_, i) => (
            <path
              key={i}
              d="M-7-24c-9-15-6-37 8-50 14 18 15 32 7 51Z"
              transform={`rotate(${(i * 360) / 21})`}
              fill={`url(#${id}-ribbon)`}
              stroke="#f6cb79"
              strokeWidth=".7"
            />
          ))}
          <circle r="28" fill="#613d24" stroke="#f1b95a" strokeWidth="3" />
          <circle
            r="22"
            fill="#68412a"
            stroke="#ffc978"
            strokeDasharray="1 3"
          />
          {Array.from({ length: 61 }, (_, i) => {
            const r = Math.sqrt(i / 61) * 19;
            return (
              <circle
                key={i}
                cx={Math.cos(i * 2.4) * r}
                cy={Math.sin(i * 2.4) * r}
                r={i % 2 ? 1.1 : 0.74}
                fill="#d28f44"
              />
            );
          })}
        </g>
      </g>
      <path
        d="M189 253v121l146 68V321Z"
        fill={`url(#${id}-front)`}
        stroke="#56718d"
        strokeWidth="1.35"
      />
      <path
        d="M335 321v121l140-81V246Z"
        fill={`url(#${id}-side)`}
        stroke="#456078"
        strokeWidth="1.35"
      />
      <path
        d="M191 369l144 69 138-79"
        stroke="#7593a5"
        strokeOpacity=".55"
        strokeWidth="2"
      />
      <g stroke="#ac9567" strokeOpacity=".52" strokeWidth=".75">
        <path d="m202 274 34 16v100l-34-15Zm81 38 40 19v100l-40-18Z" />
        <path d="m349 332 42-24v101l-42 24Zm89-51 26-15v99l-26 16Z" />
        <path d="M191 374l144 67 138-80" stroke="#dda85f" strokeWidth="1.1" />
      </g>
      <path
        d="m245 279 26 12v121l-26-12Z"
        fill={`url(#${id}-ribbon)`}
        stroke="#eac17a"
        strokeOpacity=".56"
      />
      <path
        d="m400 286 26-15v120l-26 15Z"
        fill={`url(#${id}-ribbon)`}
        stroke="#ca9b56"
        strokeOpacity=".62"
      />
      <g transform="translate(299 353) skewY(24)">
        <circle r="13.5" fill="#142d40" stroke="#d8a75d" />
        <g stroke="#f5ca72" strokeWidth="1.55">
          <path d="M0-10v6m0 8v6M-10 0h6m8 0h6M-7-7l4 4m6 6 4 4m-14 0 4-4m6-6 4-4" />
          <circle r="3.6" />
        </g>
      </g>

      <g className="gift-svg-lid">
        <path
          d="m176 236 157-74 157 68-155 91Z"
          fill={`url(#${id}-top)`}
          stroke="#8a9da9"
          strokeWidth="1.1"
        />
        <path
          d="M176 236v27l159 78v-20Z"
          fill={`url(#${id}-front)`}
          stroke="#59798f"
        />
        <path
          d="M335 321v20l155-88v-23Z"
          fill={`url(#${id}-side)`}
          stroke="#647e90"
        />
        <path
          d="m236 264 155-79 29 12-157 81Z"
          fill={`url(#${id}-ribbon)`}
          stroke="#f4c978"
          strokeOpacity=".74"
        />
        <path
          d="m233 206 29-14 166 75-26 15Z"
          fill={`url(#${id}-ribbon)`}
          stroke="#f3c375"
          strokeOpacity=".72"
        />
        <path
          d="m236 264 27 14v27l-27-13Zm166 18 26-15v22l-26 15Z"
          fill={`url(#${id}-ribbon)`}
          opacity=".94"
        />
        <g className="gift-svg-bow">
          <g className="gift-ribbon-wing gift-ribbon-wing--left">
            <path
              d="M335 231c-23-27-74-24-85-56-3-19 19-27 42-17 30 13 37 45 46 70Z"
              fill={`url(#${id}-ribbon)`}
              stroke="#ffdfa2"
              strokeWidth="1.2"
            />
            <path
              d="M332 225c-31-22-66-22-67-49-2-7 8-10 16-6 20 8 34 23 51 55Z"
              fill="#986233"
              fillOpacity=".62"
            />
            <path
              d="M331 231c-21 7-47 5-81 14l16 7-15 9c24-4 57-5 88-23Z"
              fill={`url(#${id}-ribbon)`}
            />
          </g>
          <g className="gift-ribbon-wing gift-ribbon-wing--right">
            <path
              d="M340 230c22-27 67-24 81-51 10-21-11-32-33-22-30 13-37 38-49 72Z"
              fill={`url(#${id}-ribbon)`}
              stroke="#ffdfa2"
              strokeWidth="1.2"
            />
            <path
              d="M344 224c23-19 59-23 64-49 1-7-7-11-18-6-23 10-36 30-46 55Z"
              fill="#986233"
              fillOpacity=".62"
            />
            <path
              d="M343 231c30-4 57 0 91 15l-20 3 13 12c-39-15-62-13-87-21Z"
              fill={`url(#${id}-ribbon)`}
            />
          </g>
          <ellipse
            className="gift-ribbon-knot"
            cx="337"
            cy="229"
            rx="15"
            ry="10"
            fill={`url(#${id}-ribbon)`}
            stroke="#ffdd91"
          />
        </g>
      </g>
    </svg>
  );
}

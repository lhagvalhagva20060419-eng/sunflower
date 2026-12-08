"use client";

import { useId } from "react";

export function SignalFlower({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg
      className={className}
      viewBox="0 0 460 460"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-aura`}>
          <stop stopColor="#f2ad39" stopOpacity=".33" />
          <stop offset=".53" stopColor="#e3902c" stopOpacity=".13" />
          <stop offset="1" stopColor="#ed9e50" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id={`${id}-petal`}
          x1="0"
          x2="0"
          y1="-158"
          y2="-54"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#fff1a5" stopOpacity=".92" />
          <stop offset=".61" stopColor="#eeb63c" stopOpacity=".65" />
          <stop offset="1" stopColor="#a95b23" stopOpacity=".16" />
        </linearGradient>
        <radialGradient id={`${id}-center`}>
          <stop stopColor="#583c22" />
          <stop offset=".83" stopColor="#221c20" />
          <stop offset="1" stopColor="#ba742b" />
        </radialGradient>
      </defs>
      <circle cx="230" cy="230" r="227" fill={`url(#${id}-aura)`} />
      <g transform="translate(230 230)">
        <g className="signal-orbit" strokeWidth=".8">
          <circle
            r="203"
            stroke="#8cb6b8"
            strokeDasharray="1 6"
            opacity=".56"
          />
          <circle r="193" stroke="#a4a8a0" opacity=".27" />
          <circle
            r="172"
            stroke="#d5a04d"
            strokeDasharray="11 5 1 4"
            opacity=".59"
          />
          <circle
            r="184"
            stroke="#e5b861"
            strokeDasharray="68 128 5 23 68 290"
            opacity=".59"
          />
          <path
            d="M-204 0h21m366 0h21M0-204v21m0 366v21m-148-148 19 19m258 258 19 19m-296 0 19-19m258-258 19-19"
            stroke="#e6bb72"
          />
          <path
            d="M-183-24l-18 24 18 24m366-48 18 24-18 24"
            stroke="#74cdd7"
            opacity=".76"
          />
        </g>
        <g transform="translate(0 0)">
          {Array.from({ length: 18 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 20 + 10})`}>
              <path
                d="M-11-53C-31-80-22-122 0-149C22-122 31-80 11-53Z"
                fill="#db9430"
                fillOpacity=".2"
                stroke="#f1ba55"
                strokeOpacity=".51"
              />
              <path
                d="M0-144C6-112 6-88 0-65"
                stroke="#ebba58"
                strokeOpacity=".28"
              />
            </g>
          ))}
          {Array.from({ length: 18 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 20})`}>
              <path
                d="M-12-54C-33-87-26-122 0-158C26-122 33-87 12-54Z"
                fill="#b5722a"
                fillOpacity=".28"
                stroke="#f6c96b"
                strokeWidth="1.15"
              />
              <path
                d="M0-158C27-121 32-91 12-54Q3-58 0-64C-8-81-11-110 0-158Z"
                fill={`url(#${id}-petal)`}
                style={{ mixBlendMode: "screen" }}
              />
              <path
                d="M0-150c-8 38-3 66 0 86m0-74c12 29 15 56 10 72"
                stroke="#ffe39d"
                strokeWidth=".5"
                opacity=".66"
              />
            </g>
          ))}
        </g>
        <circle
          r="63"
          fill={`url(#${id}-center)`}
          stroke="#ffe098"
          strokeWidth="1.6"
        />
        <circle
          r="57"
          stroke="#e8a846"
          strokeDasharray="1 3"
          strokeWidth="1.2"
        />
        {Array.from({ length: 126 }, (_, i) => {
          const radius = Math.sqrt(i / 126) * 51;
          const angle = i * 2.399963;
          return (
            <circle
              key={i}
              cx={(Math.cos(angle) * radius).toFixed(2)}
              cy={(Math.sin(angle) * radius).toFixed(2)}
              r={1 + (i % 4) * 0.29}
              fill={i % 5 ? "#e5ab53" : "#ffe7a3"}
              opacity={0.33 + (i % 6) * 0.1}
            />
          );
        })}
        <circle r="27" stroke="#ffe8a2" strokeOpacity=".36" strokeWidth=".7" />
        <path d="M0-8v16M-8 0H8" stroke="#fff2c1" strokeOpacity=".8" />
        <g fill="#acebf0">
          <circle cx="-184" cy="-59" r="2.5" />
          <circle cx="123" cy="-149" r="2.1" />
          <circle cx="183" cy="60" r="2.2" />
        </g>
      </g>
    </svg>
  );
}

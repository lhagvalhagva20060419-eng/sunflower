import { useId } from "react";
import { gift } from "@/data/personalization";

export function EnvelopeArtwork() {
  const id = useId();
  return (
    <svg
      className="envelope-artwork"
      viewBox="0 0 560 328"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-front`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#26384a" />
          <stop offset=".55" stopColor="#112335" />
          <stop offset="1" stopColor="#0b1624" />
        </linearGradient>
        <linearGradient id={`${id}-flap`} x1=".22" y1="0" x2=".84" y2="1">
          <stop stopColor="#3c5064" />
          <stop offset=".44" stopColor="#22374b" />
          <stop offset="1" stopColor="#102235" />
        </linearGradient>
        <linearGradient id={`${id}-wax`} x1=".17" y1="0" x2=".8" y2="1">
          <stop stopColor="#fff0ba" />
          <stop offset=".28" stopColor="#ddaa55" />
          <stop offset=".64" stopColor="#a76a2e" />
          <stop offset=".89" stopColor="#6e3a1c" />
          <stop offset="1" stopColor="#ca8c40" />
        </linearGradient>
        <linearGradient id={`${id}-paper`} x1=".22" y1="0" x2=".8" y2="1">
          <stop stopColor="#f4e3ba" />
          <stop offset="1" stopColor="#ba9661" />
        </linearGradient>
        <radialGradient id={`${id}-light`}>
          <stop stopColor="#f5bc6980" />
          <stop offset="1" stopColor="#f5bc6900" />
        </radialGradient>
      </defs>

      <ellipse
        cx="280"
        cy="296"
        rx="252"
        ry="27"
        fill="#000915"
        opacity=".51"
      />
      <ellipse
        className="envelope-halo"
        cx="280"
        cy="181"
        rx="270"
        ry="132"
        fill={`url(#${id}-light)`}
      />
      <rect
        x="51"
        y="68"
        width="459"
        height="223"
        rx="5"
        fill="#091624"
        stroke="#74634a"
      />

      <g className="envelope-insert">
        <path
          d="M95 101h369v148H95Z"
          fill={`url(#${id}-paper)`}
          stroke="#fbdfa2"
        />
        <path d="M106 111h347v127H106Z" stroke="#a17d49" strokeOpacity=".62" />
        <path
          d="M183 144h194m-140 15h86m-145 18h204"
          stroke="#80633f"
          strokeOpacity=".64"
          strokeLinecap="round"
        />
        <circle cx="280" cy="154" r="44" stroke="#bd995f" strokeOpacity=".5" />
      </g>

      <path
        d="M53 70 278 179 508 70v216a4 4 0 0 1-4 4H57a4 4 0 0 1-4-4Z"
        fill={`url(#${id}-front)`}
        stroke="#475364"
      />
      <path
        d="M55 285 245 170q34-22 68 0l192 115M56 75l180 113m266-113L323 188"
        stroke="#bc9e6e"
        strokeOpacity=".57"
      />
      <path d="M66 280h430" stroke="#81929b" strokeOpacity=".2" />
      <text
        x="280"
        y="257"
        textAnchor="middle"
        fill="#d3b679"
        fontFamily="var(--serif)"
        fontSize="15"
        letterSpacing="3.4"
      >
        {gift.celebrationYear}
      </text>
      <g className="envelope-flap">
        <path
          d="M52 69h456L309 194q-28 17-56 0Z"
          fill={`url(#${id}-flap)`}
          stroke="#a68d67"
          strokeWidth="1.2"
        />
        <path
          d="M65 75h430L309 187q-28 17-56 0Z"
          stroke="#8599a3"
          strokeOpacity=".35"
        />
        <path d="M62 70h438" stroke="#d8c196" strokeOpacity=".72" />
      </g>

      <g className="envelope-seal">
        <path
          d="M281 151c8-1 13 3 20 5 13 1 23 11 22 25 4 8 2 17-1 23-2 10-9 15-19 16-7 6-15 7-23 4-7 2-12 0-19-4-12-1-21-7-23-18-5-7-5-16-2-24 1-11 7-21 18-22 8-5 15-7 27-5Z"
          fill={`url(#${id}-wax)`}
          stroke="#ca914d"
          strokeWidth="1.2"
        />
        <circle cx="280" cy="188" r="28" fill="#ab7137" stroke="#f8d58a" />
        <circle
          cx="280"
          cy="188"
          r="23"
          stroke="#f6c370"
          strokeOpacity=".7"
          strokeDasharray="1 2.1"
        />
        <g transform="translate(280 188)">
          {Array.from({ length: 12 }, (_, index) => (
            <path
              key={index}
              d="M0-7C-4-10-3-16 0-19 3-16 4-10 0-7Z"
              transform={`rotate(${index * 30})`}
              fill="#ffe3a3"
              fillOpacity={index % 2 ? ".84" : "1"}
            />
          ))}
          <circle r="6" fill="#6d401d" stroke="#ffd78a" />
          <circle r="3.5" stroke="#f6ba5f" strokeDasharray="1 1.5" />
        </g>
      </g>
    </svg>
  );
}

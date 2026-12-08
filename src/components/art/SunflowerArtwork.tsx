"use client";

import { useId, type CSSProperties } from "react";
import { seededRandom } from "@/utils/mission";
import type { GrowthStage } from "@/store/missionState";

const random = seededRandom(1206);
const drawnPetals = [false, true].flatMap((inside) => {
  const count = inside ? 18 : 23;
  return Array.from({ length: count }, (_, i) => ({
    inside,
    angle: (360 * (i + random() * 0.28)) / count + (inside ? 8 : 0),
    reach: (inside ? 105 : 137) + (random() - 0.48) * 17,
    width: (inside ? 19 : 23) + random() * 6,
    tip: (random() - 0.5) * 17,
    delay: 0.06 + (i / count) * 0.31 + (inside ? 0.19 : 0),
  }));
});
const pollenGrains = Array.from({ length: 48 }, () => ({
  x: 95 + random() * 380,
  y: 45 + random() * 403,
  size: 0.35 + random() ** 2 * 2.2,
  alpha: 0.27 + random() * 0.65,
}));

export function SunflowerArtwork({
  stage,
  rotation,
}: {
  stage: GrowthStage;
  rotation: number;
}) {
  const id = useId();
  const face = Math.cos(rotation);
  const width = Math.sign(face || 1) * (0.24 + Math.abs(face) * 0.76);

  return (
    <svg
      className="botanical-art"
      viewBox="0 0 580 500"
      aria-hidden="true"
      data-stage={stage}
      fill="none"
    >
      <defs>
        <radialGradient id={`${id}-aura`}>
          <stop stopColor="#ffe5a0" stopOpacity=".58" />
          <stop offset=".36" stopColor="#eda94c" stopOpacity=".26" />
          <stop offset="1" stopColor="#f6ca71" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-gold`} x1=".1" y1=".95" x2=".86" y2=".18">
          <stop stopColor="#a65420" />
          <stop offset=".28" stopColor="#d9892d" />
          <stop offset=".63" stopColor="#f5bf4d" />
          <stop offset=".86" stopColor="#ffdb7a" />
          <stop offset="1" stopColor="#fff0a4" />
        </linearGradient>
        <linearGradient
          id={`${id}-gold-rear`}
          x1=".14"
          y1=".87"
          x2=".79"
          y2=".17"
        >
          <stop stopColor="#8d521d" />
          <stop offset=".44" stopColor="#c28329" />
          <stop offset=".79" stopColor="#f0ae39" />
          <stop offset="1" stopColor="#ffe18b" />
        </linearGradient>
        <radialGradient id={`${id}-earth`} cx=".55" cy=".38" r=".7">
          <stop stopColor="#6a5a3e" />
          <stop offset=".69" stopColor="#3b3429" />
          <stop offset="1" stopColor="#1a2023" />
        </radialGradient>
        <linearGradient id={`${id}-green`} x2=".9" y2="1">
          <stop stopColor="#a1ad61" />
          <stop offset=".42" stopColor="#6e8247" />
          <stop offset="1" stopColor="#2d503c" />
        </linearGradient>
        <linearGradient id={`${id}-seed`} x2="1" y2=".7">
          <stop stopColor="#4a2b21" />
          <stop offset=".35" stopColor="#d48e3c" />
          <stop offset=".7" stopColor="#f0c26a" />
          <stop offset="1" stopColor="#4d301e" />
        </linearGradient>
        <radialGradient id={`${id}-disk`}>
          <stop stopColor="#442a1d" />
          <stop offset=".72" stopColor="#3e2a22" />
          <stop offset="1" stopColor="#99602b" />
        </radialGradient>
      </defs>
      <ellipse
        cx="290"
        cy="451"
        rx="169"
        ry="34"
        fill="#0b121b"
        fillOpacity=".65"
      />
      <path
        d="M148 442c13-15 68-25 105-23 27 2 44-4 71-2 52 3 98 13 107 24 11 13-19 23-51 27-51 6-89 8-142 3-46-4-104-14-90-29Z"
        fill={`url(#${id}-earth)`}
        stroke="#806b4c"
        strokeOpacity=".45"
      />
      <g fill="#a5926a">
        <ellipse cx="190" cy="442" rx="3.7" ry="1.25" opacity=".46" />
        <ellipse cx="210" cy="452" rx="5" ry="1.5" opacity=".33" />
        <ellipse cx="251" cy="426" rx="2.5" ry="1" opacity=".62" />
        <ellipse cx="327" cy="449" rx="3.4" ry="1.24" opacity=".47" />
        <ellipse cx="352" cy="436" rx="5.5" ry="1.33" opacity=".56" />
        <ellipse cx="385" cy="448" rx="3.3" ry="1.1" opacity=".73" />
      </g>
      <g className="botanical-pollen" fill="#ffda8e">
        <g>
          {pollenGrains.map(({ x, y, size, alpha }) => (
            <circle key={x} cx={x} cy={y} r={size} opacity={alpha} />
          ))}
        </g>
      </g>
      <g className="seed-svg">
        <circle cx="290" cy="228" r="117" fill={`url(#${id}-aura)`} />
        <circle
          cx="290"
          cy="228"
          r="82"
          stroke="#eec17a"
          strokeOpacity=".5"
          strokeDasharray="1 7"
        />
        <circle cx="290" cy="228" r="69" stroke="#efce91" strokeOpacity=".3" />
        <g transform="rotate(-23 290 228)">
          <path
            d="M290 184c-15 18-26 35-25 51 0 20 14 34 25 40 11-6 25-20 25-40 1-16-10-33-25-51Z"
            fill={`url(#${id}-seed)`}
            stroke="#efbb6c"
          />
          <path
            d="M290 190c-11 25-14 50 0 78m0-72c9 25 12 49 0 69"
            stroke="#ffe3a4"
            strokeOpacity=".63"
            strokeWidth="1.4"
          />
        </g>
      </g>
      <g className="botanical-sway">
        <g className="botanical-rise">
          <path
            d="M290 442c5-49-32-86-21-148 9-49 27-91 19-141"
            stroke="#294535"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M289 442c5-49-31-86-20-148 9-49 27-91 19-141"
            stroke="#789351"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M289 437c4-62-31-89-17-147"
            stroke="#a4ae69"
            strokeOpacity=".76"
            strokeWidth="1.1"
          />
          <g className="botanical-leaves">
            <path
              d="M277 365c-56 14-105-8-114-65 31 17 78-3 114 65Z"
              fill={`url(#${id}-green)`}
              stroke="#a1ad69"
              strokeOpacity=".55"
            />
            <path
              d="M274 363c-27-26-59-29-98-50m64 29-21-18m-1 8-24 1"
              stroke="#c0cc7d"
              strokeOpacity=".55"
            />
            <path
              d="M268 333c42-65 104-41 129-70-4 55-43 94-129 70Z"
              fill={`url(#${id}-green)`}
              stroke="#a1ad69"
              strokeOpacity=".55"
            />
            <path
              d="M271 331c45-10 86-30 117-59m-75 48 21 6m-1-13 11-16"
              stroke="#d3d98f"
              strokeOpacity=".57"
            />
            <path
              d="M271 282c-47 0-77-22-80-66 19 21 58 15 80 66Z"
              fill={`url(#${id}-green)`}
              stroke="#b1ba75"
              strokeOpacity=".55"
            />
            <path
              d="M268 279c-17-17-44-26-64-49"
              stroke="#c0cc7d"
              strokeOpacity=".55"
            />
            <path
              d="M249 345q-7-15-14-25m-8 25q-20 0-34-8m35-3q-7-11-14-17m-8 9q-8 1-15-3M294 323q8-17 19-24m-4 21q12-5 26 0m7-14q4-12 11-17m2 9q10-1 18-2M252 268q-2-14-9-21m-2 14q-12 1-20-2m10-7q-4-11-14-19"
              stroke="#c5ca84"
              strokeOpacity=".28"
              strokeWidth=".68"
            />
          </g>
          <path
            className="botanical-bud"
            d="M288 174c-24-11-29-39-13-54 13 11 34 7 40 26-2 15-13 25-27 28Z"
            fill={`url(#${id}-green)`}
            stroke="#d5b75b"
          />
          <g className="botanical-bloom">
            <circle cx="288" cy="151" r="150" fill={`url(#${id}-aura)`} />
            <g transform={`translate(288 151) scale(${width} 1)`}>
              {drawnPetals.map(
                ({ inside, angle, reach, width, tip, delay }) => (
                  <g key={`${inside}-${angle}`} transform={`rotate(${angle})`}>
                    <g
                      className="unfurl-petal"
                      style={{ "--petal-time": `${delay}s` } as CSSProperties}
                    >
                      <path
                        d={`M-7-37C-${width}-${reach * 0.53} -${width * 0.84}-${reach * 0.82} ${tip}-${reach} C${tip + width * 0.78}-${reach * 0.86} ${width * 1.05}-${reach * 0.68} 8-39Z`}
                        fill={`url(#${id}-${inside && face > 0 ? "gold" : "gold-rear"})`}
                        stroke="#ffc863"
                        strokeOpacity={inside ? ".48" : ".31"}
                        strokeWidth={inside ? "0.73" : "0.52"}
                      />
                      <path
                        d={`M${tip}-${reach - 6}Q${tip * 0.57 + 6}-${reach * 0.7} 3-44`}
                        stroke="#fff0b0"
                        strokeOpacity={inside ? ".38" : ".24"}
                        strokeWidth=".7"
                      />
                    </g>
                  </g>
                ),
              )}
              {face < 0 ? (
                <>
                  <circle
                    r="48"
                    fill={`url(#${id}-green)`}
                    stroke="#b2b96e"
                    strokeOpacity=".47"
                  />
                  {Array.from({ length: 9 }, (_, index) => (
                    <path
                      key={index}
                      d="M-8-6Q-17-30 0-61 17-30 8-6Z"
                      transform={`rotate(${index * 40})`}
                      fill={`url(#${id}-green)`}
                      stroke="#9fb764"
                      strokeOpacity=".56"
                    />
                  ))}
                  <circle r="7" fill="#779547" stroke="#bbc876" />
                </>
              ) : (
                <>
                  <circle
                    r="53"
                    fill={`url(#${id}-disk)`}
                    stroke="#b77432"
                    strokeWidth="6"
                  />
                  {Array.from({ length: 152 }, (_, i) => {
                    const distance = Math.sqrt(i / 152) * 49;
                    const angle = i * 2.399963;
                    return (
                      <circle
                        key={i}
                        cx={Math.cos(angle) * distance}
                        cy={Math.sin(angle) * distance}
                        r={1.3 + (i % 5) * 0.37}
                        fill={i % 4 ? "#b36e34" : "#f1b554"}
                        opacity={0.55 + (i % 4) * 0.12}
                      />
                    );
                  })}
                </>
              )}
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

"use client";

import { useId } from "react";
import { gift } from "@/data/personalization";
import { seededRandom } from "@/utils/mission";

const rng = seededRandom(2630);
const snow = Array.from({ length: 94 }, () => ({
  x: 89 + rng() * 630,
  y: 55 + rng() * 278,
  r: 0.5 + rng() ** 2 * 2.1,
  alpha: 0.18 + rng() * 0.68,
}));
const wood = Array.from({ length: 52 }, (_, i) => {
  const y = 372 + (i / 52) ** 0.84 * 245;
  const x = rng() * 440 - 37;
  return `M${x.toFixed(1)} ${y.toFixed(1)}q${(110 + rng() * 140).toFixed(1)} ${(rng() * 9 - 4).toFixed(1)} ${(240 + rng() * 630).toFixed(1)} ${(rng() * 11 - 5).toFixed(1)}`;
}).join("");
const winterBuildings = Array.from({ length: 39 }, (_, i) => {
  const x = 70 + i * 17;
  const height = 14 + rng() * 83;
  const width = 9 + rng() * 27;
  return {
    x,
    y: 334 - height,
    width,
    height,
    light: Array.from({ length: 4 }, () => rng() > 0.46),
  };
});
const garlandBulbs = Array.from({ length: 31 }, (_, index) => {
  const x = 79 + index * 21;
  const segment = ((x - 66) % 327) / 327;
  return {
    x,
    y: 43 + Math.sin(segment * Math.PI) * 26 + (index % 3) * 2.2,
  };
});
const treeLamps = [
  [794, 256],
  [810, 274],
  [785, 285],
  [822, 291],
  [797, 302],
  [774, 309],
  [830, 318],
  [789, 327],
  [808, 333],
  [766, 337],
  [839, 341],
];

type Props = {
  latte: boolean;
  chocolate: boolean;
  book: boolean;
  vase: boolean;
};

export function CafeArtwork({ latte, chocolate, book, vase }: Props) {
  const id = useId();
  return (
    <svg
      className="cafe-illustration"
      viewBox="0 0 900 620"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-wall`} x2="1" y2=".8">
          <stop stopColor="#171c26" />
          <stop offset=".53" stopColor="#372a24" />
          <stop offset="1" stopColor="#65412a" />
        </linearGradient>
        <linearGradient id={`${id}-outside`} x2="0" y2="1">
          <stop stopColor="#101b33" />
          <stop offset=".69" stopColor="#2b4d64" />
          <stop offset="1" stopColor="#8797a0" />
        </linearGradient>
        <linearGradient id={`${id}-table`} x2=".25" y2="1">
          <stop stopColor="#3d2929" />
          <stop offset=".29" stopColor="#76513b" />
          <stop offset=".66" stopColor="#9a643e" />
          <stop offset="1" stopColor="#3c2722" />
        </linearGradient>
        <linearGradient id={`${id}-cup`} x2="1" y2=".34">
          <stop stopColor="#866458" />
          <stop offset=".2" stopColor="#c8af93" />
          <stop offset=".51" stopColor="#fff2da" />
          <stop offset=".76" stopColor="#e6c5a0" />
          <stop offset="1" stopColor="#8f6450" />
        </linearGradient>
        <linearGradient id={`${id}-pages`} x2="1" y2=".3">
          <stop stopColor="#d5a476" />
          <stop offset=".48" stopColor="#fff0c6" />
          <stop offset=".69" stopColor="#e3bf8e" />
          <stop offset="1" stopColor="#ddc195" />
        </linearGradient>
        <linearGradient id={`${id}-vase`} x2="1" y2=".3">
          <stop stopColor="#2c5556" />
          <stop offset=".48" stopColor="#6ca3a2" />
          <stop offset=".67" stopColor="#86aaaa" />
          <stop offset="1" stopColor="#37464d" />
        </linearGradient>
        <linearGradient id={`${id}-petal`} x2="0" y2="1">
          <stop stopColor="#ffe278" />
          <stop offset=".63" stopColor="#e8a236" />
          <stop offset="1" stopColor="#9e5629" />
        </linearGradient>
        <radialGradient id={`${id}-light`}>
          <stop stopColor="#ffd28c" stopOpacity=".55" />
          <stop offset=".56" stopColor="#eea55c" stopOpacity=".17" />
          <stop offset="1" stopColor="#ed995f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-bulb`}>
          <stop stopColor="#ffe7a7" stopOpacity=".94" />
          <stop offset=".18" stopColor="#eea957" stopOpacity=".68" />
          <stop offset="1" stopColor="#eea957" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-moonlit`}>
          <stop stopColor="#c9e0f8" stopOpacity=".42" />
          <stop offset=".15" stopColor="#add2ed" stopOpacity=".23" />
          <stop offset="1" stopColor="#8dbad8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-tree`} x2=".85" y2="1">
          <stop stopColor="#657768" />
          <stop offset=".4" stopColor="#37554a" />
          <stop offset="1" stopColor="#1b2f30" />
        </linearGradient>
        <linearGradient id={`${id}-votive`} x2=".95" y2=".15">
          <stop stopColor="#8f5638" />
          <stop offset=".48" stopColor="#f0bd7a" />
          <stop offset="1" stopColor="#975b33" />
        </linearGradient>
        <linearGradient id={`${id}-steam`} x2="0" y2="1">
          <stop stopColor="#fff8e2" stopOpacity="0" />
          <stop offset=".58" stopColor="#fff8e2" stopOpacity=".64" />
          <stop offset="1" stopColor="#fff8e2" stopOpacity=".87" />
        </linearGradient>
        <pattern
          id={`${id}-woodgrain`}
          width="150"
          height="43"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-2)"
        >
          <path
            d="M0 11c40-5 73 8 150 0M0 26c52 8 90-6 150-1m-150 4c52 8 90-6 150-1m-150 9c29-5 31 4 64 0s65-5 86-2"
            stroke="#e5af70"
            strokeOpacity=".19"
            strokeWidth=".65"
          />
          <path
            d="M74 32c7-3 24-3 31 0-3 3-23 5-31 0Z"
            stroke="#3f251d"
            strokeOpacity=".34"
            strokeWidth=".75"
          />
        </pattern>
        <radialGradient id={`${id}-shade`} cx=".53" cy=".47" r=".7">
          <stop offset=".49" stopColor="#060a13" stopOpacity="0" />
          <stop offset="1" stopColor="#060a13" stopOpacity=".57" />
        </radialGradient>
        <clipPath id={`${id}-window`}>
          <path d="M77 49h645v293H77Z" />
        </clipPath>
      </defs>

      <path d="M0 0h900v620H0Z" fill={`url(#${id}-wall)`} />
      <g stroke="#bd7f5d" strokeOpacity=".13">
        <path d="M737 42h163m-163 42h163m-163 42h163m-163 42h163m-163 42h163m-163 42h163m-163 42h163m-163 42h163M748 0v42m51 0v42m49 0v42m-61 0v42m54 0v42m-62 0v42m67 0v42m-65 0v42" />
      </g>
      <path
        d="M58 31h683v329H58Z"
        fill="#291f20"
        stroke="#ac795d"
        strokeOpacity=".49"
        strokeWidth="3"
      />
      <path d="M77 49h645v293H77Z" fill={`url(#${id}-outside)`} />
      <g clipPath={`url(#${id}-window)`}>
        <g className="cafe-window-distance">
          <ellipse
            cx="560"
            cy="125"
            rx="181"
            ry="125"
            fill={`url(#${id}-moonlit)`}
          />
          <circle cx="563" cy="115" r="43" fill="#cbdfeb" opacity=".94" />
          <circle cx="569" cy="111" r="36" fill="#dfebea" opacity=".78" />
          <circle cx="553" cy="109" r="8" fill="#afccd9" opacity=".49" />
          <circle cx="577" cy="132" r="12" fill="#adcad4" opacity=".46" />
          <path
            d="m59 282 86-62 37 18 37-23 86 59 91-80 50 29 22-12 93 89 78-65 96 41v67H59Z"
            fill="#2e4d60"
          />
          <path
            d="m118 239 27-19 37 18 37-23 43 30-38-14-21 14-22-3-36-11-26 20m224 8 53-65 50 29 22-12 38 34-35-21-20 15-40-22-68 58"
            fill="#8fadb9"
            opacity=".41"
          />
          {winterBuildings.map(({ x, y, width, height, light }, i) => (
            <g key={i}>
              <path
                d={`M${x} 337v-${height + 3}h${width}v${height + 3}Z`}
                fill={i % 3 ? "#182e42" : "#19384c"}
                stroke="#446176"
                strokeWidth=".45"
              />
              <path
                d={`M${x} ${y}h${width}`}
                stroke="#a8c4cc"
                strokeOpacity=".57"
                strokeWidth="1.3"
              />
              {light.map(
                (on, j) =>
                  on && (
                    <path
                      key={j}
                      d={`M${x + 3 + (j % 2) * 5} ${y + 7 + j * 6}h3`}
                      stroke={j % 3 ? "#cba56e" : "#d9b582"}
                      strokeWidth="2"
                    />
                  ),
              )}
            </g>
          ))}
        </g>
        <path
          d="M68 339q53-12 130-3t102 0 108-1 113 0 108-1 114 5v12H68Z"
          fill="#c9dce0"
          fillOpacity=".64"
        />
        <g className="cafe-window-snow">
          {snow.map((flake, i) => (
            <circle
              key={i}
              cx={flake.x}
              cy={flake.y}
              r={flake.r}
              fill="#eaf5fb"
              opacity={flake.alpha}
            />
          ))}
        </g>
        <path
          d="M78 84q19-9 52-19m-52 26 26-9m-28 235q22 8 44-2m-43 11q18 5 77 3m526-273-10 5m56-15-63 26m53-7-31 15m29 238-28-8m34 12-62-4"
          stroke="#d2e8ec"
          strokeOpacity=".34"
          strokeLinecap="round"
        />
        <path
          d="M97 100 228 49h36L95 128zm264 143L660 70h23L358 276z"
          fill="#bcdce2"
          opacity=".075"
        />
      </g>
      <g fill="#573e39" stroke="#b18368" strokeOpacity=".59">
        <path d="M64 36h670v14H64Z" />
        <path d="M64 341h671v14H64Z" />
        <path d="M385 50h13v291h-13Z" />
        <path d="M76 191h647v10H76Z" />
      </g>
      <path
        d="M47 354h702l18 16H32Z"
        fill="#805b4b"
        stroke="#af8163"
        strokeOpacity=".61"
      />
      <path d="M33 370h728l-13 9H48Z" fill="#3f2a28" />
      <path
        d="M56 43q170 47 337 0 168 46 340 0"
        stroke="#222b28"
        strokeWidth="4"
      />
      <path
        d="M59 42q168 43 334 0 169 44 338 0"
        stroke="#65806a"
        strokeOpacity=".62"
        strokeDasharray="3 4"
        strokeWidth="3"
      />
      <g className="cafe-festive-lights">
        {garlandBulbs.map(({ x, y }, index) => (
          <g key={index}>
            <circle
              cx={x}
              cy={y}
              r={index % 4 === 0 ? 12 : 9}
              fill={`url(#${id}-bulb)`}
            />
            <ellipse
              cx={x}
              cy={y}
              rx="1.8"
              ry="2.4"
              fill={index % 5 ? "#ffe9ae" : "#f1ae76"}
            />
          </g>
        ))}
      </g>
      <path d="M812 0v86" stroke="#b08c68" strokeWidth="3" />
      <ellipse cx="793" cy="243" rx="245" ry="240" fill={`url(#${id}-light)`} />
      <path
        d="M801 78h23l30 66h-84Z"
        fill="#99704e"
        stroke="#f1cd8a"
        strokeOpacity=".59"
      />
      <path d="M793 126h42l19 18h-84Z" fill="#c69865" />
      <ellipse cx="812" cy="145" rx="42" ry="6" fill="#ffe1a5" />
      <path
        d="M791 141 726 375h172l-69-234Z"
        fill={`url(#${id}-light)`}
        opacity=".31"
      />
      <g>
        <path d="M792 340h15v26h-15" fill="#653f31" />
        <path
          d="M800 227c4 17 15 33 27 47l-14-3c5 14 19 29 28 37l-16-4c9 20 19 31 30 44-35 6-74 7-111-1 15-12 27-25 33-42l-16 5c12-11 22-26 28-39l-14 4c12-16 21-32 25-48Z"
          fill={`url(#${id}-tree)`}
          stroke="#758874"
          strokeOpacity=".6"
        />
        <path
          d="M786 272q16 10 35 12m-46 16q25 16 59 17m-67 11q32 16 74 12"
          stroke="#ba9e69"
          strokeOpacity=".62"
        />
        <path
          d="m799 217 2 5 6 .6-4 3 .8 5-4.8-2.5-4.6 2.7.8-5-4.1-3.4 5.6-.5Z"
          fill="#ffe1a0"
        />
        {treeLamps.map(([x, y], index) => (
          <g key={index}>
            <circle cx={x} cy={y} r="7" fill={`url(#${id}-bulb)`} />
            <circle
              cx={x}
              cy={y}
              r={index % 4 === 0 ? 2.55 : 1.65}
              fill={index % 4 === 0 ? "#d18964" : "#fce5ac"}
            />
          </g>
        ))}
      </g>
      <path
        d="M0 404 825 363l75 36v221H0Z"
        fill={`url(#${id}-table)`}
        stroke="#ac7759"
        strokeOpacity=".7"
        strokeWidth="2"
      />
      <path d="M0 404 825 363l75 36v221H0Z" fill={`url(#${id}-woodgrain)`} />
      <path d={wood} stroke="#39231f" strokeOpacity=".42" />
      <path
        d="M0 482c249-8 505-25 900-51M0 552c253-5 583-22 900-42m-900 101 900-30"
        stroke="#39241f"
        strokeOpacity=".63"
        strokeWidth="2"
      />
      <ellipse
        cx="599"
        cy="414"
        rx="297"
        ry="117"
        fill={`url(#${id}-light)`}
        opacity=".46"
      />
      <g>
        <ellipse
          cx="814"
          cy="487"
          rx="49"
          ry="14"
          fill="#211a1b"
          opacity=".62"
        />
        <ellipse
          cx="814"
          cy="463"
          rx="72"
          ry="55"
          fill={`url(#${id}-light)`}
          opacity=".51"
        />
        <path
          d="M790 444h46l-5 38c-6 8-31 8-37 0Z"
          fill={`url(#${id}-votive)`}
          stroke="#e2ae77"
          strokeOpacity=".72"
        />
        <ellipse
          cx="813"
          cy="444"
          rx="23"
          ry="7"
          fill="#edc383"
          stroke="#f9dba0"
          strokeOpacity=".76"
        />
        <ellipse
          cx="813"
          cy="445"
          rx="17"
          ry="4.5"
          fill="#8f5835"
          opacity=".84"
        />
        <path
          className="cafe-candle-flame"
          d="M811 445c-7-5-1-10 5-21 0 7 7 13 3 17-1 3-4 4-8 4Z"
          fill="#ffedb3"
        />
        <path
          d="M797 457l3 20m6-23 1 25m14-23-1 23m7-23-2 20"
          stroke="#fae3b7"
          strokeOpacity=".38"
        />
      </g>

      <g transform="translate(350 343)">
        <path
          d="M-33 4-30-1l11-4 7-10h23L23-8l10 3v9Z"
          fill="#844536"
          stroke="#d7a17b"
        />
        <path d="M-11-12H8l11 7h-35Z" fill="#7899a2" />
        <path d="M29-4h5" stroke="#ffe3a3" strokeWidth="2" />
        <circle cx="-19" cy="5" r="5" fill="#252a34" stroke="#9d9489" />
        <circle cx="22" cy="5" r="5" fill="#252a34" stroke="#9d9489" />
      </g>

      <g className="cafe-vase" data-on={vase}>
        <ellipse
          className="cafe-vase-glow"
          cx="710"
          cy="263"
          rx="118"
          ry="108"
          fill={`url(#${id}-light)`}
        />
        <ellipse
          cx="711"
          cy="427"
          rx="59"
          ry="15"
          fill="#2e211f"
          fillOpacity=".66"
        />
        <path
          d="M712 381c-16-35 14-82-7-129M711 349c-13-16-34-19-55-32m57 11c18-6 33-19 46-37"
          stroke="#697548"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M709 347c-27 8-52-6-60-35 28 4 49 6 60 35Zm3-19c10-27 43-26 52-48 0 33-19 53-52 48Z"
          fill="#65814f"
          stroke="#9fac72"
          strokeOpacity=".57"
        />
        <path
          d="M691 358c7 10 7 17 1 23-17 16-14 42 11 47h17c28-8 28-29 11-47-6-7-6-14 2-23Z"
          fill={`url(#${id}-vase)`}
          stroke="#a2bfbb"
          strokeOpacity=".62"
        />
        <path
          d="M695 403c-1-11 3-21 8-25m-9 41c6 4 11 5 16 5"
          stroke="#bfd3bc"
          strokeOpacity=".58"
        />
        <ellipse
          cx="712"
          cy="358"
          rx="20"
          ry="4"
          fill="#264649"
          stroke="#8baa9f"
        />
        <g transform="translate(704 260) rotate(11)">
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={i}
              d="M-7-22c-10-17-7-28 8-46 10 16 13 31 6 46Z"
              transform={`rotate(${i * 24})`}
              fill={`url(#${id}-petal)`}
              stroke="#f1bf5f"
              strokeOpacity=".78"
            />
          ))}
          <circle r="25" fill="#543424" stroke="#ac6d43" strokeWidth="4" />
          <circle
            r="19"
            fill="#684029"
            stroke="#e5a44f"
            strokeDasharray="1 3"
          />
          {Array.from({ length: 48 }, (_, i) => {
            const r = Math.sqrt(i / 48) * 17;
            return (
              <circle
                key={i}
                cx={Math.cos(i * 2.4) * r}
                cy={Math.sin(i * 2.4) * r}
                r="1"
                fill={i % 4 ? "#d1904b" : "#ac6239"}
              />
            );
          })}
        </g>
      </g>

      <g
        className="cafe-chocolate"
        data-on={chocolate}
        transform="translate(393 499) rotate(12)"
      >
        <ellipse cx="7" cy="14" rx="82" ry="18" fill="#392620" opacity=".66" />
        <path
          d="M-76-24h141l17 25-21 17H-72l-13-17Z"
          fill="#422637"
          stroke="#9f665f"
        />
        <g className="wrapper-foil">
          <path
            d="M-49-22H64l17 23-20 13H-51Z"
            fill="#98684b"
            stroke="#e3b98b"
          />
          <path d="M-49-18 63-17 68 7-48 9Z" fill="#4f3027" stroke="#b8785a" />
          {Array.from({ length: 14 }, (_, i) => (
            <rect
              key={i}
              x={-44 + (i % 7) * 15}
              y={-14 + Math.floor(i / 7) * 11}
              width="13"
              height="9"
              rx="1.2"
              fill="#6d4232"
              stroke="#b5795d"
              strokeWidth=".55"
            />
          ))}
        </g>
        <g className="wrapper-flap">
          <path
            d="M-76-24 58-23 66 12-71 18-84 1Z"
            fill="#7b4239"
            stroke="#c68b6b"
          />
          <path
            d="M-52-18H42v25h-94Z"
            fill="#ba815c"
            stroke="#e2b68a"
            strokeWidth=".8"
          />
          <path d="M-38-13H25v14h-63Z" fill="#643a35" />
          <path d="M-12-11-5-7-12 0l-6-7Z" stroke="#f2d092" />
          <path d="M-78-16l6 23m118-26 8 28" stroke="#d7a57e" />
        </g>
      </g>

      <g
        className="cafe-book"
        data-on={book}
        transform="translate(558 473) rotate(-13)"
      >
        <ellipse
          cx="13"
          cy="42"
          rx="119"
          ry="21"
          fill="#35221e"
          opacity=".72"
        />
        <path
          d="M-60-28H68l47 48-5 14-119 16-60-50Z"
          fill="#23423f"
          stroke="#9b956a"
        />
        <path
          d="M-63-6 73-15l37 35-116 24Z"
          fill={`url(#${id}-pages)`}
          stroke="#bea27c"
        />
        <path
          d="m-4 34 105-19m-101 24 106-18"
          stroke="#907757"
          strokeOpacity=".55"
        />
        <g className="cafe-book-pages">
          <path
            d="M-116-22c32-13 67-14 116 4 30-17 63-14 89-6l25 44c-41-6-67 1-111 22-37-22-75-28-111-20Z"
            fill={`url(#${id}-pages)`}
            stroke="#c2a079"
          />
          <path
            d="M0-17 3 42m-99-51c37-3 57-1 83 8m-84 1c37-3 57 0 85 10m-85 0c36-3 54 1 78 10m39-11 15-4 9 6 13-6 9 4 13-5"
            stroke="#8e6d4f"
            strokeOpacity=".64"
          />
          <g fill="#8a6c53">
            <circle cx="19" cy="9" r="2.2" />
            <circle cx="44" cy="11" r="2.2" />
            <circle cx="79" cy="4" r="2.2" />
          </g>
          <text
            x="24"
            y="-5"
            fill="#724b36"
            fontSize="8"
            fontFamily="var(--mono)"
          >
            LVL 27
          </text>
        </g>
        <g className="cafe-book-cover">
          <path
            d="M-64-28H68l42 45L-8 37l-60-37Z"
            fill="#305653"
            stroke="#8e9975"
          />
          <path
            d="M-50-22H57l36 35-94 14Z"
            stroke="#b1a16d"
            strokeWidth="1.15"
          />
          <path
            d="m8-10 18 7 8 10-21 6L-7 6l-7-10Z"
            fill="#497267"
            stroke="#c1a976"
          />
          <path d="m-63-20 53 53" stroke="#6a9584" strokeWidth="1.2" />
        </g>
      </g>

      <g className="cafe-cup" data-on={latte}>
        <ellipse
          cx="207"
          cy="469"
          rx="104"
          ry="29"
          fill="#382521"
          fillOpacity=".71"
        />
        <ellipse
          cx="207"
          cy="460"
          rx="91"
          ry="26"
          fill="#967866"
          stroke="#d8b899"
        />
        <ellipse cx="208" cy="456" rx="82" ry="17" fill="#d5b298" />
        <ellipse cx="207" cy="459" rx="69" ry="14" fill="#a78369" />
        <path
          d="M252 402c14-22 54-18 54 5 0 25-27 36-52 32v-12c14 1 37-8 37-20 0-12-21-12-33 3Z"
          fill={`url(#${id}-cup)`}
          stroke="#e8c6a3"
        />
        <path
          d="M137 382c1 52 19 72 59 80 32 7 64-9 73-32 5-13 8-25 10-48Z"
          fill={`url(#${id}-cup)`}
          stroke="#e4c3a5"
        />
        <path
          d="M156 404c2 18 8 29 21 40"
          stroke="#fff4de"
          strokeOpacity=".48"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse
          cx="208"
          cy="382"
          rx="71"
          ry="25"
          fill="#eed9ba"
          stroke="#f8e6c9"
          strokeWidth="1.8"
        />
        <ellipse
          cx="208"
          cy="382"
          rx="64"
          ry="19.8"
          fill="#9c582e"
          stroke="#be8050"
          strokeWidth="2"
        />
        <path d="M174 380c24-9 56-8 78 1-24 10-57 14-78-1Z" fill="#d09a63" />
        <g fill="none" stroke="#f5d9ad" strokeLinecap="round">
          <path
            d="M212 390c-4-8 13-11 12-15-4-4-14 1-16 5-4-6-14-8-17-3 1 7 15 7 21 13Z"
            strokeWidth="2"
          />
          <path
            d="M189 379c-5 6 6 8 13 10m30-13c3 6-6 10-11 12"
            strokeWidth="1.4"
          />
        </g>
        <text
          className="cafe-cup-name"
          x="206"
          y="432"
          textAnchor="middle"
          fill="#634235"
          fontFamily="var(--serif)"
          fontWeight="700"
          fontSize="15"
        >
          {gift.recipient.first}
        </text>
        <g
          className="cafe-steam"
          stroke={`url(#${id}-steam)`}
          strokeLinecap="round"
          strokeWidth="2.8"
        >
          <path d="M191 363c-15-14 15-28 1-46-5-7-5-15 1-23" />
          <path d="M209 357c6-12-8-18-4-28 4-10 20-17 14-31" />
          <path d="M224 364c8-10-2-18 7-28 6-7 12-12 8-22" />
        </g>
      </g>
      <path d="M0 0h900v620H0Z" fill={`url(#${id}-shade)`} />
    </svg>
  );
}

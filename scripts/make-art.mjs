import { writeFileSync } from "node:fs";

function prng(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const wrap = (width, height, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${body}</svg>\n`;
const save = (file, raw) =>
  writeFileSync(new URL(`../public/${file}`, import.meta.url), raw);
const petals = Array.from(
  { length: 12 },
  (_, i) =>
    `<path d="M32 15Q41 22 32 29Q23 22 32 15Z" transform="rotate(${i * 30} 32 32)"/>`,
).join("");
const emblem = `<path d="M32 3 57 17.5v29L32 61 7 46.5v-29Z" fill="#0e1b29" stroke="#536c76" stroke-width="1.2"/><path d="M7 23h7l4-4m39 23h-7l-4 4m1-34v6m-31 33v-6" fill="none" stroke="#67e8f9" stroke-width="1.25"/><g fill="#f5c451">${petals}</g><circle cx="32" cy="32" r="6" fill="#0d1921" stroke="#f5c451" stroke-width="1.5"/><g fill="#67e8f9"><circle cx="18" cy="19" r="2"/><circle cx="46" cy="46" r="2"/></g><circle cx="32" cy="32" r="1.8" fill="#f5c451"/>`;
save("favicon.svg", wrap(64, 64, emblem));
save(
  "assets/icons/app.svg",
  wrap(
    192,
    192,
    `<rect width="192" height="192" rx="35" fill="#050a14"/><g transform="translate(22 22) scale(2.3125)">${emblem}</g>`,
  ),
);

function skyline(warm) {
  const random = prng(warm ? 55771 : 18627);
  const stars = Array.from({ length: 195 }, () => {
    const x = Math.round(random() * 960);
    const y = Math.round(random() * 495);
    const size = random();
    return `<circle cx="${x}" cy="${y}" r="${size > 0.975 ? 2.2 : size * 1.35 + 0.15}" fill="${size > 0.87 ? "#ffeac2" : "#b4ddf0"}" opacity="${(0.14 + random() * 0.65).toFixed(2)}"/>`;
  }).join("");
  function buildings({ ground, step, size, height, fill, glass, detail }) {
    let svg = "";
    for (let x = -25; x < 985; x += step * (0.68 + random() * 0.56)) {
      const h = Math.round(height * (0.15 + 0.87 * random() ** 1.43));
      const w = Math.round(size * (0.55 + random() * 0.82));
      const y = ground - h;
      const roof = Math.round(Math.min(w * 0.15, h * 0.2));
      const side = Math.round(w * 0.22);
      svg += `<path d="M${x.toFixed(1)} ${ground}V${y + roof}l${side} -${roof}h${w - side}V${ground}Z" fill="${fill}" stroke="${glass}" stroke-opacity=".44" stroke-width=".8"/>`;
      svg += `<path d="M${(x + side).toFixed(1)} ${y}h${w - side}m-${w - side} 0v${h}" fill="none" stroke="${glass}" stroke-opacity=".33"/>`;
      if (random() > 0.69 && h > 30) {
        const xx = (x + w * 0.62).toFixed(1);
        svg += `<path d="M${xx} ${y - 16}v16" stroke="${glass}" opacity=".65"/><circle cx="${xx}" cy="${y - 16}" r="1.35" fill="#e6b967"/>`;
      }
      const paths = ["", ""];
      for (let j = y + 7; j < ground - 3; j += detail ? 6 : 5) {
        for (let z = side + 3; z < w - 2; z += detail ? 6 : 4) {
          if (random() < 0.51) continue;
          const ix = random() > 0.72 ? 1 : 0;
          paths[ix] += `M${(x + z).toFixed(1)} ${j}h${detail ? 2.9 : 1.9}`;
        }
      }
      svg += `<path d="${paths[0]}" stroke="${glass}" stroke-width="${detail ? 1.6 : 1.1}" opacity=".77"/><path d="${paths[1]}" stroke="${warm ? "#f2c16f" : "#eeb978"}" stroke-width="${detail ? 1.35 : 1}" opacity="${warm ? 0.66 : 0.53}"/>`;
    }
    return svg;
  }
  function tower(x, y, width, height, reverse) {
    const side = width * 0.22;
    const windowRows = Array.from(
      { length: Math.floor(height / 8) - 1 },
      (_, i) => {
        const yy = y + 14 + i * 8;
        return `M${x + side + 4} ${yy}h${width - side - 9}`;
      },
    ).join("");
    return `<g ${reverse ? `transform="translate(${x * 2 + width} 0) scale(-1 1)"` : ""}><path d="M${x} ${y + height}V${y + 8}L${x + side} ${y}h${width - side}v${height}Z" fill="url(#tower)" stroke="#456376" stroke-width="1"/><path d="M${x + side} ${y}v${height}m0 -${height - 1}h${width - side}" fill="none" stroke="#7dabc0" stroke-opacity=".56"/><path d="${windowRows}" stroke="#497a90" stroke-opacity=".36" stroke-width="2" stroke-dasharray="3 3"/><path d="M${x + width - 4} ${y + 5}v${height - 6}" stroke="${warm ? "#e1ab68" : "#90c5d2"}" stroke-opacity=".53"/><path d="M${x + width * 0.58} ${y - 26}v26" stroke="#6791a0" stroke-opacity=".75"/><circle cx="${x + width * 0.58}" cy="${y - 27}" r="1.8" fill="#ffc476"/></g>`;
  }
  const perspective = Array.from(
    { length: 26 },
    (_, i) => `M480 507L${-120 + i * 49} 760`,
  ).join("");
  const terraces = [521, 531, 544, 562, 585, 618, 661, 720]
    .map((y) => `M0 ${y}h960`)
    .join("");
  const ice = Array.from({ length: 145 }, (_, i) => {
    const x = Math.round(random() * 960);
    const y = Math.round(546 + random() * 214);
    return `M${x} ${y}l${((x - 480) / 50).toFixed(1)} ${(1 + random() * (i % 8)).toFixed(1)}`;
  }).join("");
  const evergreen = (x, ground, scale, decorated) => {
    const rng = prng(x);
    const branches = Array.from({ length: 33 }, (_, i) => {
      const y = 18 + i * 3.5;
      const width = (y * 0.43 + 2) * (0.7 + rng() * 0.5);
      const tip = (width * (0.76 + rng() * 0.3)).toFixed(1);
      const edge = (width * 0.63).toFixed(1);
      return `<path d="M0 ${(y - 14).toFixed(1)}Q${edge} ${y} ${tip} ${(y + 7).toFixed(1)}L0 ${(y + 4).toFixed(1)}-${tip} ${(y + 8).toFixed(1)}Q-${edge} ${y} 0 ${(y - 14).toFixed(1)}Z" fill="${i % 3 ? "#17343a" : "#34565c"}"/><path d="M-${tip} ${(y + 7).toFixed(1)}Q-${edge} ${y} 0 ${(y + 2).toFixed(1)}T${tip} ${(y + 6).toFixed(1)}" fill="none" stroke="#91b9bd" stroke-opacity=".39" stroke-width="${i % 4 ? ".65" : "1.4"}"/>`;
    }).join("");
    const lights = Array.from({ length: decorated ? 83 : 12 }, (_, i) => {
      const y = 15 + rng() * 107;
      const px = ((rng() - 0.5) * y * 0.88).toFixed(1);
      const color = i % 8 === 0 ? "#c4eeeb" : "#ffe6a6";
      return `<circle cx="${px}" cy="${y.toFixed(1)}" r="${i % 5 === 0 ? 2.5 : 1.1}" fill="${color}" opacity="${i % 4 === 0 ? ".88" : ".56"}"/>`;
    }).join("");
    return `<g transform="translate(${x} ${ground}) scale(${scale})"><ellipse cy="131" rx="62" ry="9" fill="#9ab3bd" opacity=".2"/><path d="M-3 128h6v12h-6Z" fill="#382c24"/>${branches}${lights}${decorated ? '<circle cy="4" r="15" fill="url(#spark)"/><path d="M0-4 2 2l6 1-5 4 1 6-4-3-5 3 1-6-5-4 6-1Z" fill="#fae4a4"/>' : ""}</g>`;
  };
  const coldGlow = warm
    ? ""
    : `<path d="M-80 392C212 392 445 125 1010 212C660 142 430 233 189 329C68 377 8 378-80 392Z" fill="url(#aurora)" opacity=".56"/><path d="M223 367C492 284 590 202 986 234C642 188 520 224 223 367Z" fill="url(#aurora)" opacity=".26"/><ellipse cx="668" cy="360" rx="330" ry="252" fill="url(#cityglow)" opacity=".67"/>`;
  return `<defs>
  <linearGradient id="sky" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#060c18"/><stop offset=".51" stop-color="${warm ? "#1b2030" : "#11283b"}"/><stop offset=".72" stop-color="${warm ? "#44302f" : "#24475b"}"/><stop offset="1" stop-color="#0b1926"/></linearGradient>
  <radialGradient id="haze" cx=".52" cy=".69" r=".63"><stop stop-color="${warm ? "#d09260" : "#5f9caa"}" stop-opacity=".41"/><stop offset="1" stop-color="#20374d" stop-opacity="0"/></radialGradient>
  <linearGradient id="street" x2="0" y2="1"><stop stop-color="${warm ? "#362b30" : "#1a374a"}"/><stop offset="1" stop-color="#080f1c"/></linearGradient>
  <linearGradient id="tower" x2="1" y2=".5"><stop stop-color="#0d1f30"/><stop offset=".38" stop-color="#132a3a"/><stop offset="1" stop-color="#183245"/></linearGradient>
  <linearGradient id="fog" x2="0" y2="1"><stop stop-color="#a0cbd1" stop-opacity="0"/><stop offset=".52" stop-color="#9cc5cf" stop-opacity=".14"/><stop offset="1" stop-color="#a0cbd1" stop-opacity="0"/></linearGradient>
  <radialGradient id="edge" cx=".51" cy=".46" r=".73"><stop offset=".32" stop-color="#050b13" stop-opacity="0"/><stop offset="1" stop-color="#030813" stop-opacity=".73"/></radialGradient>
  ${warm ? "" : '<linearGradient id="aurora" x1="0" x2="1" y2="0"><stop stop-color="#1c618d" stop-opacity="0"/><stop offset=".57" stop-color="#4ca2a1" stop-opacity=".28"/><stop offset="1" stop-color="#6389d7" stop-opacity="0"/></linearGradient><radialGradient id="cityglow"><stop stop-color="#388cb1" stop-opacity=".4"/><stop offset="1" stop-color="#388cb1" stop-opacity="0"/></radialGradient><radialGradient id="spark"><stop stop-color="#ffcc75" stop-opacity=".84"/><stop offset="1" stop-color="#ffcc75" stop-opacity="0"/></radialGradient>'}
  </defs>
  <path d="M0 0h960v760H0Z" fill="url(#sky)"/><path d="M0 0h960v650H0Z" fill="url(#haze)"/>
  <g>${stars}</g>
  ${coldGlow}
  <path d="M0 475 69 460 100 468 153 447 190 457 234 424 252 427 281 407 323 442 350 427 371 433 411 455 450 439 514 447 572 415 607 400 627 411 655 407 709 441 753 438 803 464 866 441 922 451 960 438v105H0Z" fill="#1c364a" opacity=".77"/>
  <path d="m157 448 77-24 18 3 29-20 42 35-42-24-20 17-21-5-34 13m343-17 58-26 20 11 28-4 54 34-55-26-15 4-30-12-30 18" fill="#98b4bf" opacity=".32"/>
  ${buildings({ ground: 533, step: 15, size: 17, height: 102, fill: "#193344", glass: "#588da2", detail: false })}
  <path d="M0 490h960v44H0Z" fill="url(#fog)"/>
  ${buildings({ ground: 556, step: 23, size: 27, height: 142, fill: "#102538", glass: "#426b7c", detail: false })}
  ${tower(106, 366, 58, 225, false)}${tower(731, 344, 59, 234, true)}${tower(813, 408, 48, 188, true)}
  ${buildings({ ground: 604, step: 38, size: 39, height: 148, fill: "#0c1d2b", glass: "#31576b", detail: true })}
  <path d="M0 585 443 529h71L960 586v174H0Z" fill="url(#street)"/>
  <path d="M0 651 470 521 480 521 95 760H0Zm960 10L493 522h-10l362 238h115Z" fill="#0c1928" stroke="#5c8397" stroke-opacity=".31"/>
  <path d="${perspective}${terraces}" stroke="#6b98a9" stroke-width=".8" opacity=".17"/><path d="${ice}" stroke="#9fc0c7" stroke-width="1.3" opacity=".22"/>
  <path d="M0 676 466 532M960 682 497 532" stroke="#99c0cf" opacity=".38" stroke-width="3" stroke-dasharray="12 13"/><path d="M349 760 480 529 588 760" fill="none" stroke="${warm ? "#d2a472" : "#7aadc0"}" stroke-opacity=".43" stroke-dasharray="8 12"/>
  <path d="M0 580 42 586l58-8 48 16 78-7 29 4m466 2 70-11 76 10 54-11 39 5" fill="none" stroke="#a9c4cd" stroke-width="2" opacity=".39"/>
  ${warm ? "" : `${evergreen(855, 554, 0.62, false)}${evergreen(908, 522, 1.27, true)}${evergreen(959, 557, 0.98, false)}${evergreen(55, 546, 0.8, false)}<path d="M0 604C155 568 206 591 312 585m375-13c87 3 180 16 273-5" fill="none" stroke="#c5d6d8" stroke-opacity=".44" stroke-width="2.3"/>`}
  <path d="M0 0h960v760H0Z" fill="url(#edge)"/>`;
}
save("assets/images/winter-blue.svg", wrap(960, 760, skyline(false)));
save("assets/images/winter-gold.svg", wrap(960, 760, skyline(true)));

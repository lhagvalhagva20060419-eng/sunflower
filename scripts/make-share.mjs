import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const root = new URL("../", import.meta.url);
const assets = new URL("public/assets/", root);

async function inline(file, mime) {
  const data = await readFile(new URL(file, root));
  return `data:${mime};base64,${data.toString("base64")}`;
}

const [city, mark, latin, cyrillic, cyrillicExt] = await Promise.all([
  inline("public/assets/images/winter-gold.svg", "image/svg+xml"),
  inline("public/assets/icons/app.svg", "image/svg+xml"),
  inline(
    "node_modules/@fontsource-variable/noto-sans/files/noto-sans-latin-wght-normal.woff2",
    "font/woff2",
  ),
  inline(
    "node_modules/@fontsource-variable/noto-sans/files/noto-sans-cyrillic-wght-normal.woff2",
    "font/woff2",
  ),
  inline(
    "node_modules/@fontsource-variable/noto-sans/files/noto-sans-cyrillic-ext-wght-normal.woff2",
    "font/woff2",
  ),
]);

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 192, height: 192 } });
  await page.setContent(
    `<style>body{margin:0}img{display:block;width:192px;height:192px}</style><img alt="" src="${mark}">`,
  );
  await page.screenshot({
    path: new URL("icons/app.png", assets).pathname,
    omitBackground: true,
  });

  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(`<html lang="mn"><style>
  @font-face{font-family:Noto;src:url(${latin});font-weight:100 900}
  @font-face{font-family:Noto;src:url(${cyrillic});font-weight:100 900;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
  @font-face{font-family:Noto;src:url(${cyrillicExt});font-weight:100 900;unicode-range:U+0460-052F,U+1C80-1C8A,U+A640-A69F}
  *{box-sizing:border-box}body{margin:0;background:#081321;color:#f5f7fa;font-family:Noto,sans-serif}
  .city,.overlay{position:absolute;inset:0 0 0 29%;width:71%;height:100%;object-fit:cover;object-position:center 65%}
  .overlay{background:linear-gradient(90deg,#081321,transparent 73%),linear-gradient(0deg,#08132151,transparent)}
  article{position:absolute;inset:39px;display:grid;align-content:center;justify-items:start;padding:35px 51px;border:1px solid #547489}
  .logo{width:77px;margin-left:-10px;margin-bottom:22px}h1{font-weight:850;font-size:100px;line-height:.91;margin:0;letter-spacing:-8px}
  strong{color:#f5c451;font-weight:850}p{color:#c6d4dd;font-size:25px;margin:24px 0 0}
  .year{position:absolute;right:61px;bottom:46px;font-weight:700;font-size:36px;letter-spacing:2px;color:#ffe29f}
  </style><img class="city" src="${city}" alt=""><div class="overlay"></div><article>
  <img class="logo" src="${mark}" alt=""><h1>OPERATION<br><strong>SUNFLOWER</strong></h1>
  <p>Шинэ он. Шинэ боломж. Шинэ аялал.</p><span class="year">2027</span></article></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL("images/share.png", assets).pathname });
} finally {
  await browser.close();
}

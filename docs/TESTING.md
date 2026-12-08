# Testing

Verified on December 7, 2026 with Node.js 26.13.1 and npm 11.20.0. The development server and the independent production static preview both returned HTTP 200 for the opening.

| Check                                      | Result                                                                                            |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `npm run lint`                             | Passed                                                                                            |
| `npm run typecheck`                        | Passed                                                                                            |
| `npm run test`                             | 26 Vitest tests passed                                                                            |
| `npm run build`                            | Passed. Prerendered the opening into `out/index.html` and produced assets and a 404 page.         |
| `npm run test:e2e` with cross-browser mode | 24 passed. Chromium ran 22 cases, with one full-navigation smoke case each in Firefox and WebKit. |

## Reproduce

```sh
npm ci
npm run lint
npm run typecheck
npm run test
npx playwright install chromium
npm run test:e2e
```

Playwright builds and serves the production export when port 4173 is free. For additional engine smoke tests, install Firefox and WebKit and run `SUNFLOWER_CROSS_BROWSER=1 npm run test:e2e`. Playwright’s `--with-deps` installer can provide browser system dependencies on a clean Linux test host. [Playwright browser setup](https://playwright.dev/docs/browsers)

The unit tests cover Unicode name normalization, valid aliases, invalid inputs, fictional path validation, network rewards, scene progression, bloom state, the midnight boundary, the storage allowlist, and restart. The browser suite covers the complete journey and both valid PNG files, every chapter at 320, 375, 390, 430, 520, 768, 1024, 1440, and 1920 pixels, 844 × 390 landscape, touch, keyboard, opt-in Web Audio, reduced motion, WebGL success and context loss, SVG fallback, optional skip and resume, and the countdown on both sides of midnight. It checks progressive terminal typing, verification, the transition into the journey, arrival of the personalized packet, the year update, and the sealed letter. The axe-core scan covers every scene and settings against its WCAG 2.0 and 2.1 A and AA rules.

The desktop journey sends a unique test value through the wish interaction, checks that the field clears, and inspects HTTP requests, cookies, localStorage, and sessionStorage. It checks the name alias against persisted data and records console and page errors. A separate test starts with WebGL disabled and follows the story through the fallback art.

The full run passed in Chromium 159, Firefox 159, and WebKit 27.2. The desktop journey completed without browser console or page errors. The axe scan reported zero violations in the tested states. The WebKit run used the required WPE libraries in a temporary browser cache because the workstation lacked those system packages. Initial runs with concurrent software-rendered browsers timed out on this workstation. The completed run used `SUNFLOWER_QA_HARDWARE=1` for Chromium to select ANGLE OpenGL on the local Intel GPU. The standard software renderer remains the default for systems without a GPU.

## Visual review

```sh
npm run build
npm run preview
```

In another terminal run `SUNFLOWER_QA_NARROW=1 npm run qa:visual`. The script captures all ten scenes at 1440 × 900, 390 × 844, and 320 × 690, with closed and open gift and envelope views at each size. Desktop uses the Three.js art. Mobile uses the lightweight SVG mode. The review used the local GPU and produced 36 scene screenshots, three comparisons with the December 2 baseline, a 1200 × 675 voucher, and a 1200 × 1850 greeting in `artifacts/visual/premium/`. Comparing the screenshots led to changes to the portrait career layout and the café touch targets, which were checked again at the updated sizes.

## Performance

`npm run qa:performance` measures the production preview in Chromium 159.0.8154.6. It records three cold browser contexts at 390 × 844 and 2× DPI, with a 4× CPU slowdown and a simulated network of 100 ms latency, 1.6 Mbps down, and 0.75 Mbps up.

| Opening metric                                           | Median  |
| -------------------------------------------------------- | ------- |
| First contentful paint                                   | 0.96 s  |
| Largest contentful paint                                 | 1.05 s  |
| Successful name response, measured from navigation start | 3.95 s  |
| Verification after the form was submitted                | 0.98 s  |
| Initial compressed JavaScript transfer                   | 157 KiB |
| Total initial transfer                                   | 400 KiB |

The name response ranged from 3.82 to 4.07 seconds across the three samples. That time includes filling the form and the verification animation. Each sample deferred the Three.js code beyond the opening screen. The upgrade increased the initial transfer median from 347 to 400 KiB and the median largest contentful paint from 0.80 to 1.05 seconds. The exact samples and request paths are in `artifacts/performance-premium.json`. This was a local lab measurement. Performance on physical mobile hardware and a live host remains unmeasured.

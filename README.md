# Operation Sunflower

A Mongolian interactive New Year gift from Лхагва to Б. Анхтогос for December 31, 2026. The ten scenes move from a snowy, futuristic Ulaanbaatar through a fictional packet puzzle, a growing sunflower, a winter café, and a fireworks finale. The recipient can move at her own pace. Exploring the full story takes roughly four to six minutes.

## Run locally

Use Node.js 22.12 or later and npm.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The opening accepts `Анхтогос`, `Б. Анхтогос`, `Anhtogos`, and the additional configured variations.

Use the left and right arrow keys to change chapters and Tab to reach interactive objects. The settings panel offers motion controls, sound, and a lightweight 2D mode.

```sh
npm run build
npm run preview
```

The build writes the deployable site to `out/`. The preview serves that folder at [http://127.0.0.1:4173](http://127.0.0.1:4173).

## What’s inside

- Ten cinematic scenes, live Ulaanbaatar countdown, local progress, and replay. A typing terminal opens the story, the fictional packet delivers a New Year message, and a sunflower-sealed envelope closes it.
- Three.js sunflower growth and gift box with original animated SVG versions. Canvas provides snowfall, sparks, floating petals, and fireworks.
- Browser-generated PNGs for the coffee voucher and final greeting, including the developer’s note. An opt-in procedural score moves from scanning tones to winter ambience and celebration.
- Next.js App Router, React, strict TypeScript, Zustand, Tailwind CSS with authored scene styles, and locally bundled fonts. Vitest, Playwright, and axe-core cover logic and browser behavior.

## Verify

```sh
npm run lint
npm run typecheck
npm run test
npx playwright install chromium
npm run test:e2e
```

Playwright boots the static export automatically when the preview port is free. See [test results and reproduction steps](docs/TESTING.md).

## Personalize

| Change                                                                                                                              | File                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Recipient, accepted name variants, developer, celebration year, release date, timezone, voucher, optional scenes, graphics defaults | [Personalization](src/data/personalization.ts)                                           |
| Complete final letter                                                                                                               | [Greeting](src/data/greeting.ts)                                                         |
| Scene names and order                                                                                                               | [Scenes](src/data/scenes.ts)                                                             |
| Career tree and fictional packet route                                                                                              | [Career paths](src/data/careerPaths.ts), [Network topology](src/data/networkTopology.ts) |
| Favicon, app icon, social card, and skyline                                                                                         | [Art generator](scripts/make-art.mjs), [PNG generator](scripts/make-share.mjs)           |

Set the explicit time offset in `countdownAt` when changing the timezone or release schedule. The countdown uses midnight in Ulaanbaatar and leaves the whole journey available all year.

## Deployment and privacy

The GitHub and Vercel Hobby workflow is in the [deployment guide](docs/DEPLOYMENT.md). The application uses a static folder and needs zero API keys or runtime services.

The name step serves the story only. A public host serves the personalized copy to anyone with access to the URL. Robots metadata asks search engines to omit the page. The app saves only anonymous progress, completed interaction IDs, and preferences in localStorage. The two text entries stay inside their scenes. The wish clears after launch. A hosting provider can process standard HTTP requests under its own terms.

## Project documentation

- [Requirements](docs/SRS.md)
- [Design](docs/DESIGN.md)
- [Storyboard](docs/STORYBOARD.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Testing](docs/TESTING.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Artwork, audio, and third-party licenses](docs/ASSET_LICENSES.md)
- [Development checklist](docs/CHECKLIST.md)

# Operation Sunflower

Build and maintain a Mongolian-first interactive New Year gift for Б. Анхтогос. Keep the tone warm, respectful, and encouraging. Preserve the supplied greeting and the recipient's freedom to move through every scene at her own pace. Avoid invented personal facts, romantic pressure, anime characters, and copyrighted recordings or artwork.

## Architecture and design

- Use the Next.js App Router with strict TypeScript and a static export. Put scene configuration and personalized copy in `src/data`, progress rules in `src/store`, and scene-specific code in `src/components/scenes`.
- Use only free, locally bundled or original assets. Keep the production experience free of runtime dependencies on external services. Work locally and ask for explicit authorization before publishing or connecting external accounts.
- Keep the visual transition from cold winter technology through gold accents to café warmth and the midnight finale. Make touch, keyboard, mobile, lower graphics quality, and reduced motion first-class. Only the active scene should own an animation loop or WebGL context.
- Keep networking fictional and browser-local. Treat the decorative name input as a story interaction. Store only allowlisted anonymous progress and preferences. Keep raw name and wish values within their scene, and clear the wish after launch. Add no trackers, submissions, analytics, backend, or credentials.
- Update the relevant documentation when a change affects customization, behavior, deployment, or verification. Check relevant local Next.js guides under `node_modules/next/dist/docs/` when using a new framework API.

## Verification

Run `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, and `npm run test:e2e`. For visual changes review the 320px mobile and 1440px desktop layouts. Check affected interactive regions with keyboard, touch, and reduced motion. Keep any screenshots and browser reports under ignored artifact directories.

# Deployment

Operation Sunflower exports a static folder for a zero-cost personal deployment. Vercel Hobby applies to personal, noncommercial use under its published limits. [Vercel Hobby](https://vercel.com/docs/plans/hobby)

## Confirm the local build

```sh
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
npm run preview
```

Open [the static preview](http://127.0.0.1:4173). The build creates `out/index.html` and its assets. Local preview binds to loopback. Set `SUNFLOWER_PREVIEW_PORT` if 4173 is occupied.

## Create and push the source repository

Create an empty GitHub repository named `operation-sunflower` when ready to authorize deployment. A private repository keeps the source limited to people with repository access. Use the SSH or HTTPS URL GitHub shows for your repository. [GitHub repository creation](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)

The local repo already uses the `main` branch. Review `git status` and the personalized copy before adding the project files.

```sh
git add .
git commit -m "Build Operation Sunflower"
git remote add origin git@github.com:YOUR_USERNAME/operation-sunflower.git
git push -u origin main
```

## Import into Vercel Hobby

1. Sign in to Vercel, select the Hobby workspace, and import the GitHub repository as a new project. [Vercel Git integrations](https://vercel.com/docs/git)
2. The included `vercel.json` declares a generic static build. Use the repository root, Framework Preset **Other**, Install Command `npm ci`, Build Command `npm run build`, and Output Directory `out`. Pick a supported Node.js version of 22 or newer that meets the app’s engine requirement. [Vercel build settings](https://vercel.com/docs/builds/configure-a-build)
3. Optionally set the build variable `SITE_URL` to the actual HTTPS public origin. The app also reads Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` for the absolute social image URL when the host exposes it. [Vercel environment variables](https://vercel.com/docs/environment-variables/system-environment-variables)
4. Deploy from the dashboard. Open the production URL assigned to the project. `operation-sunflower.vercel.app` is a suggested name and depends on availability.
5. Use the assigned URL on a phone and desktop and check the name step, gift PNG, countdown, and final message. The recipient can use the whole journey before midnight.

The deployed URL serves the personalized text to anyone who can open it. The robots metadata requests omission from search results. The decorative name interaction only advances the story.

## Alternative static hosting

Run `npm run build` with the final `SITE_URL`, then serve all contents of `out/` at the root of a static host. Point the host’s missing-page handling to `404.html` if supported. Keep the default content types for JavaScript, SVG, PNG, CSS, and WOFF2. [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)

## Update the gift

Edit `src/data/personalization.ts` for the recipient, aliases, countdown, voucher, and optional scenes. Edit `src/data/greeting.ts` for the final letter. Run the checks, commit, and push to trigger the connected project’s next build. A static upload uses a fresh copy of `out/`.

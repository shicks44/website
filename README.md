# Shawn Hicks engineering portfolio

The portfolio covers mechanical design, experimental instrumentation, embedded systems and applied AI. It uses the Next.js App Router, TypeScript, Tailwind CSS 4 and npm.

## Run locally

Use Node.js 24 LTS and the npm lockfile.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

The default local address is http://localhost:3000. `npm start` serves the production build.

## Update the portfolio

- **Projects** live in [lib/projects.ts](lib/projects.ts). Add a unique URL-safe `id` and describe the purpose, Shawn's contribution, design decisions, and outcome. Add images to `public/images/projects` and give each meaningful alt text and a caption as needed. The route, next-project link and sitemap use this list automatically.
- **Contact and employment history** live in [lib/profile.ts](lib/profile.ts). Replace `public/shawn-hicks-resume.pdf` with the approved, current resume. The current PDF is the 2026 resume supplied by Shawn.
- **Airflow** is rendered by [components/flow-field.tsx](components/flow-field.tsx). In `height`, change the Gaussian's centre and width to move or broaden the deflection, and change the wake multiplier to adjust its amplitude. `columns`, `count` and the pixel-ratio caps set rendering cost. The ambient homepage layer reuses the same SVG and is styled by `.ambient-flow` in `app/globals.css`. Keep the static artwork at `public/images/flow.svg` aligned when changing the base geometry. The field is an illustrative model and has no physical validation.
- **Visual system** lives in [app/globals.css](app/globals.css). The colour, spacing, typography and transition tokens are at the top.

## Publish

Import the GitHub repository into Vercel using the Next.js preset and npm install command `npm ci`. Select Node.js 24.x, leave the build command at `npm run build`, and create a preview from the redesign branch. Run the checks above before promoting a reviewed build. The canonical domain, sitemap and robots metadata use `siteUrl` in [lib/profile.ts](lib/profile.ts).

## Research and evidence

[Design research and baseline audit](DESIGN_RESEARCH.md) · [Screenshots and QA](qa/README.md)

## Material for a future update

- Add a wide, well-lit EDF bench photo, a close-up of the load path and a labelled photo of the electronics. Publish calibration, units, sample rates, repeated runs and uncertainty with any thrust or power plot.
- Add an approved client-safe rotor tooling diagram and a sequence showing the cargo mechanism through both stages.
- Add a legible wearable electronics photo, the whistle test conditions and the award record if available. Confirm individual contributions on team AI work before adding another case study.

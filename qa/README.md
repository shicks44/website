# Visual review and quality checks

## Screenshots

Captured in local Chrome before the redesign and again against the production build. Desktop captures use a 1440 × 1000 viewport. Mobile captures use 390 × 844.

| Page | Desktop | Mobile |
| --- | --- | --- |
| Home | [Before](screenshots/before-home-1440.webp) · [After](screenshots/after-home-1440.webp) | [Before](screenshots/before-home-390.webp) · [After](screenshots/after-home-390.webp) |
| EDF Thrust Test Stand | [Before](screenshots/before-edf-thrust-stand-1440.webp) · [After](screenshots/after-edf-thrust-stand-1440.webp) | [Before](screenshots/before-edf-thrust-stand-390.webp) · [After](screenshots/after-edf-thrust-stand-390.webp) |
| Rear Disk End Effector | [Before](screenshots/before-end-effector-1440.webp) · [After](screenshots/after-end-effector-1440.webp) | [Before](screenshots/before-end-effector-390.webp) · [After](screenshots/after-end-effector-390.webp) |
| Shopping Cart Go-Kart Build | [Before](screenshots/before-shopping-cart-gokart-1440.webp) · [After](screenshots/after-shopping-cart-gokart-1440.webp) | [Before](screenshots/before-shopping-cart-gokart-390.webp) · [After](screenshots/after-shopping-cart-gokart-390.webp) |
| Cargo Door Assist Mechanism | [Before](screenshots/before-cargo-lift-1440.webp) · [After](screenshots/after-cargo-lift-1440.webp) | [Before](screenshots/before-cargo-lift-390.webp) · [After](screenshots/after-cargo-lift-390.webp) |
| Assistive Whistle Detection System | [Before](screenshots/before-whistle-aid-1440.webp) · [After](screenshots/after-whistle-aid-1440.webp) | [Before](screenshots/before-whistle-aid-390.webp) · [After](screenshots/after-whistle-aid-390.webp) |

[Full desktop homepage](screenshots/after-home-full-1440.webp) · [Full mobile homepage](screenshots/after-home-full-390.webp) · [Static reduced-motion hero](screenshots/after-reduced-motion-1440.webp)

## Production checks

- The production build, TypeScript check and ESLint passed. The build prerendered home and the five published case studies.
- Checked all six routes at 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 CSS pixels. All 60 viewport checks passed. Chrome decoded all 30 project and portrait image instances checked in the desktop and mobile captures.
- Verified mobile menu disclosure, active section navigation, arrow-key gallery navigation, Escape and focus return, clipboard contents, attribution of contact actions to their links, and next-project destinations.
- Downloaded the résumé through Chrome and compared it byte-for-byte with the project file. The one-page PDF was separately rendered and checked for text and links.
- Verified canonical URLs, sitemap, robots file, favicon and running Open Graph image endpoint. Chrome reported no JavaScript exceptions or console errors during the final checks.
- axe returned zero automated WCAG 2.2 AA rule violations across six routes at 390px and 1440px. It marked colour contrast for manual review over the hero canvas and schematic SVG. Base-colour checks gave 6.77:1 for muted text on the brightest hero base colour and 9.43:1 for the schematic text on the grid strokes.
- Verified animated canvas frames, the pause toggle, offscreen suspension, and the static reduced-motion state. The isolated headless Chrome spot check delivered 44.7 animation callbacks per second with the field active and 60.0 with it paused. An earlier run delivered 25.1 with the field active. GPU acceleration was disabled in these runs, so rendering at 60 FPS on a physical device remains unverified.
- Checked the public GitHub profile and EDF repository through the public web index and GitHub connector. LinkedIn did not load in the sandboxed browser. The mobile runs used Chrome emulation, with device Safari still unverified.

## Lighthouse results

Lighthouse 13.8.0 against the local production build on 10 December 2026. Mobile and desktop use their respective lab presets. These are lab measurements. Field INP and Vercel performance remain unmeasured.

| Page and preset | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage, mobile | 95 | 100 | 100 | 100 | 1.7 s | 0 | 200 ms |
| Homepage, desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 10 ms |
| Rear Disk End Effector, mobile | 96 | 100 | 100 | 100 | 2.3 s | 0 | 40 ms |

The table uses fresh Chrome profiles for the mobile runs. Repeat runs attached to an existing browser produced lower performance scores of 86 on the homepage and 79 on the end-effector case study. In comparable mobile image requests, matching the supporting gallery image widths to the layout cut total case-study image bytes from 291,580 to 136,666, a 53% reduction.

## Implementation file index

| Area | Files |
| --- | --- |
| Homepage and case studies | `app/page.tsx`, `app/projects/[id]/page.tsx`, `app/layout.tsx`, `app/globals.css` |
| Content | `lib/projects.ts`, `lib/profile.ts`, `public/shawn-hicks-resume.pdf` |
| Interactions and illustrations | `components/site-nav.tsx`, `components/project-gallery.tsx`, `components/copy-email.tsx`, `components/flow-field.tsx`, `components/edf-diagram.tsx`, `public/images/flow.svg` |
| Search and sharing | `app/icon.svg`, `app/opengraph-image.tsx`, `app/robots.ts`, `app/sitemap.ts` |
| Build and lint | `next.config.mjs`, `eslint.config.mjs`, `package.json`, `package-lock.json`, `.gitignore` |
| Existing UI code updated for lint compatibility | `components/ui/carousel.tsx`, `components/ui/sidebar.tsx`, `components/ui/use-mobile.tsx`, `components/ui/use-toast.ts`, `hooks/use-mobile.ts`, `hooks/use-toast.ts` |
| Documentation and screenshots | `README.md`, `DESIGN_RESEARCH.md`, `qa/README.md` and the WebP files linked above |

## Resume and airflow follow-up

Replaced the draft resume with Shawn’s supplied 2026 PDF, synchronized work history, and added an electricity-demand forecasting case study. The EDF schematic remains the lead visual while wiring and testing are pending. The homepage now carries a quieter airflow layer through the project index, Experience, About and Contact.

The production build and ESLint passed. On 390px and 1440px Chrome viewports, the updated pages loaded without console errors. Verified that the ambient layer continued below the hero, the pause button stopped both layers, reduced motion disabled the ambient animation, the PDF matched the supplied file byte-for-byte, and the new case appeared in the sitemap.

[Experience and ambient airflow, desktop](screenshots/followup-experience-1440.webp) · [Mobile](screenshots/followup-experience-390.webp)  
[Electricity-demand forecasting, desktop](screenshots/followup-forecasting-1440.webp) · [Mobile](screenshots/followup-forecasting-390.webp)

# NEW.YORK.ORANGE

An independent React/Vite recreation of [Properto](https://properto.framer.website/), built as an editable real-estate website template. Images, fonts and floor plans are served locally. There is no Framer runtime, embedded reference site, or remote page mirror.

## Run

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production output is `dist/`. Configure the host to serve `index.html` for application routes. `vercel.json` and `public/_redirects` provide common SPA fallback configurations.

## Pages

- `/` — home, feature tabs, suite accordions and contact banner
- `/about-the-property` — property, location, view tabs and scrolling gallery
- `/suite-types` — Classic, Ruby, Emerald and Opus details
- `/team` — introduction and management team
- `/contact` — contact information and inquiry form
- `/type-system` — typography reference
- `/404` and unknown paths — not-found screen

## Adapt the template

- `src/config.js`: brand, contact details, navigation, suite statistics, amenities and team names.
- `src/content.json`: page copy and image paths/alternative text.
- `src/components.jsx`: shared navigation, hero, buttons, footer, contact banner and other components.
- `src/pages/`: individual page layouts.
- `src/styles.css`: responsive layout, colors, typography and CSS animations. Start with the `:root` variables.
- `src/Motion.jsx`: scroll reveals, image parallax and horizontal gallery movement.
- `public/assets/`: locally served visual assets and font.

The default property names, prices, distances, biographies and promotional claims are reference/demo content, not verified real-estate listings. Replace them with approved client content before using the template for another business. Keep image and font licensing appropriate to that use; this repository does not grant new rights to third-party assets.

## Contact form

Copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT` to your own HTTPS endpoint accepting JSON fields `name`, `email`, and `message`. It must support CORS for the deployed domain. Do not place private CRM/API credentials in a `VITE_` variable: Vite exposes these values to browsers.

Without an endpoint, the form explains that online submission is not configured and directs visitors to email or phone. It never falsely reports a successful delivery. Rebuild after changing the endpoint. For HighLevel, use a server-side integration or a public form endpoint suitable for browser submissions.

## Floor plans

The reference links all four suite downloads to the same PNG. That file is available at `/assets/floor-plan.png`; the home accordion uses `/assets/suite-floor-plan.png`. Replace both with the correct plans for a real project.

## HighLevel AI Studio

See [the handoff notes](docs/GHL-HANDOFF.md). This repository has not been imported into or published from the LYNCK STUDIO sub-account. React/Vite is supported by the documented Git Sync workflow, but direct import of an arbitrary existing repository has not been verified.

## Verification and fidelity

See [verification notes](docs/VERIFICATION.md). This is a manually implemented reconstruction with measured layout and browser comparisons, not a certified pixel-identical or frame-identical copy. The original's Framer branding is omitted; decorative arrow icons are omitted according to the requested standing preference. The contact form has an explicit integration boundary.

To run the local browser checks, start the dev server and use:

```sh
BASE_URL=http://127.0.0.1:5174 BROWSER_PATH='/Applications/Brave Browser.app/Contents/MacOS/Brave Browser' npm run check
```

Set `BASE_URL` to the actual Vite URL. Set `BROWSER_PATH` to a local Chromium-compatible executable. Check artifacts stay in the git-ignored `verification/` folder.

# Verification and reference notes

Reference: https://properto.framer.website/ . Inspected on 27 November 2026.

## Coverage

The reference sitemap lists seven routes: home, property, suites, team, contact, type system and 404. Each is represented in the implementation. Public content, rendered layouts, image sources, type metrics and interactive states were inspected in Chromium. Reference captures are kept locally in `reference/`, excluded from Git.

The browser check covers all seven routes at 1440 × 1000 and 390 × 844, records page errors, checks missing images and horizontal overflow, and captures the rendered pages. It additionally exercises the floating menu, Escape dismissal, feature selection, suite expansion, the unconfigured contact-form state and reduced motion. Results and screenshots are saved locally in `verification/`.

The production build has passed. Final browser results are recorded in `verification/check-results.json`; the repository task's final response reports their outcome. These checks establish functional coverage, not a numerical visual-accuracy score.

## Intentional differences and limitations

- Framer runtime and the “Made in Framer” badge are absent.
- Decorative arrows are absent. Navigation and actions have text labels or accessible names.
- Reduced-motion users receive static reveals and an independently scrollable gallery.
- Motion is recreated with CSS, IntersectionObserver and requestAnimationFrame. Easing/timing is manually matched; frame-for-frame equivalence has not been established.
- The original contact form's second “Email” label is corrected to “Message”. Submission requires an owner-controlled endpoint; real message delivery has not been tested.
- The footer uses the configured contact email and telephone consistently. The reference originally mixed designer contact information with property contact details.
- The original Emerald detail fields say one bedroom/one bathroom while its overview and prose say three/four; its prose also says 3,527 square feet while the overview says 3,257. The template uses three bedrooms, four bathrooms and 3,257 square feet consistently. These are demo figures, not independently verified property measurements.
- The original Opus prose says four bathrooms while its summary says five. The template uses five. The source Ruby prose says two bathrooms while its summary says three; the template uses three.
- The reference's separate property/team contact-banner copy names “Averna Homes”. The shared template banner uses the Properto residence copy to avoid mixed brands.
- The reference supplies a shared floor-plan download; distinct plans were not invented.
- AI Studio import succeeded in project `1795767160997938499`; the built preview was opened and inspected. Publication and live CRM delivery have not been performed.

## Asset provenance

Images and floor-plan graphics originate from the public reference's `framerusercontent.com` asset URLs. Inter Tight was obtained from the Google Fonts URL used by the reference. They are stored locally, so normal rendering does not request Framer or Google Fonts. Source capture/download scripts are retained locally under `reference/tools/`; application code is written independently. Asset reuse rights are not established by downloading a public file.

## Card, icon and GHL correction pass — 27 November 2026

The Views image now uses the reference 500px crop with a 750px inner image. Gallery cards use the 4:5 ratio, reference spacing and 1.25-to-1 zoom. Spring parameters were extracted from the public reference module; exact frame-by-frame parity is still unverified. All nine amenity icons and four feature icons use the reference SVG geometry. The nine amenity geometries were also verified in the imported GHL HTML response.

The independent production build passed. The GHL adapter passed TypeScript and the platform Cloudflare/Nitro build with `VIBE_SANDBOX=1`. GHL successfully built commit `12277d5` after two earlier starter dependency/type compatibility failures, which remain visible in its version history. The imported homepage and property page rendered in the GHL editor. HTTP responses for home, property, suites, team, contact, type system and the custom 404 contained the expected page content. These response checks are not a full mobile visual regression test.

The editor's separate live development iframe briefly returned a Cloudflare 520 after updating the preview; the built preview subsequently served the imported pages. Live visual editing was not tested. The connected repository is `Camy8701/orange-york-react`, while `Camy8701/NEW.YORK.ORANGE` remains the independent template source.

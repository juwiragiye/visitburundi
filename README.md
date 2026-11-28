# VisitBurundi — Phase 1 preview

A stakeholder preview of a national tourism discovery and trip-planning platform. Editorial content, illustrative artwork, and local-only interactions; no backend, database, authentication, or booking. The vision is draft copy, not a government endorsement.

## Setup

Node.js 22.18+ (or Node.js 24 LTS), npm. Run `npm ci`, then `npm run dev` and open http://localhost:3000. Run `npm run lint`, `npm run build`, and `npm run format:check` before delivery. `npm start` serves the production build. Fonts are downloaded by next/font at build time; network access is required. No secrets or environment variables are needed. `.env.example` documents this.

## Structure

- `app/`: App Router pages, route metadata, sitemap, robots, loading and error states.
- `components/ui/`: typed accessible UI primitives.
- `components/`: layout, discovery, forms, and itinerary interactions.
- `data/`: typed destinations, experiences, sample itineraries and practical guidance.
- `lib/images.ts`: centralized image paths; replace assets in `public/images/`.
- `lib/`: local persistence and preview URL helpers.
- `public/`: stakeholder-supplied photography and brand assets.

## Deploy to Vercel

1. Import the GitHub repository into Vercel.
2. Next.js is auto-detected. Leave the root directory at the repository root and keep default npm/build settings.
3. Deploy. No manual environment configuration is required. Vercel preview URLs are used for metadata when available. Local metadata falls back to localhost.

Preview indexing is disabled with noindex metadata and a crawl block in `robots.ts`. At launch, set the approved public origin in `lib/site.ts`, review the localized pages and their canonical and hreflang tags, remove the preview crawl block and noindex metadata, and advertise the sitemap in robots.txt. Until then, the SEO Lighthouse score may reflect the intentional noindex policy.

## Placeholder content to replace

- [x] Previous destination and landscape photos: replaced with the stakeholder-supplied image set in `public/images/`.
- [x] Replaced the illustrative map with the five current provinces and a province-by-province guide to featured places.
- [ ] Draft About/vision copy and roadmap: obtain stakeholder approval.
- [ ] Sample itineraries: editorial examples, not bookable offers or confirmed routes.
- [ ] Contact and newsletter forms validate locally and never send or retain submissions. Connect the submit handlers in `components/forms.tsx` to a server action/email service in Phase 2.
- [ ] Social channels: the footer lists Instagram and Facebook as placeholders. Add links once the profile URLs are approved.
- [ ] Privacy, Terms, Cookie copy: placeholders requiring legal review.
- [ ] French and Kirundi: the navigation, forms, filters, destination summaries, experience cards, and sample itineraries are translated for the preview. Fuller destination descriptions and practical guidance are marked as English. Translate that content before launch.

## Facts to verify

- [ ] Verify source, creator, usage rights, and depicted location for supplied photographs marked pending in `public/images/CREDITS.md` before public launch.

- [ ] Have native speakers review the French and Kirundi preview copy, including place names, navigation labels and travel wording.

- [ ] Access, permits, opening arrangements, guiding requirements, and seasonal suitability for every destination.
- [ ] All travel advisories and regional restrictions before using a sample itinerary, especially parks and border areas.
- [ ] Entry rules for each travel document, health requirements, transport options, connectivity, and payment availability with official providers.
- [ ] Cultural interpretation, spelling, museum access, and performance permissions with local custodians.
- [ ] Verify destination-level locations and access points before publishing any navigational pins. Destination cards use broad geographic regions, while the map uses the current administrative provinces.
- [ ] Quick facts and all source links again before public launch. No numeric visitor claims, prices, phone numbers, testimonials, endorsements, or partner logos are included.

## Sources and editorial assumptions

Sources checked during implementation (9 November 2026):

- [East African Community — Burundi](https://www.eac.int/eac-partner-states/burundi): currency, languages, capital. Languages are described as spoken, not all as official.
- [EAC Burundi brief](https://www.eac.int/documents?Itemid=297&controller=download&file=7398b68f-1315-40bc-8ff2-b457acdffc75&name=Burundi.pdf.pdf&task=download.file): political and economic capitals.
- [Burundi tourism — parks](https://tourisme.gov.bi/en/parks-and-reserves/): park landscapes.
- [Burundi embassy — tourist sites](https://ambabukigali.mae.gov.bi/sites-touristiques/): lake, forest and heritage context.
- [UNESCO Burundi tentative list](https://whc.unesco.org/en/statesparties/bi): Gishora, Karera, Nyakazu, Rutovu, parks and northern lakes. Tentative listing is not World Heritage inscription; no UNESCO status badges are displayed.
- [Burundi foreign affairs — geography](https://www.mae.gov.bi/geographie/): Lake Rwihinda and geographic context.
- [Government of Canada travel advice](https://travel.gc.ca/destinations/burundi): current advisories must be checked before travel. The preview is inspiration, not a safety assurance.

Season filters are broad planning suggestions, not live conditions or guarantees. Trip dates are an optional planning cue, not an availability search. Day assignments are editable, and no driving times or route feasibility are implied. All ten destinations use the stakeholder-supplied photography. The credit register records which sources still need verification. Cookie choice is a local demo preference: no tracking or analytics runs. Trip data is stored only in this browser, with graceful storage failure handling.

## Province map

The homepage shows Buhumuza, Bujumbura, Burunga, Butanyerera and Gitega, the five provinces defined by [Organic Law No. 1/05 of 16 March 2023](https://www.ceniburundi.bi/wp-content/uploads/2024/06/LOI-n%C2%B05-du-16-mars-2023DETERMINATION-ET-DELIMITATION-DES-PROVINCES-COMMUNES-ZONES-ET-QUARTIERS.pdf) and implemented in 2025. The locally stored map paths use the Bureau de Centralisation de Géomatique / UN OCHA [Burundi COD-AB v02 administrative level 1 polygons](https://data.humdata.org/dataset/63148f32-4505-433d-b8ea-1fd8088b4bdf), valid 7 July 2026 and licensed [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/). VisitBurundi projected and simplified the polygons for display and added label positions. Map paths include inland-water administrative boundaries where present in the source.

The destination lists highlight places associated with each province. Some sites span more than one province. The map does not assign coordinates or establish access points, driving routes or travel times.

## Phase 2 suggestions

- CMS with reviewed, attributed destination content and multilingual editorial workflow.
- Verified partner listings and booking integration.
- Database-backed itineraries and optional accounts with privacy controls.
- Destination geocoding and route feasibility checks.
- French and Kirundi translations reviewed by native speakers.
- Real contact/newsletter delivery with consent, abuse prevention and retention policy.

## Validation

- `npm run lint`: ESLint, zero warnings.
- `npm run build`: production compilation, TypeScript and static generation; all ten destination routes generated.
- `npm run format:check`: Prettier formatting.
- `npm test`: four tests for saved-trip parsing, invalid state, unknown destinations, duplicate IDs and bounded data.
- `npm run test:ui`: eleven DOM interaction tests for form errors/success, URL filters, intent search, trip persistence, reordering/removal/day changes, sample replacement, blocked storage, clipboard fallback and keyboard tabs.
- `npm run test:e2e`: Playwright browser checks — no horizontal overflow at 375/768/1280px across all routes, native dialog focus-trap/Escape behavior, and axe automated accessibility (no critical or serious violations). Requires `npx playwright install chromium` first.
- `npm run check:build` (after building): generated HTML inspected for one main landmark and one h1 per page, noindex, image alt attributes and valid local image paths. OG PNG verified at 1200×630; apple icon at 180×180.

**Verification limitation:** the workspace browser-preview launcher injects Vite-only `--host` and `--strictPort` arguments into `next dev`, so the preview server cannot start through that launcher; `next start` serves the production build instead. Playwright (`npm run test:e2e`) now covers viewport overflow, native dialog focus/escape and axe accessibility. Lighthouse performance scores are not yet measured. Lighthouse 90+ remains a target; SEO indexing is intentionally disabled.

Responsive layouts use mobile-first grids, wrapping controls and constrained imagery. The roadmap sequence is illustrative, not a dated delivery commitment. Runtime application dependencies are Next.js/React and lucide-react; testing and formatting packages are dev-only.

## Flag identity and photography

The user-supplied flag is the logo mark, favicon and Apple touch icon (`app/icon.svg`, `app/apple-icon.tsx`). Green/red/white theme tokens echo it; darker shades keep text and controls readable. The 40 supplied photos are stored alongside the two flag assets in `public/images/`. The homepage and destination pages use selected images with responsive crops and localized descriptions. See the [photo credit register](public/images/CREDITS.md) for the verified Lake Tanganyika source and outstanding credits.

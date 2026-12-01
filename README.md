# VisitBurundi — Phase 1 preview

VisitBurundi is a Phase 1 stakeholder preview for discovering Burundi and drafting a trip. It uses curated editorial content, stakeholder-supplied photography and browser-only interactions. Phase 1 has no backend, accounts, bookings or live form submissions.

## What’s in the preview

| Area                   | Current experience                                                                                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home and discovery     | Browse the interactive five-province map and featured places. Search and filter ten destinations, and explore themed experiences.                                                           |
| Trip planner           | Start from a blank trip or load one of three editable samples covering the lakeshore, living culture or southern landscapes. Assign stops to days and keep the trip in the current browser. |
| Visitor information    | Read general guidance on planning a visit and the draft project vision. Verify with official sources before you travel.                                                                     |
| Contact and newsletter | Try the contact form or the newsletter form on the homepage and in the footer. Both validate locally and neither sends nor retains submissions.                                             |
| Social channels        | The footer names Instagram and Facebook as upcoming channels. Approved profile URLs are pending.                                                                                            |
| Languages              | The preview is available under `/en`, `/fr` and `/rn`. Fuller destination descriptions and practical guidance are marked as English where translations are pending.                         |

## Next steps

1. **Before sharing the stakeholder preview**, build and test the candidate, deploy it to Vercel with preview indexing controls in place, and check the deployed homepage, map, planner and forms. Collect stakeholder feedback on the editorial direction and visitor journey.
2. **Before public launch**, close the content and verification checklists below. Prioritize photo rights, practical travel guidance, itinerary feasibility, French and Kirundi review, and approval of the vision and legal copy. Add approved social URLs when available.
3. **When the public domain is approved**, configure the production origin and verify canonical URLs, language alternates and social images. Update the indexing controls and advertise the sitemap once the public site is ready. Check mobile performance with Lighthouse and address any remaining accessibility issues.
4. **In Phase 2**, scope live contact and newsletter delivery, including consent, abuse prevention and retention. Assess a CMS, verified partner listings, optional accounts and cross-device trip persistence, destination geocoding, route checks and booking separately.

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
3. Deploy with the default settings. Site URL helpers use Vercel host variables when available and fall back to localhost for local builds. Check social-image URLs on the deployed preview.

Preview indexing is disabled with noindex metadata and a crawl block in `robots.ts`. At launch, set the approved public origin in `lib/site.ts`, review the localized pages and their canonical and hreflang tags, remove the preview crawl block and noindex metadata, and advertise the sitemap in robots.txt. Until then, the SEO Lighthouse score may reflect the intentional noindex policy.

## Appearance

The header appearance control offers System, Light, and Dark. System follows the device setting. The chosen preference stays in this browser and applies across all three languages.

## Hotels directory

The localized Hotels page starts with three listings in Bujumbura and Gitega. Listings link to the properties’ own websites and show no prices or live availability. The hero uses a regional photograph of Lake Tanganyika. Each card uses a property photograph sourced from its official site for the stakeholder preview.

## Placeholder content to replace

- [x] Previous destination and landscape photos: replaced with the stakeholder-supplied image set in `public/images/`.
- [x] Replaced the illustrative map with the five current provinces and a province-by-province guide to featured places.
- [ ] Draft About/vision copy and roadmap: obtain stakeholder approval.
- [ ] Hotels directory: broaden the starter selection after stakeholder review.
- [ ] Sample itineraries: have local reviewers check the three route outlines and keep the examples clearly labeled.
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
- [ ] Confirm usage rights and attribution for the hotel card photographs before public launch. Sources are recorded in `public/images/CREDITS.md`.
- [ ] Confirm hotel listings and official links directly with the properties before launch.
- [ ] Quick facts and all source links again before public launch. No numeric visitor claims, prices, phone numbers, testimonials, endorsements, or partner logos are included.

## Sources and editorial assumptions

Hotel names and locations are sourced from the [Hôtel Club du Lac Tanganyika](https://www.hotelclubdulac.com/fr/), [Kiriri Garden Hotel](https://kiririgardenhotel.com/), and [Matergo Hotel](https://www.matergohotel.bi/) websites.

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

## Validation

- `npm run lint`: ESLint, zero warnings.
- `npm run build`: production compilation, TypeScript and static generation; all ten destination routes generated.
- `npm run format:check`: Prettier formatting.
- `npm test`: four tests for saved-trip parsing, invalid state, unknown destinations, duplicate IDs and bounded data.
- `npm run test:ui`: eleven DOM interaction tests for form errors/success, URL filters, intent search, trip persistence, reordering/removal/day changes, sample replacement, blocked storage, clipboard fallback and keyboard tabs.
- `npm run test:e2e`: Playwright checks locale switching, province selection, keyboard focus and Escape in dialogs, axe accessibility, and horizontal overflow on selected routes at 375, 768 and 1280 px. Build first and install Chromium with `npx playwright install chromium`.
- `npm run check:build` (after building): generated HTML inspected for one main landmark and one h1 per page, noindex, image alt attributes and valid local image paths. OG PNG verified at 1200×630; apple icon at 180×180.

Lighthouse performance has yet to be measured. A score of 90 or higher is a target. The production build currently reports a deprecated `middleware.ts` convention and a localhost fallback warning for social-image metadata. Track the middleware migration during technical cleanup and verify deployed social metadata before launch.

## Flag identity and photography

The user-supplied flag is the logo mark, favicon and Apple touch icon (`app/icon.svg`, `app/apple-icon.tsx`). Green/red/white theme tokens echo it; darker shades keep text and controls readable. The 40 supplied photos are stored alongside the two flag assets in `public/images/`. The homepage and destination pages use selected images with responsive crops and localized descriptions. See the [photo credit register](public/images/CREDITS.md) for the verified Lake Tanganyika source and outstanding credits.

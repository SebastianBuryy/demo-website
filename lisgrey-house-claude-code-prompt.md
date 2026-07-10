Build a complete, production-quality demo website for **Lisgrey House Bar & Restaurant**, a family-run steakhouse and bar in Virginia, Co. Cavan, Ireland. This is a demo I'm building to pitch to the owners, so it needs to look like a finished, professional site. Scaffold a new Astro project in this directory (minimal template), then move everything from ./photos into src/assets/images/ before building.

## Business facts (use these exactly — do not invent details)

- **Name:** Lisgrey House Bar & Restaurant
- **Location:** Lisgrey Cross, Virginia, Co. Cavan — directly on the N3 Dublin–Cavan road, with ample free parking
- **Phone:** (049) 854 7161
- **Email:** lisgreyhouse@gmail.com
- **Established:** 1979, family-run for over 45 years - Our bar and restaurant is open since 1979 and has been enjoyed by people from all around.
- **Hours:** Lunch daily 12:00–4:00pm; À la Carte daily 4:30pm–9:30pm; bar open Mon–Sat from 10am, Sun from 12pm
- **Known for:** Steaks served sizzling on hot slates (this is their signature), Cajun chicken pasta, chicken Caesar salad, beer-battered cod, sticky toffee pudding, generous portions, freshly shaken cocktails and well-poured pints
- **Reputation:** Rated 4.2/5 on Tripadvisor, ranked #1 of 7 restaurants in Virginia. Popular with locals and with Dublin–Cavan road traffic. A go-to for family occasions — birthdays, communions, post-match meals.
- **Character:** Warm, unpretentious, hearty. A proper Irish roadside bar-restaurant, not fine dining. The tone of all copy should be genuine and welcoming, never pretentious. No words like "curated", "elevated", "artisanal", or "culinary journey".

## Tech stack

- **Astro** (latest version), static output (`output: 'static'`). Zero JavaScript shipped by default — only add a client-side script where genuinely needed (lightbox, mobile nav toggle). No React or other UI framework islands; plain `.astro` components with scoped styles are sufficient for this site.
- Structure content sensibly: menu data in a JSON/TS data file rendered by an Astro component, so I can update dishes/prices in one place without touching markup. Reusable components for section headers, menu cards, and review cards.
- Use Astro's built-in `<Image />` component for all photos so we get automatic responsive sizes, modern formats (webp/avif), and lazy loading for free.
- **Hosting: Cloudflare Pages.** Set up the project so it deploys cleanly there: standard `npm run build` to `dist/`, include a short `README.md` with the exact Cloudflare Pages build settings (build command, output directory, Node version). No adapters or server-side rendering needed since output is fully static.
- Mobile-first. Most traffic to a restaurant site is someone on a phone in a car park deciding where to eat. Design for a 375px viewport first, then enhance upward.
- Performance is a selling point of my service: target Lighthouse 95+ across the board. The `<Image />` component covers lazy loading, responsive sizes, and layout shift for most photos — additionally set the hero image to `loading="eager"` with high `fetchpriority` so LCP stays fast, use `font-display: swap` with system font fallbacks, and no render-blocking third-party scripts.

## Pages / sections (single page with anchor nav is fine, or separate pages — your call, justify it)

1. **Hero** — Full-bleed photo of a steak sizzling on a slate (see IMAGES). Headline should lead with the signature and the heritage, e.g. the steak-on-slate tradition and "family-run since 1979". Two CTAs: "Call to Book — (049) 854 7161" (tel: link, this is the primary conversion action) and "View Menu".
2. **The story** — Short section: family-run since 1979, on the N3 between Dublin and Cavan, the kind of place three generations of the same family eat at. Keep it to ~80 words. Honest, warm.
3. **Menu** — Structured menu section with Lunch and À la Carte tabs or anchored subsections. Use realistic dishes and Irish pricing (mains roughly €14–€30, steaks at the top end). Include their known dishes: slate steaks (sirloin, fillet, T-bone), Cajun chicken pasta, chicken Caesar, beer-battered cod & chips, soup of the day, sticky toffee pudding. Mark the menu clearly as "sample menu" in small print (this is a demo; I don't have their real menu). Make the menu printable/readable — no PDFs, real HTML text for SEO.
4. **Gallery** — Grid of 6–9 photos from `src/assets/images/`. Tap to enlarge (simple lightbox, no library).
5. **Reviews** — Three short testimonial cards paraphrasing the tone of real reviews (great steaks, friendly staff, ideal N3 stopover, family-friendly). Don't fabricate names — attribute as "Tripadvisor review" style. Link "Read more reviews on Tripadvisor".
6. **Find us / Contact** — Embedded Google Map (standard iframe embed pointed at "Lisgrey House Virginia Cavan"), full opening hours table, phone (tel: link), email, "On the N3 — plenty of free parking" callout. Sticky mobile footer bar with a Call button.
7. **Footer** — Hours, phone, address, Facebook link, and a small "Website by [our business name — leave a placeholder]" credit.

## IMAGES

All images are in `/photos`. Move them to `src/assets/images/`after scaffolding the astro project (keep them there rather than `public/` so Astro's `<Image />` component can optimise them at build time).

- `chicken-fillet.jpg` — dish
- `chicken-wings.jpg` — dish
- `exterior.png` — the outside
- `glass-wine-bar.png` — close up of wine near bar area
- `main-area-restaurant-inside.jpg` — main interior sitting area
- `interior-hallway.png` — hallway
- `nice-burger.jpg` — dish
- `outside-road-exterior.png` — exterior view from N3 road
- `restaurant-family-table.jpg` — seating arrangement for a family , circular table
- `restaurant-interior.jpg` — restaurant interior
- `sunday-roast.jpg` — dish
- `sweet-treat.jpg` — dish
- Any file that doesn't exist yet: use a solid-colour placeholder div with the filename labelled, sized correctly, so I can swap the image in without touching layout.

## Design direction

Before writing any code, produce a short design plan: a 4–6 colour palette (named hex values), a display + body typeface pairing, a one-paragraph layout concept, and one signature visual element. Then critique that plan — if any part of it is what you'd produce for any generic restaurant site, revise it — and only then build.

Constraints on the direction:

- Root it in the subject: a 45-year-old family steakhouse on an Irish national road. Think slate, charred steak, dark wood, brass, cream pub walls — not Brooklyn bistro, not Michelin minimalism.
- Avoid the stock AI-site looks: no cream-background-with-terracotta-accent default, no near-black page with a single acid-green accent, no hairline-rule broadsheet layout. Make choices that belong to this restaurant specifically.
- The signature element should ideally reference the slate steaks — e.g. section headers or menu cards treated like slate with subtle texture, or a sizzle-themed hero moment. One bold idea executed well; keep everything else disciplined.
- Typography: pick a characterful display face for headings that suits a heritage Irish pub-restaurant (used with restraint) and a highly readable body face. Google Fonts only, max two families.
- Motion: at most one orchestrated moment (e.g. hero reveal on load) plus subtle hover states. Respect `prefers-reduced-motion`.

## SEO & local business essentials

- Full `LocalBusiness`/`Restaurant` JSON-LD schema: name, address, geo, phone, opening hours, priceRange "€€", servesCuisine "Irish".
- Proper title/meta description targeting "restaurant Virginia Cavan", "steakhouse Cavan", "food N3 Dublin Cavan road".
- Open Graph tags with the hero image so the link previews well when shared on Facebook/WhatsApp (this matters — the owners will share it).
- Semantic headings, alt text on every image, visible keyboard focus states.

## Quality bar

- Test at 375px, 768px, and 1440px. No horizontal scroll at any width.
- The phone number must be tappable everywhere it appears.
- When finished, run through the site yourself and fix anything that looks unbalanced before declaring it done. Then give me a one-paragraph summary of the design decisions you made and why, so I can talk about them in the pitch email.

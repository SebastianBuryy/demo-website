# Lisgrey House Bar & Restaurant: demo website

Demo site for Lisgrey House Bar & Restaurant, Lisgrey Cross, Virginia, Co. Cavan.
Built with [Astro](https://astro.build), fully static output. No server-side rendering
and no framework islands. The only JavaScript is the mobile nav toggle, the gallery
lightbox, and the scroll animations (vanilla [Motion](https://motion.dev), no React).

## Local development

```sh
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # production build to ./dist/
npm run preview   # preview the production build locally
```

## Deploying to Cloudflare Pages

Connect the repo in the Cloudflare dashboard (Workers & Pages → Create → Pages)
and use these build settings:

| Setting              | Value           |
| -------------------- | --------------- |
| Framework preset     | Astro           |
| Build command        | `npm run build` |
| Build output directory | `dist`        |
| Node version         | `22` (set env var `NODE_VERSION=22`) |

No adapter is needed: the site is fully static.

Once a custom domain is connected, update `site` in `astro.config.mjs` so
Open Graph tags and JSON-LD use the real URL.

## Editing content

- **Menu dishes and prices:** edit `src/data/menu.ts` and the menu section
  re-renders from it. Prices are plain numbers; the euro formatting is automatic.
- **Photos:** live in `src/assets/images/` and are imported by `src/pages/index.astro`, which
  passes them through Astro's `<Image />` component for responsive sizes,
  webp conversion and lazy loading at build time.
- **Hero photo:** currently the dusk exterior shot. If a photo of a steak
  sizzling on a slate becomes available, swap the `exterior` import in the hero
  section of `src/pages/index.astro`. No layout changes are needed.
- **Footer credit:** replace `[Your Studio Name]` in `src/components/Footer.astro`.
- **Facebook link:** in `src/components/Footer.astro`, currently a Facebook search
  link; replace with the real page URL.

Note: the menu is marked on-page as a sample menu. Dishes and prices are
indicative until the owners supply the real menu.

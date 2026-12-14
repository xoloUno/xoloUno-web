# xoloUno-web

Source for [xolo.uno](https://xolo.uno), my personal website, built with [Astro](https://astro.build) and hosted on Cloudflare Workers.

## Run it locally

```sh
npm install      # once, installs Astro
npm run dev      # live-reloading dev server at http://localhost:4321
npm run build    # builds the static site into dist/
npm run preview  # serves dist/ to check the production build
```

Node 22 or newer (see `.nvmrc`).

## Project structure

```
public/              Files copied to the site as-is (favicon, images)
  images/            avatar.jpg, card.jpg (social preview, 1280×800)
src/
  data/site.ts       Name, tagline, links: edit text here, not in pages
  layouts/
    BaseLayout.astro The shared shell every page uses: <head>, SEO tags, frame
  components/
    Icon.astro       Inline SVG icons (GitHub, LinkedIn, Mastodon, email, App Store)
    GridBackground.astro  Animated synthwave grid behind every page (canvas)
  pages/
    index.astro      The homepage. Each file in pages/ becomes a URL
  styles/global.css  Site-wide colors, fonts and resets (CSS variables at the top)
astro.config.mjs     Astro settings (site URL)
wrangler.jsonc       Cloudflare Workers settings (serves dist/)
```

How the pieces fit: a file in `src/pages/` is a route (`about.astro` becomes `/about`). Each page wraps its content in `<BaseLayout>`, which supplies the `<head>`, metadata and global styles. Shared bits of UI go in `src/components/`, and content that several pages read lives in `src/data/`.

## Roadmap

- **v1**: a copy of the old Carrd page (this).
- **v2**: multi-page site: apps showcase on the homepage, plus About and Now pages. Add `src/pages/about.astro` and `src/pages/now.astro` using `BaseLayout`, and a nav component in the layout.
- **v3**: clickable 3D elements (Spline, three.js / React Three Fiber) as Astro islands.

## Deploy (Cloudflare Workers)

The site deploys as a Cloudflare Worker that serves only static files ([Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)). `wrangler.jsonc` points it at `dist/`. Cloudflare now recommends this over Pages for new sites, and it is the same free tier.

With the repo connected through Workers Builds, every push to `main` deploys, and other branches get preview URLs.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Manual deploy from a laptop: `npm run deploy` (after `npx wrangler login`)

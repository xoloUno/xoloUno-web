# xoloUno-web

Source for [xolo.uno](https://xolo.uno), my personal website, built with [Astro](https://astro.build) and hosted on Cloudflare Pages.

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
  pages/
    index.astro      The homepage. Each file in pages/ becomes a URL
  styles/global.css  Site-wide colors, fonts and resets (CSS variables at the top)
astro.config.mjs     Astro settings (site URL)
```

How the pieces fit: a file in `src/pages/` is a route (`about.astro` becomes `/about`). Each page wraps its content in `<BaseLayout>`, which supplies the `<head>`, metadata and global styles. Shared bits of UI go in `src/components/`, and content that several pages read lives in `src/data/`.

## Roadmap

- **v1**: a copy of the old Carrd page (this).
- **v2**: multi-page site: apps showcase on the homepage, plus About and Now pages. Add `src/pages/about.astro` and `src/pages/now.astro` using `BaseLayout`, and a nav component in the layout.
- **v3**: clickable 3D elements (Spline, three.js / React Three Fiber) as Astro islands.

## Deploy (Cloudflare Pages)

Cloudflare Pages builds the site from GitHub on every push to `main`, and makes a preview URL for every pull request.

Build settings: framework preset **Astro**, build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION=22`.

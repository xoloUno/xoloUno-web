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
public/                  Files copied to the site as-is (favicon, avatar, social card)
src/
  content/               The words: Markdown files, one per app or page
    apps/kendibah.md     One file per app. Fields at the top, description below
    apps/flara.md
    pages/about.md       Becomes /about/
    pages/now.md         Becomes /now/
  content.config.ts      The fields each content file must have (checked at build time)
  assets/apps/<app>/     App icons and screenshots (Astro resizes and compresses them)
  data/site.ts           Name, tagline, intro, menu and social links
  layouts/
    BaseLayout.astro     The shell every page uses: <head>, SEO tags, grid, nav, footer
  components/            Reusable bits: SiteNav, SiteFooter, AppCard, AppIcon,
                         SocialLinks, Icon, Window (terminal-window box),
                         AsciiLogo (glitchy ASCII wordmark), PixelXolo (the dog)
  scripts/scramble.ts    The text-scramble hover effect (add data-scramble to any element)
  pages/                 Each file is a URL
    index.astro          /         intro, apps, social links
    apps/index.astro     /apps/    all apps
    apps/[slug].astro    /apps/kendibah/, /apps/flara/ ... one page per app file
    [page].astro         /about/, /now/ ... one page per file in content/pages/
    404.astro            Not found
  styles/global.css      Colors, fonts and shared classes (CSS variables at the top)
astro.config.mjs         Astro settings (site URL)
wrangler.jsonc           Cloudflare Workers settings (serves dist/)
```

How the pieces fit: the words live in `src/content/` as Markdown, and the pages in `src/pages/` read them with `getCollection()`. A file name in square brackets, like `[slug].astro`, is a template that Astro turns into one page per content file at build time. Every page wraps itself in `<BaseLayout>`.

### Add an app

1. Copy `src/content/apps/flara.md` to `src/content/apps/<name>.md` and edit the fields.
2. Put its icon and screenshots in `src/assets/apps/<name>/` and point `icon` and `screenshots` at them. Without an icon, a lettered tile in the app's `colors` shows instead.
3. Lower `order` numbers show first. `status` can be `live`, `beta` or `soon`.

### Edit About or Now

Edit `src/content/pages/about.md` or `now.md`. For Now, bump `updated` too.

## Roadmap

- **v1**: a copy of the old Carrd page with the animated synthwave grid (tag `v1.0`).
- **v2**: multi-page site: apps showcase on the homepage, a page per app, About and Now (this).
- **v3**: clickable 3D elements (Spline, three.js / React Three Fiber) as Astro islands. Apps are data, so a 3D scene can read the same collection (for example, one object per app linking to `/apps/<id>/`).

## Deploy (Cloudflare Workers)

The site deploys as a Cloudflare Worker that serves only static files ([Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)). `wrangler.jsonc` points it at `dist/`. Cloudflare now recommends this over Pages for new sites, and it is the same free tier.

With the repo connected through Workers Builds, every push to `main` deploys, and other branches get preview URLs.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Manual deploy from a laptop: `npm run deploy` (after `npx wrangler login`)

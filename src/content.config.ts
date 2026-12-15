// Content collections: the site's content lives as Markdown files in src/content/,
// and this file describes the fields each one must have. Astro checks every file
// against these schemas at build time, so a typo in a date or URL fails the build
// instead of silently breaking a page.
//
// Add an app: copy src/content/apps/flara.md, rename it, edit the fields.
// The file name becomes the URL: kendibah.md -> /apps/kendibah/.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const apps = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/apps' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(), // Short name shown on cards, e.g. "Flara"
      title: z.string(), // Full App Store name, e.g. "Flara: Symptom Tracker"
      subtitle: z.string(), // The App Store subtitle, one line
      summary: z.string(), // One or two sentences for the homepage card
      category: z.string(),
      platforms: z.array(z.string()),
      price: z.string(),
      requires: z.string().optional(),
      released: z.coerce.date().optional(),
      version: z.string().optional(),
      status: z.enum(['live', 'beta', 'soon']).default('live'),
      appStoreUrl: z.url().optional(),
      // Images live next to the content in src/assets/apps/<app>/ so Astro can
      // resize and compress them. Until a real icon is added, a lettered tile shows.
      icon: image().optional(),
      screenshots: z.array(image()).default([]),
      // The one picture on the homepage row, e.g. an iPhone Duo shot.
      // Without it, the first screenshot shows.
      cardShot: image().optional(),
      // The three pictures on the Apps page row, in order.
      // Without them, the first three screenshots show.
      listShots: z.array(image()).optional(),
      // Two colors for the card glow and the placeholder icon.
      colors: z.tuple([z.string(), z.string()]).default(['#77aae6', '#ff5fa2']),
      features: z.array(z.string()).default([]),
      order: z.number().default(100), // Lower numbers show first
      // The app's own website, plus links to its support and privacy pages there.
      website: z.url().optional(),
      privacyUrl: z.url().optional(),
      supportUrl: z.url().optional(),
    }),
});

// Standalone pages written in Markdown (About, Now).
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { apps, pages };

// Projects that aren't App Store apps. The Projects page lists the apps from
// src/content/apps/ first, then these. `tags` become the filter chips at the top
// of the page, so reuse the same words to group things together.
export type Project = {
  name: string;
  summary: string;
  kind: 'iOS app' | '3D / CAD' | 'Web';
  tags: string[];
  year: number;
  href?: string; // where the card links
  code?: string; // source code, if public
  status?: string; // a small badge, e.g. "in progress"
};

export const projects: Project[] = [
  {
    name: 'Bridge model',
    summary: 'A bridge I modeled in 3D CAD. It spins on the homepage, and you can drag it around.',
    kind: '3D / CAD',
    tags: ['CAD', '3D model', 'three.js'],
    year: 2026,
    href: '/#model',
    status: 'model coming',
  },
  {
    name: 'xolo.uno',
    summary: 'This website: moved off Carrd onto a site I build myself, one version at a time.',
    kind: 'Web',
    tags: ['Astro', 'three.js', 'Cloudflare Workers'],
    year: 2026,
    href: '/',
    code: 'https://github.com/xoloUno/xoloUno-web',
  },
];

// Tags for each app, keyed by its file name in src/content/apps/.
export const appTags: Record<string, string[]> = {
  kendibah: ['SwiftUI', 'WidgetKit', 'Live Activities', 'App Intents'],
  flara: ['SwiftUI', 'HealthKit', 'Live Activities', 'watchOS', 'WidgetKit'],
};

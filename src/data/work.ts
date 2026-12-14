// Everything on the Projects page as one list: apps first (in their `order`),
// then the other projects from projects.ts, newest first.
import { getCollection } from 'astro:content';
import { projects, appTags } from './projects';

export async function getWork() {
  const apps = (await getCollection('apps')).sort((a, b) => a.data.order - b.data.order);
  const appCards = apps.map((app) => ({
    name: app.data.name,
    summary: app.data.summary,
    kind: 'iOS app',
    tags: appTags[app.id] ?? ['SwiftUI'],
    year: app.data.released?.getFullYear() ?? new Date().getFullYear(),
    href: `/apps/${app.id}/`,
    status: app.data.status === 'live' ? undefined : app.data.status,
    icon: app.data.icon,
    shot: app.data.screenshots[0],
    colors: app.data.colors,
  }));
  const others = [...projects].sort((a, b) => b.year - a.year);
  return [...appCards, ...others];
}

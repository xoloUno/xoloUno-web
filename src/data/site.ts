// One place for the facts about the site and its owner.
// Pages and components read from here, so a change here shows up everywhere.

export const site = {
  title: '@xoloUno - SwiftUI dev!',
  description:
    'Erik J is a self-taught software developer learning SwiftUI, ARKit, RealityKit and Python, and skilled in 3D CAD software.',
  url: 'https://xolo.uno',
  name: 'Erik Jimenez',
  tagline: 'indie iOS developer and 3D CAD modeler',
  // Social preview image (1280×800), served from public/images/.
  ogImage: '/images/card.jpg',
  // Profile image on the homepage, served from public/images/.
  avatar: '/images/avatar.jpg',
};

// The big button(s) under the name.
export const buttons = [
  {
    label: 'App Store',
    href: 'https://apps.apple.com/us/developer/erik-jimenez/id1875236464',
    icon: 'appstore',
  },
] as const;

// The row of small icon links. `icon` matches a name in Icon.astro.
export const socials = [
  { label: 'GitHub (@xoloUno)', href: 'https://github.com/xoloUno', icon: 'github' },
  { label: 'LinkedIn (jimenezerik)', href: 'https://linkedin.com/in/jimenezerik', icon: 'linkedin' },
  { label: 'Mastodon (@xoloUno)', href: 'https://iosdev.space/@xoloUno', icon: 'mastodon', rel: 'me' },
  // Carrd hid this address behind Cloudflare email protection; it is the same address.
  { label: 'Email', href: 'mailto:hello@xolo.uno', icon: 'email' },
] as const;

// One place for the facts about the site and its owner.
// Pages and components read from here, so a change here shows up everywhere.

export const site = {
  title: '@xoloUno - SwiftUI dev!',
  description:
    'Erik J is a self-taught software developer learning SwiftUI, ARKit, RealityKit and Python, and skilled in 3D CAD software.',
  url: 'https://xolo.uno',
  name: 'Erik Jimenez',
  // Shown one per line under the name.
  tagline: ['3D CAD structural designer by day ☀️', 'Indie iOS developer by night 🌙'],
  // The short intro under the name on the homepage.
  intro: 'I make focused, detailed apps for Apple platforms and also design transportation structures in 3D CAD.',
  // Social preview image (1280×800), served from public/images/.
  ogImage: '/images/card.jpg',
  // Profile photo on the homepage, served from public/images/.
  avatar: '/images/avatar.jpg',
};

// The menu in the top bar.
export const nav = [
  { label: 'Apps', href: '/apps/' },
  { label: 'About', href: '/about/' },
  { label: 'Now', href: '/now/' },
] as const;

// Social links: the buttons on the homepage and the icons in the footer. `icon` matches a name in Icon.astro.
export const links = [
  { label: 'App Store', title: 'Erik Jimenez on the App Store', href: 'https://apps.apple.com/us/developer/erik-jimenez/id1875236464', icon: 'appstore' },
  { label: '@xoloUno', title: 'GitHub', href: 'https://github.com/xoloUno', icon: 'github' },
  { label: '/jimenezerik', title: 'LinkedIn', href: 'https://linkedin.com/in/jimenezerik', icon: 'linkedin' },
  { label: '@xoloUno', title: 'Mastodon', href: 'https://iosdev.space/@xoloUno', icon: 'mastodon', rel: 'me' },
  // Carrd hid this address behind Cloudflare email protection; it is the same address.
  { label: 'Email', title: 'Email', href: 'mailto:hello@xolo.uno', icon: 'email' },
] as const;

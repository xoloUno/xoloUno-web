// One place for the facts about the site and its owner.
// Pages and components read from here, so a change here shows up everywhere.

export const site = {
  title: '@xoloUno - SwiftUI dev!',
  description:
    'Erik J is a self-taught software developer learning SwiftUI, ARKit, RealityKit and Python, and skilled in 3D CAD software.',
  url: 'https://xolo.uno',
  name: 'Erik Jimenez',
  // Shown one per line under the name.
  tagline: ['Indie iOS developer', '3D CAD modeler'],
  // The short intro under the name on the homepage.
  intro: 'I make small, private, no-subscription apps for iPhone, iPad and Apple Watch with SwiftUI.',
  // Social preview image (1280×800), served from public/images/.
  ogImage: '/images/card.jpg',
  // Profile photo on the homepage, served from public/images/.
  avatar: '/images/avatar.jpg',
};

// The dock at the bottom of every page. `icon` matches a name in Icon.astro.
export const nav = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Apps', href: '/apps/', icon: 'apps' },
  { label: 'Projects', href: '/projects/', icon: 'projects' },
  { label: 'About', href: '/about/', icon: 'user' },
  { label: 'Now', href: '/now/', icon: 'now' },
] as const;

// The 3D model in the homepage viewport. Leave `src` empty to show the
// built-in placeholder (a truss bridge drawn in code). To show your own model,
// put the file in public/models/ and set src to '/models/<file>'.
// Works with .glb/.gltf (best), .stl and .obj.
export const heroModel = {
  src: '',
  name: 'bridge.glb (placeholder)',
  caption: 'Bridge model · stand-in drawn in code until the real file is added',
};

// Social links: the buttons on the homepage and the icons in the footer. `icon` matches a name in Icon.astro.
export const links = [
  { label: 'App Store', title: 'Erik Jimenez on the App Store', href: 'https://apps.apple.com/us/developer/erik-jimenez/id1875236464', icon: 'appstore' },
  { label: '@xoloUno', title: 'GitHub', href: 'https://github.com/xoloUno', icon: 'github' },
  { label: '/jimenezerik', title: 'LinkedIn', href: 'https://linkedin.com/in/jimenezerik', icon: 'linkedin' },
  { label: '@xoloUno', title: 'Mastodon', href: 'https://iosdev.space/@xoloUno', icon: 'mastodon', rel: 'me' },
  // Carrd hid this address behind Cloudflare email protection; it is the same address.
  { label: 'Email', title: 'Email', href: 'mailto:hello@xolo.uno', icon: 'email' },
] as const;

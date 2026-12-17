// Placeholder destinations: no real accounts yet. Replace when real URLs exist.
export const SOCIAL_LINKS = [
  { label: 'Instagram', href: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || '#' },
  { label: 'YouTube', href: process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() || '#' },
].filter((link) => link.href !== '#')

// Public address of the live site, used for canonical links, the sitemap and social previews.
// Set NEXT_PUBLIC_SITE_URL in Vercel if the domain changes.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://greaterplace.org').replace(/\/+$/, '')

// Growlinkz built and maintains this site. One small footer credit links to it.
export const GROWLINKZ_URL = 'https://www.growlinkz.com/?utm_source=greaterplace&utm_medium=footer_credit&utm_campaign=client_sites'

// The organisation's channels (set in Vercel when ready; empty = the follow buttons are hidden).
export const YOUTUBE_URL = process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() || ''
export const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || ''

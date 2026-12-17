/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  // Static media in public/ rarely changes: let browsers and Vercel's CDN keep it for a week.
  // Old addresses keep working: Classes became the Gallery, Training merged into Programs.
  async redirects() {
    return [
      { source: '/classes', destination: '/gallery', permanent: true },
      { source: '/training', destination: '/programs#pathway', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/:dir(gallery|videos|brand)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
    ]
  },
}

// Development only (`next dev` sets NODE_ENV=development before this file loads; `next build` and
// `next start` set production, so none of this reaches the live site). In GitHub Codespaces the port
// forwarder sends Origin: localhost:3000 while x-forwarded-host is the *.app.github.dev address, and
// Next.js rejects the Server Action (Clerk sign-in uses them) because the two hosts differ.
if (process.env.NODE_ENV === 'development') {
  nextConfig.experimental = {
    serverActions: {
      allowedOrigins: ['localhost:3000', '*.app.github.dev'],
    },
  }
}

module.exports = nextConfig

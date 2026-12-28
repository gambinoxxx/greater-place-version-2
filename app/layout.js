import './globals.css'
import { Fraunces, Manrope } from 'next/font/google'
import Script from 'next/script'
import { ClerkProvider } from '@clerk/nextjs'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import theme from '@/lib/theme'
import { isClerkConfigured } from '@/lib/admin-access'
import PromoPopupServer from '@/components/PromoPopupServer'
import SiteAnalytics from '@/components/SiteAnalytics'
import { SITE_URL } from '@/lib/site'

const fraunces = Fraunces({
  subsets: ['latin'],
  // The optical-size axis lets large headings use finer letterforms (opt in with .gp-display in globals.css).
  axes: ['opsz'],
  variable: '--font-fraunces',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

// Development only: also accept redirects to a GitHub Codespaces address (*.app.github.dev). A custom list
// replaces Clerk's defaults, so the Clerk development domain (accounts.dev) is listed again; the page's
// own origin is always allowed. Strings, not RegExps, because the props cross into a client component.
// In production this is undefined, so Clerk keeps its default rules.
const DEV_REDIRECT_ORIGINS =
  process.env.NODE_ENV === 'development'
    ? ['https://*.app.github.dev', 'http://localhost:3000', 'https://accounts.dev', 'https://*.accounts.dev']
    : undefined

const DESCRIPTION =
  'A faith-based nonprofit in Lithia Springs, Georgia, that partners with churches, schools and communities to empower young people ages 8–33 through dance, mentorship and creative expression.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Greater Place | Faith-based youth dance & mentorship', template: '%s' },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Greater Place',
    url: '/',
    title: 'Greater Place | Faith-based youth dance & mentorship',
    description: DESCRIPTION,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Greater Place dancers' }],
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', images: ['/og.jpg'] },
  robots: { index: true, follow: true },
}

export const viewport = { themeColor: '#0A0D12' }

// Organisation details for search engines (Google knowledge panel, rich results).
const ORG_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: 'Greater Place',
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-512.png`,
  image: `${SITE_URL}/og.jpg`,
  description: DESCRIPTION,
  address: { '@type': 'PostalAddress', addressLocality: 'Lithia Springs', addressRegion: 'GA', addressCountry: 'US' },
  areaServed: 'US',
  slogan: "There's something great in you at Greater Place.",
}

export default function RootLayout({ children }) {
  const page = (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline enableColorScheme />
            {children}
            <PromoPopupServer />
            <SiteAnalytics />
          </ThemeProvider>
        </AppRouterCacheProvider>
        {/* Growlinkz visitor tracking, on every page. */}
        <Script
          src="https://www.growlinkz.com/t.js"
          data-key="glk_Plxv9qTCewJ1X5LPmmrayheaSMqXcwO_"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )

  // Clerk (admin authentication) wraps the app only once its keys are set. Without them the provider
  // would throw during the production build and start Clerk's keyless mode in `next dev`, and the
  // public site must keep working with no Clerk configuration. /admin stays closed meanwhile (proxy.js).
  if (!isClerkConfigured()) return page
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signInFallbackRedirectUrl="/admin"
      afterSignOutUrl="/"
      allowedRedirectOrigins={DEV_REDIRECT_ORIGINS}
    >
      {page}
    </ClerkProvider>
  )
}

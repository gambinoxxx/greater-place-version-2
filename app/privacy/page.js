import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import PageAtmosphere from '@/components/PageAtmosphere'
import { SOCIAL_LINKS } from '@/lib/site'

export const metadata = {
  title: 'Privacy - Greater Place',
  description: 'How the Greater Place website handles information about visitors.',
  alternates: { canonical: '/privacy' },
}

const CONTAINER = 'mx-auto w-full max-w-[760px] px-5 md:px-8'

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <PageAtmosphere hero />
      <main id="main" className="text-atmos">
        <section data-theme="light" className="pb-24 pt-36 md:pt-44">
          <div className={CONTAINER}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-atmos-muted">Privacy</p>
            <h1 className="mt-4 font-serif text-4xl md:text-5xl">Your privacy on this website</h1>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-atmos-muted">
              <p>
                <strong className="text-atmos">Messages you send us.</strong> When you use the contact form or join our
                newsletter, we keep your name, email and message so we can reply. We never sell or share them.
              </p>
              <p>
                <strong className="text-atmos">Anonymous visit statistics.</strong> To understand which pages are helpful,
                the site counts page visits: the page viewed, the website that sent you here, whether you are on a phone
                or a computer, and your country. We do not record names, email addresses, IP addresses or use
                advertising cookies. These statistics are shared with Growlinkz, the team that builds and maintains this
                website, only to improve it.
              </p>
              <p>
                <strong className="text-atmos">Giving.</strong> Gifts are made through Cash App, on Cash App&apos;s own site.
                We never see or store your payment details.
              </p>
              <p>
                <strong className="text-atmos">Questions.</strong> Contact us through the contact page and we will help.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter socialLinks={SOCIAL_LINKS} />
    </>
  )
}

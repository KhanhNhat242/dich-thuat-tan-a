import { FloatingContact } from '@/components/layout/FloatingContact'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { RevealObserver } from '@/components/providers/RevealObserver'
import { content } from '@/content'
import type { Locale } from '@/lib/i18n'
import { buildJsonLd } from '@/lib/metadata'
import { About } from './About'
import { Enquiry } from './Enquiry'
import { Faq } from './Faq'
import { Hero } from './Hero'
import { Offices } from './Offices'
import { Papers } from './Papers'
import { Process } from './Process'
import { Purposes } from './Purposes'
import { Services } from './Services'

export function LandingPage({ locale }: { locale: Locale }) {
  const t = content[locale]
  const props = { locale, t }
  return (
    <>
      <a
        href="#main"
        className="btn btn-primary fixed top-2 left-2 z-[60] -translate-y-24 focus:translate-y-0"
      >
        {t.skip}
      </a>
      <Header locale={locale} nav={t.nav} />
      <main id="main">
        <Hero {...props} />
        <Services {...props} />
        <Purposes {...props} />
        <Papers {...props} />
        <About {...props} />
        <Process {...props} />
        <Faq {...props} />
        <Enquiry {...props} />
        <Offices {...props} />
      </main>
      <Footer {...props} />
      <FloatingContact t={t.floating} />
      <RevealObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(locale)).replace(/</g, '\\u003c') }}
      />
    </>
  )
}

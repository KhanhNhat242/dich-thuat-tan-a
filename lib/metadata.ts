import type { Metadata } from 'next'
import { content } from '@/content'
import { offices } from '@/data/offices'
import { site } from '@/data/site'
import type { Locale } from './i18n'

const paths: Record<Locale, string> = { vi: '/', en: '/en' }

export function buildMetadata(locale: Locale): Metadata {
  const { meta } = content[locale]
  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: paths[locale], languages: { ...paths, 'x-default': '/' } },
    openGraph: {
      type: 'website',
      url: paths[locale],
      siteName: site.name,
      title: meta.title,
      description: meta.description,
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      images: [{ url: `/images/og-${locale}.jpg`, width: 1200, height: 630, alt: meta.ogAlt }],
    },
    twitter: { card: 'summary_large_image' },
  }
}

export function buildJsonLd(locale: Locale) {
  const organization = `${site.url}/#organization`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organization,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: `${site.url}/images/brand/logo.png`,
        telephone: site.phone.e164,
        sameAs: [site.facebook, site.website],
      },
      ...offices.map((office) => ({
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#${office.id}`,
        name: `${site.name}, ${office.name[locale]}`,
        parentOrganization: { '@id': organization },
        image: `${site.url}${office.image}`,
        telephone: office.phones[0].href.replace('tel:', ''),
        address: {
          '@type': 'PostalAddress',
          streetAddress: office.address,
          addressLocality: office.locality,
          addressCountry: 'VN',
        },
      })),
    ],
  }
}

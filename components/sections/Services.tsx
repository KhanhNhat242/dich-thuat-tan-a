import Image from 'next/image'
import { Icon } from '@/components/ui/Icons'
import { PrefillLink } from '@/components/ui/PrefillLink'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { countries } from '@/data/visas'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

/** Hạ chữ cái đầu để ghép vào giữa câu. Chữ viết tắt như KVAC nằm giữa cụm nên không bị đổi. */
const inline = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

export function Services({ locale, t }: SectionProps) {
  return (
    <Section id="dich-vu" tone="surface" from="white" space="lg">
      <SectionHeading id="dich-vu" title={t.services.title} lead={t.services.lead} className="mb-8 lg:mb-12" />
      <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-16">
        {countries.map((country) => (
          <article key={country.id} className="flex flex-col">
            <div data-reveal="up" className="relative aspect-[16/10] overflow-hidden rounded-control">
              <Image
                src={country.image}
                alt={country.imageAlt[locale]}
                fill
                sizes="(min-width: 48rem) 48vw, 100vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-5 text-2xl font-bold lg:mt-7 lg:text-[2rem]">{nb(country.visaName[locale])}</h3>
            <p className="mt-2 text-muted md:max-xl:min-h-13">
              {nb(`${t.services.includesLabel} ${country.includes.map((item) => inline(item[locale])).join(', ')}.`)}
            </p>
            <h4 className="sr-only">{t.services.typesLabel}</h4>
            <ul className="mt-4 mb-6 border-t-2 border-navy lg:mt-5">
              {country.types.map((type) => (
                <li key={type.id} className="border-b border-field/40">
                  <PrefillLink
                    prefill={{ country: country.id, visaType: type.id }}
                    className="flex min-h-14 items-center gap-4 py-2 font-medium text-navy transition-colors duration-200 hover:text-cta lg:min-h-16 lg:text-lg"
                  >
                    <span>{nb(type.name[locale])}</span>
                    {type.code && (
                      <span className="ml-auto text-lg font-bold tracking-tight whitespace-nowrap lg:text-xl">{type.code}</span>
                    )}
                    <Icon name="arrow" className={`size-5 text-cta ${type.code ? '' : 'ml-auto'}`} />
                  </PrefillLink>
                </li>
              ))}
            </ul>
            <PrefillLink prefill={{ country: country.id }} className="btn btn-outline mt-auto self-start max-sm:w-full">
              {t.services.cta}
              <span className="sr-only">: {country.name[locale]}</span>
            </PrefillLink>
          </article>
        ))}
      </div>
    </Section>
  )
}

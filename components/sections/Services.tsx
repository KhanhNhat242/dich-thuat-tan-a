import Image from 'next/image'
import { CardStack } from '@/components/ui/CardStack'
import { Icon } from '@/components/ui/Icons'
import { PrefillLink } from '@/components/ui/PrefillLink'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { countries, type VisaCountry } from '@/data/visas'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

/** Hạ chữ cái đầu để ghép vào giữa câu. Chữ viết tắt như KVAC nằm giữa cụm nên không bị đổi. */
const inline = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

/** Hai thẻ quốc gia ghim theo cuộn: thẻ Trung Quốc trượt lên phủ thẻ Hàn Quốc. */
export function Services({ locale, t }: SectionProps) {
  return (
    <Section id="dich-vu" tone="surface" from="white" afterHero>
      <SectionHeading id="dich-vu" title={t.services.title} center className="mb-8 lg:mb-12" />
      <CardStack
        label={t.services.switchLabel}
        items={countries.map((country) => ({
          id: country.id,
          name: country.name[locale],
          card: <CountryCard country={country} locale={locale} t={t} />,
        }))}
      />
    </Section>
  )
}

/** Máy tính: chữ bên trái, ảnh cạnh chéo bên phải. Điện thoại: ảnh trên có cạnh dưới chéo, chữ dưới. */
function CountryCard({ country, locale, t }: SectionProps & { country: VisaCountry }) {
  return (
    <article className="stack-card relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white">
      <div className="stack-photo relative min-h-28 flex-1 lg:absolute lg:inset-y-0 lg:right-0 lg:left-[46%]">
        <Image
          src={country.image}
          alt={country.imageAlt[locale]}
          fill
          sizes="(min-width: 64rem) 52vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex shrink-0 flex-col p-5 pt-3 sm:p-8 sm:pt-5 lg:w-1/2 lg:flex-1 lg:justify-between lg:p-10 xl:p-12">
        <div className="lg:pr-6">
          <h3 className="text-2xl font-bold sm:text-3xl lg:text-[2.75rem] lg:leading-[1.15] lg:tracking-[-0.02em]">
            {nb(country.visaName[locale])}
          </h3>
          <p className="mt-1.5 max-w-[30rem] text-muted lg:mt-4 lg:text-lg">
            {nb(`${t.services.includesLabel} ${country.includes.map((item) => inline(item[locale])).join(', ')}.`)}
          </p>
        </div>
        <div className="lg:max-w-[86%]">
          <h4 className="sr-only">{t.services.typesLabel}</h4>
          <ul className="mt-3 border-t-2 border-navy lg:mt-6">
            {country.types.map((type) => (
              <li key={type.id} className="border-b border-field/40">
                <PrefillLink
                  prefill={{ country: country.id, visaType: type.id }}
                  className="flex min-h-11 items-center gap-4 max-[22rem]:gap-2 py-1 font-medium text-navy transition-colors duration-200 hover:text-cta sm:min-h-14 lg:text-lg"
                >
                  <span>{nb(type.name[locale])}</span>
                  {type.code && (
                    <span className="ml-auto text-lg font-bold tracking-tight whitespace-nowrap max-[22rem]:text-base lg:text-xl">{type.code}</span>
                  )}
                  <Icon name="arrow" className={`size-5 text-cta ${type.code ? '' : 'ml-auto'}`} />
                </PrefillLink>
              </li>
            ))}
          </ul>
          <PrefillLink prefill={{ country: country.id }} className="btn btn-outline mt-4 max-sm:w-full lg:mt-7">
            {t.services.cta}
            <span className="sr-only">: {country.name[locale]}</span>
          </PrefillLink>
        </div>
      </div>
    </article>
  )
}

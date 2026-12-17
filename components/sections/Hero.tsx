import Image from 'next/image'
import { ContactLink } from '@/components/ui/ContactLink'
import { PrefillLink } from '@/components/ui/PrefillLink'
import { site } from '@/data/site'
import { countries } from '@/data/visas'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

/** Vừa đúng một màn hình dưới header. Hai khung ảnh nghiêng theo nét chữ T của logo, tràn tới mép phải. */
export function Hero({ locale, t }: SectionProps) {
  const [first, second, third] = t.hero.title
  return (
    <section
      id="top"
      aria-labelledby="top-title"
      className="relative flex min-h-[calc(100svh-var(--header-h))] flex-col overflow-hidden bg-white lg:flex-row"
    >
      <div className="flex flex-col justify-center px-(--gutter) pt-7 pb-6 md:pt-12 md:pb-10 max-[22rem]:pt-5 lg:w-[53%] lg:shrink-0 lg:py-10 lg:pr-6">
        <h1
          id="top-title"
          className="text-[2.125rem] leading-[1.12] font-bold tracking-[-0.03em] md:text-6xl lg:text-[clamp(2.75rem,min(10svh,5.8vw),5.5rem)]"
        >
          <span className="block">{nb(first)}</span>
          <span className="block whitespace-nowrap text-cta">{nb(second)}</span>
          <span className="block whitespace-nowrap text-cta">{nb(third)}</span>
        </h1>
        <p className="mt-4 max-w-[36rem] text-muted md:mt-6 md:text-xl md:leading-relaxed">{nb(t.hero.lead)}</p>
        <div className="mt-5 flex flex-wrap gap-3 md:mt-9 md:gap-4">
          <a href="#dang-ky" className="btn btn-primary max-md:flex-1 max-md:px-3 md:px-7 md:text-lg">
            {t.hero.primary}
          </a>
          <ContactLink href={site.zalo} className="btn btn-outline max-md:flex-1 max-md:px-3 md:px-7 md:text-lg">
            {t.hero.zalo}
          </ContactLink>
        </div>
      </div>

      <div className="relative min-h-[11rem] flex-1 max-[22rem]:min-h-[10rem]">
        <div className="hero-panels absolute inset-y-0 -right-16 flex gap-2 max-lg:-left-16 lg:-right-[5.5svh] lg:left-6 lg:gap-3">
          <div aria-hidden="true" className="w-2 shrink-0 bg-brand max-lg:hidden lg:w-3" />
          {countries.map((country, index) => (
            <div key={country.id} className="hero-panel">
              <div className="hero-panel-inner">
                <Image
                  src={country.heroImage}
                  alt={country.heroAlt[locale]}
                  fill
                  preload={index === 0}
                  loading={index === 0 ? undefined : 'eager'}
                  sizes="(min-width: 64rem) 42vw, 80vw"
                  className={`object-cover ${index === 0 ? 'object-[50%_78%]' : 'object-[50%_45%]'}`}
                />
              </div>
              <PrefillLink
                prefill={{ country: country.id }}
                className="group absolute inset-0 flex items-end text-white focus-visible:-outline-offset-6 focus-visible:outline-white"
              >
                {/* Mảng màu đặc thay cho lớp phủ gradient: chữ luôn đủ tương phản */}
                <span
                  className={`flex w-full items-center bg-navy transition-colors duration-200 group-hover:bg-cta max-md:h-14 md:h-28 lg:h-34 ${
                    index === 0 ? 'pr-2 pl-22 md:pl-28 lg:pr-6 lg:pl-9' : 'pr-30 pl-1 md:pl-8 max-[22rem]:pr-32 max-[22rem]:pl-2 lg:pr-34 lg:pl-8 lg:max-xl:pr-30 lg:max-xl:pl-5'
                  }`}
                >
                  <span className="hero-panel-text block">
                    <span className="block text-[0.875rem] leading-tight max-[22rem]:whitespace-normal lg:max-xl:whitespace-normal min-[26rem]:text-base font-bold whitespace-nowrap md:text-2xl lg:max-xl:text-lg">
                      {nb(country.visaName[locale])}
                    </span>
                    <span className="mt-1 block max-md:hidden lg:max-xl:hidden">{nb(country.heroNote[locale])}</span>
                  </span>
                </span>
              </PrefillLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

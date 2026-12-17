import Image from 'next/image'
import { Icon } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { offices } from '@/data/offices'
import { site } from '@/data/site'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

/** Mỗi lý do có một link để người xem tự kiểm chứng. Thứ tự khớp `about.usps`. */
const proofs = ['#giay-to', '#lien-he', site.facebook]

export function About({ locale, t }: SectionProps) {
  return (
    <Section id="gioi-thieu" tone="white" from="white" space="lg" joined>
      <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-16">
        {/* Ảnh cả ba văn phòng: Hà Nội lớn, Đà Nẵng và TP. Hồ Chí Minh xếp chồng */}
        <div data-reveal="up" className="grid grid-cols-2 gap-2 lg:min-h-[36rem] lg:grid-cols-[4fr_3fr] lg:grid-rows-2 lg:gap-3">
          {offices.map((office, index) => (
            <figure
              key={office.id}
              className={`relative overflow-hidden rounded-control ${
                index === 0 ? 'max-lg:col-span-2 max-lg:aspect-[3/2] lg:row-span-2' : 'max-lg:aspect-square'
              }`}
            >
              <Image
                src={office.image}
                alt={office.imageAlt[locale]}
                fill
                sizes={index === 0 ? '(min-width: 64rem) 33vw, 100vw' : '(min-width: 64rem) 25vw, 50vw'}
                style={{ objectPosition: office.imagePosition }}
                className="object-cover"
              />
              <figcaption className="absolute bottom-0 left-0 rounded-tr-control bg-navy px-3 py-1.5 text-[0.9375rem] font-semibold text-white lg:px-4 lg:py-2">
                {nb(office.name[locale])}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="flex flex-col lg:justify-between">
          <SectionHeading id="gioi-thieu" title={t.about.title} accent className="mb-6 lg:mb-8" />
          <ul>
            {t.about.usps.map((usp, index) => {
              const external = proofs[index].startsWith('http')
              return (
                <li key={usp.title} className="border-t border-line py-5 first:border-t-2 first:border-navy last:pb-0 lg:py-6">
                  <h3 className={`font-bold ${index === 0 ? 'text-2xl lg:text-[1.75rem] lg:leading-tight' : 'text-lg lg:text-xl'}`}>
                    {nb(usp.title)}
                  </h3>
                  <p className={`mt-2 text-muted ${index === 0 ? 'lg:text-lg' : ''}`}>{nb(usp.text)}</p>
                  <a
                    href={proofs[index]}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-cta underline underline-offset-4 hover:text-cta-hover"
                  >
                    {usp.link}
                    {external && <Icon name="link" />}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}

import { ContactLink } from '@/components/ui/ContactLink'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { directionsUrl, offices } from '@/data/offices'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

const action = 'inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-cta underline-offset-4 hover:text-cta-hover'

/** Bảng địa chỉ. Ảnh văn phòng đã có ở "Vì sao chọn Tân Á". */
export function Offices({ locale, t }: SectionProps) {
  return (
    <Section id="lien-he" tone="white" from="tint" space="md">
      <SectionHeading id="lien-he" title={t.offices.title} className="mb-7 lg:mb-12" />
      <ul className="border-t-2 border-navy">
        {offices.map((office) => (
          <li
            key={office.id}
            className="grid gap-x-8 border-b border-line py-5 md:grid-cols-[12rem_1fr_auto] lg:grid-cols-[17rem_1fr_12rem_auto] lg:gap-x-12 lg:py-7"
          >
            <h3 className="text-xl font-bold lg:text-2xl">{office.name[locale]}</h3>
            <address className="mt-1 max-w-[30rem] text-muted not-italic md:mt-0.5" lang="vi">
              {nb(office.address)}
            </address>
            <ul className="flex flex-wrap gap-x-6 max-md:mt-1 md:-mt-2 md:flex-col">
              {office.phones.map((phone) => (
                <li key={phone.href}>
                  <ContactLink
                    href={phone.href}
                    aria-label={`${t.offices.call} ${office.name[locale]}: ${phone.display}`}
                    className={`${action} text-lg hover:underline`}
                  >
                    {phone.display}
                  </ContactLink>
                </li>
              ))}
            </ul>
            <div className="md:max-lg:col-start-2 lg:-mt-2">
              <a href={directionsUrl(office)} target="_blank" rel="noopener noreferrer" className={`${action} underline`}>
                {t.offices.directions}
                <span className="sr-only">: {office.name[locale]}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

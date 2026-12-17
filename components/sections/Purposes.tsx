import { Icon } from '@/components/ui/Icons'
import { PrefillLink } from '@/components/ui/PrefillLink'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { purposes } from '@/data/visas'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

/** Một dải chọn liền nhau, giống ô chọn trên tờ khai, thay cho bốn thẻ rời. */
export function Purposes({ locale, t }: SectionProps) {
  return (
    <Section id="muc-dich" tone="surface" from="surface" space="md" joined>
      <SectionHeading id="muc-dich" title={t.purposes.title} lead={t.purposes.lead} className="mb-6 lg:mb-9" />
      <ul className="grid grid-cols-2 gap-px max-[22rem]:grid-cols-1 overflow-hidden rounded-control border border-field bg-field lg:grid-cols-4">
        {purposes.map((purpose) => (
          <li key={purpose.id}>
            <PrefillLink
              prefill={{ purpose: purpose.id, country: purpose.onlyCountry }}
              className="group flex h-full flex-col bg-white p-4 transition-colors duration-200 hover:bg-navy focus-visible:-outline-offset-4 lg:p-6"
            >
              <h3 className="flex items-center gap-2.5 text-lg font-bold transition-colors duration-200 group-hover:text-white lg:gap-3 lg:text-xl">
                <Icon name={purpose.id} className="size-6 text-cta transition-colors duration-200 group-hover:text-white lg:size-7" />
                {nb(purpose.name[locale])}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-muted transition-colors duration-200 group-hover:text-white lg:text-base">
                {nb(purpose.text[locale])}
              </p>
            </PrefillLink>
          </li>
        ))}
      </ul>
    </Section>
  )
}

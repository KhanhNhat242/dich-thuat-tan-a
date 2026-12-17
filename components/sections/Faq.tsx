import { AntdIsland } from '@/components/providers/AntdIsland'
import { ContactLink } from '@/components/ui/ContactLink'
import { FaqList } from '@/components/ui/FaqList'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { faq } from '@/data/faq'
import { site } from '@/data/site'
import type { SectionProps } from './types'

export function Faq({ locale, t }: SectionProps) {
  return (
    <Section id="hoi-dap" tone="white" from="surface" space="md">
      <div className="grid gap-8 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <div>
          <SectionHeading id="hoi-dap" title={t.faq.title} lead={t.faq.lead} />
          <ContactLink href={site.zalo} className="btn btn-outline mt-6 lg:mt-8">
            {t.faq.contact}
          </ContactLink>
        </div>
        <AntdIsland locale={locale} minHeight="28rem">
          <FaqList
            items={faq.map((item) => ({ id: item.id, question: item.question[locale], answer: item.answer[locale] }))}
          />
        </AntdIsland>
      </div>
    </Section>
  )
}

import { PaperWheel } from '@/components/ui/PaperWheel'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { papers } from '@/data/papers'
import { site } from '@/data/site'
import type { SectionProps } from './types'

/** Năm loại giấy tờ trên một vòng ảnh, quay theo cuộn trang. */
export function Papers({ locale, t }: SectionProps) {
  return (
    <Section id="giay-to" tone="white" from="surface">
      <SectionHeading id="giay-to" title={t.papers.title} lead={t.papers.lead} center className="mb-8 lg:mb-12" />
      <PaperWheel
        items={papers.map((paper) => ({
          id: paper.id,
          name: paper.name[locale],
          text: paper.text[locale],
          image: paper.image,
          alt: paper.imageAlt[locale],
        }))}
        phone={{ label: t.papers.phoneLabel, display: site.phone.display, href: site.phone.href }}
        cta={t.hero.primary}
      />
    </Section>
  )
}

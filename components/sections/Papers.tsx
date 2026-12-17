import Image from 'next/image'
import { Icon } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { papers } from '@/data/papers'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

/** Trình bày như bảng kê giấy tờ: tên bên trái, phần việc bên phải. */
export function Papers({ locale, t }: SectionProps) {
  return (
    <Section id="giay-to" tone="white" from="surface" space="lg">
      <SectionHeading id="giay-to" title={t.papers.title} lead={t.papers.lead} className="mb-7 lg:mb-12" />
      <div className="grid gap-8 lg:grid-cols-[8fr_4fr] lg:gap-14">
        <dl className="border-t-2 border-navy">
          {papers.map((paper) => (
            <div
              key={paper.id}
              className="grid gap-x-8 gap-y-1 border-b border-line py-4 md:grid-cols-[15rem_1fr] lg:py-5 xl:grid-cols-[17rem_1fr]"
            >
              <dt className="flex items-start gap-3 text-lg font-bold text-navy">
                <Icon name={paper.id} className="mt-0.5 size-6" />
                {nb(paper.name[locale])}
              </dt>
              <dd className="text-muted max-md:pl-9">{nb(paper.text[locale])}</dd>
            </div>
          ))}
        </dl>
        <div data-reveal="up" className="relative min-h-60 overflow-hidden rounded-control max-lg:order-first md:min-h-80">
          <Image
            src="/images/documents/ho-so.webp"
            alt={t.papers.imageAlt}
            fill
            sizes="(min-width: 64rem) 32vw, 100vw"
            className="object-cover object-[50%_12%]"
          />
        </div>
      </div>
    </Section>
  )
}

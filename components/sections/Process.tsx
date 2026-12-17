import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

export function Process({ t }: SectionProps) {
  return (
    <Section id="quy-trinh" tone="surface" from="white" space="md">
      <div className="grid gap-y-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-y-12">
        <SectionHeading id="quy-trinh" title={t.process.title} />
        <a href="#dang-ky" className="btn btn-primary max-lg:order-last max-sm:w-full md:text-lg lg:px-7">
          {t.process.cta}
        </a>
        <ol className="grid md:grid-cols-2 md:gap-x-8 lg:col-span-2 lg:grid-cols-4 lg:gap-x-0">
          {t.process.steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-5 border-t border-line py-5 first:border-t-2 first:border-navy md:border-t-2 md:border-navy md:py-6 lg:flex-col lg:gap-3 lg:pt-7 lg:pr-8 lg:pb-0"
            >
              <span aria-hidden="true" className="w-8 shrink-0 text-4xl leading-none font-bold text-navy lg:text-[3.5rem]">
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold lg:text-[1.375rem]">{nb(step.title)}</h3>
                <p className="mt-1.5 text-muted">{nb(step.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

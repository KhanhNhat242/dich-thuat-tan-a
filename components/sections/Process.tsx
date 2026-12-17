import type { IconName } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StepTimeline } from '@/components/ui/StepTimeline'
import type { SectionProps } from './types'

const icons: IconName[] = ['chat', 'translation', 'calendar', 'result']

export function Process({ t }: SectionProps) {
  return (
    <Section id="quy-trinh" tone="surface" from="white">
      <StepTimeline stepLabel={t.process.stepLabel} steps={t.process.steps.map((step, i) => ({ ...step, icon: icons[i] }))}>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <SectionHeading id="quy-trinh" title={t.process.title} className="max-md:w-full max-md:text-center" />
          <a href="#dang-ky" className="btn btn-outline max-md:w-full md:text-lg lg:px-7">
            {t.process.cta}
          </a>
        </div>
      </StepTimeline>
    </Section>
  )
}

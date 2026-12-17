'use client'

import { Icon, type IconName } from '@/components/ui/Icons'
import { useScrollSteps } from '@/lib/use-scroll-steps'
import { nb } from '@/lib/typography'

/** Các bước sáng dần theo cuộn trang, thanh tiến trình chạy tới bước đang xem. */
export function StepTimeline({
  stepLabel,
  steps,
  children,
}: {
  stepLabel: string
  steps: { title: string; text: string; icon: IconName }[]
  /** Tiêu đề section, được ghim cùng các bước */
  children: React.ReactNode
}) {
  const { trackRef, pinRef, active, goTo } = useScrollSteps<HTMLDivElement, HTMLDivElement>(steps.length)

  return (
    <div ref={trackRef} data-flow="list" className="steps-track">
      <div ref={pinRef} className="steps-pin">
        {children}
        <ol className="steps mt-8 lg:mt-6">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-step=""
              data-active={index === active ? '' : undefined}
              data-passed={index < active ? '' : undefined}
              className="step"
            >
              <div className="step-card">
                <Icon name={step.icon} className="step-icon size-8 lg:size-12" />
                <h3 className="text-xl font-bold lg:text-[1.375rem]">{nb(step.title)}</h3>
                <p className="mt-1.5 lg:mt-2.5 lg:text-[1.0625rem]">{nb(step.text)}</p>
              </div>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-current={index === active ? 'step' : undefined}
                className="step-mark"
              >
                <span aria-hidden="true" className="step-dot" />
                <span className="max-lg:sr-only">
                  {stepLabel} {index + 1}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

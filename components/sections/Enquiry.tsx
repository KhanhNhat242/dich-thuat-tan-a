import { AntdIsland } from '@/components/providers/AntdIsland'
import { ContactLink } from '@/components/ui/ContactLink'
import { EnquiryForm } from '@/components/ui/EnquiryForm'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/data/site'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

export function Enquiry({ locale, t }: SectionProps) {
  return (
    <Section id="dang-ky" tone="tint" from="white" space="xl">
      {/* Desktop: câu miễn trừ nằm cuối cột trái, ngang nút gửi. Điện thoại: ngay dưới form. */}
      <div className="grid gap-x-16 gap-y-7 lg:grid-cols-[5fr_7fr] lg:grid-rows-[1fr_auto]">
        <div>
          <SectionHeading id="dang-ky" title={t.form.title} lead={t.form.lead} />
          <p className="mt-4 text-muted lg:mt-5 lg:text-lg">{nb(t.form.howToSend)}</p>
          <p className="mt-6 text-navy lg:mt-14">{t.form.callPrompt}</p>
          <ContactLink
            href={site.phone.href}
            className="inline-flex min-h-11 items-center text-[1.75rem] font-bold tracking-tight whitespace-nowrap text-cta underline decoration-2 underline-offset-8 hover:text-cta-hover lg:mt-1 lg:text-[2.75rem]"
          >
            {site.phone.display}
          </ContactLink>
        </div>
        <div className="rounded-card border border-field/50 bg-white p-5 md:p-8 lg:row-span-2 lg:p-10">
          <AntdIsland locale={locale} minHeight="46rem">
            <EnquiryForm locale={locale} t={t.form} />
          </AntdIsland>
        </div>
        <p className="max-w-[30rem] border-t-2 border-navy pt-4">{nb(t.disclaimer)}</p>
      </div>
    </Section>
  )
}

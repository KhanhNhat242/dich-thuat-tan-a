import { AntdIsland } from '@/components/providers/AntdIsland'
import { ContactLink } from '@/components/ui/ContactLink'
import { FaqList } from '@/components/ui/FaqList'
import { QuestionBox } from '@/components/ui/QuestionBox'
import { Section } from '@/components/ui/Section'
import { faq } from '@/data/faq'
import { site } from '@/data/site'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

/** Hình minh họa phẳng: dấu hỏi lớn trên mảng màu. Dùng màu token, không cần tải ảnh. */
function QuestionArt() {
  return (
    <svg viewBox="0 0 280 190" aria-hidden="true" className="h-40 w-auto lg:h-52">
      <path
        className="fill-brand/15"
        d="M34 62C52 20 104 34 140 18c44-19 96 4 112 48 15 42-8 92-54 104-40 10-62-14-98-16-40-2-84-40-66-92Z"
      />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path className="stroke-cta" strokeWidth="19" d="M108 66c0-21 15-34 34-34s34 13 34 32c0 25-34 27-34 54" />
        <path className="stroke-brand/60" strokeWidth="5" d="M66 84c0-7 5-11 11-11s11 4 11 10c0 8-11 9-11 17M204 96c0-7 5-11 11-11s11 4 11 10c0 8-11 9-11 17" />
      </g>
      <circle className="fill-cta" cx="142" cy="150" r="12" />
      <circle className="fill-brand/60" cx="77" cy="111" r="3.4" />
      <circle className="fill-brand/60" cx="215" cy="123" r="3.4" />
      <path className="fill-navy" d="m40 150 16-6-5 17ZM236 158l14 4-10 10Z" />
    </svg>
  )
}

export function Faq({ locale, t }: SectionProps) {
  return (
    <Section id="hoi-dap" tone="surface" from="surface">
      <div className="relative mb-8 text-center lg:mb-14">
        {/* Bóng chữ mờ phía sau tiêu đề */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -translate-y-[28%] text-[clamp(3rem,6.6vw,6rem)] leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-navy/7 select-none max-md:hidden"
        >
          {t.faq.title}
        </span>
        <h2
          id="hoi-dap-title"
          className="relative text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] md:text-4xl lg:text-[2.75rem]"
        >
          {nb(t.faq.title)}
        </h2>
        <p className="relative mt-2 lg:mt-4 lg:text-lg">
          {t.faq.lead}{' '}
          <ContactLink
            href={site.phone.href}
            className="inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-cta underline underline-offset-4 hover:text-cta-hover"
          >
            {site.phone.display}
          </ContactLink>
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <AntdIsland locale={locale} minHeight="28rem">
          <FaqList
            items={faq.map((item) => ({ id: item.id, question: item.question[locale], answer: item.answer[locale] }))}
          />
        </AntdIsland>
        <div className="mx-auto flex w-full max-w-[30rem] flex-col items-center text-center">
          <QuestionArt />
          <h3 className="mt-5 text-2xl font-bold lg:text-[1.75rem]">{nb(t.faq.ask.title)}</h3>
          <p className="mt-2 text-muted">{nb(t.faq.ask.text)}</p>
          <QuestionBox t={t.faq.ask} />
        </div>
      </div>
    </Section>
  )
}

import Image from 'next/image'
import { Icon } from '@/components/ui/Icons'
import { PrefillLink } from '@/components/ui/PrefillLink'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { purposes } from '@/data/visas'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

// Hàng trên: lớn, nhỏ. Hàng dưới: nhỏ, lớn. Rê chuột vào thẻ nhỏ thì hai thẻ đổi bề rộng (CSS .swap-row).
const rows = [
  [
    { index: 0, size: 'large' },
    { index: 1, size: 'small' },
  ],
  [
    { index: 2, size: 'small' },
    { index: 3, size: 'large' },
  ],
] as const

export function Purposes({ locale, t }: SectionProps) {
  return (
    <Section id="muc-dich" tone="surface" from="surface">
      <SectionHeading id="muc-dich" title={t.purposes.title} center className="mb-6 lg:mb-10" />
      <div className="flex flex-col gap-4 lg:gap-5">
        {rows.map((row, rowIndex) => (
          <ul key={rowIndex} className="swap-row flex flex-col gap-4 md:flex-row lg:gap-5">
            {row.map(({ index, size }) => {
              const purpose = purposes[index]
              return (
                <li key={purpose.id} data-size={size} data-reveal="up" className="min-w-0 overflow-hidden rounded-control">
                  <PrefillLink
                    prefill={{ purpose: purpose.id, country: purpose.onlyCountry }}
                    className="group relative flex h-72 flex-col justify-end focus-visible:-outline-offset-6 focus-visible:outline-white md:h-84 lg:h-100"
                  >
                    <Image
                      src={purpose.image}
                      alt={purpose.imageAlt[locale]}
                      fill
                      // Thẻ nào cũng có lúc giãn tới 3/5 hàng
                      sizes="(min-width: 48rem) 56vw, 100vw"
                      className="object-cover object-[50%_30%]"
                    />
                    <span className="photo-caption relative block px-5 pt-16 pb-4 text-white lg:px-7 lg:pb-6">
                      <h3 className="flex items-center gap-2.5 text-xl font-bold text-white lg:text-2xl">
                        <Icon name={purpose.id} className="size-6 lg:size-7" />
                        <span className="decoration-2 underline-offset-4 group-hover:underline">{nb(purpose.name[locale])}</span>
                      </h3>
                      <span className="mt-1.5 block max-w-[20rem] text-pretty">{nb(purpose.text[locale])}</span>
                    </span>
                  </PrefillLink>
                </li>
              )
            })}
          </ul>
        ))}
      </div>
    </Section>
  )
}

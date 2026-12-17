'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ContactLink } from '@/components/ui/ContactLink'
import { Icon } from '@/components/ui/Icons'
import { useScrollSteps } from '@/lib/use-scroll-steps'
import { nb } from '@/lib/typography'

type Item = { id: string; name: string; text: string; image: string; alt: string }

/** Vị trí trên vòng cung, từ -2 tới 2. Thẻ ra khỏi một đầu thì vào lại ở đầu kia. */
function slotOf(index: number, active: number, count: number) {
  const half = Math.floor(count / 2)
  return ((((index - active + half) % count) + count) % count) - half
}

/** Vòng ảnh quay theo cuộn trang. Ảnh ở giữa là mục đang xem, chữ bên dưới đổi theo. */
export function PaperWheel({
  items,
  phone,
  cta,
}: {
  items: Item[]
  phone: { label: string; display: string; href: string }
  cta: string
}) {
  const { trackRef, pinRef, active, goTo } = useScrollSteps<HTMLDivElement, HTMLDivElement>(items.length)
  const [{ current, previous }, setTurn] = useState({ current: 0, previous: 0 })
  if (current !== active) setTurn({ current: active, previous: current })

  return (
    <div ref={trackRef} className="wheel-track">
      <div ref={pinRef} className="wheel">
        <ul>
          {items.map((item, index) => {
            const slot = slotOf(index, current, items.length)
            // Đi vòng qua đầu kia thì hiện tại chỗ mới, không bay ngang qua các ảnh khác
            const wrapped = Math.abs(slot - slotOf(index, previous, items.length)) > 2
            return (
              <li
                key={item.id}
                data-step=""
                data-slot={slot}
                data-wrapped={wrapped ? '' : undefined}
                className="wheel-item"
              >
                <button
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={item.name}
                  aria-current={index === current ? 'true' : undefined}
                  className="wheel-photo"
                >
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 64rem) 38vw, 70vw" className="object-cover" />
                </button>
              </li>
            )
          })}
        </ul>
        <div aria-hidden="true" className="wheel-hill" />
        <div className="wheel-copy">
          <div className="wheel-texts">
            {items.map((item, index) => (
              <div key={item.id} data-active={index === current ? '' : undefined} className="wheel-text">
                <h3 className="text-[1.625rem] leading-tight font-bold tracking-[-0.02em] md:text-4xl lg:text-[2.75rem]">
                  {nb(item.name)}
                </h3>
                <p className="wheel-desc mx-auto mt-2.5 text-muted lg:mt-4 lg:text-lg">{nb(item.text)}</p>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="mt-4 flex justify-center gap-1.5 lg:mt-5">
            {items.map((item, index) => (
              <span
                key={item.id}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  index === current ? 'w-8 bg-navy' : 'w-1.5 bg-field'
                }`}
              />
            ))}
          </div>
        </div>
        <ContactLink
          href={phone.href}
          className="wheel-phone group items-center gap-3 rounded-full border-2 border-navy bg-white py-1.5 pr-6 pl-1.5 text-navy"
        >
          <span className="grid size-11 place-items-center rounded-full bg-navy text-white transition-colors duration-200 group-hover:bg-cta">
            <Icon name="phone" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm">{phone.label}</span>
            <span className="block text-lg font-bold whitespace-nowrap">{phone.display}</span>
          </span>
        </ContactLink>
        <a href="#dang-ky" className="wheel-cta btn btn-primary rounded-full lg:px-7 lg:text-lg">
          {cta}
        </a>
      </div>
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { ContactLink } from '@/components/ui/ContactLink'
import { Icon } from '@/components/ui/Icons'
import type { Content } from '@/content'
import { site } from '@/data/site'

/** F-03. Trên điện thoại, cụm nút tạm lùi đi khi đang xem form để không che nút gửi. */
export function FloatingContact({ t }: { t: Content['floating'] }) {
  const [formVisible, setFormVisible] = useState(false)

  useEffect(() => {
    const form = document.getElementById('dang-ky')
    if (!form) return
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), {
      rootMargin: '-25% 0px -25% 0px',
    })
    observer.observe(form)
    return () => observer.disconnect()
  }, [])

  const base =
    'grid size-12 place-items-center rounded-full border-2 border-white text-white transition-colors duration-200 hover:bg-cta-hover focus-visible:outline-navy lg:size-13'

  return (
    <nav
      aria-label={t.label}
      className={`fixed right-3 bottom-4 z-30 flex flex-col gap-2.5 transition-[translate,visibility] duration-300 lg:right-5 lg:bottom-6 ${
        formVisible ? 'max-lg:invisible max-lg:translate-x-20' : ''
      }`}
    >
      <ContactLink href={site.zalo} aria-label={t.zalo} title={t.zalo} className={`${base} bg-navy text-sm font-bold`}>
        Zalo
      </ContactLink>
      <ContactLink href={site.messenger} aria-label={t.messenger} title={t.messenger} className={`${base} bg-navy`}>
        <Icon name="messenger" className="size-6" />
      </ContactLink>
      <ContactLink
        href={site.phone.href}
        aria-label={`${t.call} ${site.phone.display}`}
        title={t.call}
        className={`${base} bg-cta`}
      >
        <Icon name="phone" className="size-6" />
      </ContactLink>
    </nav>
  )
}

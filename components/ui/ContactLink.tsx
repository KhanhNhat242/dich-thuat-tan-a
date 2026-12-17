'use client'

import type { ComponentPropsWithoutRef } from 'react'
import { track } from '@/lib/pixel'

/** Link Zalo / Messenger / Gọi. Link web mở tab mới; mỗi lần bấm ghi sự kiện Contact. */
export function ContactLink({ href, children, ...rest }: ComponentPropsWithoutRef<'a'> & { href: string }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      onClick={() => track('Contact')}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}

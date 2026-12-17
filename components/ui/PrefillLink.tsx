'use client'

import type { ComponentPropsWithoutRef } from 'react'
import { sendPrefill, type Prefill } from '@/lib/prefill'

/** F-05: cuộn tới form và điền sẵn. Không có JavaScript thì vẫn là link neo bình thường. */
export function PrefillLink({
  prefill,
  children,
  ...rest
}: Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { prefill: Prefill }) {
  return (
    <a href="#dang-ky" onClick={() => sendPrefill(prefill)} {...rest}>
      {children}
    </a>
  )
}

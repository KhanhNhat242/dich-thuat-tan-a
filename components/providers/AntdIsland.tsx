import { Suspense, type ReactNode } from 'react'
import type { Locale } from '@/lib/i18n'
import { AntdProvider } from './AntdProvider'

/**
 * Vùng dùng Ant Design. Ant Design đọc Math.random() khi dựng nên phải nằm trong <Suspense> (cacheComponents).
 * Chỉ bọc từng vùng nhỏ, để phần còn lại của trang được dựng tĩnh và hiện ngay.
 */
export function AntdIsland({ locale, minHeight, children }: { locale: Locale; minHeight: string; children: ReactNode }) {
  return (
    <Suspense fallback={<div style={{ minHeight }} />}>
      <AntdProvider locale={locale}>{children}</AntdProvider>
    </Suspense>
  )
}

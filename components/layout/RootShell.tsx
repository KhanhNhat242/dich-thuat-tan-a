import { Be_Vietnam_Pro } from 'next/font/google'
import type { ReactNode } from 'react'
import '@/app/globals.css'
import { FacebookPixel } from '@/components/providers/FacebookPixel'
import type { Locale } from '@/lib/i18n'

const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
})

export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${beVietnam.variable} antialiased`}>
      <body className="font-sans">
        {children}
        <FacebookPixel />
      </body>
    </html>
  )
}

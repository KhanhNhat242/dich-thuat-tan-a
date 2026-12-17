'use client'

import { Drawer } from 'antd'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { AntdProvider } from '@/components/providers/AntdProvider'
import { ContactLink } from '@/components/ui/ContactLink'
import { Icon } from '@/components/ui/Icons'
import type { Content } from '@/content'
import { site } from '@/data/site'
import type { Locale } from '@/lib/i18n'

const languages: { locale: Locale; label: string; name: string; path: string }[] = [
  { locale: 'vi', label: 'VI', name: 'Tiếng Việt', path: '/' },
  { locale: 'en', label: 'EN', name: 'English', path: '/en' },
]

/** Section đang nằm ngay dưới header. */
function useActiveSection() {
  const [active, setActive] = useState('top')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return active
}

function LanguageSwitch({ locale, active, label }: { locale: Locale; active: string; label: string }) {
  return (
    <nav aria-label={label} className="flex rounded-control border border-line p-0.5">
      {languages.map((item) => (
        <a
          key={item.locale}
          href={active === 'top' ? item.path : `${item.path}#${active}`}
          hrefLang={item.locale}
          lang={item.locale}
          aria-label={item.name}
          aria-current={item.locale === locale ? 'true' : undefined}
          className="grid h-11 min-w-11 place-items-center rounded-[0.375rem] text-sm font-semibold text-muted transition-colors hover:text-cta aria-[current]:bg-navy aria-[current]:text-white"
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}

export function Header({ locale, nav }: { locale: Locale; nav: Content['nav'] }) {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('nav-open', open)
    return () => document.documentElement.classList.remove('nav-open')
  }, [open])

  return (
    <header className="container-x sticky top-0 z-40 flex h-(--header-h) items-center justify-between gap-4 border-b border-line bg-white">
      <a href="#top" aria-label={nav.home} className="shrink-0">
        <Image
          src="/images/brand/logo.png"
          alt=""
          width={720}
          height={360}
          sizes="(min-width: 64rem) 8rem, 6rem"
          loading="eager"
          className="h-11 w-auto lg:h-14"
        />
      </a>

      <nav aria-label={nav.label} className="hidden xl:block">
        <ul className="flex min-[90rem]:gap-1">
          {nav.items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'location' : undefined}
                className="relative flex h-11 items-center px-2.5 font-medium min-[90rem]:px-3 whitespace-nowrap text-ink transition-colors after:absolute after:inset-x-2.5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform hover:text-cta aria-[current]:text-cta aria-[current]:after:scale-x-100"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={site.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center gap-1 px-2.5 font-medium min-[90rem]:px-3 whitespace-nowrap text-ink transition-colors hover:text-cta"
            >
              {nav.translation.label}
              <Icon name="link" className="size-4" />
              <span className="sr-only">({nav.translation.hint})</span>
            </a>
          </li>
        </ul>
      </nav>

      <div className="flex items-center gap-2 lg:gap-3">
        <LanguageSwitch locale={locale} active={active} label={nav.language} />
        <ContactLink
          href={site.phone.href}
          aria-label={`${nav.call} ${site.phone.display}`}
          className="hidden h-11 items-center gap-2 rounded-control px-3 font-semibold whitespace-nowrap text-cta transition-colors hover:bg-tint md:flex"
        >
          <Icon name="phone" />
          {site.phone.display}
        </ContactLink>
        <button
          type="button"
          aria-label={nav.open}
          aria-expanded={open}
          onClick={() => {
            setMounted(true)
            setOpen(true)
          }}
          className="grid size-11 cursor-pointer place-items-center rounded-control text-navy xl:hidden"
        >
          <Icon name="menu" className="size-7" />
        </button>
      </div>

      {/* Chỉ dựng sau lần mở đầu tiên, nên Ant Design không chạy lúc prerender */}
      {mounted && (
        <AntdProvider locale={locale}>
          <Drawer
            rootClassName="nav-drawer"
            open={open}
            onClose={() => setOpen(false)}
            title={nav.label}
            closable={{ 'aria-label': nav.close }}
          >
            <ul className="-mt-2 mb-6">
              {nav.items.map((item) => (
                <li key={item.id} className="border-b border-line">
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-16 items-center text-xl font-medium text-navy"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="border-b border-line">
                <a
                  href={site.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex min-h-16 items-center gap-2 text-xl font-medium text-navy"
                >
                  {nav.translation.label}
                  <Icon name="link" className="size-5" />
                  <span className="sr-only">({nav.translation.hint})</span>
                </a>
              </li>
            </ul>
            <ContactLink href={site.phone.href} className="btn btn-primary mt-auto w-full shrink-0">
              <Icon name="phone" />
              {nav.call} {site.phone.display}
            </ContactLink>
          </Drawer>
        </AntdProvider>
      )}
    </header>
  )
}

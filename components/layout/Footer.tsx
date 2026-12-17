import Image from 'next/image'
import { ContactLink } from '@/components/ui/ContactLink'
import { Icon } from '@/components/ui/Icons'
import type { Content } from '@/content'
import { site } from '@/data/site'
import type { Locale } from '@/lib/i18n'
import { nb } from '@/lib/typography'

const link = 'inline-flex min-h-11 items-center gap-2 text-white underline-offset-4 hover:underline'

export function Footer({ t }: { locale: Locale; t: Content }) {
  return (
    <footer className="relative bg-navy text-white/85">
      <div aria-hidden="true" className="h-8 rounded-b-[50%] bg-white lg:h-14" />
      <div className="container-x grid gap-9 pt-11 pb-9 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr] lg:gap-16 lg:pt-14">
        <div className="md:col-span-2 lg:col-span-1">
          <span className="inline-block rounded-card bg-white px-4 py-2.5">
            <Image src="/images/brand/logo.png" alt={site.name} width={720} height={360} sizes="8rem" className="h-14 w-auto" />
          </span>
          <p className="mt-5 max-w-[32rem] text-lg font-semibold text-white">{nb(site.legalName)}</p>
          <p className="mt-2 max-w-[32rem]">{nb(t.footer.about)}</p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">{t.footer.contact}</h2>
          <ul className="mt-2">
            <li>
              <ContactLink href={site.phone.href} className={link}>
                <Icon name="phone" className="size-5 text-brand" />
                {site.phone.display}
              </ContactLink>
            </li>
            <li>
              <ContactLink href={site.zalo} className={link}>
                <Icon name="chat" className="size-5 text-brand" />
                Zalo {site.phone.display}
              </ContactLink>
            </li>
            <li>
              <ContactLink href={site.messenger} className={link}>
                <Icon name="messenger" className="size-5 text-brand" />
                Messenger
              </ContactLink>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">{t.footer.explore}</h2>
          <ul className="mt-2">
            {[
              { href: site.website, label: t.footer.translationSite },
              { href: site.facebook, label: t.footer.facebook },
            ].map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={link}>
                  <Icon name="link" className="size-5 text-brand" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x pb-8">
        <div className="flex flex-col gap-2 border-t border-white/20 pt-6 text-sm max-lg:pr-14 lg:flex-row lg:justify-between lg:gap-10">
          <p>{nb(t.disclaimer)}</p>
          <p className="shrink-0">{nb(t.footer.rights)}</p>
        </div>
      </div>
    </footer>
  )
}

import Image from 'next/image'
import { BrushStroke } from '@/components/ui/BrushStroke'
import { Icon } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'
import { storefront } from '@/data/offices'
import { site } from '@/data/site'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

/** Mỗi lý do có một link để người xem tự kiểm chứng. Thứ tự khớp `about.usps`. */
const proofs = ['#giay-to', '#lien-he', site.facebook]

export function About({ locale, t }: SectionProps) {
  const [before, after] = t.about.title.split('Tân Á')
  return (
    <Section id="gioi-thieu" tone="white" from="white">
      <div className="grid md:grid-cols-[1fr_21rem] md:gap-y-12 lg:grid-cols-[1fr_26rem] xl:grid-cols-[1fr_29rem] xl:grid-rows-[1fr_auto] xl:gap-y-8">
        {/* Vệt cọ chạy từ mép trái màn hình và luồn xuống dưới khung ảnh */}
        <div className="relative -ml-(--gutter) flex items-center py-18 pl-(--gutter) max-md:-mr-(--gutter) md:py-24">
          <BrushStroke className="absolute inset-y-0 left-0 h-full w-[170%] text-navy md:w-[150%] lg:w-[138%] xl:w-[calc(100%+5rem)]" />
          <h2 id="gioi-thieu-title" className="relative font-bold tracking-[-0.02em] text-white">
            <span className="block text-[2rem] leading-tight md:text-4xl lg:text-[3.25rem]">{nb(before)}</span>{' '}
            <span className="mt-2 block w-fit bg-cta px-4 pt-1 pb-2 text-5xl leading-tight font-extrabold md:text-6xl lg:mt-3 lg:px-6 lg:text-[5.5rem] lg:leading-[1.15]">
              {nb(`Tân Á${after}`)}
            </span>
          </h2>
        </div>

        <div className="relative max-md:mx-auto max-md:-mt-9 max-md:w-[82%] md:self-center xl:row-span-2">
          <span
            aria-hidden="true"
            className="absolute -top-[11%] -left-[12%] aspect-square w-[124%] rounded-full md:-right-[30%] md:left-auto md:w-[105%] border-[3.25rem] border-brand md:border-[4.5rem] lg:border-[5.5rem]"
          />
          <Hatch className="absolute -top-[7%] -right-[2.5%] w-[19%] text-navy" />
          {/* Hai nhịp lệch nhau (nhấp nhô và đung đưa) để ảnh trông như nổi trên mặt nước */}
          <div data-reveal="up" className="relative">
            <div className="float-bob">
              <div className="float-sway bg-white p-2.5 shadow-card ring-1 ring-line lg:p-3.5">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={storefront.image}
                    alt={storefront.imageAlt[locale]}
                    fill
                    sizes="(min-width: 64rem) 32vw, (min-width: 48rem) 44vw, 80vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <ul className="relative rounded-[1.5rem] border-2 border-dashed border-navy bg-white px-5 py-2 max-md:mt-12 md:-ml-(--gutter) md:rounded-l-none md:rounded-r-[2rem] md:border-l-0 md:pl-(--gutter) md:col-span-2 md:grid md:grid-cols-3 md:py-7 xl:col-span-1 xl:mr-13">
          {t.about.usps.map((usp, index) => {
            const external = proofs[index].startsWith('http')
            return (
              <li
                key={usp.title}
                className="flex flex-col border-navy/35 py-4 not-first:border-t md:px-5 md:py-0 md:not-first:border-t-0 md:not-first:border-l md:first:pl-0"
              >
                <h3 className="text-lg leading-snug font-bold">{nb(usp.title)}</h3>
                <p className="mt-1.5 text-muted">{nb(usp.text)}</p>
                <a
                  href={proofs[index]}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start font-semibold text-cta underline underline-offset-4 hover:text-cta-hover"
                >
                  {usp.link}
                  {external && <Icon name="link" />}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}

/** Hình tròn kẻ sọc ở góc ảnh */
function Hatch({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" className={className}>
      <clipPath id="about-hatch">
        <circle cx="30" cy="30" r="29" />
      </clipPath>
      <path
        clipPath="url(#about-hatch)"
        d="M-30 30 30-30M-21 39 39-21M-12 48 48-12M-3 57 57-3M6 66 66 6M15 75 75 15M24 84 84 24M33 93 93 33"
        stroke="currentColor"
        strokeWidth="2.5"
      />
    </svg>
  )
}

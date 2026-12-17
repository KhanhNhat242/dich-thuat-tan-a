import Image from 'next/image'
import { ContactLink } from '@/components/ui/ContactLink'
import { FoldText, type FoldTextProps } from '@/components/ui/FoldText'
import { ShinyText } from '@/components/ui/ShinyText'
import { site } from '@/data/site'
import { nb } from '@/lib/typography'
import type { SectionProps } from './types'

// Ảnh ghép từ ảnh tạo bằng AI, dùng tạm cho demo.
// TODO(data): thay bằng ảnh có bản quyền hoặc ảnh khách cung cấp.
const photo = { src: '/images/placeholder/hero-travellers.webp', width: 1300, height: 1090 }

// Cỡ và độ đậm chữ theo h1, để tiêu đề vẫn vừa cột và hero vừa một màn hình.
const fold: FoldTextProps = {
  foldStyle: 'paper',
  splitBy: 'char',
  hinge: 'top',
  trigger: 'scroll',
  foldAngle: 92,
  duration: 0.65,
  stagger: 0.045,
  staggerFrom: 'start',
  ease: 'power3.out',
  hoverRefold: true,
  refoldRadius: 140,
  refoldAngle: 45,
  perspective: 700,
  creaseShading: 0.55,
  fontSize: 'inherit',
  fontWeight: 'inherit',
}

function Plane({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M22 12c0-.9-1-1.5-2.2-1.5h-5.3L9.2 2.5H7l2.6 8H5L3.2 8H1.5l1.2 4-1.2 4h1.7L5 13.5h4.6l-2.6 8h2.2l5.3-8h5.3C21 13.5 22 12.9 22 12Z"
      />
    </svg>
  )
}

/** Vừa đúng một màn hình dưới header, màn hình từ 1536px thì thấp hơn: chữ bên trái, khung ảnh bên phải trên dải chéo, công trình nhô khỏi khung. */
export function Hero({ t }: SectionProps) {
  const [first, second, third] = t.hero.title
  return (
    <section id="top" aria-labelledby="top-title" className="hero">
      <div aria-hidden="true" className="hero-band" />
      <div aria-hidden="true" className="hero-band hero-band-edge" />

      <div className="hero-copy">
        <h1
          id="top-title"
          className="text-[2.125rem] leading-[1.12] font-bold tracking-[-0.03em] md:text-6xl lg:text-[clamp(2.5rem,min(9svh,5.2vw),5rem)]"
        >
          <span className="block"><FoldText text={nb(first)} {...fold} /></span>
          <span className="block whitespace-nowrap text-cta"><FoldText text={nb(second)} {...fold} /></span>
          <span className="block whitespace-nowrap text-cta"><FoldText text={nb(third)} {...fold} /></span>
        </h1>
        <p className="hero-lead">
          <ShinyText
            text={nb(t.hero.lead)}
            color="var(--lead-color)"
            shineColor="var(--lead-shine)"
            speed={2}
            shineWidth={40}
            softness={0.8}
            trigger="loop"
          />
        </p>
        <div className="mt-5 flex flex-wrap gap-3 md:gap-4 lg:mt-[min(2rem,3svh)]">
          <a href="#dang-ky" className="btn btn-primary max-md:flex-1 max-md:px-3 md:px-7 md:text-lg">
            {t.hero.primary}
          </a>
          <ContactLink href={site.zalo} className="btn btn-outline max-md:flex-1 max-md:px-3 md:px-7 md:text-lg">
            {t.hero.zalo}
          </ContactLink>
        </div>
      </div>

      <div className="hero-stage">
        <div className="hero-picture">
          <div aria-hidden="true" className="hero-frame" />
          <div className="hero-cutout">
            <Image
              {...photo}
              alt={t.hero.photoAlt}
              preload
              sizes="(min-width: 64rem) 48vw, 90vw"
              className="absolute bottom-0 left-0 h-auto w-full max-w-none"
            />
          </div>
          <Plane className="hero-plane" />
        </div>
      </div>
    </section>
  )
}

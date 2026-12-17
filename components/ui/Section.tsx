import type { CSSProperties, ReactNode } from 'react'

type Tone = 'white' | 'surface' | 'tint'

// Đệm dưới của section trên cộng đệm trên của section dưới = 96px PC, 64px mobile (REQUIREMENTS mục 6.4)
export function Section({
  id,
  tone,
  from,
  afterHero = false,
  children,
}: {
  id: string
  tone: Tone
  from: Tone
  /** Hero không có đệm đáy, nên section ngay dưới tự gánh đủ khoảng cách. scroll-mt âm để bấm menu vẫn dừng sát tiêu đề */
  afterHero?: boolean
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`section-blend container-x pb-9 lg:pb-14 ${
        afterHero ? '-scroll-mt-9 pt-16 lg:-scroll-mt-14 lg:pt-24' : 'pt-7 lg:pt-10'
      }`}
      style={{ '--from': `var(--color-${from})`, '--to': `var(--color-${tone})` } as CSSProperties}
    >
      {children}
    </section>
  )
}

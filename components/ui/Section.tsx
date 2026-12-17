import type { CSSProperties, ReactNode } from 'react'

type Tone = 'white' | 'surface' | 'tint'

// Đệm dưới của section trên cộng đệm trên của section dưới = 96px PC, 64px mobile (REQUIREMENTS mục 6.4)
export function Section({
  id,
  tone,
  from,
  children,
}: {
  id: string
  tone: Tone
  from: Tone
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="section-blend container-x pt-7 pb-9 lg:pt-10 lg:pb-14"
      style={{ '--from': `var(--color-${from})`, '--to': `var(--color-${tone})` } as CSSProperties}
    >
      {children}
    </section>
  )
}

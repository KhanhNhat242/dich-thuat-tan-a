import { nb } from '@/lib/typography'

const BRAND = 'Tân Á'

export function SectionHeading({
  id,
  title,
  lead,
  accent = false,
  className = '',
}: {
  id: string
  title: string
  lead?: string
  /** Tô đỏ chữ "Tân Á". Chỉ dùng cho một tiêu đề trên cả trang. */
  accent?: boolean
  className?: string
}) {
  const parts = accent ? nb(title).split(BRAND.replace(' ', '\u00a0')) : [nb(title)]
  return (
    <div className={className}>
      <h2
        id={`${id}-title`}
        className="text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
      >
        {parts.map((part, index) => (
          <span key={index}>
            {index > 0 && <span className="text-logo-red">{BRAND.replace(' ', '\u00a0')}</span>}
            {part}
          </span>
        ))}
      </h2>
      {lead && <p className="mt-3 max-w-[40rem] text-muted lg:mt-4 lg:text-lg">{nb(lead)}</p>}
    </div>
  )
}

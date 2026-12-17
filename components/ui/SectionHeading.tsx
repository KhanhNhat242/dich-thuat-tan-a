import { nb } from '@/lib/typography'

export function SectionHeading({
  id,
  title,
  lead,
  center = false,
  className = '',
}: {
  id: string
  title: string
  lead?: string
  center?: boolean
  className?: string
}) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`.trim()}>
      <h2
        id={`${id}-title`}
        className="text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
      >
        {nb(title)}
      </h2>
      {lead && <p className={`mt-3 max-w-[40rem] text-muted lg:mt-4 lg:text-lg ${center ? 'mx-auto' : ''}`}>{nb(lead)}</p>}
    </div>
  )
}

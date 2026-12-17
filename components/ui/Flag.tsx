import type { CountryId } from '@/data/visas'

const star = (cx: number, cy: number, r: number, turn: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const angle = turn + (i * Math.PI) / 5
    const radius = i % 2 ? r * 0.382 : r
    return `${(cx + radius * Math.sin(angle)).toFixed(3)},${(cy - radius * Math.cos(angle)).toFixed(3)}`
  }).join(' ')

// Bốn sao nhỏ có một cánh hướng về tâm sao lớn (5, 5)
const smallStars = [
  [10, 2],
  [12, 4],
  [12, 7],
  [10, 9],
].map(([x, y]) => star(x, y, 1, Math.atan2(5 - x, y - 5)))

const bars = 'M-6-26H6M-6-23H6M-6-20H6M-6 18H6M-6 21H6M-6 24H6'

/** Quốc kỳ để nhận ra nước nhanh. Chỉ trang trí, tên nước luôn đi kèm bằng chữ. */
export function Flag({ country, className = '' }: { country: CountryId; className?: string }) {
  if (country === 'china') {
    return (
      <svg viewBox="0 0 30 20" aria-hidden="true" className={className}>
        <path fill="#ee1c25" d="M0 0h30v20H0z" />
        <g fill="#ff0">
          <polygon points={star(5, 5, 3, 0)} />
          {smallStars.map((points) => (
            <polygon key={points} points={points} />
          ))}
        </g>
      </svg>
    )
  }
  return (
    <svg viewBox="-36 -24 72 48" aria-hidden="true" className={className}>
      <path fill="#fff" d="M-36-24h72v48h-72z" />
      <g transform="rotate(-56.31)">
        <path stroke="#000" strokeWidth="2" d={bars} />
        <path stroke="#fff" d="M0 17v10" />
        <path fill="#cd2e3a" d="M0-12a12 12 0 0 1 0 24z" />
        <path fill="#0047a0" d="M0-12a12 12 0 0 0 0 24 6 6 0 0 0 0-12z" />
        <circle cy="-6" r="6" fill="#cd2e3a" />
      </g>
      <g transform="rotate(-123.69)">
        <path stroke="#000" strokeWidth="2" d={bars} />
        <path stroke="#fff" d="M0-24.5v2M0 17v3M0 23v3" />
      </g>
    </svg>
  )
}

'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

const clamp = (n: number) => Math.min(1, Math.max(0, n))

/** Thẻ chỉ ghim khi CSS cho phép (màn hình đủ cao, xem .card-stack trong globals.css) */
const isPinned = (item: HTMLElement) => getComputedStyle(item).position === 'sticky'

/**
 * Chồng thẻ chạy theo cuộn trang: thẻ đang xem được ghim, thẻ kế tiếp trượt lên phủ lên trên.
 * JS chỉ ghi tiến độ bị phủ vào --out và đánh dấu thẻ đang xem. Không chặn hay đổi tốc độ cuộn.
 */
export function CardStack({
  label,
  items,
}: {
  label: string
  items: { id: string; name: string; card: ReactNode }[]
}) {
  const listRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const slides = Array.from(list.children) as HTMLElement[]
    let frame = 0

    const update = () => {
      frame = 0
      const pinned = isPinned(slides[0])
      const top = pinned ? parseFloat(getComputedStyle(slides[0]).top) : 0
      const travel = window.innerHeight - top
      // Đọc hết vị trí trước rồi mới ghi style
      const progress = slides.map((el, i) =>
        i === 0 ? 1 : clamp(1 - (el.getBoundingClientRect().top - top) / travel),
      )
      slides.forEach((el, i) => el.style.setProperty('--out', pinned ? (progress[i + 1] ?? 0).toFixed(4) : '0'))
      setActive(progress.findLastIndex((p) => p > 0.5))
    }
    const request = () => {
      frame ||= requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [])

  const goTo = (index: number) => {
    const list = listRef.current
    if (!list) return
    const slides = Array.from(list.children) as HTMLElement[]
    if (!isPinned(slides[0])) return
    // Thẻ đang ghim không dùng scrollIntoView được: tính từ vị trí gốc trong danh sách
    const step = slides[0].offsetHeight + parseFloat(getComputedStyle(slides[1]).marginTop)
    const origin = list.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(slides[0]).top)
    window.scrollTo({ top: Math.ceil(origin + index * step) })
  }

  return (
    <div className="card-stack relative">
      <ol ref={listRef}>
        {items.map((item, i) => (
          <li
            key={item.id}
            onFocus={(event) => {
              // Tab tới thẻ đang bị che thì cuộn đúng tới thẻ đó
              if (i !== active && event.target.matches(':focus-visible')) goTo(i)
            }}
          >
            {item.card}
          </li>
        ))}
      </ol>
      <div className="card-stack-index pointer-events-none absolute inset-0 z-10">
        <nav aria-label={label} className="flex items-start justify-end p-3 lg:p-5">
          <ul className="pointer-events-auto flex gap-1 rounded-control bg-white p-1">
            {items.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={active === i ? 'true' : undefined}
                  className={`min-h-11 cursor-pointer rounded-md px-3.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 lg:px-4 lg:text-base ${
                    active === i ? 'bg-navy text-white' : 'text-navy hover:bg-line'
                  }`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}

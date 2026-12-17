import { useEffect, useRef, useState } from 'react'

const clamp = (n: number) => Math.min(1, Math.max(0, n))

/**
 * Chọn bước đang xem theo vị trí cuộn trong một vùng. Không chặn hay đổi tốc độ cuộn.
 * - Khối được ghim (position: sticky do CSS quyết định): chia đều quãng cuộn cho các bước.
 * - Các bước xếp dọc: bước nào vừa qua giữa màn hình thì được chọn.
 * - Không ghim và xếp ngang: chọn dần khi khối đi qua giữa màn hình.
 */
export function useScrollSteps<Track extends HTMLElement, Pin extends HTMLElement>(count: number) {
  const trackRef = useRef<Track>(null)
  const pinRef = useRef<Pin>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    const pin = pinRef.current
    if (!track || !pin) return
    const steps = Array.from(track.querySelectorAll<HTMLElement>('[data-step]'))
    let frame = 0

    const measure = () => {
      const box = track.getBoundingClientRect()
      const style = getComputedStyle(pin)
      if (style.position === 'sticky') {
        return Math.floor(clamp((parseFloat(style.top) - box.top) / (box.height - pin.offsetHeight)) * count)
      }
      const tops = steps.map((step) => step.getBoundingClientRect().top)
      if (track.dataset.flow === 'list' && tops[count - 1] - tops[0] > 24) {
        return tops.findLastIndex((top) => top < window.innerHeight * 0.56)
      }
      return Math.floor(clamp((window.innerHeight * 0.6 - box.top) / box.height) * count)
    }
    const update = () => {
      frame = 0
      setActive(Math.min(count - 1, Math.max(0, measure())))
    }
    const request = () => {
      frame ||= requestAnimationFrame(update)
    }

    // Chiều cao thật của khối ghim, để CSS ghim nó vào giữa màn hình mà không cần khung cao cả màn hình
    const sizer = new ResizeObserver(() => {
      track.style.setProperty('--pin-h', `${pin.offsetHeight}px`)
      request()
    })
    sizer.observe(pin)

    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      sizer.disconnect()
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [count])

  /** Cuộn tới đúng chỗ bước này được chọn, nên vị trí cuộn và bước đang xem luôn khớp nhau. */
  const goTo = (index: number) => {
    const track = trackRef.current
    const pin = pinRef.current
    if (!track || !pin) return
    const box = track.getBoundingClientRect()
    const style = getComputedStyle(pin)
    const at = (index + 0.5) / count
    let delta = box.top + box.height * at - window.innerHeight * 0.6
    if (style.position === 'sticky') {
      delta = box.top - parseFloat(style.top) + (box.height - pin.offsetHeight) * at
    } else if (track.dataset.flow === 'list') {
      const tops = Array.from(track.querySelectorAll('[data-step]'), (step) => step.getBoundingClientRect().top)
      if (tops[count - 1] - tops[0] > 24) delta = tops[index] - window.innerHeight * 0.45
    }
    window.scrollTo({ top: window.scrollY + delta })
  }

  return { trackRef, pinRef, active, goTo }
}

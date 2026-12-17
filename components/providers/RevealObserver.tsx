'use client'

import { useEffect } from 'react'

/** Bật hiệu ứng `data-reveal`. Phần tử đang thấy sẵn thì không ẩn đi để tránh nháy. */
export function RevealObserver() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    for (const item of items) {
      if (item.getBoundingClientRect().top < window.innerHeight) item.classList.add('is-revealed')
      else observer.observe(item)
    }
    document.documentElement.classList.add('reveal-ready')
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('reveal-ready')
    }
  }, [])

  return null
}

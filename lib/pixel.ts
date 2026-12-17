type PixelEvent = 'PageView' | 'Lead' | 'Contact'

declare global {
  interface Window {
    fbq?: (action: 'track', event: PixelEvent) => void
  }
}

export const PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID

/** Chỉ gửi tên sự kiện, không bao giờ gửi dữ liệu người dùng nhập (NF-06). */
export function track(event: PixelEvent) {
  if (typeof window !== 'undefined') window.fbq?.('track', event)
}

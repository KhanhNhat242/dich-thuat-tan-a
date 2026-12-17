import type { Localized } from '@/lib/i18n'

export type Office = {
  id: 'ha-noi' | 'da-nang' | 'ho-chi-minh'
  name: Localized
  address: string
  locality: string
  phones: { display: string; href: string }[]
  image: string
  imageAlt: Localized
  email: string | null
  hours: Localized | null
}

// TODO(data): email, giờ làm việc và link Google Maps chính thức của từng văn phòng
export const offices: Office[] = [
  {
    id: 'ha-noi',
    name: { vi: 'Hà Nội', en: 'Hanoi' },
    address: 'Tầng 4, số 31 Vũ Ngọc Phan, Láng Hạ, Đống Đa, Hà Nội',
    locality: 'Hà Nội',
    phones: [
      { display: '0979 135 515', href: 'tel:+84979135515' },
      { display: '02462 919 395', href: 'tel:+842462919395' },
    ],
    image: '/images/offices/ha-noi.webp',
    imageAlt: { vi: 'Lối vào văn phòng Tân Á tại Hà Nội', en: 'Entrance to the Tân Á office in Hanoi' },
    email: null,
    hours: null,
  },
  {
    id: 'da-nang',
    name: { vi: 'Đà Nẵng', en: 'Da Nang' },
    address: 'Tầng trệt, số 298 Phan Châu Trinh, Q. Hải Châu, TP. Đà Nẵng',
    locality: 'Đà Nẵng',
    phones: [{ display: '0817 789 395', href: 'tel:+84817789395' }],
    image: '/images/offices/da-nang.webp',
    imageAlt: { vi: 'Mặt tiền văn phòng Tân Á tại Đà Nẵng', en: 'Front of the Tân Á office in Da Nang' },
    email: null,
    hours: null,
  },
  {
    id: 'ho-chi-minh',
    name: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
    address: 'Tầng trệt, Tòa nhà Phúc Khang, số 140/1 Lý Chính Thắng, P.7, Q.3, TP. Hồ Chí Minh',
    locality: 'TP. Hồ Chí Minh',
    phones: [{ display: '02822 489 595', href: 'tel:+842822489595' }],
    image: '/images/offices/ho-chi-minh.webp',
    imageAlt: { vi: 'Mặt tiền văn phòng Tân Á tại TP. Hồ Chí Minh', en: 'Front of the Tân Á office in Ho Chi Minh City' },
    email: null,
    hours: null,
  },
]

/** Ảnh lớn ở #gioi-thieu: mặt tiền Đà Nẵng, cắt phần dưới và che SĐT trên biển đang lệch với website (M8) */
export const storefront: { image: string; imageAlt: Localized } = {
  image: '/images/offices/da-nang-front.webp',
  imageAlt: offices[1].imageAlt,
}

export const directionsUrl = (office: Office) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Dịch Thuật Tân Á, ${office.address}`)}`

import type { Localized } from '@/lib/i18n'

export type CountryId = 'korea' | 'china'
export type PurposeId = 'tourism' | 'business' | 'family' | 'marriage'

export type VisaType = {
  id: string
  code: string | null
  name: Localized
  purpose: PurposeId | null
}

export type VisaCountry = {
  id: CountryId
  name: Localized
  visaName: Localized
  heroNote: Localized
  heroImage: string
  heroAlt: Localized
  image: string
  imageAlt: Localized
  types: VisaType[]
  includes: Localized[]
}

// Ảnh trong placeholder/ là ảnh tạo bằng AI, dùng tạm cho demo.
// TODO(data): thay bằng ảnh có bản quyền hoặc ảnh khách cung cấp.
export const countries: VisaCountry[] = [
  {
    id: 'korea',
    name: { vi: 'Hàn Quốc', en: 'South Korea' },
    visaName: { vi: 'Visa Hàn Quốc', en: 'South Korea visa' },
    heroNote: { vi: 'Du lịch, 5 năm, thăm thân, công tác', en: 'Tourism, 5-year, family, business' },
    heroImage: '/images/placeholder/korea-hero.webp',
    heroAlt: { vi: 'Hai du khách trước cung điện ở Seoul', en: 'Two travellers in front of a palace in Seoul' },
    image: '/images/placeholder/korea.webp',
    imageAlt: { vi: 'Con phố nhà cổ hanok nhìn về trung tâm Seoul', en: 'A hanok street looking towards central Seoul' },
    types: [
      { id: 'kr-c39', code: 'C-3-9', name: { vi: 'Du lịch ngắn hạn', en: 'Short-term tourism' }, purpose: 'tourism' },
      { id: 'kr-c391', code: 'C-3-91', name: { vi: 'Visa 5 năm', en: '5-year visa' }, purpose: null },
      { id: 'kr-family', code: null, name: { vi: 'Thăm thân', en: 'Family visit' }, purpose: 'family' },
      { id: 'kr-business', code: null, name: { vi: 'Công tác', en: 'Business' }, purpose: 'business' },
    ],
    includes: [
      { vi: 'Hướng dẫn hồ sơ', en: 'Document guidance' },
      { vi: 'Đặt lịch hẹn', en: 'Appointment booking' },
      { vi: 'Nộp tại KVAC', en: 'Submission at KVAC' },
    ],
  },
  {
    id: 'china',
    name: { vi: 'Trung Quốc', en: 'China' },
    visaName: { vi: 'Visa Trung Quốc', en: 'China visa' },
    heroNote: { vi: 'Du lịch, công tác, thăm thân, kết hôn', en: 'Tourism, business, family, marriage' },
    heroImage: '/images/placeholder/china-hero.webp',
    heroAlt: { vi: 'Vạn Lý Trường Thành uốn lượn trên đồi', en: 'The Great Wall winding over green hills' },
    image: '/images/placeholder/china.webp',
    imageAlt: { vi: 'Tử Cấm Thành nhìn từ trên cao lúc chiều muộn', en: 'The Forbidden City from above in late afternoon' },
    types: [
      { id: 'cn-l', code: 'L', name: { vi: 'Du lịch', en: 'Tourism' }, purpose: 'tourism' },
      { id: 'cn-mf', code: 'M/F', name: { vi: 'Công tác, thương mại', en: 'Business and trade' }, purpose: 'business' },
      { id: 'cn-qs', code: 'Q/S', name: { vi: 'Thăm thân', en: 'Family visit' }, purpose: 'family' },
      { id: 'cn-marriage', code: null, name: { vi: 'Kết hôn', en: 'Marriage' }, purpose: 'marriage' },
    ],
    includes: [
      { vi: 'Khai tờ khai online', en: 'Online application form' },
      { vi: 'Đặt lịch hẹn', en: 'Appointment booking' },
      { vi: 'Lấy sinh trắc học', en: 'Biometrics' },
    ],
  },
]

export const UNSURE_TYPE = 'unsure'

export type Purpose = {
  id: PurposeId
  name: Localized
  text: Localized
  /** Mục đích chỉ áp dụng cho một quốc gia */
  onlyCountry?: CountryId
}

export const purposes: Purpose[] = [
  {
    id: 'tourism',
    name: { vi: 'Du lịch', en: 'Tourism' },
    text: { vi: 'Đi chơi một mình, cùng gia đình hoặc nhóm bạn.', en: 'A trip on your own, with family or with friends.' },
  },
  {
    id: 'business',
    name: { vi: 'Công tác', en: 'Business' },
    text: { vi: 'Gặp đối tác, làm việc hoặc trao đổi thương mại.', en: 'Meeting partners, working visits or trade.' },
  },
  {
    id: 'family',
    name: { vi: 'Thăm thân', en: 'Family visit' },
    text: { vi: 'Sang thăm người thân đang sống ở nước bạn.', en: 'Visiting relatives who live in the country.' },
  },
  {
    id: 'marriage',
    name: { vi: 'Kết hôn', en: 'Marriage' },
    text: { vi: 'Chỉ áp dụng cho hồ sơ visa Trung Quốc.', en: 'Available for China visa applications only.' },
    onlyCountry: 'china',
  },
]

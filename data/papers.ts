import type { Localized } from '@/lib/i18n'

export type PaperId = 'translation' | 'copy' | 'legalisation' | 'finance' | 'urgent'

export const papers: { id: PaperId; name: Localized; text: Localized }[] = [
  {
    id: 'translation',
    name: { vi: 'Dịch thuật công chứng', en: 'Notarised translation' },
    text: {
      vi: 'Dịch giấy tờ sang tiếng Hàn, tiếng Trung, tiếng Anh và hỗ trợ công chứng bản dịch.',
      en: 'Documents translated into Korean, Chinese or English, with help getting the translation notarised.',
    },
  },
  {
    id: 'copy',
    name: { vi: 'Sao y', en: 'Certified copies' },
    text: {
      vi: 'Sao y các giấy tờ cần nộp, làm cùng lúc với bản dịch để bạn đỡ đi lại nhiều nơi.',
      en: 'Copies of the papers you submit, prepared alongside the translation so you make fewer trips.',
    },
  },
  {
    id: 'legalisation',
    name: { vi: 'Hợp pháp hóa lãnh sự', en: 'Consular legalisation' },
    text: {
      vi: 'Hỗ trợ hợp pháp hóa lãnh sự cho giấy tờ cần sử dụng trong hồ sơ nộp ra nước ngoài.',
      en: 'Support with consular legalisation for papers that will be used in an application abroad.',
    },
  },
  {
    id: 'finance',
    name: { vi: 'Hồ sơ công việc, tài chính', en: 'Work and financial proof' },
    text: {
      vi: 'Hướng dẫn chuẩn bị giấy tờ chứng minh công việc và tài chính theo trường hợp của bạn.',
      en: 'Guidance on preparing proof of employment and finances that fits your own situation.',
    },
  },
  {
    // TODO(data): thời gian xử lý, phụ phí và loại visa áp dụng cho visa khẩn
    id: 'urgent',
    name: { vi: 'Visa khẩn', en: 'Urgent visa' },
    text: {
      vi: 'Bạn cần đi gấp? Liên hệ để được tư vấn theo loại visa và ngày dự định khởi hành.',
      en: 'Leaving soon? Contact us for advice based on your visa type and planned departure date.',
    },
  },
]

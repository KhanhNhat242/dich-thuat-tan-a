import type { Localized } from '@/lib/i18n'

export type PaperId = 'translation' | 'copy' | 'legalisation' | 'finance' | 'urgent'

// Ảnh miễn phí bản quyền từ Pexels, dùng tạm cho demo. Nguồn từng ảnh ở REQUIREMENTS mục 6.5.
// TODO(data): thay bằng ảnh thật của Tân Á, cạnh tối thiểu 1200px.
export const papers: { id: PaperId; name: Localized; text: Localized; image: string; imageAlt: Localized }[] = [
  {
    id: 'translation',
    name: { vi: 'Dịch thuật công chứng', en: 'Notarised translation' },
    text: {
      vi: 'Dịch giấy tờ sang tiếng Hàn, tiếng Trung, tiếng Anh và hỗ trợ công chứng bản dịch.',
      en: 'Documents translated into Korean, Chinese or English, with help getting the translation notarised.',
    },
    image: '/images/placeholder/paper-translation.webp',
    imageAlt: {
      vi: 'Người mặc vest cầm bút ghi chú trên một xấp giấy tờ',
      en: 'A person in a suit making notes on a set of papers',
    },
  },
  {
    id: 'copy',
    name: { vi: 'Sao y', en: 'Certified copies' },
    text: {
      vi: 'Sao y các giấy tờ cần nộp, làm cùng lúc với bản dịch để bạn đỡ đi lại nhiều nơi.',
      en: 'Copies of the papers you submit, prepared alongside the translation so you make fewer trips.',
    },
    image: '/images/placeholder/paper-copy.webp',
    imageAlt: {
      vi: 'Bàn tay đóng dấu lên một tờ giấy trên bàn gỗ',
      en: 'A hand stamping a sheet of paper on a wooden desk',
    },
  },
  {
    id: 'legalisation',
    name: { vi: 'Hợp pháp hóa lãnh sự', en: 'Consular legalisation' },
    text: {
      vi: 'Hỗ trợ hợp pháp hóa lãnh sự cho giấy tờ cần sử dụng trong hồ sơ nộp ra nước ngoài.',
      en: 'Support with consular legalisation for papers that will be used in an application abroad.',
    },
    image: '/images/placeholder/paper-legalisation.webp',
    imageAlt: {
      vi: 'Con dấu gỗ đặt trên một văn bản đang mở',
      en: 'A wooden stamp resting on an open document',
    },
  },
  {
    id: 'finance',
    name: { vi: 'Hồ sơ công việc, tài chính', en: 'Work and financial proof' },
    text: {
      vi: 'Hướng dẫn chuẩn bị giấy tờ chứng minh công việc và tài chính theo trường hợp của bạn.',
      en: 'Guidance on preparing proof of employment and finances that fits your own situation.',
    },
    image: '/images/placeholder/paper-finance.webp',
    imageAlt: {
      vi: 'Máy tính cầm tay và các biểu đồ tài chính trên bàn làm việc',
      en: 'A calculator and financial charts on a desk',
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
    image: '/images/placeholder/paper-urgent.webp',
    imageAlt: {
      vi: 'Vali và hộ chiếu trong nhà ga sân bay buổi tối',
      en: 'A suitcase and a passport in an airport terminal at night',
    },
  },
]

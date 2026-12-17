import type { Localized } from '@/lib/i18n'

export const faq: { id: string; question: Localized; answer: Localized }[] = [
  {
    id: 'visas',
    question: { vi: 'Tân Á hỗ trợ những loại visa nào?', en: 'Which visas does Tân Á help with?' },
    answer: {
      vi: 'Visa Hàn Quốc gồm du lịch ngắn hạn C-3-9, visa 5 năm C-3-91, thăm thân và công tác. Visa Trung Quốc gồm du lịch L, công tác hoặc thương mại M/F, thăm thân Q/S và kết hôn.',
      en: 'For South Korea: short-term tourism C-3-9, the 5-year C-3-91 visa, family visit and business. For China: tourism L, business or trade M/F, family visit Q/S and marriage.',
    },
  },
  {
    id: 'unsure',
    question: { vi: 'Chưa biết mình hợp loại visa nào thì sao?', en: 'What if I am not sure which visa I need?' },
    answer: {
      vi: 'Bạn chọn “Chưa rõ, cần tư vấn” trong form và ghi vài dòng về chuyến đi. Tân Á sẽ trao đổi với bạn để chọn loại phù hợp.',
      en: 'Choose “Not sure, please advise” in the form and add a few lines about your trip. Tân Á will talk it through with you and help you choose.',
    },
  },
  {
    id: 'translation',
    question: { vi: 'Tôi có phải tự đi dịch và công chứng không?', en: 'Do I have to arrange translation myself?' },
    answer: {
      vi: 'Không. Tân Á dịch hồ sơ sang tiếng Hàn, tiếng Trung, tiếng Anh, hỗ trợ công chứng, sao y và hợp pháp hóa lãnh sự ngay trong cùng một đầu mối.',
      en: 'No. Tân Á translates your papers into Korean, Chinese or English and helps with notarisation, certified copies and consular legalisation, all in one place.',
    },
  },
  {
    id: 'result',
    question: { vi: 'Tân Á có bảo đảm đậu visa không?', en: 'Can Tân Á guarantee my visa?' },
    answer: {
      vi: 'Không đơn vị dịch vụ nào quyết định được việc này. Tân Á hỗ trợ chuẩn bị và nộp hồ sơ, còn kết quả visa do cơ quan có thẩm quyền quyết định.',
      en: 'No service provider can decide that. Tân Á assists with preparing and submitting your application, and the visa decision is made by the competent authorities.',
    },
  },
  {
    id: 'price',
    question: { vi: 'Chi phí làm visa là bao nhiêu?', en: 'How much does it cost?' },
    answer: {
      vi: 'Bạn gửi thông tin chuyến đi qua form hoặc Zalo, Tân Á sẽ tư vấn và báo giá theo đúng trường hợp của bạn.',
      en: 'Send your trip details by form or Zalo, and Tân Á will advise you and quote for your specific case.',
    },
  },
]

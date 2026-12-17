const NBSP = ' '

/** Cụm từ không được tách dòng ở giữa. */
const PHRASES = [
  'Tân Á',
  'Hàn Quốc',
  'Trung Quốc',
  'Hà Nội',
  'TP. Đà Nẵng',
  'Đà Nẵng',
  'TP. Hồ Chí Minh',
  'thăm thân',
  'công tác',
  'Công tác',
  'kết hôn',
  'hồ sơ',
  'giấy tờ',
  'công chứng',
  'lãnh sự',
  'South Korea',
  'Da Nang',
  'Ho Chi Minh City',
]

/** Không ngắt dòng ở gạch nối (C-3-9, short-term): chèn word joiner sau dấu gạch. */
const keepCodes = (text: string) => text.replace(/(\w)-(?=\w)/g, '$1-\u2060')

/**
 * Không để một chữ rơi xuống dòng cuối: nối các từ cuối bằng khoảng trắng không ngắt.
 * Từ cuối quá ngắn thì nối 3 từ. `text-wrap: balance/pretty` trong CSS là lớp bảo vệ thứ hai.
 */
export function nb(text: string): string {
  let out = keepCodes(text.trim())
  for (const phrase of PHRASES) out = out.replaceAll(phrase, phrase.replaceAll(' ', NBSP))
  const words = out.split(/ +/)
  if (words.length < 3 && !out.includes(NBSP)) return words.join(NBSP)
  // Từ cuối đã là một cụm nhiều chữ thì không cần nối thêm
  if (words[words.length - 1].includes(NBSP)) return words.join(' ')
  const glue = words[words.length - 1].length <= 3 && words.length > 3 ? 3 : 2
  return `${words.slice(0, -glue).join(' ')} ${words.slice(-glue).join(NBSP)}`
}

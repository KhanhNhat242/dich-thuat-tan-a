/** Nhận 0… hoặc +84…, bỏ qua dấu cách, chấm, gạch. Trả về dạng 0xxxxxxxxx, hoặc null nếu sai. */
export function normalizePhone(input: string): string | null {
  const compact = input.replace(/[\s.\-()]/g, '')
  const match = /^(?:\+?84|0)([35789]\d{8})$/.exec(compact)
  return match ? `0${match[1]}` : null
}

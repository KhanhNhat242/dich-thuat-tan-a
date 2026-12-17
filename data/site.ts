export const site = {
  name: 'Dịch Thuật Tân Á',
  legalName: 'Công Ty Cổ Phần Dịch Thuật Chuyên Nghiệp Tân Á',
  phone: { display: '0979 135 515', href: 'tel:+84979135515', e164: '+84979135515' },
  zalo: 'https://zalo.me/0979135515',
  messenger: 'https://m.me/dichthuattana',
  facebook: 'https://www.facebook.com/dichthuattana/',
  website: 'https://dichthuattana.com/',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000', // TODO(data): tên miền chạy chính thức
} as const

# Dịch Thuật Tân Á: landing page visa

Landing page thu lead cho dịch vụ visa Hàn Quốc và Trung Quốc. Tiếng Việt ở `/`, tiếng Anh ở `/en`.

- Phạm vi và dữ liệu: [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)
- Rules bắt buộc: [CLAUDE.md](CLAUDE.md)

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

| Biến môi trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Khi deploy | Tên miền, dùng cho SEO và ảnh chia sẻ |
| `NEXT_PUBLIC_FB_PIXEL_ID` | Không | Bật Facebook Pixel |

Sửa SĐT, địa chỉ, dịch vụ trong `data/`. Sửa chữ giao diện trong `content/vi.ts` và `content/en.ts`.

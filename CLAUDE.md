# Rules dự án Dịch Thuật Tân Á

@AGENTS.md
@docs/REQUIREMENTS.md

Landing page **thu lead** cho dịch vụ **visa Hàn Quốc và Trung Quốc**, hai ngôn ngữ Việt / Anh.
Mọi thay đổi về code, nội dung, thiết kế đều phải theo các rule này. Rule nào không làm được thì dừng và báo, không lặng lẽ bỏ qua.

## R0. Nguồn sự thật

1. [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) quyết định **làm gì**. File này quyết định **làm thế nào**.
2. Khi mâu thuẫn: yêu cầu mới nhất của người dùng > REQUIREMENTS > file này > thói quen mặc định.
3. Yêu cầu mới làm đổi phạm vi, dữ liệu hoặc thiết kế đã chốt: **sửa REQUIREMENTS trước** (kèm một dòng ở mục 14), rồi mới code. Chức năng mới nhận mã `F-xx` tiếp theo.
4. Không tự thêm tính năng ngoài REQUIREMENTS. Thấy nên có thì đề xuất.
5. Yêu cầu mới trái với R1 hoặc R2 thì nêu rủi ro và hỏi lại trước khi làm.

## R1. Không bịa dữ liệu

- Chỉ hiển thị dữ liệu ✅, hoặc 🔎 được ghi rõ là dùng cho demo. Không hiển thị dữ liệu ⚠️.
- Thiếu dữ liệu thì để `null` kèm `// TODO(data): <cần gì>`. UI ẩn dòng đó hoặc ghi "Liên hệ để được tư vấn".
- Cấm bịa giá, thời gian xử lý, số hồ sơ, số năm kinh nghiệm, đánh giá, đối tác, báo chí, kết quả visa.
- Không đưa lên web thông tin nội bộ: người liên hệ, tên sale, mã DN, việc chạy quảng cáo.
- Không sao chép chữ, ảnh, số liệu của visa5s. Chỉ học bố cục.

## R2. Nội dung visa và quyền riêng tư

- Không cam kết đậu visa. Không nêu lệ phí, điều kiện, thời hạn khi chưa có nguồn chính thức và khách chưa duyệt. Giữ câu miễn trừ ở REQUIREMENTS mục 9.
- Không để người xem hiểu nhầm Tân Á là cơ quan cấp visa.
- Giữ nguyên mã visa: `C-3-9`, `C-3-91`, `L`, `M/F`, `Q/S`.
- Không dùng ảnh còn đọc được tên, số giấy tờ, chữ ký hay con dấu của người khác.
- Form không thu số hộ chiếu, CCCD hay file giấy tờ. Không đưa dữ liệu người dùng vào log, URL, Pixel.

## R3. Một nguồn dữ liệu, hai ngôn ngữ

- SĐT, địa chỉ, link, dịch vụ, văn phòng, FAQ nằm trong `data/`. Chữ giao diện nằm trong `content/vi.ts` và `content/en.ts`, dùng **chung một kiểu**. Không viết cứng trong component.
- Thêm hoặc sửa chữ thì làm **cả hai ngôn ngữ trong cùng một lần**, gồm lỗi form, `alt`, `aria-label`, metadata.
- `/` và `/en` dùng chung component và nhận `locale`. Không nhân đôi component.
- Tiếng Anh viết tự nhiên, không dịch từng chữ. Giữ nguyên tên riêng "Tân Á".
- Giọng văn: rõ ràng, lịch sự, xưng "Tân Á" / "bạn". Không dùng "số 1", "rẻ nhất", "hàng đầu".

## R4. Kỹ thuật

Stack cố định: **Next.js 16.4 App Router · React 19.3 · TypeScript strict · Tailwind CSS 4 · Ant Design 6**. `gsap` chỉ dùng cho `components/ui/FoldText.tsx`. Hỏi trước khi thêm thư viện.

- Trước khi dùng API của Next, đọc `node_modules/next/dist/docs/`. Nếu thư mục này không có, kiểm tra kiểu trong `node_modules/next` và **không dựa vào trí nhớ**.
- `cacheComponents` đang bật: dữ liệu lúc request phải nằm trong `<Suspense>` hoặc dùng `'use cache'` đúng cách.
- Mặc định là Server Component. `'use client'` chỉ đặt ở component nhỏ có tương tác, không đặt ở `page.tsx` hay `layout.tsx`.
- Mỗi ngôn ngữ phải có `<html lang>` đúng ngay từ server, không sửa bằng JavaScript.
- Ant Design cho form, select, drawer, collapse; locale theo ngôn ngữ trang. Tailwind cho bố cục. Giữ thứ tự `@layer` trong [app/globals.css](app/globals.css).
- Ant Design phải nằm trong `components/providers/AntdIsland.tsx` (có `<Suspense>`), bọc từng vùng nhỏ. Không bọc cả trang, vì trang sẽ không dựng tĩnh được.
- Kích thước của Ant Design được đổi sang `rem` ở cuối `globals.css`. Dùng component antd mới thì kiểm tra thêm ở 2560px.
- Sửa `globals.css` mà build không nhận thì xóa `.next` rồi build lại.
- Import qua `@/`. Không dùng `any`. Không tắt ESLint nếu không có lý do ghi kèm.
- Ảnh qua `next/image`, có `sizes`. Ảnh tạm đặt ở `public/images/placeholder/`.

```
app/                 routes, metadata
components/layout/   Header, Footer, FloatingContact
components/sections/ mỗi section một file
components/ui/       thành phần dùng lại
content/             chữ giao diện vi / en
data/                dữ liệu kinh doanh
lib/                 helper, pixel, tokens
public/images/       brand/, offices/, placeholder/
```

Component đặt tên `PascalCase.tsx`; file khác và anchor dùng `kebab-case`.

## R5. Thiết kế

- Bố cục và thứ tự section theo REQUIREMENTS mục 7. Nền trắng, chỉ giao diện sáng.
- Màu chỉ dùng token ở mục 6.3, khai báo trong `@theme`. Bản cho Ant Design ở `lib/tokens.ts`; đổi màu phải sửa cả hai.
- **Nút chính luôn là `cta` chữ trắng**, mỗi section tối đa một nút chính. Không đặt chữ thường lên `brand` và không dùng `brand` làm màu chữ.
- Font Be Vietnam Pro cho toàn trang. Không dùng font có chân hay font viết tay ngoài logo.
- Khoảng cách, số từ và màu nền từng section theo bảng ở REQUIREMENTS mục 6.4.
- **Không để một chữ rơi xuống dòng cuối**: mọi tiêu đề và đoạn văn đi qua `nb()` trong `lib/typography.ts`.
- Kích thước dùng `rem` để giao diện phóng theo màn hình lớn. Không đặt bề rộng tối đa bằng `px`.
- Không đổi màu, kéo méo hay phóng to logo quá cỡ gốc. Đặt logo trên nền trắng.
- Phong cách theo REQUIREMENTS mục 6.6: mảng màu đặc, icon nét, hover 150–200ms chỉ đổi màu. Khối chạy theo cuộn (`#dich-vu`, `#giay-to`, `#quy-trinh`) ghim bằng `position: sticky`, không chặn cuộn; dùng lại `lib/use-scroll-steps.ts`. Không phủ gradient lên ảnh (trừ chân ảnh ở `#muc-dich` để đọc được chữ, class `photo-caption`), không phóng ảnh khi hover.
- Trên nền `navy`: link, chữ, viền focus dùng trắng; không dùng `cta`. Không đặt chữ đỏ "Tân Á" sát nút cam.
- Theo danh sách chống "AI slop" ở mục 6.6: không icon trong ô màu, không lặp lưới thẻ, không canh giữa hàng loạt, màu cam chỉ cho thứ bấm được, mỗi ảnh dùng một lần.
- Trạng thái (lỗi, đã chọn, đã xong) luôn có icon hoặc chữ đi cùng màu.
- Không dùng gradient sặc sỡ, emoji làm icon, popup tự bật, đếm ngược hay khan hiếm giả.
- Hiệu ứng dùng lại `data-reveal` có sẵn, chỉ cho ảnh (riêng ảnh ở `#gioi-thieu` được nổi bồng bềnh, tiêu đề hero dùng `FoldText`, câu dẫn hero dùng `ShinyText`), nhẹ, và tôn trọng `prefers-reduced-motion`. Nội dung vẫn phải đọc được khi JavaScript lỗi.
- Làm ở 375px trước. Vùng chạm tối thiểu 44px. Ô nhập có label, cỡ chữ tối thiểu 16px. Nút nổi không che CTA.

## R6. Không quay lại template

Phần còn sót của template homestay đã được dọn. Không đưa trở lại font Geist, dark mode, màu kem hay `.glass-panel`. Mỗi ngôn ngữ có root layout riêng: `app/(vi)/layout.tsx` và `app/(en)/layout.tsx`.

## R7. Quy trình mỗi lần thay đổi

1. Đọc REQUIREMENTS, xác định mã `F-xx` / `NF-xx` liên quan.
2. Tìm component, token, dữ liệu có sẵn để dùng lại.
3. Cập nhật REQUIREMENTS nếu R0.3 áp dụng, rồi code.
4. Chạy `npm run lint` và `npm run build`. Đổi giao diện thì xem thật ở 375px và 1440px, cả `/` và `/en`.
5. Báo ngắn gọn: đã làm gì, mã nào, đã kiểm tra gì, còn `TODO(data)` nào. Không nói đã kiểm tra nếu chưa chạy.

## R8. Chỉ coi là xong khi

- [ ] Đúng phạm vi, REQUIREMENTS khớp với code.
- [ ] Không có dữ liệu bịa, dữ liệu ⚠️ hay cam kết đậu visa.
- [ ] Đủ hai ngôn ngữ, không viết cứng nội dung trong component.
- [ ] Chỉ dùng token màu; đạt AA; dùng được bằng bàn phím và trên điện thoại.
- [ ] Đường tới form, Zalo, Gọi hoạt động.
- [ ] Lint và build sạch lỗi.

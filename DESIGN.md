---
name: "CHẠM Flora"
description: "Trang chủ là khu vườn phẳng tự lớn và một cuốn sách giấy bật"
colors:
  ink: "#2a1160"
  leaf: "#37873f"
  leaf-dark: "#286a32"
  sky: "#6fd4ff"
  lagoon: "#1fd6c8"
  honey: "#ffc93c"
  night: "#1c1452"
  line: "#e2e6f0"
typography:
  display: "Paytone One, 400"
  body: "Be Vietnam Pro, 400 đến 700"
rounded:
  button: "0.75rem"
  sheet: "1.25rem"
---

# Hệ thống thiết kế CHẠM Flora

Nguồn token là `app/globals.css`. File này giải thích vì sao và dùng thế nào.

## Hai chất liệu, mỗi thứ một chỗ

- **Phẳng, tươi, kiểu Duolingo:** hero, các trang con, hộp thoại. Mảng màu đặc, bo tròn, không viền nét, không chuyển sắc trên vật thể. Ảnh ở `public/assets/garden`.
- **Giấy cắt lớp:** chỉ có trong cuốn sách ở trang chủ. Ảnh ở `public/assets/book`.

Không trộn hai loại trong cùng một khung.

## Màu và chữ

- Chữ luôn là tím đậm `ink`. Trên nền `night` thì dùng chữ trắng.
- Nền là trời, xanh đầm nước hoặc trắng. Không dùng kem, nâu, gỗ.
- Tiêu đề dùng Paytone One qua `font-display`, luôn weight 400 vì font chỉ có một độ đậm.

## Nút

- `.btn-game`: nút chính, xanh lá, chữ trắng, mép dưới đậm 4px, bo 12px. Nhấn thì lún 2px.
- `.btn-paper`: nút phụ, nền trắng, chữ xanh. Trong `.sheet` hoặc `.on-white` nó tự đổi sang nền xanh nhạt.
- `.btn-sm`: thấp hơn, tối thiểu 44px.

## Khối

- `.sheet`: khối trắng, viền xám nhạt, mép dưới dày 6px.
- `.step-number`: số thứ tự, chỉ dùng khi các bước thật sự có thứ tự.

## Trang chủ

- `garden-hero.tsx` và `garden.css`: hoa mọc, nghiêng theo chuột, cuộn thì vườn hạ xuống và sách mọc lên từ phía sau (quãng này là `--lead`).
- `book-pages.ts`: thêm hoặc sửa một trang sách ở đây. `id` cũng là hash trên địa chỉ, ví dụ `/#sponsorship`.
- `book-engine.ts`: lật trang theo vị trí cuộn. Phím mũi tên trái, phải và dải tab đều gọi `goTo`.
- Nội dung chữ dài nằm trong `info-dialogs.tsx`, lấy từ `lib/content/cham-bloom-landing.ts`.

## Chuyển động

- Chỉ đổi `transform` và `opacity`, dừng khi ra khỏi màn hình.
- `prefers-reduced-motion`: hoa nở sẵn, sách đổi trang ngay, hero và sách tách thành hai màn.

# AR-NutriLens — Slide Thuyết Trình & Sơ Đồ Kiến Trúc (SSRC 2026 IUH)

Kho lưu trữ tĩnh phục vụ trình chiếu bộ slide thuyết trình tương tác và các sơ đồ kiến trúc của hệ sinh thái **AR-NutriLens** trên **GitHub Pages**.

- **Trang trình chiếu trực tiếp (GitHub Pages):** https://hbaophan.github.io/ssrc-2-2026-IUH-slide/
- **Đường dẫn bộ slide:** [`presentation/nutrilens-slides.html`](presentation/nutrilens-slides.html)
- **Hệ thống thực tế:** https://nutrilen.app • API Gateway: https://api.nutrilen.app

---

## Phím tắt khi thuyết trình

| Phím / Thao tác | Chức năng |
| --- | --- |
| `←` / `→` hoặc `Space` / `PageUp` / `PageDown` | Chuyển slide trước / sau |
| `Home` / `End` | Nhảy nhanh về Slide 01 hoặc Slide 15 |
| `G` | Mở lưới **Tổng quan 15 Slides** |
| `S` | Bật / tắt **Lời thoại thuyết trình** từng slide |
| `F` | Bật / tắt chế độ **Toàn màn hình** |
| Click vào ảnh / sơ đồ | Phóng to toàn màn hình (Lightbox) |

Hỗ trợ liên kết trực tiếp từng slide qua hash, ví dụ: `#slide=6` hoặc `#slide=9`.

---

## Cấu trúc thư mục GitHub Pages

```text
.
├── .nojekyll                # Tắt Jekyll để GitHub Pages phục vụ nguyên bản HTML/CSS/JS tĩnh
├── .gitattributes           # Chuẩn hóa LF/UTF-8 và tệp nhị phân trên Windows/Linux
├── .gitignore               # Loại trừ tệp video .mp4 dung lượng lớn & tệp tạm OS/IDE
├── index.html               # Điểm vào gốc (chuyển hướng mượt sang presentation/nutrilens-slides.html, giữ nguyên #slide=...)
├── pages.css                # Stylesheet tách riêng cho trang điều hướng gốc
├── 404.html                 # Trang báo lỗi 404 tùy biến tương thích subpath GitHub Pages
├── DEMO_SCRIPT.md           # Kịch bản thuyết trình & demo trực tiếp 4 cảnh
├── diagrams/                # Sơ đồ kiến trúc tương tác xuất từ Archify (liên kết trực tiếp từ Slide 06 & 13)
│   ├── workflow-core-business.html
│   └── sequence-microservices-interaction.html
└── presentation/            # Bộ slide chính (15 slides), CSS/JS & hình ảnh minh họa
    ├── nutrilens-slides.html
    ├── nutrilens-slides.css
    ├── nutrilens-slides.js
    └── assets/
```

---

## Kích hoạt GitHub Pages (1 lần)

1. Push nhánh `main` lên GitHub (`git push -u origin main`).
2. Trên GitHub, mở **Settings → Pages**.
3. Tại mục **Build and deployment → Source**, chọn **Deploy from a branch**.
4. Chọn **Branch: `main`** và thư mục **`/ (root)`**, sau đó nhấn **Save**.
5. Sau ~30–60 giây, truy cập: https://hbaophan.github.io/ssrc-2-2026-IUH-slide/

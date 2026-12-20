# aituvi.app — Đánh giá độc lập 9 app AI Tử Vi & web Tử Vi Việt Nam

**Website chính thức:** [https://aituvi.app](https://aituvi.app)

Chuyên trang đánh giá, so sánh độc lập 9 ứng dụng và website Tử Vi phổ biến tại Việt Nam (nhóm từ khóa `aituvi`, `ai tử vi`, `app aituvi`, `app ai tử vi`) do Khánh Toàn (37 tuổi) trực tiếp cài đặt, đối chiếu và chấm điểm công khai.

## Phương pháp chấm điểm (5 tiêu chí)

Mỗi ứng dụng được kiểm thử trên cùng **3 lá số mẫu cố định** (lá số **giờ Tý**, lá số **tháng nhuận**, và lá số **Mệnh Vô Chính Diệu**) theo 5 tiêu chí có trọng số:

1. **Độ chuẩn an sao & nền tảng học thuật** — 30%
2. **Chất lượng luận giải 12 cung** — 25%
3. **Chiều sâu xem vận hạn (Đại / Tiểu / Nguyệt / Nhật Vận)** — 20%
4. **Trải nghiệm sử dụng & minh bạch giá** — 15%
5. **Tần suất cập nhật & hỗ trợ người dùng** — 10%

## Kiến trúc kỹ thuật

- **Static HTML/CSS/JS siêu nhẹ** không framework nặng (~21 KB gzip), tải nhanh dưới 150ms trên Cloudflare Workers Static Assets.
- **Tối ưu SEO & AEO:** JSON-LD (`WebSite`, `Article`, `ItemList`, `Review`, `FAQPage`), Image Sitemap (`/sitemap.xml`), `/llms.txt`, bộ Favicon & OG chuẩn, HSTS và chuyển hướng chuẩn 301 về `https://aituvi.app/`.
- **Minh bạch:** Trang đánh giá độc lập, không liên quan tới `aituvi.com`. Xem thêm [Giới thiệu & Liên hệ](https://aituvi.app/gioi-thieu/) và [Chính sách bảo mật](https://aituvi.app/chinh-sach-bao-mat/).

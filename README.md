# CodeLab — Phương pháp lập trình C

Website ôn tập cuối kỳ dựa trên các tài liệu Phương pháp lập trình đã có trong Library.

## Nội dung

- 245 khối câu hỏi trắc nghiệm được trích từ PDF ôn tập C (34 trang).
- 10 mục lý thuyết và 14 bài tập củng cố, trích từ PDF đề cương cuối kỳ (6 trang).
- 13 nhóm chủ đề; các phần tập tin, cấu trúc dữ liệu và đồ họa Turbo C được gắn nhãn **bổ trợ** vì không xuất hiện trong 10 mục lý thuyết của đề cương cuối kỳ.
- Đề trộn 50 câu, ôn toàn bộ, ôn theo phạm vi đề cương, ôn phần bổ trợ và ôn theo từng nhóm.
- Timer 45/60 phút hoặc không giới hạn là lựa chọn tự luyện, không phải thời lượng thi chính thức được tài liệu xác nhận.

## Triển khai trên Vercel

Đây là static site HTML/CSS/JavaScript thuần, không cần backend, Python hay cài thư viện runtime.

1. Giải nén ZIP.
2. Đưa các tệp và thư mục bên trong `CodeLab_PhuongPhapLapTrinh_C` lên một GitHub repository. `index.html` phải nằm ở thư mục gốc mà Vercel dùng làm Root Directory.
3. Trên Vercel, chọn **Add New → Project** và import repository.
4. Cấu hình:
   - Framework Preset: **Other**
   - Root Directory: thư mục chứa `index.html`
   - Build Command: để trống
   - Output Directory: `.`
   - Install Command: để trống
5. Deploy.

Không upload ZIP nguyên trạng như một file đơn lẻ vào GitHub. Hãy giải nén và đưa các file bên trong dự án lên repository.

## Cấu trúc chính

- `index.html`: điểm vào website.
- `styles.css`: giao diện và responsive layout.
- `app.js`: luồng trang chủ, ôn tập, chấm điểm, timer và kết quả.
- `questions.js`: 245 câu và dữ liệu đáp án theo dấu nguồn.
- `content.js`: 10 mục lý thuyết và 14 bài tập củng cố.
- `vercel.json`: cấu hình static URL.
- `scripts/validate-questions.mjs`: kiểm tra tính toàn vẹn dữ liệu.

## Kiểm tra trước khi deploy

Cần Node.js để chạy validator:

```bash
npm run check
```

Website không có bước build. Có thể mở bằng static server để thử tại máy; việc mở trực tiếp `index.html` qua `file://` có thể bị trình duyệt chặn ES module.

## Lưu ý về đáp án

Đáp án được nhận diện theo cách trình bày in đậm/gạch chân trong PDF trắc nghiệm. Đây không phải khóa đáp án chính thức đã được TDTU xác nhận. Hai câu không có dấu đáp án được giữ lại để xem nhưng không tính điểm; câu có hai phương án được đánh dấu được xử lý theo cả hai dấu nguồn. Xem `CONTENT_AUDIT.md` để biết đầy đủ các ngoại lệ.

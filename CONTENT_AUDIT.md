# Báo cáo rà soát nội dung — CodeLab Phương pháp lập trình C

## Tổng quan nguồn

| Nguồn | Số trang | Phạm vi sử dụng |
|---|---:|---|
| PDF ôn tập trắc nghiệm C | 34 | Ngân hàng câu hỏi |
| PDF đề cương cuối kỳ | 6 | 10 mục lý thuyết, 14 bài tập củng cố |
| Tệp `phương pháp lập trình ôn.pdf` | HTML, không phải PDF | Chỉ nhận diện metadata trang; không dùng làm ngân hàng |

## Kết quả trích xuất ngân hàng

- Có **245 khối câu hỏi** bắt đầu bằng nhãn `Câu ...:` trong PDF trắc nghiệm.
- Có **243 câu có ít nhất một phương án được in đậm/đánh dấu** theo cách trình bày nguồn.
- Có **2 câu không thấy dấu đáp án**: câu gốc 96 và 101. Hai câu vẫn xuất hiện trong chế độ ôn toàn bộ/ôn nhóm, nhưng không được tính điểm; website không tự đoán đáp án.
- Có **1 câu đánh dấu đồng thời hai phương án**: câu gốc 112 (A và D). Website yêu cầu chọn cả hai để khớp dấu nguồn.
- Câu gốc 195: phương án B được gạch chân/in nghiêng trong ảnh PDF và kèm ký hiệu `(?)`; tạm giữ dấu trực quan này nhưng hiển thị cảnh báo cần xác nhận.
- Câu gốc 10: phương án A bị ngắt dòng trong PDF, có đoạn hiển thị `b).` ở dòng kế tiếp. Website ghép phần văn bản nhìn thấy, không tự phục hồi ký hiệu/biểu thức bị thiếu.
- Câu gốc 138 có 5 lựa chọn; câu gốc 190 có 3 lựa chọn. Không ép toàn bộ câu về 4 phương án.
- Số thứ tự câu lặp: **20, 91, 97, 99**. Website giữ nguyên thứ tự xuất hiện và dùng mã ID nội bộ riêng để tránh trùng.
- Tổng số lựa chọn sau chuẩn hóa: 1 câu có 3 lựa chọn, 243 câu có 4 lựa chọn và 1 câu có 5 lựa chọn.

**Cách hiểu đáp án:** các đáp án là phương án được nhận diện từ định dạng của PDF người dùng cung cấp. Nguồn không xác nhận đây là đáp án chính thức của giảng viên/TDTU. Không có phần giải thích đáp án đầy đủ trong PDF trắc nghiệm; trang web không tạo diễn giải kiến thức cho từng câu.

## Phân tách phạm vi

Đề cương cuối kỳ có 10 mục lý thuyết: cấu trúc chương trình C; biến/kiểu dữ liệu/toán tử; điều kiện; vòng lặp; hàm; mảng; chuỗi; con trỏ; struct; đệ quy.

Đề cương có 14 bài tập củng cố: giai thừa; tổng bình phương; số đối xứng; tổng chữ số; UCLN Euclide; viết hoa chữ cái đầu; cấu trúc Sinh Viên; đếm sinh viên khoa CNTT; trung bình mảng đệ quy; tìm max đệ quy; tổng phần tử chia hết cho 3 và 5; đếm nguyên âm; kiểm tra số toàn chữ số chẵn; tách họ tên.

Trong PDF trắc nghiệm còn có tập tin, cấp phát bộ nhớ, danh sách liên kết/cây/queue và đồ họa Turbo C. Các nhóm này được gắn nhãn **bổ trợ** vì không thuộc 10 mục lý thuyết nêu trong PDF đề cương, nhưng được giữ lại để người học có thể xem nếu giảng viên vẫn yêu cầu.

## Lưu ý chất lượng code snippet

- Các đoạn mã trong đề cương là trích đoạn/hàm xử lý, không phải chương trình hoàn chỉnh.
- Tài liệu nhắc nguyên tắc không nhập/xuất trực tiếp trong hàm xử lý; trả kết quả bằng `return` hoặc tham chiếu.
- Một vài đoạn mã sử dụng hàm từ `ctype.h`/`string.h` nhưng đoạn trích không hiển thị đầy đủ phần `#include`.
- Đề cương không cung cấp bộ test, dữ liệu vào/ra mẫu hoặc phân tích mọi trường hợp biên. Website không tự điền các phần đó.

## Kiểm tra kỹ thuật

- `node --check app.js`: PASS.
- `node --check questions.js`: PASS.
- `node --check content.js`: PASS.
- `npm run check`: PASS.
- Validator xác nhận 245 ID duy nhất, đáp án nằm trong phạm vi lựa chọn, số liệu đặc biệt đúng như báo cáo và 100 lượt tạo đề ngẫu nhiên có đúng 50 câu không lặp.
- Chưa thực hiện deployment vào tài khoản Vercel của người dùng. Cấu trúc site là static HTML/CSS/ES module, không dùng API/backend hoặc build output riêng.

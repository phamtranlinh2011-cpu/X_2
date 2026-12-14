// Ngân hàng trắc nghiệm được trích từ PDF ôn tập C trong gói Library.
// answerIndices là vị trí phương án được đánh dấu sau khi xáo trộn ổn định.
export const QUESTION_BANK_META = {
  "version": "1.0.0",
  "course": "Phương pháp lập trình",
  "courseCode": "501042",
  "language": "C",
  "sourceQuizFile": "[studocu.com] - ÔN TẬP PPLT - Trắc nghiệm ôn ngôn ngữ lập trình C.pdf",
  "sourceQuizPages": 34,
  "sourceOutlineFile": "[studocu.com] - Đề Cương Ôn Tập Cuối Kỳ Môn Phương Pháp Lập Trình (Ngôn ngữ C).pdf",
  "sourceOutlinePages": 6,
  "questionCount": 245,
  "gradedQuestionCount": 243,
  "unmarkedQuestionCount": 2,
  "multiAnswerQuestionCount": 1,
  "topics": [
    {
      "id": "BASICS",
      "title": "Nền tảng ngôn ngữ C",
      "short": "Nền tảng C",
      "description": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
      "scope": "core",
      "count": 46
    },
    {
      "id": "OPERATORS",
      "title": "Toán tử & biểu thức",
      "short": "Toán tử",
      "description": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
      "scope": "core",
      "count": 18
    },
    {
      "id": "IO",
      "title": "Nhập xuất & định dạng",
      "short": "Nhập xuất",
      "description": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
      "scope": "core",
      "count": 28
    },
    {
      "id": "READ_CODE",
      "title": "Đọc hiểu chương trình C",
      "short": "Đọc hiểu code",
      "description": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
      "scope": "core",
      "count": 10
    },
    {
      "id": "CONTROL",
      "title": "Câu điều kiện & vòng lặp",
      "short": "Điều khiển",
      "description": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
      "scope": "core",
      "count": 16
    },
    {
      "id": "FUNCTIONS",
      "title": "Hàm & đệ quy",
      "short": "Hàm / đệ quy",
      "description": "Khai báo, nguyên mẫu, tham số, giá trị trả về, tham trị và đệ quy.",
      "scope": "core",
      "count": 6
    },
    {
      "id": "ARRAYS",
      "title": "Mảng",
      "short": "Mảng",
      "description": "Mảng một chiều, hai chiều, truy cập, duyệt và truyền mảng vào hàm.",
      "scope": "core",
      "count": 7
    },
    {
      "id": "STRINGS",
      "title": "Chuỗi ký tự",
      "short": "Chuỗi",
      "description": "Mảng ký tự, xâu C và các hàm xử lý chuỗi.",
      "scope": "core",
      "count": 4
    },
    {
      "id": "POINTERS",
      "title": "Con trỏ",
      "short": "Con trỏ",
      "description": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
      "scope": "core",
      "count": 28
    },
    {
      "id": "STRUCTS",
      "title": "struct & union",
      "short": "Struct / union",
      "description": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
      "scope": "core",
      "count": 20
    },
    {
      "id": "FILES",
      "title": "Tập tin & thao tác file",
      "short": "Tập tin",
      "description": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
      "scope": "supplementary",
      "count": 28
    },
    {
      "id": "DATA_STRUCTURES",
      "title": "Cấu trúc dữ liệu mở rộng",
      "short": "Cấu trúc dữ liệu",
      "description": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
      "scope": "supplementary",
      "count": 19
    },
    {
      "id": "GRAPHICS",
      "title": "Đồ họa Turbo C",
      "short": "Đồ họa",
      "description": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
      "scope": "supplementary",
      "count": 15
    }
  ]
};

const questions = [
  {
    "id": "PPLT-C-001",
    "sourceOrdinal": 1,
    "sourceNumber": 1,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 2,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Ngôn ngữ lập trình C được Dennish phát triển dựa trên ngôn ngữ lập trình nào:",
    "options": [
      "Ngôn ngữ B.",
      "Ngôn ngữ BCPL.",
      "Ngôn ngữ DEC PDP.",
      "Ngôn ngữ B và BCPL."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-002",
    "sourceOrdinal": 2,
    "sourceNumber": 2,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 2,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Ngôn ngữ lập trình được Dennish đưa ra vào năm nào?",
    "options": [
      "1967.",
      "1972.",
      "1970.",
      "1976."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-003",
    "sourceOrdinal": 3,
    "sourceNumber": 3,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 2,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Ngôn ngữ lập trình nào dưới đây là ngôn ngữ lập trình có cấu trúc?",
    "options": [
      "Ngôn ngữ Assembler.",
      "Ngôn ngữ C và Pascal.",
      "Ngôn ngữ Cobol.",
      "a, b và c."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-004",
    "sourceOrdinal": 4,
    "sourceNumber": 4,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 2,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Những tên biến nào dưới đây được viết đúng theo quy tắc đặt tên của ngôn ngữ lập trình C?",
    "options": [
      "diem toan",
      "3diemtoan",
      "_diemtoan",
      "-diemtoan"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-005",
    "sourceOrdinal": 5,
    "sourceNumber": 5,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 2,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Một biến được gọi là biến toàn cục nếu:",
    "options": [
      "Nó được khai báo tất cả các hàm, ngoại trừ hàm main().",
      "Nó được khai báo ngoài tất cả các hàm kể cả hàm main().",
      "Nó được khai báo bên ngoài hàm main().",
      "Nó được khai báo bên trong hàm main()."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-006",
    "sourceOrdinal": 6,
    "sourceNumber": 6,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 2,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Một biến được gọi là một biến địa phương nếu:",
    "options": [
      "Nó được khai báo bên trong các hàm hoặc thủ tục, kể cả hàm main().",
      "Nó đươc khai báo bên trong các hàm ngoại trừ hàm main().",
      "Nó được khai báo bên trong hàm main().",
      "Nó được khai báo bên ngoài các hàm kể cả hàm main()."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-007",
    "sourceOrdinal": 7,
    "sourceNumber": 7,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 2,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Nếu x là một biến toàn cục và x không phải là một con trỏ thì:",
    "options": [
      "Miền nhớ dành cho x có thể thay đổi trong quá trình thực hiện chương trình.",
      "Miền nhớ dành cho x chỉ có thay đổi bởi những thao tác với x bên trong hàm main().",
      "Miền nhớ dành cho x sẽ thay đổi bởi những thao tác với x trong tất cả các hàm, kể cả hàm main().",
      "Miền nhớ giành cho x không bị thay đổi trong quá trình thực hiện chương trình."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-008",
    "sourceOrdinal": 8,
    "sourceNumber": 8,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 2,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Kiểu dữ liệu nào dưới đây được coi là kiểu dữ liệu cơ bản trong ngôn ngữ lập trình C:",
    "options": [
      "Kiểu double.",
      "Kiểu con trỏ.",
      "Kiểu hợp.",
      "Kiểu mảng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-009",
    "sourceOrdinal": 9,
    "sourceNumber": 9,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 2,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Giả sử a, b là hai số thực. Biểu thức nào dưới đây viết không đúng theo cú pháp của ngôn ngữ lập trình C:",
    "options": [
      "(a+=b).",
      "(a*=b).",
      "(a=b).",
      "(a&=b)."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-010",
    "sourceOrdinal": 10,
    "sourceNumber": 10,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 2,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Giả sử a và b là hai số thực. Biểu thức nào dưới đây là không được phép theo cú pháp của ngôn ngữ lập trình\nC:",
    "options": [
      "(a b).",
      "(a-=b).",
      "(a>>=b).",
      "(a*=b)."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": "Phương án A bị ngắt dòng trong PDF (phần cuối hiển thị là “b).”); ký hiệu gốc không được tự khôi phục.",
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-011",
    "sourceOrdinal": 11,
    "sourceNumber": 11,
    "sourceOccurrence": 1,
    "sourcePage": 2,
    "sourceEndPage": 3,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Xâu định dạng nào dưới đây dùng để in ra một số nguyên hệ 16:",
    "options": [
      "“%d”.",
      "“%x”.",
      "“%i”.",
      "“%u”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-012",
    "sourceOrdinal": 12,
    "sourceNumber": 12,
    "sourceOccurrence": 1,
    "sourcePage": 3,
    "sourceEndPage": 3,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Xâu định dạng nào dưới đây dùng để in ra một số nguyên ở hệ 8:",
    "options": [
      "“%ld”.",
      "“%x”.",
      "“%o”.",
      "“%u”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-013",
    "sourceOrdinal": 13,
    "sourceNumber": 13,
    "sourceOccurrence": 1,
    "sourcePage": 3,
    "sourceEndPage": 3,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Xâu định dạng nào dưới đây dùng để in ra một kí tự:",
    "options": [
      "“%f”.",
      "“%x”.",
      "“%s”.",
      "“%c”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-014",
    "sourceOrdinal": 14,
    "sourceNumber": 14,
    "sourceOccurrence": 1,
    "sourcePage": 3,
    "sourceEndPage": 3,
    "chapter": "STRINGS",
    "topic": "Chuỗi ký tự",
    "topicDescription": "Mảng ký tự, xâu C và các hàm xử lý chuỗi.",
    "scope": "core",
    "question": "Xâu định dạng nào dưới đây dùng để in ra một xâu kí tự:",
    "options": [
      "“%f”.",
      "“%x”.",
      "“%s”.",
      "“%c”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-015",
    "sourceOrdinal": 15,
    "sourceNumber": 15,
    "sourceOccurrence": 1,
    "sourcePage": 3,
    "sourceEndPage": 3,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Xâu định dạng nào dưới đây dùng để in ra một số nguyên dài:",
    "options": [
      "“%ld”.",
      "“%x”.",
      "“%d”.",
      "“%o”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-016",
    "sourceOrdinal": 16,
    "sourceNumber": 16,
    "sourceOccurrence": 1,
    "sourcePage": 3,
    "sourceEndPage": 3,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Xâu định dạng nào dưới đây dùng để in ra địa chỉ của một biến:",
    "options": [
      "“%u”.",
      "“%e”.",
      "“%o”.",
      "“%p”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-017",
    "sourceOrdinal": 17,
    "sourceNumber": 17,
    "sourceOccurrence": 1,
    "sourcePage": 3,
    "sourceEndPage": 3,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Xâu định dạng nào dưới đây dùng để in ra một số nguyên:",
    "options": [
      "“%u”.",
      "“%e”.",
      "“%d”.",
      "“%p”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-018",
    "sourceOrdinal": 18,
    "sourceNumber": 18,
    "sourceOccurrence": 1,
    "sourcePage": 3,
    "sourceEndPage": 3,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Xâu định dạng nào dưới đây dùng để in ra một số thực có độ chính xác kép:",
    "options": [
      "“%u”.",
      "“%e”.",
      "“%o”.",
      "“%p”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-019",
    "sourceOrdinal": 19,
    "sourceNumber": 19,
    "sourceOccurrence": 1,
    "sourcePage": 3,
    "sourceEndPage": 3,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Xâu định dạng nào sau đây dùng để in ra một số thực có độ chính xác đơn:",
    "options": [
      "“%u”.",
      "“%e”.",
      "“%f”.",
      "“%o”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-020",
    "sourceOrdinal": 20,
    "sourceNumber": 20,
    "sourceOccurrence": 1,
    "sourcePage": 3,
    "sourceEndPage": 3,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Kiểu dữ liệu int( kiểu số nguyên) có thể xử lí số nguyên nằm trong khoảng nào:",
    "options": [
      "0…255.",
      "-32768…32767.",
      "-128…127.",
      "0…65535."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-021",
    "sourceOrdinal": 21,
    "sourceNumber": 20,
    "sourceOccurrence": 2,
    "sourcePage": 3,
    "sourceEndPage": 3,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Cho a=3, b=2 và c là 3 biến nguyên. Biểu thức nào sau viết sai cú pháp trong ngôn ngữ lập trình C :",
    "options": [
      "(c=a & b).",
      "(c=a && b).",
      "(c= a/b).",
      "(c= a<<b)."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-022",
    "sourceOrdinal": 22,
    "sourceNumber": 21,
    "sourceOccurrence": 1,
    "sourcePage": 3,
    "sourceEndPage": 4,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Giả sử a và b là 2 số thực. Biểu thức nào dưới đây là không được phép :",
    "options": [
      "(a+=b).",
      "(a-=b).",
      "(a>>=b).",
      "(a*=b)."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-023",
    "sourceOrdinal": 23,
    "sourceNumber": 22,
    "sourceOccurrence": 1,
    "sourcePage": 4,
    "sourceEndPage": 4,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Cho a=3, b=2. Biến c=(a<<=b) sẽ có giá trị nào dưới đây :",
    "options": [
      "c=9 .",
      "c=12.[ c =(a=(a<<=b)) = (a= a.2b)].",
      "c=6.",
      "c=8."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-024",
    "sourceOrdinal": 24,
    "sourceNumber": 23,
    "sourceOccurrence": 1,
    "sourcePage": 4,
    "sourceEndPage": 4,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Kết quả hiển thị ra màn hình của chương trình sau là gì :\n#include <stdio.h>\nvoid main()\n{\nint a,b ;\na=100 ;\nb=56 ;\nprintf(“%d”,(a<b) ? a:b);\n}",
    "options": [
      "56.",
      "100.",
      "Báo lỗi khi thực hiện xây dựng chương trình.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-025",
    "sourceOrdinal": 25,
    "sourceNumber": 24,
    "sourceOccurrence": 1,
    "sourcePage": 4,
    "sourceEndPage": 4,
    "chapter": "STRINGS",
    "topic": "Chuỗi ký tự",
    "topicDescription": "Mảng ký tự, xâu C và các hàm xử lý chuỗi.",
    "scope": "core",
    "question": "Trong các hàm sau, hàm nào là hàm không định dạng để in một chuỗi kí tự ra màn hình:",
    "options": [
      "puts().",
      "printf().",
      "scanf().",
      "gets()."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-026",
    "sourceOrdinal": 26,
    "sourceNumber": 25,
    "sourceOccurrence": 1,
    "sourcePage": 4,
    "sourceEndPage": 4,
    "chapter": "READ_CODE",
    "topic": "Đọc hiểu chương trình C",
    "topicDescription": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
    "scope": "core",
    "question": "Kết quả của chương trình sau:\n#include “stdio.h”\nvoid main()\n{\nint i;\ni=10;\nprintf(“%o”,i);\n}",
    "options": [
      "12.",
      "10.",
      "8.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-027",
    "sourceOrdinal": 27,
    "sourceNumber": 26,
    "sourceOccurrence": 1,
    "sourcePage": 4,
    "sourceEndPage": 4,
    "chapter": "FUNCTIONS",
    "topic": "Hàm & đệ quy",
    "topicDescription": "Khai báo, nguyên mẫu, tham số, giá trị trả về, tham trị và đệ quy.",
    "scope": "core",
    "question": "Sử dụng cách truyền nào trong hàm sẽ không làm thay đổi giá trị của biến trong chương trình chính:",
    "options": [
      "Truyền bằng trị.",
      "Truyền bằng giá trị địa chỉ của tham số.",
      "Cả a và b đều đúng.",
      "Cả a và b đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-028",
    "sourceOrdinal": 28,
    "sourceNumber": 27,
    "sourceOccurrence": 1,
    "sourcePage": 4,
    "sourceEndPage": 4,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Cho biết giá trị của biểu thức 5>1 :",
    "options": [
      "-1.",
      "0.",
      "1.",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-029",
    "sourceOrdinal": 29,
    "sourceNumber": 28,
    "sourceOccurrence": 1,
    "sourcePage": 4,
    "sourceEndPage": 4,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Cho biết giá trị của biểu thức 2+4>2&&4<2 :",
    "options": [
      "1.",
      "0.",
      "-1 .",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-030",
    "sourceOrdinal": 30,
    "sourceNumber": 29,
    "sourceOccurrence": 1,
    "sourcePage": 4,
    "sourceEndPage": 4,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Biến con trỏ có thể chứa :",
    "options": [
      "Địa chỉ vùng nhớ của một biến khác.",
      "Giá trị của một biến khác.",
      "Cả a và b đều đúng.",
      "Cả a và b đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-031",
    "sourceOrdinal": 31,
    "sourceNumber": 30,
    "sourceOccurrence": 1,
    "sourcePage": 5,
    "sourceEndPage": 5,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Dữ liệu kí tự bao gồm :",
    "options": [
      "Các kí tự số chữ số.",
      "Các kí tự chữ cái.",
      "Các kí tự đặc biệt.",
      "Cả a,b và c."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-032",
    "sourceOrdinal": 32,
    "sourceNumber": 31,
    "sourceOccurrence": 1,
    "sourcePage": 5,
    "sourceEndPage": 5,
    "chapter": "FUNCTIONS",
    "topic": "Hàm & đệ quy",
    "topicDescription": "Khai báo, nguyên mẫu, tham số, giá trị trả về, tham trị và đệ quy.",
    "scope": "core",
    "question": "Nếu hàm được gọi trước khi nó định nghĩa thì điều kiện là gì :",
    "options": [
      "Kiểu trả về của hàm phải là kiều void.",
      "Kiểu đầu vào của hàm phải là kiểu void.",
      "Trước khi gọi hàm nó phải được khai báo.",
      "Hàm chỉ trả về kiểu dữ liệu boolean."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-033",
    "sourceOrdinal": 33,
    "sourceNumber": 32,
    "sourceOccurrence": 1,
    "sourcePage": 5,
    "sourceEndPage": 5,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Kiểu dữ liệu float có thể xử lí dữ liệu trong phạm vi nào :",
    "options": [
      "3.4*10-38đến 3.4*1038.",
      "-32768 đến 32767.",
      "-128 đến 127.",
      "0…65535."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-034",
    "sourceOrdinal": 34,
    "sourceNumber": 33,
    "sourceOccurrence": 1,
    "sourcePage": 5,
    "sourceEndPage": 5,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Kiểu dữ liệu nào dưới đây không được coi là kiểu dữ liệu cơ bản trong ngôn ngữ lập trình C :",
    "options": [
      "Kiểu mảng.",
      "Kiểu enum.",
      "Kiểu short int.",
      "Kiểu unsigned."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-035",
    "sourceOrdinal": 35,
    "sourceNumber": 34,
    "sourceOccurrence": 1,
    "sourcePage": 5,
    "sourceEndPage": 5,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Lệnh nào trong các lệnh sau cho phép chuyển sang vòng lặp tiếp theo mà không cần phải thực hiện phần còn\nlại của vòng lặp:",
    "options": [
      "break.",
      "goto.",
      "continue.",
      "return."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-036",
    "sourceOrdinal": 36,
    "sourceNumber": 35,
    "sourceOccurrence": 1,
    "sourcePage": 5,
    "sourceEndPage": 5,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Giả sử có câu lệnh ch=’A’. Vậy ch sẽ chứa bao nhiêu byte :",
    "options": [
      "1.",
      "2.",
      "3.",
      "4."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-037",
    "sourceOrdinal": 37,
    "sourceNumber": 36,
    "sourceOccurrence": 1,
    "sourcePage": 5,
    "sourceEndPage": 5,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Giả sử có câu lệnh ch[]= \"A\". ch chứa bao nhiêu bytes :",
    "options": [
      "1.",
      "2.",
      "3.",
      "4."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-038",
    "sourceOrdinal": 38,
    "sourceNumber": 37,
    "sourceOccurrence": 1,
    "sourcePage": 5,
    "sourceEndPage": 5,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Kết quả in ra màn hình của chương trình sau :\n#include <stdio.h>\nvoid main()\n{\nint ch=’A’;\nprintf(“%d”,ch);\n}",
    "options": [
      "A.",
      "a.",
      "65.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-039",
    "sourceOrdinal": 39,
    "sourceNumber": 38,
    "sourceOccurrence": 1,
    "sourcePage": 5,
    "sourceEndPage": 6,
    "chapter": "READ_CODE",
    "topic": "Đọc hiểu chương trình C",
    "topicDescription": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
    "scope": "core",
    "question": "Kết quả của chương trình sau:\n#include <stdio.h>\nvoid main()\n{\nint i=98;\nprintf(“%c”,i);\n};",
    "options": [
      "98.",
      "b.",
      "B.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-040",
    "sourceOrdinal": 40,
    "sourceNumber": 39,
    "sourceOccurrence": 1,
    "sourcePage": 6,
    "sourceEndPage": 6,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Kết quả in ra màn hình của chương trình sau:\n#include <stdio.h>\nvoid main()\n{\nint i=5, j=6;\ni= i- --j;\nprintf(“%d”,i);\n};",
    "options": [
      "6.",
      "5.",
      "1.",
      "0."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-041",
    "sourceOrdinal": 41,
    "sourceNumber": 40,
    "sourceOccurrence": 1,
    "sourcePage": 6,
    "sourceEndPage": 6,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Dạng tổng quát của hàm printf() là: printf(“dãy mã quy cách”, dãy mã biểu thức); Trong đó, dãy mã quy cách\nsẽ là:",
    "options": [
      "Dãy các mã định dạng dữ liệu hiển thị.",
      "Con trỏ của xâu kí tự.",
      "Các xâu kí tự mang tính chất thông báo.",
      "Cả 3 phương án trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-042",
    "sourceOrdinal": 42,
    "sourceNumber": 41,
    "sourceOccurrence": 1,
    "sourcePage": 6,
    "sourceEndPage": 6,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Trong các hàm sau, hàm nào là hàm không định dạng để nhập một kí tự từ bàn phím.",
    "options": [
      "scanf();",
      "getchar();",
      "getch();",
      "getche();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-043",
    "sourceOrdinal": 43,
    "sourceNumber": 42,
    "sourceOccurrence": 1,
    "sourcePage": 6,
    "sourceEndPage": 6,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Trong các hàm sau, hàm nào để nhập một kí tự từ bàn phím ngay sau khi gõ, không chờ nhấn Enter và không\nhiện ra màn hình:",
    "options": [
      "scanf();",
      "getchar();",
      "getch();",
      "getche();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-044",
    "sourceOrdinal": 44,
    "sourceNumber": 43,
    "sourceOccurrence": 1,
    "sourcePage": 6,
    "sourceEndPage": 6,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Hàm nào đọc kí tự từ bàn phím ngay sau khi gõ, không chờ nhấn Enter.Các kí tự có hiện ra màn hình:",
    "options": [
      "scanf();",
      "getchar();",
      "getch();",
      "getche();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-045",
    "sourceOrdinal": 45,
    "sourceNumber": 44,
    "sourceOccurrence": 1,
    "sourcePage": 6,
    "sourceEndPage": 6,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Kết quả in ra màn hình của chương trinh sau là gì:\n#include <stdio.h>\nvoid main()\n{\nint i;\nfor (i=2; i<=4; i+=2)\nprintf(“%3d”,i);\n};",
    "options": [
      "“ 1 2 3 4”.",
      "“ 2 3 4”.",
      "“ 2 4”.",
      "Chương trình không chạy được."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-046",
    "sourceOrdinal": 46,
    "sourceNumber": 45,
    "sourceOccurrence": 1,
    "sourcePage": 6,
    "sourceEndPage": 7,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Kết quả in ra màn hình của chương trình sau là gì:\n#include <stdio.h>\nvoid main()\n{\nint i;\nfor (i=2; ; i++)\nprintf(“%3d”,i);\n};",
    "options": [
      "Vòng lặp vô hạn.",
      "“ 2”.",
      "“ 1 2”.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-047",
    "sourceOrdinal": 47,
    "sourceNumber": 46,
    "sourceOccurrence": 1,
    "sourcePage": 7,
    "sourceEndPage": 7,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Lệnh nào trong các lệnh sau cho phép đã chuyển tới một nơi nào đó đã được gán nhãn.",
    "options": [
      "break.",
      "goto.",
      "continue.",
      "exit."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-048",
    "sourceOrdinal": 48,
    "sourceNumber": 47,
    "sourceOccurrence": 1,
    "sourcePage": 7,
    "sourceEndPage": 7,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Lệnh nào trong các lệnh sau cho phép dừng câu lệnh điều khiển:",
    "options": [
      "break.",
      "goto.",
      "continue.",
      "Cả 3 phương án trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-049",
    "sourceOrdinal": 49,
    "sourceNumber": 48,
    "sourceOccurrence": 1,
    "sourcePage": 7,
    "sourceEndPage": 7,
    "chapter": "ARRAYS",
    "topic": "Mảng",
    "topicDescription": "Mảng một chiều, hai chiều, truy cập, duyệt và truyền mảng vào hàm.",
    "scope": "core",
    "question": "Trong ngôn ngữ C, khai báo “int array[3][5]” có nghĩa là:",
    "options": [
      "Các phần tử của mảng là các số nguyên.",
      "Là một mảng hai chiều tối đa là 15 phần tử và mỗi phần tử là một số nguyên.",
      "array[3][5] là một phần tử của mảng.",
      "Tất cả đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-050",
    "sourceOrdinal": 50,
    "sourceNumber": 49,
    "sourceOccurrence": 1,
    "sourcePage": 7,
    "sourceEndPage": 7,
    "chapter": "READ_CODE",
    "topic": "Đọc hiểu chương trình C",
    "topicDescription": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
    "scope": "core",
    "question": "Tìm lỗi sai trong chương trình sau( in ra kết quả là tổng của 453 và 343):\n#include <stdio.h>\nvoid main()\n{\nint sum;\nsum= 453+343\nprintf(“\\Ket qua la: “ sum) ;\n} ;",
    "options": [
      "Thiếu dấu chấm phẩy(;).",
      "Thiếu dấu phẩy (,).",
      "Thiếu kí tự đặc tả.",
      "Cả 3 ý trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-051",
    "sourceOrdinal": 51,
    "sourceNumber": 50,
    "sourceOccurrence": 1,
    "sourcePage": 7,
    "sourceEndPage": 7,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì :\n#include <stdio.h>\nvoid main()\n{\nint i,j;\nfor (i=1; i<4; i++)\nj=i;\nprintf(“%3d”,j);\n};",
    "options": [
      "“ 1 2 3 4”.",
      "“ 4”.",
      "“ 3”.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-052",
    "sourceOrdinal": 52,
    "sourceNumber": 51,
    "sourceOccurrence": 1,
    "sourcePage": 7,
    "sourceEndPage": 7,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Độ ưu tiên đối với các toán tử logic là:",
    "options": [
      "AND, NOT, OR.",
      "NOT, OR, AND.",
      "OR, NOT, AND.",
      "NOT, AND, OR."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-053",
    "sourceOrdinal": 53,
    "sourceNumber": 52,
    "sourceOccurrence": 1,
    "sourcePage": 7,
    "sourceEndPage": 8,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nvoid main()\n{\nint a=40, b=4;\nwhile(a!=b)\nif (a>b) a=a-b;\nelse b=b-a;\nprintf(“%d”,a);\n};",
    "options": [
      "2.",
      "16.",
      "4.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-054",
    "sourceOrdinal": 54,
    "sourceNumber": 53,
    "sourceOccurrence": 1,
    "sourcePage": 8,
    "sourceEndPage": 8,
    "chapter": "ARRAYS",
    "topic": "Mảng",
    "topicDescription": "Mảng một chiều, hai chiều, truy cập, duyệt và truyền mảng vào hàm.",
    "scope": "core",
    "question": "Giả sử trong ngôn ngữ C sử dụng khai báo “double a[12]”, phần tử a[7] là phần tử thứ bao nhiêu trong mảng\na:",
    "options": [
      "Thứ 6.",
      "Thứ 7.",
      "Thứ 8.",
      "Thứ 9."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-055",
    "sourceOrdinal": 55,
    "sourceNumber": 54,
    "sourceOccurrence": 1,
    "sourcePage": 8,
    "sourceEndPage": 8,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nvoid hoanvi(int *px, int *py)\n{\nint z ;\nz=*px;\n*px=*py ;\n*py=z ;\n} ;\nvoid main()\n{\nint a=15, b=21 ; hoanvi(a,b) ;\nprintf (“%d %d”,a,b);\n};",
    "options": [
      "“15 21” .",
      "“21 15”.",
      "Báo lỗi khi thực hiện chương trình.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-056",
    "sourceOrdinal": 56,
    "sourceNumber": 55,
    "sourceOccurrence": 1,
    "sourcePage": 8,
    "sourceEndPage": 8,
    "chapter": "READ_CODE",
    "topic": "Đọc hiểu chương trình C",
    "topicDescription": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
    "scope": "core",
    "question": "Kết quả chương trình sau là gì:\n#include <stdio.h>\nvoid hoanvi(int px, int py)\n{\nint pz;\npz=px; px=py; py=pz;\n};\nvoid main()\n{\nint a=15, b=21; hoanvi(a,b);\nprintf(“%d %d”,a,b);\n};",
    "options": [
      "“21 15”.",
      "“15 21”.",
      "Báo lỗi khi thực hiện chương trình.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-057",
    "sourceOrdinal": 57,
    "sourceNumber": 56,
    "sourceOccurrence": 1,
    "sourcePage": 8,
    "sourceEndPage": 8,
    "chapter": "FUNCTIONS",
    "topic": "Hàm & đệ quy",
    "topicDescription": "Khai báo, nguyên mẫu, tham số, giá trị trả về, tham trị và đệ quy.",
    "scope": "core",
    "question": "Phát biểu nào sau đây không phài là lợi ích của việc dùng hàm:",
    "options": [
      "Tránh dư thừa, lặp lại nhiều lần một đoạn lệnh.",
      "Dễ bảo trì.",
      "Khả năng sử dụng lại đoạn lệnh.",
      "Tất cả đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-058",
    "sourceOrdinal": 58,
    "sourceNumber": 57,
    "sourceOccurrence": 1,
    "sourcePage": 8,
    "sourceEndPage": 9,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Khai báo các biến:\nint m,n; float x,y;\nLệnh nào sai :",
    "options": [
      "n=5 ;",
      "x=10 ;",
      "y=12.5 ;",
      "m=2.5 ;"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-059",
    "sourceOrdinal": 59,
    "sourceNumber": 58,
    "sourceOccurrence": 1,
    "sourcePage": 9,
    "sourceEndPage": 9,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Kết quả in ra màn hình của chương trình sau :\n#include <stdio.h >\nvoid main()\n{\nchar *s;\ns=”chao cac ban”; strcpy(&s[5],&s[9]);\nprintf(“%s”,s);\n};",
    "options": [
      "“chao”.",
      "“chao cac”.",
      "“chao ban”.",
      "“chao cac ban”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-060",
    "sourceOrdinal": 60,
    "sourceNumber": 59,
    "sourceOccurrence": 1,
    "sourcePage": 9,
    "sourceEndPage": 9,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Kết quả in ra màn hình của chương trình sau:\n#include <stdio.h>\nvoid main()\n{\nint a=100, b=6;\ndouble f;\nf=(double)a/(double)b;\nprintf(“%2.2f”,f);\n};",
    "options": [
      "“16”.",
      "“16.00”.",
      "“16.67”.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-061",
    "sourceOrdinal": 61,
    "sourceNumber": 60,
    "sourceOccurrence": 1,
    "sourcePage": 9,
    "sourceEndPage": 9,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Kết quả in ra màn hình của biểu thức sau là gì:-3+4%5/2.",
    "options": [
      "-1.",
      "-3.",
      "1.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-062",
    "sourceOrdinal": 62,
    "sourceNumber": 61,
    "sourceOccurrence": 1,
    "sourcePage": 9,
    "sourceEndPage": 9,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Có các khai báo sau: int x=15; int *p; Muốn p là con trỏ trỏ tới x phải thực hiện lệnh nào:",
    "options": [
      "p=x;",
      "p=&x;",
      "p=*x;",
      "Tất cả các lệnh đều đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-063",
    "sourceOrdinal": 63,
    "sourceNumber": 62,
    "sourceOccurrence": 1,
    "sourcePage": 9,
    "sourceEndPage": 9,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Nếu có các khai báo sau:\nchar msg[10];\nchar value;\nCâu nào sau đây sẽ là đúng:",
    "options": [
      "msg[2]=value;",
      "msg=value;",
      "Cả hai câu trên.",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-064",
    "sourceOrdinal": 64,
    "sourceNumber": 63,
    "sourceOccurrence": 1,
    "sourcePage": 9,
    "sourceEndPage": 9,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Nếu có các khai báo sau:\nchar msg[10];\nchar *ptr;\nchar value;\nCâu nào sau đây là đúng:",
    "options": [
      "ptr=value;",
      "ptr=msg;",
      "Cả hai câu trên đều đúng.",
      "Cả hai câu trên đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-065",
    "sourceOrdinal": 65,
    "sourceNumber": 64,
    "sourceOccurrence": 1,
    "sourcePage": 10,
    "sourceEndPage": 10,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Kí hiệu nào là con trỏ của phẩn tử thứ 3 của màng a có 4 kí tự:",
    "options": [
      "*(a+3);",
      "*(a+2);",
      "*a+3;",
      "*(a+4);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-066",
    "sourceOrdinal": 66,
    "sourceNumber": 65,
    "sourceOccurrence": 1,
    "sourcePage": 10,
    "sourceEndPage": 10,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Cho các khai báo sau:\nvoid *tongquat;\nint *nguyen;\nchar *kitu;\nPhép gán nào là không hợp lệ:",
    "options": [
      "tongquat=nguyen;",
      "*nguyen=*tongquat;",
      "kitu=(char)tongquat;",
      "tongquat=kitu;"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-067",
    "sourceOrdinal": 67,
    "sourceNumber": 66,
    "sourceOccurrence": 1,
    "sourcePage": 10,
    "sourceEndPage": 10,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Cho biết kết quả của đoạn chương trình sau:\nint p=4;\np=10+ ++p;",
    "options": [
      "14.",
      "15.",
      "16.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-068",
    "sourceOrdinal": 68,
    "sourceNumber": 67,
    "sourceOccurrence": 1,
    "sourcePage": 10,
    "sourceEndPage": 10,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Có các khai báo sau:\nchar tb, mang[15];\nTrong các câu lệnh sau, câu nào đúng:",
    "options": [
      "tb=”chào bạn”;",
      "gets(mang);",
      "mang=”chaoban”;",
      "gets(tb);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-069",
    "sourceOrdinal": 69,
    "sourceNumber": 68,
    "sourceOccurrence": 1,
    "sourcePage": 10,
    "sourceEndPage": 10,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Phép cộng 1 con trỏ với một số nuyên sẽ là:",
    "options": [
      "Một con trỏ có cùng kiểu.",
      "Một số nguyên.",
      "Cả hai kết quả đều đúng.",
      "Cả hai kết quả đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-070",
    "sourceOrdinal": 70,
    "sourceNumber": 69,
    "sourceOccurrence": 1,
    "sourcePage": 10,
    "sourceEndPage": 10,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Phép trừ 2 con trỏ có cùng kiểu sẽ là:",
    "options": [
      "Một con trỏ có cùng kiểu.",
      "Một số nguyên.",
      "Kết quả khác.",
      "Không thực hiện được."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-071",
    "sourceOrdinal": 71,
    "sourceNumber": 70,
    "sourceOccurrence": 1,
    "sourcePage": 10,
    "sourceEndPage": 10,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Phép toán 1 ngôi nào dùng để xác định địa chỉ của đối tượng mà con trỏ chỉ tới:",
    "options": [
      "*;",
      "!;",
      "&;",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-072",
    "sourceOrdinal": 72,
    "sourceNumber": 71,
    "sourceOccurrence": 1,
    "sourcePage": 10,
    "sourceEndPage": 10,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Sự hiệu chỉnh các kiểu dữ liệu số học khi tính toán là:",
    "options": [
      "int à long à float à double à long double.",
      "int à float à long à double à long double.",
      "int à double à float àlong à long double.",
      "long à int à float àdouble à long double."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-073",
    "sourceOrdinal": 73,
    "sourceNumber": 72,
    "sourceOccurrence": 1,
    "sourcePage": 10,
    "sourceEndPage": 11,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Chương trình:\n#include <stdio.h>\nvoid main()\n{\nchar c;\nint n;\nscanf(“%d%c”,&n,&c);\nprintf(“%3d%c”,n,c);\n};\nGiả sử khi chạy chương trình ta gõ từ bản phím: “29h b”.\nKết quả in ra n và c tương ứng sẽ là:",
    "options": [
      "“ 29b”.",
      "“ 29h b”.",
      "“ 29h”.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-074",
    "sourceOrdinal": 74,
    "sourceNumber": 73,
    "sourceOccurrence": 1,
    "sourcePage": 11,
    "sourceEndPage": 11,
    "chapter": "ARRAYS",
    "topic": "Mảng",
    "topicDescription": "Mảng một chiều, hai chiều, truy cập, duyệt và truyền mảng vào hàm.",
    "scope": "core",
    "question": "Khi khai báo mảng, ta khởi tạo luôn giá trị của mảng như sau:\nint x[3]={4,2,6}; Nghĩa là:",
    "options": [
      "x[1]=4, x[2]=2, x[3]=6.",
      "x[0]=4, x[1]=2, x[2]=6;",
      "Khai báo không đúng.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-075",
    "sourceOrdinal": 75,
    "sourceNumber": 74,
    "sourceOccurrence": 1,
    "sourcePage": 11,
    "sourceEndPage": 11,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Khi biến con trỏ không chứa bất kì một địa chỉ nào thì giá trị của nó sẽ là:",
    "options": [
      "0.",
      "NULL.",
      "Cả hai phương án trên đều đúng.",
      "Cả hai phương án trên đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-076",
    "sourceOrdinal": 76,
    "sourceNumber": 75,
    "sourceOccurrence": 1,
    "sourcePage": 11,
    "sourceEndPage": 11,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Các kí hiệu đặc trưng cho sự tác động lên dữ liệu gọi là:",
    "options": [
      "Hàm.",
      "Biểu thức.",
      "Biến.",
      "Toán tử."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-077",
    "sourceOrdinal": 77,
    "sourceNumber": 76,
    "sourceOccurrence": 1,
    "sourcePage": 11,
    "sourceEndPage": 11,
    "chapter": "READ_CODE",
    "topic": "Đọc hiểu chương trình C",
    "topicDescription": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nvoid main()\n{\nint x, *p;\nx=3; x=6; p=&x;\n*p=9; printf(“%d”,x);\nprintf(“%d”,*p); printf(“%d”,x);\n};",
    "options": [
      "“369”.",
      "“696”.",
      "“999”.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-078",
    "sourceOrdinal": 78,
    "sourceNumber": 77,
    "sourceOccurrence": 1,
    "sourcePage": 11,
    "sourceEndPage": 11,
    "chapter": "READ_CODE",
    "topic": "Đọc hiểu chương trình C",
    "topicDescription": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nint change(int a)\n{\na=10;\nreturn a;\n};\nvoid main()\n{\nint a=5;\nchange(i);\nprintf(“%d”,i);\n};",
    "options": [
      "5.",
      "10.",
      "0.",
      "Báo lỗi khi thực hiện chương trình."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-079",
    "sourceOrdinal": 79,
    "sourceNumber": 78,
    "sourceOccurrence": 1,
    "sourcePage": 11,
    "sourceEndPage": 12,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Những phát biểu nào sau đây là đúng:",
    "options": [
      "Rẽ nhánh là việc chọn ra một trong hai hay nhiều con đường cho việc thực hiện tính toán sau đó.",
      "Lưu đồ có thể có nhiều điểm bắt đầu và kết thức.",
      "Kiểu kí tự chứa một kí tự nằm trong dấu nháy kép.",
      "Trong các lệnh if lồng nhau, else thuộc về if phía trước gần nó nhất."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-080",
    "sourceOrdinal": 80,
    "sourceNumber": 79,
    "sourceOccurrence": 1,
    "sourcePage": 12,
    "sourceEndPage": 12,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nint change(int *a)\n{\n*a=10;\nreturn *a;\n};\nvoid main()\n{\nint i=5;\nchange(&i);\nprintf(“%d”,i);\n};",
    "options": [
      "5.",
      "10.",
      "0.",
      "Báo lỗi khi thực hiện xây dựng chương trình."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-081",
    "sourceOrdinal": 81,
    "sourceNumber": 80,
    "sourceOccurrence": 1,
    "sourcePage": 12,
    "sourceEndPage": 12,
    "chapter": "READ_CODE",
    "topic": "Đọc hiểu chương trình C",
    "topicDescription": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nvoid main()\n{\nint x, *p;\nx=6; p=&x;\nprintf(“%d”,x);\nprintf(“%d”,*p);\n};",
    "options": [
      "69.",
      "66.",
      "Lỗi khi xây dựng chương trình.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-082",
    "sourceOrdinal": 82,
    "sourceNumber": 81,
    "sourceOccurrence": 1,
    "sourcePage": 12,
    "sourceEndPage": 12,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nvoid main()\n{\nprintf(“%d”,3<2||6);\n};",
    "options": [
      "true.",
      "0.",
      "1.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-083",
    "sourceOrdinal": 83,
    "sourceNumber": 82,
    "sourceOccurrence": 1,
    "sourcePage": 12,
    "sourceEndPage": 12,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Cái gì quyết định kích thước của vùng nhớ được cấp phát cho các biến:",
    "options": [
      "Tên biến.",
      "Kiểu dữ liệu của biến.",
      "Giá trị của biến.",
      "Tất cả đều đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-084",
    "sourceOrdinal": 84,
    "sourceNumber": 83,
    "sourceOccurrence": 1,
    "sourcePage": 12,
    "sourceEndPage": 13,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nvoid main()\n{\nint i,k;\nfor(i=1; ; i++) k=5;\nprintf(“%d”,i);\n};",
    "options": [
      "0.",
      "5.",
      "Vòng lặp vô hạn.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-085",
    "sourceOrdinal": 85,
    "sourceNumber": 84,
    "sourceOccurrence": 1,
    "sourcePage": 13,
    "sourceEndPage": 13,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nvoid main()\n{\nint i=1, k=0;\nfor (; i<5; i++) k++;\nprintf(“%d”,k);\n}",
    "options": [
      "0.",
      "4.",
      "5.",
      "Vòng lặp vô hạn."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-086",
    "sourceOrdinal": 86,
    "sourceNumber": 85,
    "sourceOccurrence": 1,
    "sourcePage": 13,
    "sourceEndPage": 13,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Lệnh nào trong các lệnh sau cho phép nhảy ra khỏi vòng lặp đến vị trí bất kì mong muốn:",
    "options": [
      "break;",
      "continue;",
      "goto;",
      "Không có phương án nào."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-087",
    "sourceOrdinal": 87,
    "sourceNumber": 86,
    "sourceOccurrence": 1,
    "sourcePage": 13,
    "sourceEndPage": 13,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Trong các hàm sau, hàm nào không định dạng để in một kí tự ra màn hình:",
    "options": [
      "puts();",
      "printf();",
      "putchar();",
      "2 và 3."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-088",
    "sourceOrdinal": 88,
    "sourceNumber": 87,
    "sourceOccurrence": 1,
    "sourcePage": 13,
    "sourceEndPage": 13,
    "chapter": "STRINGS",
    "topic": "Chuỗi ký tự",
    "topicDescription": "Mảng ký tự, xâu C và các hàm xử lý chuỗi.",
    "scope": "core",
    "question": "Khi nhập vào đòng văn bản: “Chao Cac Ban”. Kết quả của chương trình sau là gì:\n#include <stdio.h>\n#include <conio.h>\nint main()\n{\nclrscr();\nchar str[80];\nfflush(stdin);\nscanf(“%s”,str);\ncprintf(“Dong van ban vua nhap la: %s”,str);\ngetch();\nreturn 0;\n};",
    "options": [
      "“Chao Cac Ban”.",
      "“Chao Cac”.",
      "“Chao”.",
      "Không hiện kết quả gì."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-089",
    "sourceOrdinal": 89,
    "sourceNumber": 88,
    "sourceOccurrence": 1,
    "sourcePage": 13,
    "sourceEndPage": 14,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\n#include <conio.h>\nvoid main()\n{\nclrscr();\nint i;\nfor (i=1; i<=24; i++);\nprintf(“\\n%d”,i);\ngetch();\nreturn;\n};",
    "options": [
      "In ra màn hình các số từ 1 đến 24.",
      "Lỗi khi xây dựng chương trình.",
      "Kết quả khác.",
      "In ra màn hình các số từ 1 đến 24, mỗi số một dòng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-090",
    "sourceOrdinal": 90,
    "sourceNumber": 89,
    "sourceOccurrence": 1,
    "sourcePage": 14,
    "sourceEndPage": 14,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Lệnh fflush(stdin) dùng để làm gì:",
    "options": [
      "Đọc kí tự từ bàn phím.",
      "Xóa sạch bộ nhớ đệm.",
      "Xóa bộ nhớ đệm.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-091",
    "sourceOrdinal": 91,
    "sourceNumber": 90,
    "sourceOccurrence": 1,
    "sourcePage": 14,
    "sourceEndPage": 14,
    "chapter": "READ_CODE",
    "topic": "Đọc hiểu chương trình C",
    "topicDescription": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
    "scope": "core",
    "question": "Kết quả của đoạn chương trình sau là gì:\nchar c;\nint n;\nscanf(“%d%c”,&n,&c);\nNếu gõ vào : ”10 T”.",
    "options": [
      "n=10, c=’ ‘.",
      "n=10, c=’T’.",
      "Lỗi khi xây dựng chương trình.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-092",
    "sourceOrdinal": 92,
    "sourceNumber": 91,
    "sourceOccurrence": 1,
    "sourcePage": 14,
    "sourceEndPage": 14,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Kết quả in ra màn hình của chương trình sau:\n#include <stdio.h>\nvoid main()\n{\nint i=100;\nprintf(“%c”,i);\n};",
    "options": [
      "“d”.",
      "“D”.",
      "“100”.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-093",
    "sourceOrdinal": 93,
    "sourceNumber": 91,
    "sourceOccurrence": 2,
    "sourcePage": 14,
    "sourceEndPage": 14,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Hằng có thể được định nghĩa theo cách nào:",
    "options": [
      "#define <indentifier> string",
      "const tên_kiểu tên_biến_hằng = giá trị;",
      "Không có cách định nghĩa chung.",
      "1 và 2."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-094",
    "sourceOrdinal": 94,
    "sourceNumber": 92,
    "sourceOccurrence": 1,
    "sourcePage": 14,
    "sourceEndPage": 14,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Hàm gotoxy(int x, int y) là hàm:",
    "options": [
      "Đặt con trỏ tại dòng x, cột y.",
      "Đặt con trỏ tại cột x, dòng y.",
      "Lưu dữ tọa độ của con trỏ màn hình cột x, dòng y.",
      "Lưu dữ tọa độ của con trỏ màn hình dòng x, cột y."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-095",
    "sourceOrdinal": 95,
    "sourceNumber": 93,
    "sourceOccurrence": 1,
    "sourcePage": 14,
    "sourceEndPage": 15,
    "chapter": "ARRAYS",
    "topic": "Mảng",
    "topicDescription": "Mảng một chiều, hai chiều, truy cập, duyệt và truyền mảng vào hàm.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì :\n#include <stdio.h>\n#include <conio.h>\nfloat x[] = {63.2, -45.6, 70.1, 3.6, 14.5 };\nint n=sizeof(x)/sizeof(float);\nvoid main()\n{\nclrscr();\nint i,j;\nfloar c;\nfor (i=0, j=n-1; i<j; i++, j--);\n{\nc=x[i];\nx[i]=x[j];\nx[j]=c;\n};\nprintf(“\\nDay ket qua la: \\n”) ;\nfor (i=0 ; i<n ; i++)\nprintf(“%8.2f ”,x[i]) ;\ngetch() ;\nreturn ;\n} ;",
    "options": [
      "Dãy kết quả là: 63.20, -45.60, 70.10, 3.60, 14.50.",
      "Dãy kết quả là : 14.50, 3.60, 70.10, -45.60, 63.20.",
      "Kết quả khác.",
      "1 và 2."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-096",
    "sourceOrdinal": 96,
    "sourceNumber": 94,
    "sourceOccurrence": 1,
    "sourcePage": 15,
    "sourceEndPage": 15,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì :\n#include <stdio.h>\n#include <conio.h>\n#include <ctype.h>\n#define EOL ‘\\n’\nvoid main()\n{\nclrscr();\nchar chu[80];\nint tong,dem;\nfor (dem=0; dem<tong; dem++);\ntong=dem;\nfor (dem=0; dem<tong; ++dem)\nputchar(toupper(chu[dem]));\ngetch();\nreturn;\n};",
    "options": [
      "Nhập vào một kí tự thường, sau đó chuyển sang chữ hoa rồi in ra màn hình.",
      "Nhập một kí tự hoa, sau đó chuyển sang chữ thường rồi in ra màn hình.",
      "1 và 2.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-097",
    "sourceOrdinal": 97,
    "sourceNumber": 95,
    "sourceOccurrence": 1,
    "sourcePage": 15,
    "sourceEndPage": 15,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Phép toán % có ý nghĩa gì:",
    "options": [
      "Đổi dấu một số thực hoặc một số nguyên.",
      "Chia hai số thực hoặc nguyên.",
      "Lấy phần dư của phép chia hai số nguyên.",
      "1 và 2."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-098",
    "sourceOrdinal": 98,
    "sourceNumber": 96,
    "sourceOccurrence": 1,
    "sourcePage": 15,
    "sourceEndPage": 15,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Hàm clrscr() là hàm gì:",
    "options": [
      "Là hàm xóa toàn bộ màn hình, sau khi xóa, con trỏ sẽ ở bên trái màn hình.",
      "Dùng để xóa sạch bộ nhớ đệm bàn phím.",
      "Là hàm xóa kí tự nằm bên trái con trỏ.",
      "Là hàm xóa kí tự nằm bên phải con trỏ."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [],
    "answerStatus": "unmarked",
    "sourceAnswerLetters": [],
    "sourceNote": "PDF không đánh dấu phương án đáp án cho câu này; website không tự suy đoán khóa đáp án.",
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-099",
    "sourceOrdinal": 99,
    "sourceNumber": 97,
    "sourceOccurrence": 1,
    "sourcePage": 15,
    "sourceEndPage": 15,
    "chapter": "READ_CODE",
    "topic": "Đọc hiểu chương trình C",
    "topicDescription": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
    "scope": "core",
    "question": "Kết quả của đoạn chương trình sau là gì:\nchar c;\nint n;\nscanf(“%c%d”,&n,&c);\nNếu gõ vào: “r 45”.",
    "options": [
      "n=45, c=’ ‘.",
      "n=45, c=’r’.",
      "Lỗi khi xây dựng chương trình.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-100",
    "sourceOrdinal": 100,
    "sourceNumber": 97,
    "sourceOccurrence": 2,
    "sourcePage": 15,
    "sourceEndPage": 15,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Hàm scanf(“%[^\\n]”,str); tương với lệnh nào sau đây:",
    "options": [
      "getch();",
      "getche();",
      "macro getchar();",
      "gets(str);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-101",
    "sourceOrdinal": 101,
    "sourceNumber": 98,
    "sourceOccurrence": 1,
    "sourcePage": 15,
    "sourceEndPage": 16,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Cho đoạn chương trình sau:\n#include <stdio.h>\n#include <conio.h>\nvoid main()\n{\nchar c;\nclrscr();\ndo c=getchar();\nwhile (c!=’*’);\ngetch();\n};\nYêu cầu của đoạn chương trình trên là:",
    "options": [
      "Nhập vào 1 kí tự cho đến khi gặp kí tự ‘*’.",
      "Nhập vào các kí tự cho tới khi gặp kí tự ‘*’.",
      "Nhập các kí tự ‘*’.",
      "Lỗi khi xây dựng chương trình."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-102",
    "sourceOrdinal": 102,
    "sourceNumber": 99,
    "sourceOccurrence": 1,
    "sourcePage": 16,
    "sourceEndPage": 16,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nvoid main()\n{\nprintf(“%d”,3<7&&8>6);\n};",
    "options": [
      "1.",
      "0.",
      "true.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-103",
    "sourceOrdinal": 103,
    "sourceNumber": 99,
    "sourceOccurrence": 2,
    "sourcePage": 16,
    "sourceEndPage": 16,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Toán tử “++n” được hiểu:",
    "options": [
      "Giá trị n giảm đi sau khi giá trị của nó được sử dụng.",
      "Giá trị n giảm đi trước khi giá trị của nó được sử dụng.",
      "Giá trị của n được tăng sau khi giá trị của nó được sử dụng.",
      "Giá trị của n được tăng lên trước khi giá trị của nó được sử dụng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-104",
    "sourceOrdinal": 104,
    "sourceNumber": 100,
    "sourceOccurrence": 1,
    "sourcePage": 16,
    "sourceEndPage": 16,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Toán tử “n--“ được hiểu:",
    "options": [
      "Giá trị n giảm đi sau khi giá trị của nó được sử dụng.",
      "Giá trị n giảm đi trước khi giá trị của nó được sử dụng.",
      "Giá trị của n được tăng sau khi giá trị của nó được sử dụng.",
      "Giá trị của n được tăng lên trước khi giá trị của nó được sử dụng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-105",
    "sourceOrdinal": 105,
    "sourceNumber": 101,
    "sourceOccurrence": 1,
    "sourcePage": 16,
    "sourceEndPage": 16,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Phép toán 1 ngôi nào dùng để xác định giá trị ở địa chỉ con trỏ trỏ tới:",
    "options": [
      "!;",
      "&;",
      "*;",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [],
    "answerStatus": "unmarked",
    "sourceAnswerLetters": [],
    "sourceNote": "PDF không đánh dấu rõ phương án đáp án cho câu này; website không tự suy đoán khóa đáp án.",
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-106",
    "sourceOrdinal": 106,
    "sourceNumber": 102,
    "sourceOccurrence": 1,
    "sourcePage": 16,
    "sourceEndPage": 16,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Phép trừ 1 con trỏ với một số nguyên sẽ là:",
    "options": [
      "Một số nguyên.",
      "Một con trỏ cùng kiểu.",
      "Cả hai kết quả trên đều đúng.",
      "Cả hai kết quả trên đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-107",
    "sourceOrdinal": 107,
    "sourceNumber": 103,
    "sourceOccurrence": 1,
    "sourcePage": 16,
    "sourceEndPage": 16,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Đâu là kết quả của đoạn mã sau:\nstruct Employee\n{ char Code[], name[];\nlong Salary;\n};\nEmployee e1= { “E089”, “Hoang so”, 12000}, e2=e1;\nprintf(“%ld”,el.Salary+e2 -> Salary);",
    "options": [
      "24000.",
      "12000.",
      "Đoạn mã bị lỗi.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-108",
    "sourceOrdinal": 108,
    "sourceNumber": 104,
    "sourceOccurrence": 1,
    "sourcePage": 16,
    "sourceEndPage": 17,
    "chapter": "READ_CODE",
    "topic": "Đọc hiểu chương trình C",
    "topicDescription": "Phân tích đoạn mã, theo dõi giá trị biến và xác định kết quả chương trình.",
    "scope": "core",
    "question": "Đâu là kết quả của câu lệnh sau:\nprintf(“%2f”,123.5678908);",
    "options": [
      "123.56",
      "123.567890",
      "123.567",
      "Kết quả khác. (123.567891)."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-109",
    "sourceOrdinal": 109,
    "sourceNumber": 105,
    "sourceOccurrence": 1,
    "sourcePage": 17,
    "sourceEndPage": 17,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "char S[20]=”aaaaaea”;\nchar* p=strstr(S,”e”);\nNếu địa chỉ của S là 1000, thì giá trị của p là bao nhiêu:",
    "options": [
      "1000.",
      "1005.",
      "1003.",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-110",
    "sourceOrdinal": 110,
    "sourceNumber": 106,
    "sourceOccurrence": 1,
    "sourcePage": 17,
    "sourceEndPage": 17,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Một số tác vụ sau sẽ được áp dụng để kiểm tra xem một số nguyên là lẻ hay chẵn:\n1- Begin(bắt đầu).\n2- Nhập số nguyên n.\n3- Nếu số đó là 0 thì hiển thị chuỗi: “Đây là số chẵn”.\n4- Ngược lại hiển thị: “Đây là số lẻ”.\n5- Chia n cho 2;\n6- End(kết thúc).\nTheo bạn, thứ tự các bước nào sau đây là đúng:",
    "options": [
      "1,2,3,4,5,6.",
      "1,5,4,3,2,6.",
      "1,2,5,3,4,6.",
      "1,5,3,4,2,6."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-111",
    "sourceOrdinal": 111,
    "sourceNumber": 107,
    "sourceOccurrence": 1,
    "sourcePage": 17,
    "sourceEndPage": 17,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Trong số các định dạng dưới đây, định dạng nào dùng để in ra địa chỉ:",
    "options": [
      "“%f”.",
      "“%s”.",
      "“%p”.",
      "“%h”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-112",
    "sourceOrdinal": 112,
    "sourceNumber": 108,
    "sourceOccurrence": 1,
    "sourcePage": 17,
    "sourceEndPage": 17,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Khai báo hàm tìm giá trị lớn nhất trong một màng các số long dưới đây, khai báo nào đúng:",
    "options": [
      "void Max(long *a);",
      "long Max(long *a[]);",
      "void Max(long a[], int n);",
      "long Max(long *a, int n);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-113",
    "sourceOrdinal": 113,
    "sourceNumber": 109,
    "sourceOccurrence": 1,
    "sourcePage": 17,
    "sourceEndPage": 17,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Khai báo hàm tính tổng các phần tử trong một mảng các số nguyên dưới đây, khai báo nào đúng:",
    "options": [
      "void Sum( int a[]);",
      "long Sum( int *a);",
      "void Sum(int a[], int n);",
      "cả 3 phương án trên đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-114",
    "sourceOrdinal": 114,
    "sourceNumber": 110,
    "sourceOccurrence": 1,
    "sourcePage": 17,
    "sourceEndPage": 17,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Để khai báo 1 hàm kiểm tra một mảng là tăng hay không ta dùng khai báo nào dưới đây:",
    "options": [
      "void CheckAsc(int a[], int n);",
      "int CheckAsc(int *a, int n);",
      "long CheckAsc(int *S);",
      "double CheckAsc(int S[], int n);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-115",
    "sourceOrdinal": 115,
    "sourceNumber": 111,
    "sourceOccurrence": 1,
    "sourcePage": 17,
    "sourceEndPage": 17,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Đoạn code nào sẽ hoán vị 2 số a và b:",
    "options": [
      "t=a; a=b; b=t;",
      "t=a; a=b; t=b;",
      "a=t; b=a; t=b;",
      "t=b; b=a; a=t;"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-116",
    "sourceOrdinal": 116,
    "sourceNumber": 112,
    "sourceOccurrence": 1,
    "sourcePage": 17,
    "sourceEndPage": 17,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Trong các câu sau, câu nào đúng:",
    "options": [
      "Giá trị của một biến có thể thay đổi được.",
      "Giá trị của một biến không thể thay đổi được.",
      "Có thể khai báo 2 biến trùng tên trong cùng một hàm.",
      "Không thể khai báo 2 biến trùng tên trong cùng một hàm."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0,
      3
    ],
    "answerStatus": "multiple-marked",
    "sourceAnswerLetters": [
      "A",
      "D"
    ],
    "sourceNote": "PDF đánh dấu đồng thời phương án A và D; website giữ cả hai dấu và yêu cầu chọn cả hai để khớp nguồn.",
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-117",
    "sourceOrdinal": 117,
    "sourceNumber": 113,
    "sourceOccurrence": 1,
    "sourcePage": 17,
    "sourceEndPage": 18,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Các kí hiệu đặc trưng cho sự tác động lên dữ liệu được gọi là:",
    "options": [
      "Toán tử.",
      "Biểu thức.",
      "Hàm.",
      "Biến."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-118",
    "sourceOrdinal": 118,
    "sourceNumber": 114,
    "sourceOccurrence": 1,
    "sourcePage": 18,
    "sourceEndPage": 18,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Kích thước của biến con trỏ là:",
    "options": [
      "1 byte.",
      "2 byte.",
      "3 byte.",
      "Không có đáp án nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-119",
    "sourceOrdinal": 119,
    "sourceNumber": 115,
    "sourceOccurrence": 1,
    "sourcePage": 18,
    "sourceEndPage": 18,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Cho biết giá trị của biểu thức: 2+4>2&&4<2;",
    "options": [
      "1.",
      "0.",
      "-1.",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-120",
    "sourceOrdinal": 120,
    "sourceNumber": 116,
    "sourceOccurrence": 1,
    "sourcePage": 18,
    "sourceEndPage": 18,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Giá trị lôgic của biểu thức sau là gì: !(1&&1||1&&0);",
    "options": [
      "1.",
      "0.",
      "-1.",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-121",
    "sourceOrdinal": 121,
    "sourceNumber": 117,
    "sourceOccurrence": 1,
    "sourcePage": 18,
    "sourceEndPage": 18,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Chọn biểu thức biểu diễn num là số nằm giữa 1 và 9 nhưng khônh phải là 4:",
    "options": [
      "num>1&&num<9&&num!=4;",
      "num>1||num<9&&num!=4;",
      "num>=1&&num<=9&&num!=4;",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-122",
    "sourceOrdinal": 122,
    "sourceNumber": 118,
    "sourceOccurrence": 1,
    "sourcePage": 18,
    "sourceEndPage": 18,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Tìm kết quả của chương trình sau:\nmain()\n{\nint n;\nfor (n=18; n>0; n/=2)\nprintf(“%3d”,n);\n};",
    "options": [
      "“ 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1”.",
      "“ 18 9 4 2 1”.",
      "“ 18 9 4 2 1 0”.",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-123",
    "sourceOrdinal": 123,
    "sourceNumber": 119,
    "sourceOccurrence": 1,
    "sourcePage": 18,
    "sourceEndPage": 18,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Tìm kết quả của chương trình sau:\n#include <stdio.h>\nmain()\n{\nint i, ch;\nfor (i=0, ch=’A’; i<5; i++, ch++)\nputchar(ch);\n};",
    "options": [
      "“ABCDE”.",
      "“ABC”.",
      "“ACEG”.",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-124",
    "sourceOrdinal": 124,
    "sourceNumber": 120,
    "sourceOccurrence": 1,
    "sourcePage": 18,
    "sourceEndPage": 19,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Tìm kết quả của chương trình sau:\n#include <stdio.h>\nmain()\n{\nint i,ch;\nfor (i=0,ch=’A’; i<4; i++,ch+=2)\nputchar(ch);\n};",
    "options": [
      "“ABCDE”.",
      "“ABC”.",
      "“ACEG”.",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-125",
    "sourceOrdinal": 125,
    "sourceNumber": 121,
    "sourceOccurrence": 1,
    "sourcePage": 19,
    "sourceEndPage": 19,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Nếu có khai báo:\nchar *ptr;\nchar msg[10];\nchar v;\nCâu nào sẽ đúng:",
    "options": [
      "ptr=v;",
      "ptr=msg;",
      "Cả hai câu đều đúng.",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-126",
    "sourceOrdinal": 126,
    "sourceNumber": 122,
    "sourceOccurrence": 1,
    "sourcePage": 19,
    "sourceEndPage": 19,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Tại sao hai hàm scanf() và printf() gọi là 2 hàm nhập, xuất có định dạng:",
    "options": [
      "Vì chúng có chuỗi định dạng trong tham số.",
      "Vì chúng thường dùng để nhập, xuất các trị trong chỉ một kiểu đã định trước.",
      "Vì một lí do khác.",
      "2 hàm trên không phải là hai hàm nhập xuất có định dạng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-127",
    "sourceOrdinal": 127,
    "sourceNumber": 123,
    "sourceOccurrence": 1,
    "sourcePage": 19,
    "sourceEndPage": 19,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Hàm nào trong các hàm sau thuộc các hàm nhập xuất không định dạng:\n1- printf();\n2- scanf();\n3- getchar();\n4- putchar();",
    "options": [
      "1,2.",
      "3,4.",
      "1,4.",
      "2,3."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-128",
    "sourceOrdinal": 128,
    "sourceNumber": 124,
    "sourceOccurrence": 1,
    "sourcePage": 19,
    "sourceEndPage": 19,
    "chapter": "STRINGS",
    "topic": "Chuỗi ký tự",
    "topicDescription": "Mảng ký tự, xâu C và các hàm xử lý chuỗi.",
    "scope": "core",
    "question": "Nếu strcmp(S1,S2) trả về số nguyên âm thì:",
    "options": [
      "Nội dung của chuỗi S1 lớn hơn nội dung chuỗi S2.",
      "Nội dung chuỗi S1 nhỏ hơn nội dung chuỗi S2.",
      "Nội dung chuỗi S1 bằng nội dung chuỗi S2.",
      "Dữ liệu nhập vào không đúng định dạng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-129",
    "sourceOrdinal": 129,
    "sourceNumber": 125,
    "sourceOccurrence": 1,
    "sourcePage": 19,
    "sourceEndPage": 19,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Chọn một phát biểu sai:",
    "options": [
      "Chuỗi là một mảng các kí tự.",
      "Chuỗi là một mảng các kí tự và kí tự cuối cùng có mã là 0.",
      "Chuỗi là mảng các kí tự và kí tự cuối cùng có mã là NULL.",
      "Chuỗi là mảng các trị 2 byte. (1 byte)/"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-130",
    "sourceOrdinal": 130,
    "sourceNumber": 126,
    "sourceOccurrence": 1,
    "sourcePage": 19,
    "sourceEndPage": 19,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Các định dạng nào sau đâu có thể sử dụng để xuất số nguyên không dấu:",
    "options": [
      "“%d”.",
      "“%unsigned”.",
      "“%i”.",
      "“%u”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-131",
    "sourceOrdinal": 131,
    "sourceNumber": 127,
    "sourceOccurrence": 1,
    "sourcePage": 19,
    "sourceEndPage": 19,
    "chapter": "IO",
    "topic": "Nhập xuất & định dạng",
    "topicDescription": "printf, scanf, nhập ký tự, xuất dữ liệu và chuỗi định dạng.",
    "scope": "core",
    "question": "Định dạng nào dưới đây dùng để hiển thị một số thực:",
    "options": [
      "“%f”.",
      "“%u”.",
      "“%i”.",
      "“%float”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-132",
    "sourceOrdinal": 132,
    "sourceNumber": 128,
    "sourceOccurrence": 1,
    "sourcePage": 19,
    "sourceEndPage": 19,
    "chapter": "OPERATORS",
    "topic": "Toán tử & biểu thức",
    "topicDescription": "Toán tử số học, quan hệ, logic, bit, ưu tiên và biểu thức C.",
    "scope": "core",
    "question": "Đâu là những toán tử toán học:",
    "options": [
      "+, /, %.",
      "+, -, *, /, %, ++, --, >, <.",
      "&&, ||.",
      "+, -, *, /, %, =, !=."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-133",
    "sourceOrdinal": 133,
    "sourceNumber": 129,
    "sourceOccurrence": 1,
    "sourcePage": 19,
    "sourceEndPage": 19,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Một biến phải bắt đầu với:",
    "options": [
      "Một kí tự thường như các chữ cái hoặc dấu gạch dưới.",
      "Một dấu gạch dưới.",
      "Một kí tự kiểu số.",
      "Một toán tử như: +, -…"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-134",
    "sourceOrdinal": 134,
    "sourceNumber": 130,
    "sourceOccurrence": 1,
    "sourcePage": 19,
    "sourceEndPage": 20,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Chọn kết quả của đoạn code sau:\nfor (int i=1; i<10; i++)\nfor(int j=1; j<10; j++)\nì (j%i==0) printf(“Hello\\n”);",
    "options": [
      "6 chuỗi “Hello”.",
      "12 chuỗi “Hello”.",
      "Không có kết quả xuất ra màn hình.",
      "23 chuỗi “Hello”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-135",
    "sourceOrdinal": 135,
    "sourceNumber": 131,
    "sourceOccurrence": 1,
    "sourcePage": 20,
    "sourceEndPage": 20,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Một số tác vụ sau sẽ được dùng để kiểm tra một số nguyên là lẻ hay chẵn:\n1- Bắt đầu;\n2- Nhập số nguyên n;\n3- Nếu số dư là 0 thì hiển thị chuỗi: “Đây là số chẵn”;\n4- Ngược lại hiển thị chuỗi: “Đây là số lẻ”;\n5- Chia n cho 2;\n6- Kết thúc;\nThứ tự các bước như thế nào là đúng:",
    "options": [
      "1, 2, 3, 4, 5, 6.",
      "1, 5, 4, 3, 2, 6.",
      "1, 2, 5, 3, 4, 6.",
      "1, 5, 3, 4, 2, 6."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-136",
    "sourceOrdinal": 136,
    "sourceNumber": 132,
    "sourceOccurrence": 1,
    "sourcePage": 20,
    "sourceEndPage": 20,
    "chapter": "CONTROL",
    "topic": "Câu điều kiện & vòng lặp",
    "topicDescription": "if, switch, for, while, do-while, break, continue và luồng điều khiển.",
    "scope": "core",
    "question": "Cho đoạn chương trình sau:\nint n=0;\nfor (int i=0; i<10; i+=4) n+=i;\nGiá trị của biến n là:",
    "options": [
      "8.",
      "12.",
      "16.",
      "20."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-137",
    "sourceOrdinal": 137,
    "sourceNumber": 133,
    "sourceOccurrence": 1,
    "sourcePage": 20,
    "sourceEndPage": 20,
    "chapter": "ARRAYS",
    "topic": "Mảng",
    "topicDescription": "Mảng một chiều, hai chiều, truy cập, duyệt và truyền mảng vào hàm.",
    "scope": "core",
    "question": "Mảng là:",
    "options": [
      "Một nhóm phần tử có cùng kiểu và chung tên gọi.",
      "Một nhóm phần tử có thể có kiểu riêng và chung tên gọi.",
      "Một nhóm phần tử có thể có kiểu riêng và tên gọi riêng cho mỗi phần tử.",
      "Là một kiểu dữ liệu cơ sở đã định sẵn của ngôn ngữ lập trình C."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-138",
    "sourceOrdinal": 138,
    "sourceNumber": 134,
    "sourceOccurrence": 1,
    "sourcePage": 20,
    "sourceEndPage": 20,
    "chapter": "ARRAYS",
    "topic": "Mảng",
    "topicDescription": "Mảng một chiều, hai chiều, truy cập, duyệt và truyền mảng vào hàm.",
    "scope": "core",
    "question": "Kích thước của mảng là:",
    "options": [
      "Số phần tử tối đa của mảng.",
      "Kích thước bộ nhớ sẽ cấp phát cho mảng.",
      "Cả hai câu trên đểu đúng.",
      "Cả hai câu trên đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-139",
    "sourceOrdinal": 139,
    "sourceNumber": 135,
    "sourceOccurrence": 1,
    "sourcePage": 20,
    "sourceEndPage": 20,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Đâu là phát biểu đúng nhất về biến động:",
    "options": [
      "Chỉ phát sính trong quá trình thực hiện chương trình.",
      "Khi chạy chương trình, kích thước vùng biến, vùng nhớ và địa chỉ vùng nhớ có thể thay đổi.",
      "Sau khi sử dụng có thể giải phóng đi để tiết kiệm chỗ trong bộ nhớ.",
      "Tất cả các đáp án trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-140",
    "sourceOrdinal": 140,
    "sourceNumber": 136,
    "sourceOccurrence": 1,
    "sourcePage": 20,
    "sourceEndPage": 20,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Phát biểu nào sau đây là sai khi nói đến tập tin:",
    "options": [
      "Tập tin là dữ liệu đã hoàn tất được lưu trong bộ nhớ ngoài bởi người dùng hay một chương trình.",
      "Hệ điều hành nhận biết một tập tin nhờ vào tên đầy đủ của nó gồm đường dẫn và tên tập tin.",
      "“C:\\tm\\TEN.txt” – Dạng mô tả tập tin trong C.",
      "“C:/tm/TEN.txt” – Dạng mô tả tập tin trong C."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-141",
    "sourceOrdinal": 141,
    "sourceNumber": 137,
    "sourceOccurrence": 1,
    "sourcePage": 20,
    "sourceEndPage": 20,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Nghiên cứu đoạn code sau:\nFILE* f= fopen(“FL.txt”,”r”);\nint n=7;\nfprintf(f,”%d”,n);\nHãy chọn câu đúng:",
    "options": [
      "Đoạn code gây lỗi. (Đoạn code không báo lỗi nhưng sai mode)/",
      "Đoạn code không lỗi.",
      "Đoạn code này sẽ ghi trị 7 lên file “FL.txt”.",
      "Đoạn code này sẽ đọc một trị từ file “FL.txt” vào biến n."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-142",
    "sourceOrdinal": 142,
    "sourceNumber": 138,
    "sourceOccurrence": 1,
    "sourcePage": 20,
    "sourceEndPage": 21,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Khai báo hàm đọc một text file vào một mảng các số nguyên, hãy chọn khai báo đúng:",
    "options": [
      "void Read( char* fName, int a[]);",
      "void Read(char* fName, int a);",
      "void Read(char* fName, int *a);",
      "void Read(char* fName, int *&a, int &n);",
      "void Read(char* fName, int *&a[], int& n);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d",
      "e"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": "Tài liệu nguồn có 5 phương án cho câu này (không phải 4); website giữ nguyên số lượng đọc được.",
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-143",
    "sourceOrdinal": 143,
    "sourceNumber": 139,
    "sourceOccurrence": 1,
    "sourcePage": 21,
    "sourceEndPage": 21,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Giả sử f là con trỏ tệp nhị phân. Để đọc từ f cho biến x kiểu int, ta có thể dùng:",
    "options": [
      "fscanf(f,”%d”,x);",
      "fread(&x,sizeof(int),1,f);",
      "getw(f);",
      "2 và 3 đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-144",
    "sourceOrdinal": 144,
    "sourceNumber": 140,
    "sourceOccurrence": 1,
    "sourcePage": 21,
    "sourceEndPage": 21,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Chọn câu đúng nhất trong các câu sau đây:\nfscanf():{“%d”,”%c”,”%s”,…}, fgets(),… thì vẫn thấy đọc bình thường.",
    "options": [
      "Khi đọc kí tự có mã 1A từ file văn bản, C sẽ đọc thành kí tự có mã -1.",
      "Khi đọc file văn bản, cả hai kí tự OD và OA sẽ được C đọc thành 1 kí tự có mã OA.",
      "Khi đọc kí tự có mã OD từ file văn bản thì C sẽ bỏ qua.",
      "1, 2 và 3 đều đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": "-Lưu ý: Trường hợp câu này không biết test kiểu gì?Nếu đọc bình thường với các lệnh",
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-145",
    "sourceOrdinal": 145,
    "sourceNumber": 141,
    "sourceOccurrence": 1,
    "sourcePage": 21,
    "sourceEndPage": 21,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Chọn câu đúng nhất trong các câu sau:",
    "options": [
      "Khi ghi kí tự có mã 1A vào file văn bản, C sẽ ghi thành kí tự có mã -1.",
      "Khi ghi file văn bản, cả 2 kí tự OD và OA sẽ được C ghi thành kí tự mã OA.",
      "Khi ghi kí tự có mã OD vào file văn bản thì C sẽ bỏ qua.",
      "1, 2 và 3 đều đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-146",
    "sourceOrdinal": 146,
    "sourceNumber": 142,
    "sourceOccurrence": 1,
    "sourcePage": 21,
    "sourceEndPage": 21,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Cho khai báo FILE *f1,*f2; int c; và đoạn lệnh:\nf1=fopen(“source”,”rt”); f2=fopen(“TARGET”,”wt”);\nwhile((c=fgetc(f1))!=EOF) fputc(c,f2);\nTrong trường hợp tổng quát, hãy cho biết các khẳng định sau, khẳng định nào đúng:",
    "options": [
      "Độ dài file “source” luôn bé hơn độ dài file “TARGET”.",
      "Độ dài file “source” bằng độ dài file “TARGET”.",
      "Độ dài file “source” nói chung lớn hơn độ dài file “TARGET”.",
      "Độ dài file “source” nói chung sẽ lớn hơn độ dài file “TARGET” 1 byte."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-147",
    "sourceOrdinal": 147,
    "sourceNumber": 143,
    "sourceOccurrence": 1,
    "sourcePage": 21,
    "sourceEndPage": 21,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Hàm nào dưới đây chỉ dùng để đọc 1 kí tự từ tệp:",
    "options": [
      "getch();",
      "fscanf();",
      "fgetc();",
      "scanf();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-148",
    "sourceOrdinal": 148,
    "sourceNumber": 144,
    "sourceOccurrence": 1,
    "sourcePage": 21,
    "sourceEndPage": 21,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Hàm nào dưới đây chỉ dùng để nhập dữ liệu từ tệp:",
    "options": [
      "getch();",
      "fscanf();",
      "getc();",
      "scanf();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-149",
    "sourceOrdinal": 149,
    "sourceNumber": 145,
    "sourceOccurrence": 1,
    "sourcePage": 21,
    "sourceEndPage": 21,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Hàm nào dưới đây chỉ dùng để ghi một kí tự vào tệp:",
    "options": [
      "putch();",
      "puts();",
      "fputs();",
      "fputc();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-150",
    "sourceOrdinal": 150,
    "sourceNumber": 146,
    "sourceOccurrence": 1,
    "sourcePage": 21,
    "sourceEndPage": 21,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Hàm nào dưới đây dùng để ghi 1 xâu kí tự vào tệp:",
    "options": [
      "putch();",
      "fputc();",
      "fputs();",
      "puts();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-151",
    "sourceOrdinal": 151,
    "sourceNumber": 147,
    "sourceOccurrence": 1,
    "sourcePage": 21,
    "sourceEndPage": 21,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Hàm nào dưới đây chỉ dùng để đọc 1 khối dữ liệu từ tệp:",
    "options": [
      "fgets();",
      "fputs();",
      "fwrite();",
      "fread();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-152",
    "sourceOrdinal": 152,
    "sourceNumber": 148,
    "sourceOccurrence": 1,
    "sourcePage": 21,
    "sourceEndPage": 22,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Hàm nào dưới đây chỉ dùng để ghi một khối dữ liệu vào file:",
    "options": [
      "fgets();",
      "fputs();",
      "fwrite();",
      "fread();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-153",
    "sourceOrdinal": 153,
    "sourceNumber": 149,
    "sourceOccurrence": 1,
    "sourcePage": 22,
    "sourceEndPage": 22,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Giả sử tệp DATA chứa 5 byte: “70, 26, 13, 10, 44”. Cho đoạn lệnh:\nFILE *f;\nchar ch;\nf=fopen(“DATA”,”r”);\nwhile(!feof(f)) { ch=fgetc(f); printf(“%c”,ch);};\nfclose(f);\nHãy cho biết kết quả của đoạn chương trình trên:",
    "options": [
      "“70,26,13,13,10,44”.",
      "“70,26,13,10,44”.",
      "“70,26,10,44”.",
      "Đoạn lệnh có lỗi."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-154",
    "sourceOrdinal": 154,
    "sourceNumber": 150,
    "sourceOccurrence": 1,
    "sourcePage": 22,
    "sourceEndPage": 22,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Cho tệp nhị phân DATA chứa dãy các cấu trúc liền nhau L struct T{…} x;và f là con trỏ tệp đến DATA.\nChọn câu đúng nhất trong các câu sau:",
    "options": [
      "Lệnh fseek(f,10,SEEK_END) định vị con trỏ tệp đến byte thứ 10 trong tệp.",
      "Đoạn lệnh fseek(f, 10, SEEK_END); định vị con trỏ tới cuối tệp.",
      "Giả sử tệp có n cấu trúc, lệnh fseek(f, n, SEEK_SET) sẽ đặt con trỏ tới cấu trúc cuối cùng của tệp.",
      "Giả sử tệp có n cấu trúc, lệnh fseek(f, n, SEEK_CUR); sẽ không làm thay đổi vị trí con trỏ của tệp."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-155",
    "sourceOrdinal": 155,
    "sourceNumber": 151,
    "sourceOccurrence": 1,
    "sourcePage": 22,
    "sourceEndPage": 22,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "f là con trỏ trỏ đến tệp nhị phân DATA chứa không quá 100 bản ghi( kiểu cấu trúc) liền nhau. Cho khai báo:\nstruct T {…};\nstruct T x[100];\nint i=0, n=0;\nĐoạn chương trình nào sau đây đọc toàn bộ các bảng ghi trong DATA vào x:",
    "options": [
      "fread(x+i++, sizeof(T), 1, f ); while (!feof(f)) fread(x+i++, sizeof(T), 1, f); fclose(f);",
      "fseek(f,0,SEEK_END); n=ftell(f)/sizeof(T); fseek(f,0,SEEK_SET); fread(x, sizeof(T), n, f); fclose(f);",
      "1 và 2 đúng.",
      "1 và 2 sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-156",
    "sourceOrdinal": 156,
    "sourceNumber": 152,
    "sourceOccurrence": 1,
    "sourcePage": 22,
    "sourceEndPage": 22,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Phát biểu nào sau đây là đúng khi nói về chế độ truyền:\n1- Trong chế độ nhị phân, các byte được sử lí khác với giá trị trên thiết bị ngoại vi và có sự thực hiện chuyển đổi.\n2- Trong chế độ nhị phân, các kí tự được tổ chức thành từng dòng, được kết thúc bằng kí tự xuống dòng và có sự\nchuyển đổi.\n3- Trong chế độ văn bản, các kí tự được tổ chức thành từng dòng, mỗi dòng kết thúc bằng kí tự xuống dòng, có sự\nchuyển đổi của một số kí tự theo yêu cầu của môi trường.\n4- Trong chế độ nhị phân, các byte được sử lí đúng như giá trị trên thiết bị ngoại vi và không có sự thực hiện chuyển\nđổi nào.",
    "options": [
      "1 và 2.",
      "1 và 3.",
      "2 và 3.",
      "2 và 4."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-157",
    "sourceOrdinal": 157,
    "sourceNumber": 153,
    "sourceOccurrence": 1,
    "sourcePage": 22,
    "sourceEndPage": 22,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Phát biểu nào sau là đúng khi nói về hàm fgets():",
    "options": [
      "Hàm đọc 1 kí tự từ tệp, nếu thành công hàm cho mã đọc được. Nếu gặp cuối tệp hoặc có lỗi, hàm cho kí tự EOF.",
      "Hàm đọc 1 dãy kí tự từ tệp để lưu vào vùng nhớ mới.",
      "Khi dùng hàm nếu gặp kí tự xuống dòng thì kí tự mã số 10 sẽ được thêm vào cuối xâu được đọc.",
      "Khi dùng hàm, nếu gặp kí tự xuống dòng, thì kí tự mã số 10 và 13 sẽ được thêm vào cuối xâu được đọc."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-158",
    "sourceOrdinal": 158,
    "sourceNumber": 154,
    "sourceOccurrence": 1,
    "sourcePage": 22,
    "sourceEndPage": 22,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Hàm nào dưới đây chỉ dùng để ghi 1 xâu kí tự vào tệp:",
    "options": [
      "putch();",
      "puts();",
      "fputc();",
      "fputs();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-159",
    "sourceOrdinal": 159,
    "sourceNumber": 155,
    "sourceOccurrence": 1,
    "sourcePage": 22,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Phát biểu đúng nhất về mẫu lệnh( f là con trỏ tệp):\nwhile ((ch=fgetc(f))!=EOF) …",
    "options": [
      "Chọn 1 phần tử và kiểm tra xem có phải là EOF hay không.",
      "Đọc các phần tử của tệp chừng nào kí tự đó chưa phải là kí tự xuống dòng.",
      "Ghi một phần tử và kiểm tra xem có phải là EOF hay không.",
      "Đọc các phần tử của tệp chừng nào kí tự đó chưa phải là kí tự kết thúc."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-160",
    "sourceOrdinal": 160,
    "sourceNumber": 156,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Phát biểu nào đúng khi nói về câu lệnh fflush(FILE *f):",
    "options": [
      "Hàm làm sạch vùng đệm của tệp f, nếu thành công cho giá trị số tệp đang mở, trái lại, trả về EOF.",
      "Hàm làm sạch giá trị vùng đệm của tệp f, nếu thành công hàm cho giá trị EOF, trái lại, hàm trả vể 0.",
      "Hàm làm sạch vùng đệm của tệp f, nếu thành công trả về 0, trái lại, trả về EOF.",
      "Hàm xóa bộ nhớ đệm của bàn phím."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-161",
    "sourceOrdinal": 161,
    "sourceNumber": 157,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Hàm nào dưới đây chỉ dùng để chuyển con trỏ về vị trí đầu tệp:",
    "options": [
      "fseek();",
      "rewind();",
      "ftell();",
      "seek();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-162",
    "sourceOrdinal": 162,
    "sourceNumber": 158,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Đấu hiệu nào là đúng khi sử dụng hàm fread();",
    "options": [
      "int fread( void *ptr, int size, FILE *f, int n);",
      "int fread( FILE *f, void *ptr, int size, int n);",
      "int fread( int size, void *ptr, int n, FILE *f);",
      "int fread( void *ptr, int size, int n, FILE *f);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-163",
    "sourceOrdinal": 163,
    "sourceNumber": 159,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Dấu hiệu nào là đúng khi sử dụng hàm fputs();",
    "options": [
      "int puts(const char *s, FILE *f);",
      "int puts( const char *s);",
      "int puts(FILE *f, const char *s);",
      "int puts(FILE *f);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-164",
    "sourceOrdinal": 164,
    "sourceNumber": 160,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Dấu hiệu nào là đúng khi sử dụng hàm fopen() để mở một file đã tồn tại đọc theo kiểu nhị phân:",
    "options": [
      "f=fopen(“du_lieu”,”r”);",
      "f=fopen(“du_lieu”,”w”);",
      "f=fopen(“du_lieu”,”at”);",
      "f=fopen(“du_lieu”,”rb”);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-165",
    "sourceOrdinal": 165,
    "sourceNumber": 161,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Dấu hiệu nào là đúng khi dùng hàm fopen() để mở file đã tồn tại, thêm theo kiểu văn bản:",
    "options": [
      "f=fopen(“du_lieu”,”r+t”);",
      "f=fopen(“du_lieu”,”r+b”);",
      "f=fopen(“du_lieu”,”a+t”);",
      "f=fopen(“du_lieu”,”a+b”);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-166",
    "sourceOrdinal": 166,
    "sourceNumber": 162,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Hàm nào trả lại kích thước của một tệp được mở:",
    "options": [
      "long filelength(int the_file);",
      "double filelength(int the_file);",
      "int filelength(int the_file);",
      "Không có đáp án nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-167",
    "sourceOrdinal": 167,
    "sourceNumber": 163,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Câu lệnh sau có ý nghĩa gì:\nFILE *fopen(tep1,”ab”);",
    "options": [
      "Mở tệp nhị phân để ghi.",
      "Mở tệp nhị phân đã có và ghi thêm dữ liệu nối tiếp vào tệp này.",
      "Mở tệp nhị phân để ghi mới.",
      "Mở tệp nhị phân để đọc."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-168",
    "sourceOrdinal": 168,
    "sourceNumber": 164,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Hàm nào có thể thay đổi kích thước của tệp đang mở:",
    "options": [
      "double chsize(int handle, long size);",
      "long chsize(int handle, long size);",
      "int chsize(int handle, long size);",
      "Tất cả các đáp án trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-169",
    "sourceOrdinal": 169,
    "sourceNumber": 165,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 23,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Trong chế độ văn bản, dấu hiệu kết thúc tệp là:",
    "options": [
      "EOF.",
      "NULL.",
      "\\n.",
      "Ctrl_Z."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-170",
    "sourceOrdinal": 170,
    "sourceNumber": 166,
    "sourceOccurrence": 1,
    "sourcePage": 23,
    "sourceEndPage": 24,
    "chapter": "FILES",
    "topic": "Tập tin & thao tác file",
    "topicDescription": "Tập tin văn bản/nhị phân, FILE*, fopen, fread, fwrite, fseek và các hàm liên quan.",
    "scope": "supplementary",
    "question": "Câu lệnh sau có ý nghĩa gì:\nFILE *fopen(tep1,”r+”);",
    "options": [
      "Mở tệp văn bản cho phép ghi.",
      "Mở tệp văn bản cho phép đọc.",
      "Mở tệp văn bản cho phép cả đọc cả ghi.",
      "Mở tệp văn bản đã tồn tại để đọc."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-171",
    "sourceOrdinal": 171,
    "sourceNumber": 167,
    "sourceOccurrence": 1,
    "sourcePage": 24,
    "sourceEndPage": 24,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Câu lệnh sau có ý nghĩa gì:\nint open(tep1, O_TRUNC);",
    "options": [
      "Mở tệp nhị phân để ghi.",
      "Xóa nội dung của tệp.",
      "Mở tệp văn bản để đọc và ghi.",
      "Tất cả các đáp án trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-172",
    "sourceOrdinal": 172,
    "sourceNumber": 168,
    "sourceOccurrence": 1,
    "sourcePage": 24,
    "sourceEndPage": 24,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Có thể truy cập thành phần của cấu trúc thông qua con trỏ như( với p là con trỏ cấu trúc, a là thành phần\ncấu trúc):",
    "options": [
      "(*p).a;",
      "*p->a;",
      "1 và 2 sai.",
      "1 và 2 đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-173",
    "sourceOrdinal": 173,
    "sourceNumber": 169,
    "sourceOccurrence": 1,
    "sourcePage": 24,
    "sourceEndPage": 24,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Cho khai báo:\nstruct T {int x; float y;} t, *p, a[10];\nCâu lệnh nào không hợp lệ:",
    "options": [
      "p=&t;",
      "p=&t.x;",
      "p=&a[5];",
      "p=&a;"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-174",
    "sourceOrdinal": 174,
    "sourceNumber": 170,
    "sourceOccurrence": 1,
    "sourcePage": 24,
    "sourceEndPage": 24,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Cho các khai báo sau:\nstruct ngay{ int ng, th, n;} vaotruong, ratruong;\ntypedef struct sinhvien{ char hoten; ngay ngaysinh;};\nHãy chọn câu đúng nhất:",
    "options": [
      "Không được phép gán: vaotruong = ratruong;",
      "“sinhvien” là tên cấu trúc, “vaotruong”, “ratruong” là tên biến cấu trúc.",
      "Có thể viết “vaotruong.ng”, “ratruong.th”, “sinhvien.vaotruong.n” để truy xuất đến các thành phần tương ứng.",
      "1, 2, 3 đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-175",
    "sourceOrdinal": 175,
    "sourceNumber": 171,
    "sourceOccurrence": 1,
    "sourcePage": 24,
    "sourceEndPage": 24,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Trong các khởi tạo giá trị cho các cấu trúc sau, hãy chọn câu đúng:\nstruct S1{ int ngay, thang, nam;}; S1=(2, 1, 3);\nstruct S2{ char hoten[10]; struct S1 ngaysinh;}; S2={“Ly Ly”, {4, 5, 6}};",
    "options": [
      "S1 đúng.",
      "S2 đúng.",
      "Cả S1, S2 đều đúng.",
      "Cả S1, S2 đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-176",
    "sourceOrdinal": 176,
    "sourceNumber": 172,
    "sourceOccurrence": 1,
    "sourcePage": 24,
    "sourceEndPage": 24,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Đối với kiểu có cấu trúc, cách gán nào sau đây là không được phép:",
    "options": [
      "Gán biến cho nhau.",
      "Gán hai phần tử mảng( kiểu cấu trúc) cho nhau.",
      "Gán một phần tử mảng( kiểu cấu trúc) cho một biến hoặc ngược lại.",
      "Gán hai mảng có cấu trúc có cùng số phần tử cho nhau."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-177",
    "sourceOrdinal": 177,
    "sourceNumber": 173,
    "sourceOccurrence": 1,
    "sourcePage": 24,
    "sourceEndPage": 24,
    "chapter": "ARRAYS",
    "topic": "Mảng",
    "topicDescription": "Mảng một chiều, hai chiều, truy cập, duyệt và truyền mảng vào hàm.",
    "scope": "core",
    "question": "Cho đoạn chương trình sau:\nstruct { int to; float soluong;} x[10];\nfor (int i=0; i<10; i++) scanf(“%d%f”,&x[i].to,&x[i].soluong);\nChọn câu đúng nhất trong các câu sau:",
    "options": [
      "Đoạn chương trình trên có lỗi cú pháp.",
      "Không được phép sử dụng toán tử lấy địa chỉ đối với các thành phần “to” và “soluong”.",
      "Lây địa chỉ thành phần “soluong” dẫn đến chương trình hoạt động không đúng đắn.",
      "Cả 3 ý trên đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-178",
    "sourceOrdinal": 178,
    "sourceNumber": 174,
    "sourceOccurrence": 1,
    "sourcePage": 24,
    "sourceEndPage": 25,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Để tạo danh sách liên kết, theo bạn sinh viên nào dưới đây là khai báo đúng cấu trúc tự trỏ sẽ được dùng:\n1- Sinh viên 1:\nstruct SV{char ht[25]; int tuoi; struct Sv *tiep;};\n2- Sinh viên 2:\ntypedef\nstruct SV node;\nstruct SV{char ht[25]; int tuoi; node *tiep;};\n3- Sinh viên 3:\ntypedef\nstruct SV{char ht[25]; int tuoi; struct SV *tiep;} node;",
    "options": [
      "1.",
      "2.",
      "2 và 3.",
      "1,2 và 3."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-179",
    "sourceOrdinal": 179,
    "sourceNumber": 175,
    "sourceOccurrence": 1,
    "sourcePage": 25,
    "sourceEndPage": 25,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Để dùng danh sách liên kết, xét hai khai báo sau(cần 1KB để lưu dữ thông tin về một sinh viên):\n1- Khai báo 1: struct SV{ thongtin; struct SV *tiep;};\n2- Khai báo 2: struct SV {thongtin}; struct DS{struct SV* sv; struct DS* tiep;};\n(Với “thongtin” là một thành phần dữ liệu của cấu trúc); Chọn câu đúng nhất trong các câu sau:",
    "options": [
      "Khai báo 1 tốn nhiều bộ nhớ hơn khai báo 2.",
      "Khai báo 2 sẽ giúp chương trình chạy nhanh hơn khi đổi vị trí 2 sinh viên.",
      "Khai báo 1 sẽ giúp tiết kiệm câu lệnh hơn khi viết hàm đổi vị trí 2 sinh viên.",
      "Khai báo 2 sẽ giúp chương trình chạy nhanh hơn khi duyệt danh sách. Khai báo 1 Khai báo 2 *tiep (2B) Thongtin (1KB) SV *tiep(2B) *Thongtin(2B) Thongtin (1KB) DS 2B + 1KB (2B + 1KB) + 2B (…->SV1->SV2->…->SV3->SV4->…); Đổi SV2 cho SV4:\n{ P=SV1->tiep; SV1->tiep = SV3->tiep; SV3->tiep = P; /*-------------------------------------*/ P=P->tiep; SV3->tiep->tiep = SV1->tiep->tiep; SV1->tiep-tiep = P; }; (…->SV1->SV2->…->SV3->SV4->…); Đổi SV2 cho SV4: Cách 1: tương tự khai báo 1; Cách 2:\n{ P = SV2->thongtin; SV2->thongtin = SV4->thongtin; SV4->thongtin = P; };\n{ While(P != NULL)\n{visit(P->thongtin); P = P->tiep;}; };"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-180",
    "sourceOrdinal": 180,
    "sourceNumber": 176,
    "sourceOccurrence": 1,
    "sourcePage": 25,
    "sourceEndPage": 25,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Cho đoạn chương trình:\nchar S[] = “Helen”;\nchar *p = S;\nchar c = *(p+3);\nGiá trị của c sẽ là:",
    "options": [
      "‘H’.",
      "‘e’.",
      "‘l’.",
      "‘n’."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-181",
    "sourceOrdinal": 181,
    "sourceNumber": 177,
    "sourceOccurrence": 1,
    "sourcePage": 25,
    "sourceEndPage": 26,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Chọn câu đúng:",
    "options": [
      "“struct” là một kiểu dữ liệu do người dùng định nghĩa bao gồm nhiều thành phần có kiểu khác nhau.",
      "“struct” là sự kết hợp của nhiều thành phần có thể có thể có kiểu khác nhau.",
      "Cả 2 ý đểu đúng.",
      "Cả hai ý đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-182",
    "sourceOrdinal": 182,
    "sourceNumber": 178,
    "sourceOccurrence": 1,
    "sourcePage": 26,
    "sourceEndPage": 26,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Toán tử nào sau đây sẽ truy xuất 1 thành phần của con trỏ cấu trúc:",
    "options": [
      "“.”(Toán tử chấm).",
      "“->”(Toán tử mũi tên).",
      "Cả hai đều đúng.",
      "Cả hai đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-183",
    "sourceOrdinal": 183,
    "sourceNumber": 179,
    "sourceOccurrence": 1,
    "sourcePage": 26,
    "sourceEndPage": 26,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Xem đoạn code sau:\ntypedef struct ST{ int d1,d2,d3;};\nST v= {5, 6, 7};\nST* p=&v;\np.d1++;\nGiá trị của biến v là:",
    "options": [
      "{6, 6, 7};",
      "{5, 6, 7};",
      "Nhóm trị khác.",
      "Đoạn code gây lỗi. ((*p).d1++;)/"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-184",
    "sourceOrdinal": 184,
    "sourceNumber": 180,
    "sourceOccurrence": 1,
    "sourcePage": 26,
    "sourceEndPage": 26,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Xem đoạn code sau:\ntypedef struct STUDENT{ int d1, d2, d3;};\nSTUDENT v= {2, 3, 4};\nv.d1++;\nGiá trị trung bình của các trường trong biến v là gì:",
    "options": [
      "3.0",
      "4.0",
      "Giá trị khác.",
      "Có lỗi trong đoạn code."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-185",
    "sourceOrdinal": 185,
    "sourceNumber": 181,
    "sourceOccurrence": 1,
    "sourcePage": 26,
    "sourceEndPage": 26,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Hãy khai báo một cấu trúc mô tả sinh viên, thông tin về mỗi sinh viên bao gồm: tên, điểm 3 môn học. Khai\nbáo nào sau đây là đúng:",
    "options": [
      "structure STUDENT {char Name[]; int s1,s2,s3;};",
      "struct STUDENT {char Name[]; int s1, s2, s3;};",
      "typedef struct STUDENT {char Name[]; float s1,s2,s3;};",
      "typedef STUDENT { char Name[]; int s1, s2,s3;};"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-186",
    "sourceOrdinal": 186,
    "sourceNumber": 182,
    "sourceOccurrence": 1,
    "sourcePage": 26,
    "sourceEndPage": 26,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Biến con trỏ có thể chứa:",
    "options": [
      "Địa chỉ vùng nhớ của một biến khác.",
      "Giá trị của một biến khác.",
      "Cả a và b đều đúng.",
      "Cả a và b đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-187",
    "sourceOrdinal": 187,
    "sourceNumber": 183,
    "sourceOccurrence": 1,
    "sourcePage": 26,
    "sourceEndPage": 27,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Kết quả của chương trình sau là gì:\n#include <stdio.h>\nvoid main()\n{\nstruct diem;\n{\nfloat k;\nfloat a;\nfloat l;\n};\nstruct diem m;\nm.k = 8;\nm.a = 6.5;\nm.l = 6;\nprintf(“%0.1f%0.1f%0.1f”, m.k, m.a, m.l);\n};",
    "options": [
      "“8.06.56.0”.",
      "“86.56”.",
      "“8.0000006.5000006.000000”.",
      "“86.5000006”."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-188",
    "sourceOrdinal": 188,
    "sourceNumber": 184,
    "sourceOccurrence": 1,
    "sourcePage": 27,
    "sourceEndPage": 27,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Kiểu dữ liệu nào có thể chứa nhiều thành phần dữ liệu có thể có kiểu dữ liệu khác nhau thành một nhóm duy\nnhất:",
    "options": [
      "Mảng.",
      "Con trỏ.",
      "Tập tin.",
      "Cấu trúc(struct)."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-189",
    "sourceOrdinal": 189,
    "sourceNumber": 185,
    "sourceOccurrence": 1,
    "sourcePage": 27,
    "sourceEndPage": 27,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Chọn kết quả hợp lí cho chương trình sau:\nvoid main()\n{\nstruct sv\n{\nfloat d;\nchar ht[10];\n};\nstruct sv m, *p;\np=&m;\nprintf(“%p”,&m);\nprintf(“%p”,p);\n};",
    "options": [
      "“FFE6FFE6”.",
      "“FFE6FFE7”.",
      "“FFE66EFF”.",
      "Kết quả khác. (“FFE4FFE4”)/"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-190",
    "sourceOrdinal": 190,
    "sourceNumber": 186,
    "sourceOccurrence": 1,
    "sourcePage": 27,
    "sourceEndPage": 27,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Chọn kết quả đúng cho chương trình sau:\n#include <stdio.h>\nvoid main()\n{\nclrscr();\nstruct sv\n{\nfloat d;\nchar ht[10];\n};\nstruct sv m, *p;\np=&m;\n(*p).d=p->d=10;\nstrcpy(m.ht,”NguyenVanTuan”);\nprintf(“%0.1f”,m.d);\nprintf(“%s”,m.ht);\n};",
    "options": [
      "“10.000000NguyenVanTuan”.",
      "“10.0NguyenVanTuan”.",
      "Kết quả khác. (“NguyenVanTuan”)// ht[10]. – Kết quả trên máy.",
      "Chương trình bị lỗi."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-191",
    "sourceOrdinal": 191,
    "sourceNumber": 187,
    "sourceOccurrence": 1,
    "sourcePage": 27,
    "sourceEndPage": 28,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Chọn kết quả đúng cho chương trình sau:\n#include <stdio.h>\n#include <string.h>\nvoid main()\n{\nstruct S1\n{\nfloat d;\nfloat d1;\nfloat d2;\n};\nstruct S1 m={12, 1};\nprintf(“%0.1f%0.1f%0.1f”,m.d, m.d1, m.d2);\n};",
    "options": [
      "“12.01.00.0”.",
      "“12.0000001.0000000.000000”.",
      "Kết quả khác.",
      "Chương trình bị lỗi."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-192",
    "sourceOrdinal": 192,
    "sourceNumber": 188,
    "sourceOccurrence": 1,
    "sourcePage": 28,
    "sourceEndPage": 28,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Chương trình sau cho kết quả là gì:\n#include <stdio.h>\nvoid main()\n{\nint *px, *py;\nint a[]={1,2,3,4,5,6};\npx=a;\npy=&a[5];\nprintf(“%d”,++px-py);\n};",
    "options": [
      "-4.",
      "2.",
      "5.",
      "Không có kết quả đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-193",
    "sourceOrdinal": 193,
    "sourceNumber": 189,
    "sourceOccurrence": 1,
    "sourcePage": 28,
    "sourceEndPage": 28,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Có bao nhiêu cách khai báo biến cấu trúc:",
    "options": [
      "1.",
      "2. (Có đặt tên cấu trúc và không đặt tên cấu trúc)/",
      "3.",
      "4."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-194",
    "sourceOrdinal": 194,
    "sourceNumber": 190,
    "sourceOccurrence": 1,
    "sourcePage": 28,
    "sourceEndPage": 28,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Khi sử dụng từ khóa typedef trước định nghĩa cấu trúc thì:",
    "options": [
      "Khai báo biến cho cấu trúc đó ta không cần sử dụng từ khóa “struct” nữa.",
      "Khai báo 1 biến cho loại cấu trúc đó ta cần sử dụng từ khóa “struct”.",
      "Không thể khai báo thêm biến cấu trúc nào nữa."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": "- Lưu ý: Test trên Turbo C++ 3.0 không thấy có sự khác biệt. Tài liệu nguồn có 3 phương án cho câu này (không phải 4); website giữ nguyên số lượng đọc được.",
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-195",
    "sourceOrdinal": 195,
    "sourceNumber": 191,
    "sourceOccurrence": 1,
    "sourcePage": 28,
    "sourceEndPage": 28,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Cho khai báo sau:\nstruct Date\n{\nunsigned int ngay:5;\nunsigned int thang;\nunsigned int nam: 11;\n} sn1;\nSố lượng bít sử dụng trong biến cấu trúc trên là bao nhiêu:",
    "options": [
      "16.",
      "20.",
      "32.",
      "48."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-196",
    "sourceOrdinal": 196,
    "sourceNumber": 192,
    "sourceOccurrence": 1,
    "sourcePage": 28,
    "sourceEndPage": 28,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Chọn đáp án đúng khi sử dụng trường kiểu bit:",
    "options": [
      "Độ dài các trường không vượt quá 16 bít.",
      "Áp dụng được cho các trường có kiểu số nguyên và số thực.",
      "Cho phép lấy địa chỉ trường kiểu nhóm bít.",
      "Xây dựng được các mảng kiểu nhóm bít."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-197",
    "sourceOrdinal": 197,
    "sourceNumber": 193,
    "sourceOccurrence": 1,
    "sourcePage": 28,
    "sourceEndPage": 28,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Đâu là định nghĩa đúng về cấu trúc tự trỏ:",
    "options": [
      "Là một cấu trúc có một trường là con trỏ chứa địa chỉ của một biến cấu trúc.",
      "Là dạng cấu trúc có một trường là con trỏ chứa địa chỉ của một biến cấu trúc có dạng dữ liệu giống nó.",
      "Là dạng cấu trúc có một trường có kiểu dữ liệu giống nó.",
      "Tất cả các ý trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-198",
    "sourceOrdinal": 198,
    "sourceNumber": 194,
    "sourceOccurrence": 1,
    "sourcePage": 28,
    "sourceEndPage": 29,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Trong các khai báo sau, khai báo nào không đúng:",
    "options": [
      "struct Date{int ngay, thang, nam;};",
      "struct { int ngay, thang, nam;} D1,D2;",
      "typedef struct { int ngay, thang, nam;} Date;",
      "struct Date\n{ long int ngay:7; long int thang:6; long int nam:5; };"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-199",
    "sourceOrdinal": 199,
    "sourceNumber": 195,
    "sourceOccurrence": 1,
    "sourcePage": 29,
    "sourceEndPage": 29,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Đâu là phát biểu dúng về danh sach moc nối:",
    "options": [
      "Độ dài danh sách không thể thay đổi.",
      "Các phần tử của nó được lưu trữ rải rác trong bộ nhớ RAM. (?).",
      "Để cài đặt danh sách móc nối phải sử dụng đến cấu trúc tự trỏ.",
      "Chỉ có thể xóa được phần tử đầu tiên của danh sách."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "visual-marked-with-note",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": "Phương án B được gạch chân/in nghiêng trong PDF và đi kèm ký hiệu “(?)”; giữ dấu nguồn nhưng nên xác nhận lại với giảng viên.",
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-200",
    "sourceOrdinal": 200,
    "sourceNumber": 196,
    "sourceOccurrence": 1,
    "sourcePage": 29,
    "sourceEndPage": 29,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Phát biểu nào không đúng về onion:",
    "options": [
      "Tất cả các trường chỉ dùng chung một vùng nhớ, và kích thước union bằng kích thước trường lớn nhất.",
      "Các trường nằm rải rác trong bộ nhớ RAM và kích thước của các trường bằng tổng kích thước các trường.",
      "Có thể khai báo các biến trong union có nhiều kiểu khác nhau.",
      "Tại một thời điểm ta không thể chứa dữ liệu tại tất cả các thành phần của một biến union được."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-201",
    "sourceOrdinal": 201,
    "sourceNumber": 197,
    "sourceOccurrence": 1,
    "sourcePage": 29,
    "sourceEndPage": 29,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Cho đoạn chương trình:\nstruct ng\n{\nunsigned ngay;\nunsigned thang;\nunsigned nam;\n};\nstruct diachi\n{\nint sonha;\nchar tenpho[20];\n};\nunion u\n{\nstruct ng date;\nstruct diachi address;\n} diachi_ngaysinh;\nKích thước của biến u là bao nhiêu byte:",
    "options": [
      "20.",
      "22.",
      "28.",
      "Đáp án khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-202",
    "sourceOrdinal": 202,
    "sourceNumber": 198,
    "sourceOccurrence": 1,
    "sourcePage": 29,
    "sourceEndPage": 29,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Cho một danh sách móc nối với các phần tử trong danh sách có kiểu S1 được định nghĩa như sau:\nstruct S1{ int info; struct S1 * next;} *head;\nBiết con trỏ “head” lưu địa chỉ của phần tử đầu tiên trong danh sách. Cho biết mục đích của câu lệnh sau:\n{ head->next->next->info=111;};",
    "options": [
      "Câu lệnh bị lỗi.",
      "Giá trị “info” trong phần tử thứ 3 đã bị thay đổi.",
      "Giá trị “info” trong phần tử thứ 2 đã bị thay đổi.",
      "Giá trị “info” trong phần tử bất kì đã bị thay đổi."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-203",
    "sourceOrdinal": 203,
    "sourceNumber": 199,
    "sourceOccurrence": 1,
    "sourcePage": 29,
    "sourceEndPage": 30,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Cho một danh sách móc nối với các phần tử trong danh sách có kiểu S1 được định nghĩa như sau:\nstruct S1{ int info; struct S1 * next;} *head;\nBiết con trỏ “head” lưu địa chỉ của phần tử đầu tiên trong danh sách. Cho biết mục đích của câu lệnh sau:\n{(head->next)=(head->next)->next;};",
    "options": [
      "Loại bỏ phần tử thứ nhất ra khỏi danh sách.",
      "Loại bỏ phần tử thứ 2 ra khỏi danh sách.",
      "Loại bỏ phần tử thứ 3 ra khỏi danh sách.",
      "Câu lệnh bị lỗi."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-204",
    "sourceOrdinal": 204,
    "sourceNumber": 200,
    "sourceOccurrence": 1,
    "sourcePage": 30,
    "sourceEndPage": 30,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Một danh sách trong đó tất cả các thao tác chèn thực hiện tại một đầu, thao tác xóa được thực hiện tại đầu\nkia của danh sách gọi là:",
    "options": [
      "Stack.",
      "Queue;",
      "Cây nhị phân.",
      "Cả 3 đáp án trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-205",
    "sourceOrdinal": 205,
    "sourceNumber": 201,
    "sourceOccurrence": 1,
    "sourcePage": 30,
    "sourceEndPage": 30,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Đâu là phát biểu đúng về danh sách móc nối:",
    "options": [
      "Chỉ có thể thêm phần tử mới vào đầu danh sách.",
      "Không thể thêm phần tử mới vào cuối danh sách.",
      "Có thể thêm phần tử mới vào vị trí bất kì trong danh sách.",
      "Không câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-206",
    "sourceOrdinal": 206,
    "sourceNumber": 202,
    "sourceOccurrence": 1,
    "sourcePage": 30,
    "sourceEndPage": 30,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Đâu là phát biểu đúng về danh sach:",
    "options": [
      "Chỉ có thể xóa phần tử đầu tiên trong danh sách.",
      "Chỉ có thể xóa phần tử cuối cùng trong danh sách.",
      "Có thể xóa một phần tử tại vị trí bất kì trong danh sách.",
      "Tất cả đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-207",
    "sourceOrdinal": 207,
    "sourceNumber": 203,
    "sourceOccurrence": 1,
    "sourcePage": 30,
    "sourceEndPage": 30,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Hàm dùng để cấp phát bộ nhớ động cho kiểu nhớ động do lập trình viên tự định nghĩa như (union, struct):",
    "options": [
      "calloc();",
      "malloc();",
      "realloc();",
      "Cả 3 đáp án trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-208",
    "sourceOrdinal": 208,
    "sourceNumber": 204,
    "sourceOccurrence": 1,
    "sourcePage": 30,
    "sourceEndPage": 30,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Cho một danh sách móc nối với các phần tử trong danh sách có kiểu S1 được định nghĩa như sau:\nstruct S1{int info; struct S1 *next;} *head;\nBiết con trỏ “*head” lưu địa chỉ của phần tử đầu tiên trong danh sách. Nhóm câu lệnh nào sau đây thêm một phần tử\nvào đầu danh sách:",
    "options": [
      "p->next=head; head=p;",
      "p->next=head; head->p; head=p->next;",
      "head->next=p; p=head;",
      "Không có câu nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-209",
    "sourceOrdinal": 209,
    "sourceNumber": 205,
    "sourceOccurrence": 1,
    "sourcePage": 30,
    "sourceEndPage": 30,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Cho một danh sách móc nối với các phần tử trong danh sách có kiểu S1 được định nghĩa như sau:\nstruct S1{int info; struct S1 *next;} *head;\nBiết con trỏ “*head” lưu địa chỉ của phần tử đầu tiên trong danh sách. Nhóm câu lệnh nào sau đây xóa phần tử đầu\ntiên ra khỏi danh sách:",
    "options": [
      "head->next=head;",
      "head=head->next;",
      "head=head->next->next;",
      "2,3."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-210",
    "sourceOrdinal": 210,
    "sourceNumber": 206,
    "sourceOccurrence": 1,
    "sourcePage": 30,
    "sourceEndPage": 30,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Đâu là phát biểu sai khi nói về danh sách liên kết:",
    "options": [
      "Mỗi phần tử trong danh sách liên kết phải có ít nhất một trường dùng để lưu địa chỉ.",
      "Sử dụng danh sách liên kết thường tiết kiệm bộ nhớ hơn dùng mảng.",
      "Sử dụng danh sách liên kết thường tốn bộ nhớ hơn dùng mảng.",
      "Tất cả các đáp án đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-211",
    "sourceOrdinal": 211,
    "sourceNumber": 207,
    "sourceOccurrence": 1,
    "sourcePage": 30,
    "sourceEndPage": 30,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Câu nào không nói đến ưu điểm của việc sử dụng cấu trúc:",
    "options": [
      "Bạn có thể xử lí một cách hỗn hợp các kiểu dữ liệu trong một đơn vị.",
      "Bạn có thể lưu dữ xâu kí tự có đọ dài khác nhau vào trong một biến cấu trúc.",
      "Dữ liệu có thể lưu trữ trong một module và dưới dạng phân cấp.",
      "Cần ít nhất một bộ nhớ cho cùng dữ liệu."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-212",
    "sourceOrdinal": 212,
    "sourceNumber": 208,
    "sourceOccurrence": 1,
    "sourcePage": 30,
    "sourceEndPage": 31,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Làm thế nào có thể biểu diễn phần tử “hoten” của SV1:\nstruct SV\n{\nchar hoten[20];\n} SV1, *p;\np=&SV1;",
    "options": [
      "SV1.hoten;",
      "p->hoten;",
      "&hoten;",
      "1 và 2."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-213",
    "sourceOrdinal": 213,
    "sourceNumber": 209,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 31,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Đâu là phát biểu sai:",
    "options": [
      "Có thể truyền tham số là một biến struct cho hàm.",
      "Có thể truyền tham số là một biến con trỏ cho hàm.",
      "Có thể truyền tham số là một biến con trỏ struct cho hàm.",
      "Không thể truyền tham số là phần tử của struct cho hàm."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-214",
    "sourceOrdinal": 214,
    "sourceNumber": 210,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 31,
    "chapter": "STRUCTS",
    "topic": "struct & union",
    "topicDescription": "Cấu trúc, hợp, typedef, trường bit và truy cập thành viên.",
    "scope": "core",
    "question": "Cho mảng A gồm các phần tử kiểu struct, phát biểu nào là đúng khi truy cập đến các trường của các phần\ntử:",
    "options": [
      "A[chỉ số].tên_trường;",
      "A.tên_trường;",
      "&A.tên_trường;",
      "&A[chỉ số].tên_trường;"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-215",
    "sourceOrdinal": 215,
    "sourceNumber": 211,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 31,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Không gian nhớ dùng để lưu trữ các node của danh sách liên kết kép:",
    "options": [
      "Lưu trữ rởi rác trong bộ nhớ.",
      "Luôn lưu trữ liên tục trong bộ nhớ.",
      "Lưu trữ theo kiểu phân trang.",
      "Lưu trữ theo kiểu phân đoạn."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-216",
    "sourceOrdinal": 216,
    "sourceNumber": 212,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 31,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Khi thực hiện việc thêm một node x vào cây nhị phân tìm kiếm ta chỉ cần:",
    "options": [
      "Tìm vị trí thích hợp cho nhánh cây con bên phải.",
      "Tìm vị trí thích hợp cho x trên toàn bộ cây.",
      "Tìm vị trí thích hợp cho nhánh cây con ở bên trái.",
      "Không ý nào đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-217",
    "sourceOrdinal": 217,
    "sourceNumber": 213,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 31,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Dấu hiệu nào dưới đây cho biết node p của một danh sách liên kết đơn là node cuối cùng bên phải:",
    "options": [
      "(p->info!=NULL);",
      "(p->info==NULL);",
      "(p->next!=NULL);",
      "(p->next==NULL);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-218",
    "sourceOrdinal": 218,
    "sourceNumber": 214,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 31,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Khi loại bỏ node x ở cây nhị phân tìm kiếm ta chỉ cần kiểm tra xem:",
    "options": [
      "x có phải là node lá trái của cây nhị phân tìm kiếm hay không.",
      "x có phải là node lá phải của cây nhị phân tìm kiếm hay không.",
      "Sự tồn tại của x trên cây.",
      "Cả 3 phương án a, b, c đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-219",
    "sourceOrdinal": 219,
    "sourceNumber": 215,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 31,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Cơ chế nào dưới đây được cài đặt cho hàng đợi:",
    "options": [
      "FIFO.",
      "Round Robin.",
      "Tuần tự.",
      "FILO."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-220",
    "sourceOrdinal": 220,
    "sourceNumber": 216,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 31,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Dấu hiệu nào dưới đây cho biết danh sách liên kết đơn rỗng:",
    "options": [
      "(p->right==NULL);",
      "(p->info==NULL);",
      "(p==NULL);",
      "(p->next==NULL);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-221",
    "sourceOrdinal": 221,
    "sourceNumber": 217,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 31,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Dấu hiệu nào cho biết node phải của p có cây con bên phải:",
    "options": [
      "(p->right!=NULL);",
      "(p->left!=NULL);",
      "(p->right!=NULL)&&(p->right->right==NULL);",
      "(p->right!=NULL)&&(p->right->right!=NULL);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-222",
    "sourceOrdinal": 222,
    "sourceNumber": 218,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 31,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Cơ chế nào dưới đây được cài đặt cho Stack:",
    "options": [
      "FILO.",
      "Tuần tự.",
      "Round Robin.",
      "FIFO."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-223",
    "sourceOrdinal": 223,
    "sourceNumber": 219,
    "sourceOccurrence": 1,
    "sourcePage": 31,
    "sourceEndPage": 32,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Một cây nhị phân được gọi là đúng nếu:",
    "options": [
      "node gốc và tất cả các node trung gian đều có 2 node con.",
      "Giá trị khóa của node gốc bao giờ cũng lớn hơn giá trị các khóa của nhánh cây con bên phải.",
      "Giá trị khóa của node gốc bao giờ cũng lớn hơn giá trị các khóa của nhánh cây con bên trái.",
      "Node gốc và các node trung gian đều có 2 node con và các node lá đều có mức giống nhau."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-224",
    "sourceOrdinal": 224,
    "sourceNumber": 220,
    "sourceOccurrence": 1,
    "sourcePage": 32,
    "sourceEndPage": 32,
    "chapter": "DATA_STRUCTURES",
    "topic": "Cấu trúc dữ liệu mở rộng",
    "topicDescription": "Cấp phát động, danh sách liên kết, stack, queue và cây nhị phân.",
    "scope": "supplementary",
    "question": "Khi thực hiện phép thêm một node lá x vào bên phải node p của cây nhị phân thông thường, ta cần:",
    "options": [
      "Kiểm tra sự tồn tại của p và các lá bên phải p;",
      "Kiểm tra sự tồn tại của node lá bên phải p.",
      "Kiểm tra sự tồn tại của node p.",
      "Không cần thực hiện cả 3 điểu kiện nêu trong câu hỏi."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-225",
    "sourceOrdinal": 225,
    "sourceNumber": 221,
    "sourceOccurrence": 1,
    "sourcePage": 32,
    "sourceEndPage": 32,
    "chapter": "POINTERS",
    "topic": "Con trỏ",
    "topicDescription": "Địa chỉ, phép tham chiếu/giải tham chiếu, số học con trỏ và con trỏ mảng.",
    "scope": "core",
    "question": "Cho đoạn chương trình sau:\nint a, *p, *q;\nfloat *t;\na=5; p=&a;\np=q;\nt=p;\nprintf(“%d%f”,a,t);\nKết quả:",
    "options": [
      "5-12.",
      "5.",
      "Chương trình lỗi. (Can’t convert int* to float*)/",
      "Kết quả khác."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-226",
    "sourceOrdinal": 226,
    "sourceNumber": 222,
    "sourceOccurrence": 1,
    "sourcePage": 32,
    "sourceEndPage": 32,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Số màu có thể biểu diễn trong chế độ đồ họa do yếu tố nào quy định:",
    "options": [
      "Số bít tương ứng với 1 pixel.",
      "Độ phân giải màn hình.",
      "Do kích thước màn hình.",
      "Không phải 3 yếu tố trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-227",
    "sourceOrdinal": 227,
    "sourceNumber": 223,
    "sourceOccurrence": 1,
    "sourcePage": 32,
    "sourceEndPage": 32,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Trong chế độ 256 màu, số bít cho mỗi pixel là:",
    "options": [
      "5.",
      "6.",
      "7.",
      "8."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-228",
    "sourceOrdinal": 228,
    "sourceNumber": 224,
    "sourceOccurrence": 1,
    "sourcePage": 32,
    "sourceEndPage": 32,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Các file tối thiểu cần cho việc vẽ đồ họa:",
    "options": [
      "GRAPH.H, *.BGI, *.CHR.",
      "GRAPH.H, *.TXT, *.DOC.",
      "*.BGI, *.TXT, *.DOC.",
      "*.CHR, *.TXT, *.DOC."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-229",
    "sourceOrdinal": 229,
    "sourceNumber": 225,
    "sourceOccurrence": 1,
    "sourcePage": 32,
    "sourceEndPage": 32,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Một chương trình đồ họa gồm bao nhiêu đoạn:",
    "options": [
      "2.",
      "3. (Khởi tạo, detect, link)/",
      "4.",
      "5."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-230",
    "sourceOrdinal": 230,
    "sourceNumber": 226,
    "sourceOccurrence": 1,
    "sourcePage": 32,
    "sourceEndPage": 32,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Trong chế độ graphic, gốc tọa độ là:",
    "options": [
      "Góc trên bên trái.",
      "Góc trên bên phải.",
      "Góc dưới bên trái.",
      "Góc dưới bên phải."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-231",
    "sourceOrdinal": 231,
    "sourceNumber": 227,
    "sourceOccurrence": 1,
    "sourcePage": 32,
    "sourceEndPage": 32,
    "chapter": "BASICS",
    "topic": "Nền tảng ngôn ngữ C",
    "topicDescription": "Lịch sử, cấu trúc chương trình, biến, kiểu dữ liệu, phạm vi và bộ nhớ cơ bản.",
    "scope": "core",
    "question": "Ba màu cơ bản trong máy tính là:",
    "options": [
      "RED, GREEN, BLUE.",
      "RED, YELLOW, BLUE.",
      "BLUE, YELLOW, BLUE.",
      "GREEN, RED, PING."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-232",
    "sourceOrdinal": 232,
    "sourceNumber": 228,
    "sourceOccurrence": 1,
    "sourcePage": 32,
    "sourceEndPage": 32,
    "chapter": "FUNCTIONS",
    "topic": "Hàm & đệ quy",
    "topicDescription": "Khai báo, nguyên mẫu, tham số, giá trị trả về, tham trị và đệ quy.",
    "scope": "core",
    "question": "Hàm getpixel(int x, int y) dùng để  làm gì:",
    "options": [
      "Vẽ một điểm tại tọa độ (x,y);",
      "Lấy giá trị màu của điểm tại tọa độ (x,y);",
      "Vẽ một điểm tại vị trí con trỏ.",
      "Cả 3 phương án đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-233",
    "sourceOrdinal": 233,
    "sourceNumber": 229,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 33,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Sau khi hàm setwiewport(int x1, int y1, int x2, int y2, int clip); được thực hiện thì tọa độ (0,0) của tất cả các\nhàm vẽ sẽ là:",
    "options": [
      "Góc trên phải của màn hình.",
      "Góc trên phải của viewport.",
      "Góc trên trái của màn hình.",
      "Góc trên trái của viewport."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-234",
    "sourceOrdinal": 234,
    "sourceNumber": 230,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 33,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Trong chế độ đồ họa, hàm nào thường được dùng để hiện nội dung xâu:",
    "options": [
      "printf();",
      "outtext(char far * textstring);",
      "outtextxy(int x, int y, char far *textstring);",
      "putchar();"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-235",
    "sourceOrdinal": 235,
    "sourceNumber": 231,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 33,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Trong bước khởi tạo đồ họa ta cần:",
    "options": [
      "Xác định vi mạch.",
      "Chọn chế độ đồ họa.",
      "Cả 2 phương án trên đều sai.",
      "Cả 2 phương án trên đều đúng."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-236",
    "sourceOrdinal": 236,
    "sourceNumber": 232,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 33,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Khẳng định nào dưới đây là sai:",
    "options": [
      "Hàm moveto(int x, int y) di chuyển vị trí hiện tại của màn hình đồ họa tới điểm có tọa độ (x,y);",
      "lineto(int x, int y) là hàm vẽ đường thẳng từ vị trí con trỏ đồ họa hiện tại tới điểm có tọa độ (x,y).",
      "linerel(int x, int y) vẽ đường thẳng tử gốc tọa độ tới điểm có tọa độ (x,y);",
      "line(int x1, int y1, int x2, int y2) vẽ đường thẳng nối liền 2 điểm có tọa độ (x1,y1) và (x2,y2);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-237",
    "sourceOrdinal": 237,
    "sourceNumber": 233,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 33,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Hàm putpixel(int x, int y) dùng để làm gì:",
    "options": [
      "Vẽ một điểm tại tọa độ (x,y);",
      "Lấy màu của điểm có tọa độ (x,y);",
      "Vẽ một điểm tại vị trí con trỏ.",
      "Cả 3 phương án trên đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-238",
    "sourceOrdinal": 238,
    "sourceNumber": 234,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 33,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Lệnh nào dùng để đóng chế độ đồ họa:",
    "options": [
      "getch();",
      "closegraph();",
      "Cả 2 phương án trên đều sai.",
      "Cả 2 phương án trên đều đúng;"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-239",
    "sourceOrdinal": 239,
    "sourceNumber": 235,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 33,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Hàm closegraph() dùng để làm gì:",
    "options": [
      "Sẽ giải phóng hết các vùng nhớ giành cho đồ họa.",
      "Dùng để dừng màn hình.",
      "Dùng để xóa màn hình.",
      "Cả 3 phương án trên đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      0
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "A"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-240",
    "sourceOrdinal": 240,
    "sourceNumber": 236,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 33,
    "chapter": "FUNCTIONS",
    "topic": "Hàm & đệ quy",
    "topicDescription": "Khai báo, nguyên mẫu, tham số, giá trị trả về, tham trị và đệ quy.",
    "scope": "core",
    "question": "Phát biểu nào là đúng khi nói về 2 hàm:\nrectangle(int x1, int y1, int x2, int y2) và bar(int x1, int y1, int x2, int y2):",
    "options": [
      "Cả 2 hàm đều vẽ hình chữ nhật.",
      "Hàm thứ nhất chỉ vẽ đường viền hình chữ nhật, không tô màu bên trong còn hàm thứ 2 thì tô cả màu bên trong.",
      "Hàm thứ 2 chỉ vẽ đường viền hình chữ nhật, không tô màu bên trong còn hàm thứ nhất thì tô cả màu bên trong.",
      "Cả hai hàm đều vẽ hình chữ nhật và tô cả màu bên trong."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-241",
    "sourceOrdinal": 241,
    "sourceNumber": 237,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 33,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Chế độ đồ họa bao gồm các vấn đề:",
    "options": [
      "Bao nhiêu màu.",
      "Gồm những màu gì.",
      "Độ phân giải của màn hình là bao nhiêu.",
      "Cả 3 phương án trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-242",
    "sourceOrdinal": 242,
    "sourceNumber": 238,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 33,
    "chapter": "FUNCTIONS",
    "topic": "Hàm & đệ quy",
    "topicDescription": "Khai báo, nguyên mẫu, tham số, giá trị trả về, tham trị và đệ quy.",
    "scope": "core",
    "question": "Hàm setcolor(int color) làm nhiệm vụ gì:",
    "options": [
      "Thiết lập màu nền.",
      "Đặt màu vẽ hiện tại.",
      "Cả 2 ý trên đều đúng.",
      "Cả hai ý trên đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-243",
    "sourceOrdinal": 243,
    "sourceNumber": 239,
    "sourceOccurrence": 1,
    "sourcePage": 33,
    "sourceEndPage": 34,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Tham số clip trong hàm setviewport(int x1, int y1, int x2, int y2, int clip); qui định vấn đề gì:",
    "options": [
      "Cho phép hiển thị hay không hiển thị các nét vẽ bên trong viewport.",
      "Cho phép hiển thị hay không hiển thị các nét vẽ bên ngoài viewport.",
      "Cả 2 đều đúng.",
      "Cả 2 đều sai."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      1
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "B"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-244",
    "sourceOrdinal": 244,
    "sourceNumber": 240,
    "sourceOccurrence": 1,
    "sourcePage": 34,
    "sourceEndPage": 34,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Điểu gì là đúng nhất khi nói về hàm floodfill(int x, int y, int Border);",
    "options": [
      "Dùng để tô màu hình tròn chứa điểm (x,y).",
      "Dùng để tô màu hình chữ nhật chứa điểm (x,y).",
      "Dùng để tô màu đa giác chứa điểm (x,y);",
      "Dùng để tô màu miền kín bất kì chứa điểm (x,y);"
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      3
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "D"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  },
  {
    "id": "PPLT-C-245",
    "sourceOrdinal": 245,
    "sourceNumber": 241,
    "sourceOccurrence": 1,
    "sourcePage": 34,
    "sourceEndPage": 34,
    "chapter": "GRAPHICS",
    "topic": "Đồ họa Turbo C",
    "topicDescription": "Chế độ đồ họa, pixel, màu sắc, viewport và các hàm đồ họa kiểu Turbo C.",
    "scope": "supplementary",
    "question": "Trong chế độ đồ họa, hàm nào sau đây xác  lập kiểu chữ, cỡ chữ:",
    "options": [
      "outtextxy(int x, int y, char far * textstring);",
      "outtext(char far *textstring);",
      "settextstyle(int font, int direction, int charsize);",
      "Cả 3 phương án trên."
    ],
    "optionSourceLabels": [
      "a",
      "b",
      "c",
      "d"
    ],
    "answerIndices": [
      2
    ],
    "answerStatus": "marked",
    "sourceAnswerLetters": [
      "C"
    ],
    "sourceNote": null,
    "sourceKeyNote": "Phương án được nhận diện theo chữ đậm/gạch chân trong PDF; không phải khóa đáp án chính thức được TDTU xác nhận."
  }
];

export default questions;

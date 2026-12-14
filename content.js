export const COURSE_META = {
  title: 'Phương pháp lập trình',
  code: '501042',
  language: 'C',
  quizSource: '[studocu.com] - ÔN TẬP PPLT - Trắc nghiệm ôn ngôn ngữ lập trình C.pdf',
  outlineSource: '[studocu.com] - Đề Cương Ôn Tập Cuối Kỳ Môn Phương Pháp Lập Trình (Ngôn ngữ C).pdf'
};

export const THEORY_OUTLINE = [
  {
    id: 'C-STRUCTURE', title: 'Cấu trúc chương trình C', sourcePage: 2,
    points: [
      'Mỗi chương trình C đều phải có hàm main().',
      'Thư viện thường dùng trong đề cương: stdio.h và string.h.',
      'Cấu trúc mở đầu được minh họa bằng #include <stdio.h>, int main() và return 0.'
    ],
    code: '#include <stdio.h>\nint main() {\n    // Code\n    return 0;\n}'
  },
  {
    id: 'VARIABLES', title: 'Biến, kiểu dữ liệu và toán tử', sourcePage: 2,
    points: [
      'Biến cần được khai báo trước khi sử dụng.',
      'Các kiểu được liệt kê: int, float, char, double.',
      'Toán tử: +, -, *, /, %, ==, !=, >, <, >=, <=.',
      'Toán tử logic: &&, ||, !.'
    ]
  },
  {
    id: 'CONDITIONS', title: 'Câu điều kiện', sourcePage: 2,
    points: [
      'Cấu trúc if / else if / else dùng để rẽ nhánh.',
      'Toán tử 3 ngôi được minh họa bằng biểu thức chọn giá trị lớn hơn.',
      'switch...case dùng cho trường hợp chọn nhiều nhánh.'
    ],
    code: 'if (dk) {\n    // ...\n} else if (dk2) {\n    // ...\n} else {\n    // ...\n}\n\na = (x > y) ? x : y;'
  },
  {
    id: 'LOOPS', title: 'Vòng lặp', sourcePage: 2,
    points: [
      'Đề cương nêu ba dạng: for, while, do...while.',
      'break dùng để thoát vòng lặp.',
      'continue dùng để bỏ qua lần lặp hiện tại.'
    ],
    code: 'for (i = 0; i < n; i++) { /* ... */ }\nwhile (dk) { /* ... */ }\ndo { /* ... */ } while (dk);'
  },
  {
    id: 'FUNCTIONS', title: 'Hàm (function)', sourcePage: 3,
    points: [
      'Hàm ví dụ nhận hai số nguyên và trả về tổng.',
      'Truyền tham trị là truyền bản sao; truyền tham chiếu được đề cương liên hệ với con trỏ.',
      'Nguyên tắc được ghi trong đề cương: không nhập/xuất trong hàm xử lý, chỉ return kết quả.'
    ],
    code: 'int sum(int a, int b) {\n    return a + b;\n}'
  },
  {
    id: 'ARRAYS', title: 'Mảng (array)', sourcePage: 3,
    points: [
      'Mảng một chiều: int a[100].',
      'Mảng hai chiều: int b[10][10].',
      'Truy cập phần tử bằng a[i] hoặc b[i][j]; đề cương minh họa duyệt bằng vòng for.'
    ],
    code: 'int a[100];\nint b[10][10];\n// Truy cập: a[i], b[i][j]'
  },
  {
    id: 'STRINGS', title: 'Chuỗi (string)', sourcePage: 3,
    points: [
      'Một ký tự được minh họa bằng char c = \'A\'.',
      'Chuỗi được minh họa bằng char s[] = "Lap trinh C".',
      'Các hàm string.h được liệt kê: strcpy, strlen, strcat, strcmp.'
    ],
    code: "char c = 'A';\nchar s[] = \"Lap trinh C\";"
  },
  {
    id: 'POINTERS', title: 'Con trỏ (pointer)', sourcePage: 3,
    points: [
      'Con trỏ lưu địa chỉ của biến được trỏ tới.',
      'Đề cương minh họa cách lấy địa chỉ bằng & và khai báo con trỏ bằng *.',
      'Duyệt mảng bằng *(a + i) tương đương a[i].'
    ],
    code: 'int a = 5;\nint *p = &a;  // p là con trỏ đến a\n\n// *(a + i) tương đương a[i]'
  },
  {
    id: 'STRUCTS', title: 'Cấu trúc (struct)', sourcePage: 4,
    points: [
      'struct gom nhiều trường dữ liệu trong một kiểu cấu trúc.',
      'Truy cập trường bằng dấu chấm (.) khi làm việc với biến cấu trúc.',
      'Khi dùng con trỏ cấu trúc, đề cương minh họa toán tử mũi tên (->).'
    ],
    code: 'struct Student {\n    char name[50];\n    int age;\n};\n\n// s.name hoặc ptr->name'
  },
  {
    id: 'RECURSION', title: 'Đệ quy (recursion)', sourcePage: 4,
    points: [
      'Hàm đệ quy tự gọi lại chính nó.',
      'Ví dụ trong đề cương là hàm tính giai thừa, có trường hợp dừng n == 0.'
    ],
    code: 'int giaithua(int n) {\n    if (n == 0) return 1;\n    return n * giaithua(n - 1);\n}'
  }
];

export const PRACTICE_TASKS = [
  { id: 'EX01', title: 'Tính giai thừa', sourcePage: 5, topic: 'Vòng lặp / hàm', code: 'int giaithua(int n) {\n    int s = 1;\n    for (int i = 1; i <= n; i++)\n        s *= i;\n    return s;\n}' },
  { id: 'EX02', title: 'Tính tổng bình phương', sourcePage: 5, topic: 'Vòng lặp', code: 'int tongBP(int n) {\n    int s = 0;\n    for (int i = 1; i <= n; i++)\n        s += i*i;\n    return s;\n}' },
  { id: 'EX03', title: 'Kiểm tra số đối xứng', sourcePage: 5, topic: 'Vòng lặp / số nguyên', code: 'int doiXung(int n) {\n    int rev = 0, tmp = n;\n    while (tmp > 0) {\n        rev = rev * 10 + tmp % 10;\n        tmp /= 10;\n    }\n    return (rev == n);\n}' },
  { id: 'EX04', title: 'Tính tổng chữ số', sourcePage: 5, topic: 'Vòng lặp / số nguyên', code: 'int tongChuSo(int n) {\n    int s = 0;\n    while (n > 0) {\n        s += n % 10;\n        n /= 10;\n    }\n    return s;\n}' },
  { id: 'EX05', title: 'Tìm UCLN bằng thuật toán Euclide', sourcePage: 5, topic: 'Vòng lặp / số nguyên', code: 'int UCLN(int a, int b) {\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}' },
  { id: 'EX06', title: 'Viết hoa chữ cái đầu mỗi từ', sourcePage: 5, topic: 'Chuỗi / mảng ký tự', code: 'void vietHoa(char s[]) {\n    s[0] = toupper(s[0]);\n    for (int i = 1; s[i] != \'\\0\'; i++)\n        if (s[i - 1] == \' \')\n            s[i] = toupper(s[i]);\n}' },
  { id: 'EX07', title: 'Khai báo cấu trúc Sinh Viên', sourcePage: 6, topic: 'struct', code: 'struct SinhVien {\n    char ma[11];\n    char ten[51];\n    char gioiTinh;\n    int namSinh;\n    char email[51];\n    char khoa[21];\n};' },
  { id: 'EX08', title: 'Đếm sinh viên khoa Công nghệ thông tin', sourcePage: 6, topic: 'Mảng struct / chuỗi', code: 'int demCNTT(struct SinhVien a[], int n) {\n    int dem = 0;\n    for (int i = 0; i < n; i++)\n        if (strcmp(a[i].khoa, "Cong nghe thong tin") == 0)\n            dem++;\n    return dem;\n}' },
  { id: 'EX09', title: 'Tính trung bình mảng bằng đệ quy', sourcePage: 6, topic: 'Mảng / đệ quy', code: 'float TBC(int a[], int n) {\n    if (n == 1) return a[0];\n    return (TBC(a, n - 1)*(n - 1) + a[n - 1]) / n;\n}' },
  { id: 'EX10', title: 'Tìm phần tử lớn nhất trong mảng bằng đệ quy', sourcePage: 6, topic: 'Mảng / đệ quy', code: 'int Max(int a[], int n) {\n    if (n == 1) return a[0];\n    int max_rest = Max(a, n - 1);\n    return (a[n - 1] > max_rest) ? a[n - 1] : max_rest;\n}' },
  { id: 'EX11', title: 'Tính tổng phần tử chia hết cho 3 và 5', sourcePage: 6, topic: 'Mảng / điều kiện', code: 'int tong35(int a[], int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        if (a[i] % 15 == 0)\n            s += a[i];\n    return s;\n}' },
  { id: 'EX12', title: 'Đếm ký tự nguyên âm', sourcePage: 6, topic: 'Chuỗi', code: "int demNguyenAm(char s[]) {\n    int dem = 0;\n    for (int i = 0; s[i] != '\\0'; i++) {\n        char c = tolower(s[i]);\n        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u')\n            dem++;\n    }\n    return dem;\n}" },
  { id: 'EX13', title: 'Kiểm tra số có toàn chữ số chẵn', sourcePage: 6, topic: 'Vòng lặp / số nguyên', code: 'int toanChan(int n) {\n    while (n > 0) {\n        if ((n % 10) % 2 != 0)\n            return 0;\n        n /= 10;\n    }\n    return 1;\n}' },
  { id: 'EX14', title: 'Tách họ, tên lót và tên', sourcePage: 6, topic: 'Chuỗi / strtok', code: 'void tachTen(char s[], char ho[], char lot[], char ten[]) {\n    char *p = strtok(s, " ");\n    strcpy(ho, p);\n    p = strtok(NULL, " ");\n    strcpy(lot, p);\n    p = strtok(NULL, " ");\n    strcpy(ten, p);\n}' }
];

export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: number; // 0 for A, 1 for B, 2 for C, 3 for D
  category: string;
}

export const questions: Question[] = [
  // PHẦN 1: HTML
  {
    id: 1,
    category: "HTML",
    question: "HTML viết tắt của cụm từ nào?",
    options: [
      "HyperText Markup Language",
      "HyperText Management Language",
      "HighText Markup Language",
      "HyperTransfer Markup Language"
    ],
    answer: 0
  },
  {
    id: 2,
    category: "HTML",
    question: "Thẻ nào dùng để tạo tiêu đề cấp 1 trong HTML?",
    options: ["<h1>", "<header>", "<title>", "<h>"],
    answer: 0
  },
  {
    id: 3,
    category: "HTML",
    question: "Trong HTML, thẻ nào dùng để xuống dòng?",
    options: ["<br>", "<p>", "<hr>", "<line>"],
    answer: 0
  },
  {
    id: 4,
    category: "HTML",
    question: "Cặp thẻ nào dùng để tạo danh sách không sắp xếp?",
    options: ["<ul>...</ul>", "<ol>...</ol>", "<li>...</li>", "<dl>...</dl>"],
    answer: 0
  },
  {
    id: 5,
    category: "HTML",
    question: "Để tạo bảng trong HTML, bạn sử dụng thẻ nào?",
    options: ["<table>", "<grid>", "<list>", "<div>"],
    answer: 0
  },
  // PHẦN 2: PHP
  {
    id: 11,
    category: "PHP",
    question: "PHP là ngôn ngữ lập trình:",
    options: ["Phía client.", "Phía server.", "Định dạng giao diện.", "Quản lý cơ sở dữ liệu."],
    answer: 1
  },
  {
    id: 12,
    category: "PHP",
    question: "Biến trong PHP được khai báo bằng ký tự nào?",
    options: ["@", "$", "%", "#"],
    answer: 1
  },
  {
    id: 13,
    category: "PHP",
    question: "Kiểu dữ liệu Array trong PHP dùng để:",
    options: [
      "Lưu trữ nhiều giá trị trong một biến.",
      "Lưu trữ một chuỗi ký tự.",
      "Lưu trữ một số nguyên.",
      "Lưu trữ một số thực."
    ],
    answer: 0
  },
  // PHẦN 3: JavaScript
  {
    id: 16,
    category: "JavaScript",
    question: "JavaScript là ngôn ngữ lập trình:",
    options: ["Phía server.", "Phía client.", "Định dạng giao diện.", "Lập trình cơ sở dữ liệu."],
    answer: 1
  },
  {
    id: 17,
    category: "JavaScript",
    question: "Thẻ nào dùng để nhúng JavaScript vào HTML?",
    options: ["<script>", "<style>", "<link>", "<code>"],
    answer: 0
  },
  {
    id: 18,
    category: "JavaScript",
    question: "Phương thức nào dùng để hiển thị hộp thoại thông báo?",
    options: ["alert()", "prompt()", "console.log()", "document.write()"],
    answer: 0
  },
  // PHẦN 4: Quản trị Website
  {
    id: 21,
    category: "Quản trị Website",
    question: "DNS là viết tắt của:",
    options: ["Domain Name System.", "Dynamic Name Server.", "Data Network System.", "Domain Network Server."],
    answer: 0
  },
  {
    id: 25,
    category: "Quản trị Website",
    question: "Chứng chỉ SSL/TLS được sử dụng để:",
    options: [
      "Mã hóa dữ liệu truyền giữa trình duyệt và máy chủ.",
      "Tăng tốc độ tải trang web.",
      "Quản lý cơ sở dữ liệu.",
      "Cải thiện SEO."
    ],
    answer: 0
  },
  {
    id: 61,
    category: "Quản trị Website",
    question: "Tên miền nào dành cho các tổ chức giáo dục?",
    options: [".edu", ".org", ".gov", ".net"],
    answer: 0
  }
];

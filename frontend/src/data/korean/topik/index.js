import topik1 from './topik1'
import topik2 from './topik2'
import topik3 from './topik3'
import topik4 from './topik4'
import topik5 from './topik5'
import topik6 from './topik6'

/**
 * TOPIK practice tests (listening 듣기 + reading 읽기) by level 1–6 (CLAUDE.md §5.10). Written for this app in the
 * style of the test; no question is copied from official papers. Same compact format as the TOEIC tests
 * (data/english/toeic/index.js): 30 questions = qr 6 + conversation 3 + talk 3 + sentences 8 + completion 4
 * + passages 2 × 3. Explanations are in Vietnamese.
 */
export default {
  key: 'topik',
  lang: 'ko',
  name: 'TOPIK',
  minutes: 25,
  parts: [
    { key: 'qr', kind: 'listening', title: '듣기 · Đáp lời', instruction: 'Bấm loa để nghe câu nói, rồi chọn câu đáp lại phù hợp nhất.' },
    { key: 'conversation', kind: 'listening', title: '듣기 · Hội thoại', instruction: 'Nghe đoạn hội thoại rồi trả lời các câu hỏi.' },
    { key: 'talk', kind: 'listening', title: '듣기 · Bài nói', instruction: 'Nghe thông báo / bài nói rồi trả lời các câu hỏi.' },
    { key: 'sentences', kind: 'reading', title: '읽기 · Chọn từ / ngữ pháp', instruction: 'Chọn từ hoặc ngữ pháp phù hợp nhất cho chỗ trống.' },
    { key: 'completion', kind: 'reading', title: '읽기 · Hoàn thành đoạn văn', instruction: 'Đọc đoạn văn, chọn đáp án phù hợp cho từng chỗ trống.' },
    { key: 'passages', kind: 'reading', title: '읽기 · Đọc hiểu', instruction: 'Đọc văn bản rồi trả lời các câu hỏi.' },
  ],
  levels: [
    { code: 'TOPIK1', range: 'Cấp 1', title: 'TOPIK I · Sơ cấp 1', desc: 'Chào hỏi, giới thiệu, mua sắm, chỉ đường; khoảng 800 từ cơ bản.', tests: topik1 },
    { code: 'TOPIK2', range: 'Cấp 2', title: 'TOPIK I · Sơ cấp 2', desc: 'Sinh hoạt hằng ngày, dùng dịch vụ công cộng (bưu điện, ngân hàng); khoảng 1.500–2.000 từ.', tests: topik2 },
    { code: 'TOPIK3', range: 'Cấp 3', title: 'TOPIK II · Trung cấp 1', desc: 'Sinh hoạt không gặp khó khăn, hiểu chủ đề xã hội quen thuộc; phân biệt văn nói – văn viết.', tests: topik3 },
    { code: 'TOPIK4', range: 'Cấp 4', title: 'TOPIK II · Trung cấp 2', desc: 'Đọc hiểu tin tức đơn giản, dùng được trong công việc thông thường; nắm thành ngữ phổ biến.', tests: topik4 },
    { code: 'TOPIK5', range: 'Cấp 5', title: 'TOPIK II · Cao cấp 1', desc: 'Dùng tiếng Hàn trong nghiên cứu, công việc chuyên môn; hiểu chủ đề chính trị, kinh tế, xã hội.', tests: topik5 },
    { code: 'TOPIK6', range: 'Cấp 6', title: 'TOPIK II · Cao cấp 2', desc: 'Gần như người bản xứ trong công việc và học thuật; hiểu sắc thái, văn bản trừu tượng.', tests: topik6 },
  ],
}

import t0 from './t0'
import t300 from './t300'
import t450 from './t450'
import t600 from './t600'
import t750 from './t750'
import t850 from './t850'

/**
 * TOEIC Listening & Reading practice tests by score band (CLAUDE.md §5.10). Written for this app in the style of the
 * test parts; no question is copied from ETS material. Each test has 30 questions:
 *   listening 12 = qr (6) + conversation (3) + talk (3); reading 18 = sentences (8) + completion (4) + passages (2 × 3).
 * Question tuple: [question, options, answerIndex, explanation (Vietnamese)].
 *   qr item:       [spoken question, replies (3), answerIndex, explanation]
 *   conversation:  { lines: [[speaker, text], ...], questions: [tuple × 3] }
 *   talk:          { text, questions: [tuple × 3] }
 *   sentences:     [tuple × 8], the blank written as ___
 *   completion:    { title, text with blanks (1) … (4), questions: [tuple × 4] } (question null = "Blank (n)")
 *   passages:      [{ title, text, questions: [tuple × 3] } × 2]
 * Adding a test: append it to the tests of its band file (up to 10 per band).
 */
export default {
  key: 'toeic',
  lang: 'en',
  name: 'TOEIC',
  minutes: 25,
  parts: [
    { key: 'qr', kind: 'listening', title: 'Hỏi – đáp', instruction: 'Bấm loa để nghe câu hỏi hoặc câu nói, rồi chọn câu đáp lại phù hợp nhất.' },
    { key: 'conversation', kind: 'listening', title: 'Hội thoại ngắn', instruction: 'Nghe đoạn hội thoại rồi trả lời các câu hỏi.' },
    { key: 'talk', kind: 'listening', title: 'Bài nói ngắn', instruction: 'Nghe thông báo / tin nhắn rồi trả lời các câu hỏi.' },
    { key: 'sentences', kind: 'reading', title: 'Hoàn thành câu', instruction: 'Chọn từ hoặc cụm từ phù hợp nhất cho chỗ trống.' },
    { key: 'completion', kind: 'reading', title: 'Hoàn thành đoạn văn', instruction: 'Đọc đoạn văn, chọn đáp án phù hợp cho từng chỗ trống.' },
    { key: 'passages', kind: 'reading', title: 'Đọc hiểu', instruction: 'Đọc văn bản rồi trả lời các câu hỏi.' },
  ],
  levels: [
    { code: 'T0', range: 'Dưới 300', title: 'Nền tảng', desc: 'Vốn từ và ngữ pháp cơ bản nhất; giao tiếp công việc còn rất hạn chế.', tests: t0 },
    { code: 'T300', range: '300 – 450', title: 'Sơ cấp', desc: 'Hiểu câu ngắn, tình huống quen thuộc; mức thường gặp ở chuẩn đầu ra một số trường.', tests: t300 },
    { code: 'T450', range: '450 – 600', title: 'Trung cấp', desc: 'Nắm các thì, giới từ, từ vựng công sở thông dụng; nhiều trường đại học yêu cầu mức này.', tests: t450 },
    { code: 'T600', range: '600 – 750', title: 'Khá', desc: 'Đủ làm việc tại công ty: bị động, mệnh đề quan hệ, từ loại, đọc email – thông báo.', tests: t600 },
    { code: 'T750', range: '750 – 850', title: 'Tốt', desc: 'Làm việc ở môi trường nước ngoài: cấu trúc phức tạp, suy luận, từ vựng kinh doanh.', tests: t750 },
    { code: 'T850', range: '850 – 990', title: 'Thành thạo', desc: 'Phù hợp vị trí quản lý / môi trường quốc tế: sắc thái từ, câu đảo, suy luận nhiều bước.', tests: t850 },
  ],
}

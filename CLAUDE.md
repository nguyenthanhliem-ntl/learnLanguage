# CLAUDE.md

Hướng dẫn cho Claude khi làm việc với dự án này. Đọc kỹ trước khi viết code.

## 1. Tổng quan dự án

Website học từ vựng tiếng Anh bằng flashcard cho người Việt mới bắt đầu.

- Mỗi người dùng đăng nhập bằng tài khoản riêng và tự xây kho từ vựng của mình
  (nhập tay từng từ hoặc import từ file Excel).
- Mỗi ngày học một số lượng từ mới (mặc định 20) và ôn lại từ đã học theo
  thuật toán lặp lại ngắt quãng SM-2.
- Ôn tập có 2 dạng: trắc nghiệm 4 đáp án và nghe – gõ.
- Giao diện tiếng Việt. Ưu tiên điện thoại nhưng phải đẹp trên desktop.

## 2. Công nghệ

| Phần | Công nghệ |
|---|---|
| Backend | Java 21, Spring Boot 3, Spring Security, Spring Data JPA, Maven |
| Frontend | Vue 3 (Composition API, `<script setup>`), Vite, Pinia, Vue Router, Axios, Tailwind CSS |
| Database | Oracle, migration bằng Flyway |
| Excel | Apache POI (.xlsx, .xls) |
| Xác thực | JWT + BCrypt |
| Phát âm | Web Speech API (`speechSynthesis`, `lang = 'en-US'`) |
| Biểu đồ | Chart.js qua vue-chartjs |
| API docs | springdoc-openapi (Swagger UI) |

## 3. Cấu trúc thư mục

```
/
├── CLAUDE.md
├── docker-compose.yml          # môi trường thật: db (Oracle Free) + backend + web (Nginx)
├── deploy/                     # DEPLOY.md (hướng dẫn Oracle Cloud), env.example, backup.sh
├── backend/
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/vocab/
│       │   ├── config/         # Security, CORS, JWT, OpenAPI
│       │   ├── auth/           # đăng ký, đăng nhập
│       │   ├── word/           # kho từ: CRUD, import Excel
│       │   ├── library/        # kho từ vựng A1–C2, cấp độ đang học
│       │   ├── study/          # học từ mới, ôn tập, SM-2
│       │   ├── stats/          # thống kê, streak
│       │   ├── skill/          # kết quả bài Nghe/Nói/Đọc/Viết (SKILL_RESULT)
│       │   ├── user/
│       │   └── common/         # exception handler, response chung, utils
│       └── resources/
│           ├── application.yml
│           ├── application-prod.yml   # profile prod: tắt Swagger, forward headers, CORS từ env
│           ├── db/migration/   # V1__init.sql, V2__...
│           └── templates/vocab-template.xlsx
└── frontend/
    ├── Dockerfile              # build Vite + Nginx (nginx.conf, proxy-headers.inc)
    ├── package.json
    ├── tailwind.config.js
    └── src/
        ├── api/                # axios instance + từng module API
        ├── stores/             # Pinia: auth, theme, practice, loading
        ├── router/
        ├── layouts/            # PublicLayout, AppLayout (header + menu người dùng)
        ├── components/
        │   ├── ui/             # Button, Card, Badge, Input, Modal, StatCard...
        │   ├── landing/        # các section của landing page
        │   ├── grammar/        # ExampleSentence, GrammarExercises
        │   ├── library/        # LevelLibrary (kho A1–C2 trên Tổng quan)
        │   ├── skills/         # SkillHeader, LevelTabs, WordCheck, ChoiceQuiz (Nghe/Nói/Đọc/Viết)
        │   ├── certificate/    # ExamGroup (1 nhóm câu của bài thi chứng chỉ)
        │   └── study/          # Flashcard, QuestionPrompt, ChoiceQuestion, TypeQuestion, NextButton, AnswerFeedback
        ├── data/grammar/       # tenses.js (12 thì + cặp thì dễ nhầm), irregularVerbs.js (bảng động từ bất quy tắc) — file tĩnh
        ├── views/              # … grammar/GrammarView, GrammarTenseView, IrregularVerbsView, certificate/CertificateView, CertificateExamView
        ├── data/english/skills/ # listening.js, speaking.js, reading.js, writing.js — file tĩnh (§5.9)
        ├── data/english/toeic/, data/korean/topik/  # đề thi chứng chỉ TOEIC / TOPIK — file tĩnh (§5.10)
        ├── utils/              # spacing.js, answer.js (chuẩn hóa câu trả lời gõ tay), wordDiff.js (chấm từng từ), certificate.js (dựng đề, tráo đáp án, mốc đạt)
        ├── composables/        # useSpeech, useSpeechRecognition, useKeyboardShortcuts...
        └── assets/
```

Mỗi package backend chia theo tính năng, bên trong có `controller`, `service`, `repository`, `dto`, `entity`.

## 4. Lệnh thường dùng

```bash
# Backend
cd backend && ./mvnw spring-boot:run       # chạy ở http://localhost:8080
cd backend && ./mvnw test

# Frontend
cd frontend && npm install
cd frontend && npm run dev                 # chạy ở http://localhost:5173
cd frontend && npm run build
cd frontend && npm run lint
cd frontend && npm test                    # Vitest (src/**/*.test.js): wordDiff, answer, spacing, certificate, hiddenWord
```
- `npm test` chạy qua `scripts/test.mjs`: chuyển về đúng chữ hoa/thường của thư mục rồi mới nạp Vitest, vì trên Windows terminal mở ở `d:\...` (ổ đĩa chữ thường, vd VS Code) làm Vitest nạp module 2 lần và mọi file test lỗi "Cannot read properties of undefined (reading 'config')".

Cấu hình DB và JWT secret lấy từ biến môi trường: `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`. Không commit thông tin thật.

```bash
# Môi trường thật (Docker Compose, xem deploy/DEPLOY.md)
cp deploy/env.example .env               # điền PUBLIC_URL, mật khẩu, JWT_SECRET
docker compose up -d --build             # Nginx mở cổng 80; db và backend không mở cổng ra ngoài
bash deploy/backup.sh                    # sao lưu schema bằng expdp vào deploy/backups/ (tùy chọn mã hóa + chép ra ngoài)
docker compose -f docker-compose.yml -f docker-compose.https.yml up -d --build   # có tên miền: Caddy + HTTPS
```
- HTTPS: `docker-compose.https.yml` thêm Caddy (`deploy/Caddyfile`, cần `DOMAIN` trong `.env`) giữ cổng 80/443, tự cấp chứng chỉ Let's Encrypt, HSTS; Nginx không mở cổng nữa và lấy IP thật từ `X-Forwarded-For` (chỉ tin mạng nội bộ) để giới hạn đăng nhập vẫn theo từng IP.
- Mọi container xoay vòng log (`x-logging`: 3 × 10 MB); backend có healthcheck gọi `/api/health` (bash `/dev/tcp`, image JRE không có curl), `web` chờ backend healthy.
- `backup.sh` không đưa mật khẩu lên dòng lệnh (sqlplus `/nolog` + CONNECT qua stdin, expdp dùng parfile); `BACKUP_PASSPHRASE` mã hóa AES-256 (`.dmp.enc`), `BACKUP_REMOTE` chép ra ngoài bằng rclone.
- Nginx (`frontend/nginx.conf`) phục vụ SPA (`try_files ... /index.html`), chuyển `/api` sang `backend:8080`, giới hạn `/api/auth/` 10 lần/phút/IP (429), thêm header bảo mật. Backend chạy profile `prod` (`application-prod.yml`): Swagger tắt, `forward-headers-strategy: framework`, CORS lấy từ `APP_CORS_ALLOWED_ORIGINS` (= `PUBLIC_URL`).
- File `.sh`, Dockerfile, cấu hình Nginx giữ xuống dòng LF (`.gitattributes`).

## 5. Tính năng

### 5.1. Tài khoản
- Đăng ký, đăng nhập, đăng xuất bằng username + password. Đăng nhập / đăng ký thành công thì hiện thông báo khoảng 1,2 giây rồi mới chuyển trang.
- Backend luôn lấy `userId` từ JWT, **không bao giờ** nhận `userId` từ client.
- JWT lưu trong `sessionStorage` (`stores/tokenStorage.js`): **đóng tab / trình duyệt là đăng xuất**, tải lại trang vẫn giữ đăng nhập; mở tab mới phải đăng nhập lại. Token hết hạn sau 24 giờ.
- Trang **Tài khoản** (`/account`): thông tin tài khoản, đổi mật khẩu (nhập mật khẩu hiện tại + mật khẩu mới), số từ mới mỗi ngày (10 / 20 / 30 / 50), **Mã khôi phục**, **Vùng nguy hiểm** (xóa tài khoản).
- **Mã khôi phục** (thay cho email, `USERS.RECOVERY_CODE_HASH` V14, `auth/service/RecoveryCodes`): 16 ký tự ngẫu nhiên (80 bit, bỏ ký tự dễ nhầm I O 0 1), hiện dạng `XXXX-XXXX-XXXX-XXXX`; DB chỉ lưu hash BCrypt của mã đã chuẩn hóa (chữ hoa, bỏ gạch / khoảng trắng). Mã chỉ hiện **một lần** (`components/ui/RecoveryCodeCard`: Sao chép, Tải file .txt, ô "Tôi đã lưu mã…" phải tick mới đi tiếp): khi **đăng ký** (trang Đăng ký hiện mã thay vì tự chuyển trang), khi **đặt lại mật khẩu**, và khi bấm **Tạo mã mới** ở trang Tài khoản (nhập mật khẩu hiện tại; mã cũ hết hiệu lực). Tài khoản tạo trước V14 chưa có mã: trang Tài khoản cảnh báo và có nút "Tạo mã khôi phục".
- **Quên mật khẩu** (`/forgot-password`, link "Quên mật khẩu?" ở trang Đăng nhập): tên đăng nhập + mã khôi phục + mật khẩu mới → đổi mật khẩu, tăng `TOKEN_VERSION` (mọi thiết bị bị đăng xuất), **thay mã mới** (mã vừa dùng hết hiệu lực), đăng nhập luôn và hiện mã mới. Sai tên / sai mã / tài khoản chưa có mã đều trả cùng một lỗi 400 `INVALID_RECOVERY` sau cùng một lượt BCrypt (không lộ tài khoản); nằm dưới `/api/auth/` nên bị Nginx giới hạn 10 lần/phút/IP.
- **Xóa tài khoản** (Vùng nguy hiểm): hộp thoại nhập mật khẩu hiện tại + gõ lại tên đăng nhập (nút "Xóa vĩnh viễn" chỉ bật khi tên khớp, không phân biệt hoa/thường). Xóa ngay, vĩnh viễn: `DELETE FROM USERS`, mọi bảng con xóa theo `ON DELETE CASCADE` (WORDS, USER_WORD_PROGRESS, STUDY_LOG, USER_LANGUAGE_SETTINGS, SKILL_RESULT); token mọi thiết bị hết hiệu lực (user không còn). Xong thì báo khoảng 1,2 giây rồi về trang chủ (landing).
- Giao diện **Sáng / Tối**, chọn trong menu người dùng, lưu trong trình duyệt (`localStorage`).

### 5.2. Thêm từ vào kho
**Nhập tay**: form 4 ô, **bắt buộc cả 4**: Từ mới, Loại từ (gõ tự do, có gợi ý noun/verb/adjective...), Phiên âm, Ngữ nghĩa.
- Có nút loa để nghe thử phát âm.
- Kiểm tra ngay khi gõ (debounce 300ms): hiện các nghĩa đã có của cùng từ đó; nếu giống hệt cả 4 cột thì báo "Từ này đã có trong kho" và không cho lưu.
- Bấm Lưu hoặc Enter: lưu xong thì xóa form và focus lại ô Từ mới. Danh sách từ vừa thêm hiện bên dưới form.

**Import Excel**: file có 4 cột theo thứ tự Từ mới | Loại từ | Phiên âm | Ngữ nghĩa, dòng 1 là tiêu đề.
- Bỏ qua dòng trống. Dòng thiếu bất kỳ cột nào thì báo lỗi kèm số dòng và tên cột thiếu.
- Nếu một dòng giống hệt cả 4 cột với dòng phía trên trong cùng file thì chỉ lấy dòng đầu tiên.
- Giới hạn 5MB và kiểm tra đúng định dạng file.
- Trả kết quả gồm số từ thêm mới, số từ trùng bị bỏ qua, và danh sách dòng lỗi (số dòng + lý do).
- Có nút tải file mẫu.

**Quy tắc chung**:
- Một mục từ là **trùng** khi giống cả 4 cột Từ mới, Loại từ, Phiên âm, Ngữ nghĩa (so sánh `lower(trim(...))`, gộp khoảng trắng thừa). Cùng một từ được phép có nhiều mục, vd "book (noun) – quyển sách" và "book (verb) – đặt chỗ".
- Cả hai cách thêm dùng chung `WordService` để kiểm tra trùng (`WordService.entryKey`).
- DB có unique index `UX_WORDS_USER_ENTRY` trên `(user_id, LOWER(TRIM(word)), LOWER(TRIM(part_of_speech)), LOWER(TRIM(phonetic)), LOWER(TRIM(meaning)))`.
- Từ thêm trước khi có cột Loại từ có thể để trống loại từ; khi sửa thì phải bổ sung.

**Quản lý kho**: danh sách có tìm kiếm, phân trang, sửa, xóa. Hiện trạng thái từng từ (Chưa học / Đang học / Đã thuộc). Khi sửa từ cũng phải kiểm tra trùng.

### 5.3. Luyện tập (gộp Ôn tập + Học từ mới, trang `/practice`)
Một menu **Luyện tập** là **một luồng liền mạch, người dùng không phải chọn**:

```
Ôn từ đã học ──(đúng ≥ 70%)──▶ Học từ mới tới hết mục tiêu hôm nay ──▶ Ôn lại từ đã học (lặp liên tục)
      ▲  └─(chưa đạt)─▶ lượt ôn khác                                                  │
      └───────────────────────────── ôn hết thì bắt đầu vòng mới ◀─────────────────────┘
```

**Ôn đầu phiên** (bắt buộc mỗi lần đăng nhập):
- Mỗi lần đăng nhập, vào Luyện tập sẽ ôn một lượt **20–30 từ đã học**. Trạng thái "đã qua phần ôn" lưu trong `sessionStorage` (`stores/practice.js`), reset khi đăng nhập / đăng xuất.
- Chỉ tính **lần chọn đầu tiên** của mỗi câu. Đúng **≥ 70%** (tính trên các câu đã trả lời, không tính câu bỏ qua; bỏ qua hết thì coi như đạt) thì **tự chuyển** sang học từ mới.
- Không hiện bộ đếm "Câu x/y · x/y đúng", thanh tiến độ hay dòng giới thiệu lượt ôn; chỉ hiện câu hỏi.
- Chưa đạt 70%: **tự bắt đầu** lượt khác gồm các **từ đã học khác** chưa ôn trong phiên (gửi `exclude`). Nếu còn dưới 10 từ khác thì **ôn lại các từ vừa sai** (gửi `ids`).
- User chưa học từ nào: bỏ qua phần ôn, vào thẳng học từ mới.
- Giữa các lượt không hiện thông báo hay màn hình tổng kết, chuyển thẳng sang phần tiếp theo.

**Học từ mới** (flashcard):
- Lấy **ngẫu nhiên** các từ CHƯA học (`ORDER BY DBMS_RANDOM.VALUE`) từ **nguồn đang chọn** (xem §5.6), **chỉ phần còn lại của mục tiêu hôm nay**. Mỗi lần Next lưu ngay vào DB, nên thoát ra vào lại sẽ học tiếp từ kế tiếp và số từ đã học hôm nay được giữ.
- Mặt trước thẻ: **chỉ có từ tiếng Anh** + nút loa (tự phát âm khi thẻ hiện ra). Bấm **biểu tượng xoay tròn** (hoặc Space) để lật thẻ 3D xem loại từ, phiên âm, ngữ nghĩa (kèm **mô tả phân biệt** nếu có, xem §6 `NOTE`).
- Nút **Next** (bấm được ngay, không cần lật) đưa từ vào lịch ôn và sang từ tiếp theo. Lượt từ mới theo mục tiêu ngày học **liền các thẻ** tới hết mục tiêu rồi mới sang ôn (không xen ôn giữa các thẻ).
- Thanh tiến độ là số từ mới hôm nay / mục tiêu, ví dụ 7/20.

**Sau khi hết từ mới** (đủ mục tiêu hôm nay hoặc kho hết từ mới): **tự quay lại ôn các từ đã học**, không bắt người dùng chọn học thêm. Ôn liên tục từng lượt; đã ôn hết các từ trong vòng thì bắt đầu vòng mới (hiện lại các từ đã học).

**Từ thưởng**: trong phần ôn liên tục (sau lượt ôn đầu phiên), cứ **đúng 20 câu liên tiếp** (chỉ tính lần trả lời đầu; sai thì đếm lại từ 0, bỏ qua không tính) thì dừng lượt ôn sau câu hiện tại, học thêm **1 từ mới** (`POST /study/new?limit=1`, không tính mục tiêu, có dòng báo "Bạn đã đúng 20 câu liên tiếp...") rồi quay lại ôn. Chưa đủ 20 thì ôn tiếp.
- Tương tự, **bỏ qua 10 câu liên tiếp** (bấm "Tiếp tục →" khi chưa trả lời; trả lời bất kỳ câu nào, đúng hay sai, thì đếm lại từ 0) cũng được học thêm **1 từ mới**, dòng báo "Bạn đã bỏ qua 10 câu liên tiếp, học thêm 1 từ mới nhé!". Sau mỗi từ thưởng cả hai bộ đếm về 0. Quy tắc bỏ qua 10 câu **tính cả ở lượt ôn đầu phiên**: đủ 10 lần là dừng lượt ôn ngay, học từ thưởng, rồi quay lại ôn (lượt ôn đầu chưa đạt thì vẫn phải đạt 70% mới tới phần học từ mới theo mục tiêu). Quy tắc đúng 20 câu chỉ tính ở phần ôn liên tục. **Chỉ từ thưởng (từ mới đơn lẻ)** mới có quy tắc: học xong thì từ đó **nằm trong 10 câu ôn kế tiếp** (vị trí ngẫu nhiên; `utils/spacing.js` `placeWithin`, `NEW_WORD_WITHIN = 10`); lượt lấy về chưa có từ đó thì lấy thêm câu hỏi cho riêng nó (`ids`), lượt quá ngắn thì bù thêm từ đã học khác; câu bỏ qua được hỏi lại không chen lên trước từ thưởng chưa hỏi. Không áp dụng cho lượt từ mới theo mục tiêu ngày. Kho trống thì hiện trạng thái rỗng với nút Thêm từ / Import Excel. Người dùng thoát bằng nút "Kết thúc" hoặc menu.

### 5.4. Ôn tập (trong Luyện tập)
- Chọn từ theo SM-2: lấy tối đa 30 từ đến hạn (`next_review_date <= today`); nếu chưa đủ 20 thì bù bằng các từ chưa đến hạn, sai nhiều trước, lâu chưa ôn trước.
- **Ôn từ học hôm nay** (`GET /study/review?fresh=N`, tối đa 15): mỗi lượt chen trước N từ có log `LEARN` hôm nay (không bị `exclude` loại), ưu tiên từ **chưa ôn lần nào kể từ lúc học** (`correct_count + wrong_count <= 1`; bấm Next ở flashcard cũng ghi `last_reviewed_at`, nên thiếu khóa này thì từ vừa học bị xếp cuối và rơi khỏi lượt), rồi từ vừa sai (`repetitions = 0`), rồi lâu chưa gặp lại. Lượt ngay sau khi học xong một đợt từ mới (mục tiêu ngày hoặc "Học thêm 10 từ") dùng `fresh = max(12, số từ vừa học)` (khoảng nửa lượt, đủ mọi từ vừa học tới mức 15), các lượt khác `fresh = 6` (`PracticeView`). Chỉ áp dụng từ học hôm nay; từ cũ theo lịch SM-2.
- **Từ "Đã nhớ" trong ngày**: bỏ khỏi mọi lượt ôn (kể cả `ids` và `fresh`) khi `USER_WORD_PROGRESS.HIDDEN_ON = today` (V9).
- Mỗi câu = **gợi ý** (`PromptType`) × **cách trả lời** (`AnswerMode`), backend chọn ngẫu nhiên 1 trong 5 dạng (`ReviewQuestionBuilder`):

  | Gợi ý | Chọn 1 trong 4 từ (`CHOICE`) | Gõ từ tiếng Anh (`TYPE`) |
  |---|---|---|
  | `LISTEN` – nghe phát âm | – | ✓ |
  | `MEANING` – nghĩa + loại từ | ✓ | ✓ |
  | `PHONETIC` – loại từ + phiên âm + nút loa, nghĩa bên dưới | ✓ | ✓ (chỉ khi từ có phiên âm) |

  - **Chọn**: 4 đáp án xếp lưới 2×2. 3 đáp án sai lấy ngẫu nhiên trong kho của user, khác mặt chữ với đáp án và với nhau. Kho không đủ 4 mặt chữ khác nhau thì chỉ dùng dạng gõ. Phím 1–4.
  - **Gõ**: hàng nút cố định "Gợi ý" (chữ cái đầu + số ký tự) · "Kiểm tra" · "Tiếp tục →". Dạng nghe dùng nút loa to trong card gợi ý để nghe lại (không có nút "Nghe lại" riêng). Nút "Kiểm tra" bấm được cả khi ô trống (tính là trả lời sai — chưa biết từ). Bấm Kiểm tra mà **gõ sai** thì **giữ nguyên chữ đã gõ** trong ô (viền đỏ); **để trống** thì **điền từ đúng vào ô nhập**. Cả hai trường hợp đều hiện đầy đủ đáp án ngay bên dưới (`AnswerFeedback`: loại từ, phiên âm, nghĩa, câu đã trả lời) kèm phát âm. So sánh: bỏ khoảng trắng 2 đầu (kể cả tab, NBSP), gộp khoảng trắng giữa, không phân biệt hoa/thường, bỏ ký tự ẩn zero-width/BOM, chuẩn hóa Unicode NFC.
  - Ghi `STUDY_LOG`: chọn = `QUIZ`, gõ = `LISTEN`, kèm `GRADE` (V13).
- **Nút "Tiếp tục →"** (`NextButton`): cố định bên phải hàng nút dưới câu hỏi (dạng chọn: hàng riêng dưới 4 đáp án; dạng gõ: cùng hàng với Gợi ý / Kiểm tra). Chưa trả lời thì là **bỏ qua** (đã thuộc hoặc không muốn trả lời); đã trả lời thì sang câu tiếp. Không có nút "Tiếp tục" to nào khác. Bỏ qua: không gọi API, không tính đúng sai, không đổi lịch SM-2. Từ bỏ qua được hỏi lại một lần sau ít nhất 5 câu nữa nếu lượt còn đủ dài, không thì để lượt sau.
- **Nút "Đã nhớ"** (trong `NextButton`, ngay trước "Tiếp tục →", chỉ hiện khi chưa trả lời): dành cho từ đã thuộc, không muốn gặp lại trong hôm nay. Gọi `POST /study/review/{wordId}/known {answer}`: tính là **trả lời đúng, mức Dễ** (`EASY`; SM-2 như thường, ghi `STUDY_LOG`, tính vào chuỗi 20 câu đúng và mốc 70%), rồi đặt `HIDDEN_ON = today` để từ **không xuất hiện dưới bất kỳ dạng nào** tới hết ngày: không là câu hỏi, cũng **không là đáp án nhiễu** của câu chọn (so theo mặt chữ, nên ẩn "book (noun)" thì "book (verb)" cũng không làm đáp án nhiễu; backend lọc bằng `ReviewQuestionBuilder.withoutSpellings` + `WordRepository.findHiddenSpellings`). Trong lượt đang chạy, `utils/hiddenWord.js` (`hideWord`) bỏ các câu hỏi về từ đó và thay nó trong đáp án của các câu sau bằng từ khác của lượt; không còn từ thay thì bỏ câu đó (để lượt sau). Bấm xong thì **hiện đáp án**: dạng gõ điền từ đúng vào ô nhập (viền xanh, không hiện khung `AnswerFeedback`), dạng chọn tô xanh ô đúng, kèm **phát âm** từ đó (`speak()`); giữ **1,5 giây** rồi tự sang câu tiếp (Tiếp tục / Enter để đi ngay). Sang ngày mới từ quay lại theo lịch SM-2.
- **Không lặp gần**: các từ hiện ngẫu nhiên, nhưng một từ không xuất hiện lại trong vòng **5 câu**, tính cả giữa hai lượt liên tiếp (`utils/spacing.js`, `arrangeWithGap`). Kho quá ít từ thì làm tốt nhất có thể.
- **Trả lời đúng**: tô xanh ô đã chọn / ô nhập, phát âm lại từ và hiện đầy đủ thông tin của từ bên dưới (`AnswerFeedback`: loại từ, phiên âm, nghĩa), rồi hiện hàng **tự đánh giá** "Bạn nhớ từ này thế nào?" **Khó · Được · Dễ** (`components/study/GradeButtons`, phím 1–3; nút Được có thanh đếm ngược). Không bấm thì **sau 1,5 giây tự tính Được** và sang câu tiếp; Tiếp tục / Enter = Được ngay; bấm Khó / Dễ thì lưu và sang câu tiếp ngay. Câu trả lời đúng **chỉ được lưu khi đã có mức** (`POST .../answer {answer, grade}`); thoát giữa chừng (Kết thúc / menu) thì lưu là Được. **Trả lời sai = Quên** (`AGAIN`), lưu ngay, không hiện hàng đánh giá. Chọn sai rồi chọn lại trúng (dạng chọn) không có đánh giá (đã tính Quên). Lưu lỗi thì dừng lại hiện thông báo.
- **Trả lời sai**: dạng chọn chỉ tô đỏ ô đã chọn, **không lộ đáp án**; dạng gõ thì hiện đáp án như trên. Dạng chọn vẫn được **chọn lại** các ô còn lại (ô sai giữ màu đỏ); chọn trúng ở lần sau thì ô đó xanh và cũng tự sang câu tiếp sau 1,5 giây, nhưng điểm và SM-2 chỉ tính **lần chọn đầu tiên** (API answer chỉ gọi 1 lần) (không tô xanh đáp án đúng, không hiện khung đáp án, không phát âm), chờ người dùng bấm "Tiếp tục →" / Enter. Lưu kết quả lỗi cũng dừng lại.
- Cuối lượt ôn: tự chuyển tiếp theo §5.3, không hiện thông báo kết quả.
- Trạng thái hiển thị trong Kho từ: không có tiến độ hoặc `NEW` = Chưa học, `LEARNING`/`REVIEW` = Đang học, `MASTERED` = Đã thuộc.

**SM-2** (đặt trong `study/Sm2Calculator.java`, phải có unit test):
- 4 mức (`study/Grade.java`): `AGAIN` Quên (= sai), `HARD` Khó (q=3), `GOOD` Được (q=4), `EASY` Dễ (q=5). API nhận `grade`; body cũ `{correct}` vẫn được (true = GOOD, false = AGAIN), gửi cả hai mà mâu thuẫn = 400.
- Đúng (Khó / Được / Dễ): `repetitions + 1`. Khoảng cơ bản: lần 1 = 1 ngày, lần 2 = 3 ngày, sau đó Khó = `max(interval + 1, round(interval × 1.2))`, Được = `round(interval × easeFactor)`, Dễ = `round(interval × easeFactor × 1.3)` (Dễ cũng nhân 1.3 ở 2 lần đầu: 1 → 1, 3 → 4). Khoảng dùng ease **trước** lần trả lời này.
- Ease theo **SM-2 gốc**: `easeFactor += 0.1 − (5 − q) × (0.08 + (5 − q) × 0.02)` → Khó −0,14, Được giữ nguyên, Dễ +0,1; giới hạn **[1.3, 3.0]**. Từ từng sai chỉ hồi ease khi chọn Dễ (đúng như SM-2 gốc).
- Quên: `repetitions = 0`, `interval = 1`, `easeFactor = max(1.3, easeFactor − 0.2)`.
- Học từ mới (Next ở flashcard) tính như Được. Ease factor bắt đầu ở 2.5. Từ có `interval >= 21` thì chuyển trạng thái `MASTERED`.
- `interval` tối đa `MAX_INTERVAL = 3650` ngày (cột `INTERVAL_DAYS` là `NUMBER(5)`).
- **Chỉ từ đã đến hạn** (`next_review_date <= today`) mới được cập nhật SM-2 khi trả lời đúng (mọi mức). **Ôn sớm mà đúng** (dù Khó / Được / Dễ) (từ chưa đến hạn, vd hỏi lại trong phần ôn liên tục) chỉ ghi `STUDY_LOG` + `correct_count`, **không** đổi lịch (`UserWordProgress.recordEarlyCorrect`); nếu không, ôn nhiều lần trong ngày sẽ nhân khoảng cách lên hàng trăm năm. Trả lời **sai** thì luôn áp dụng SM-2 (đặt lại về 1 ngày).

### 5.4b. Hôm nay đã học (thẻ "Hôm nay đã học" ở trang chủ ngôn ngữ, `/today` – route `todayWords`; `/korean/today` – `koreanToday`)
- `views/study/TodayView` + `GET /study/today?lang=`: **mỗi từ học lần đầu hôm nay** (có log `LEARN` hôm nay, cả từ thưởng và từ đã bấm "Đã nhớ") một câu hỏi, cùng 5 dạng câu như Luyện tập, tối đa 200 từ. Chỉ từ mới của hôm nay, không có từ cũ; sang ngày mới danh sách bắt đầu lại (trống thì `EmptyState` + nút Luyện tập).
- **Không ảnh hưởng gì**: `ReviewSession` chạy với `practiceOnly` — không gọi API trả lời (không SM-2, không `STUDY_LOG`, không tính lịch nhiệt / streak), không có hàng Khó · Được · Dễ, không có nút "Đã nhớ" (`allowKnown = false`). Đúng thì tự sang câu sau `AUTO_NEXT_DELAY`; sai / bỏ qua như Luyện tập.
- Trang có số từ hôm nay, "Xem danh sách từ" (từ, loại từ, phiên âm, nghĩa, nút loa), hết lượt thì hiện "Đúng x/y câu đã trả lời", các từ trả lời sai và nút **Ôn lại** (lấy lại câu hỏi, dạng câu chọn lại ngẫu nhiên).

### 5.5. Dashboard (trang chủ sau khi đăng nhập)
- Trang chỉ gồm 2 phần: card "Hôm nay" (nhãn "Hôm nay", lời chào, bên dưới là Tần suất học theo tháng) và Kho từ vựng A1–C2 (§5.6). Không có thẻ số liệu, không có nút nhanh, không có câu tóm tắt hôm nay.
- **Streak** (chưa hiển thị trên giao diện; `GET /stats/dashboard` vẫn trả về) (`stats/service/StreakCalculator.java`, có unit test): số ngày liên tiếp có ít nhất 1 hoạt động trong `STUDY_LOG` **hoặc** 1 bài kỹ năng trong `SKILL_RESULT`, tính tới hôm nay; hôm nay chưa học thì vẫn giữ streak tới hôm qua.
- **Tần suất học theo tháng** (`components/ui/MonthlyHeatmap.vue`, `GET /stats/monthly?month=yyyy-MM`), nằm **trong** card "Hôm nay", dưới lời chào (`variant="hero"`: không khung riêng, ô màu trắng nhạt → đậm trên nền gradient; `variant="card"` là bản thẻ trắng với màu `primary-600`): các ngày trong tháng xếp **1 hàng ngang**, mỗi ngày là một ô nhỏ (không chữ) với số ngày ghi phía trên; màn hẹp thì cuộn ngang trong khung và tự cuộn tới hôm nay. Màu một sắc nhạt → đậm theo **số câu đã làm trong ngày** = câu ôn (từ cũ lẫn từ mới) + câu của bài kỹ năng (`ActivityDay.skillQuestions`, mỗi câu tính 1; mức 0 / 1–199 / 200–499 / 500–799 / 800–999 / ≥1000, mỗi ô chú thích có tooltip khoảng số), có chú thích Ít–Nhiều; hover ô xem chi tiết (title). Dòng tóm tắt có số từ mới đã học và số bài kỹ năng đã làm trong tháng (`skillExercises`). Mặc định tháng hiện tại; xem được 12 tháng gần nhất bằng nút ‹ › hoặc ô chọn tháng (ngoài khoảng đó backend trả lỗi). Hôm nay có viền, ngày chưa tới viền nét đứt. Không có bảng số liệu, không có dòng chi tiết ngày.

### 5.6. Kho từ vựng A1–C2 (trên trang Tổng quan)
- Bảng `VOCAB_LIBRARY` dùng chung (cấp độ, từ, loại từ, phiên âm, nghĩa), ~5.800 từ soạn theo Oxford 3000/5000 + C2, nạp bằng Flyway `V4__vocab_library_data.sql`. Một từ (cùng loại từ) chỉ nằm ở cấp thấp nhất.
- Trang Tổng quan có section **Kho từ vựng** chia 2 phần: **trên** là thẻ "Kho từ vựng của tôi" cùng kích thước và kiểu với một thẻ cấp độ (icon, tên, số đã học / tổng, thanh tiến độ; toàn bộ từ trong kho: tự thêm + đã học từ các cấp độ; mô tả đầy đủ ở tooltip); **dưới** (ngăn bằng đường kẻ) là "Cấp độ A1–C2": 6 thẻ (lưới 3 cột, 2 cột trên mobile) gồm mã cấp, tên, số đã học / tổng, thanh tiến độ — **không** có nhãn "Đang học" hay dòng "Học tiếp/Học ngay"; cấp đang làm nguồn từ mới chỉ có viền nhẹ. Bấm thẻ cấp độ = đổi nguồn từ mới sang cấp đó; bấm "Kho từ vựng của tôi" = nguồn từ mới là từ tự thêm (`USERS.STUDY_LEVEL` null). Cả hai đều vào Luyện tập ngay; đổi cấp bất cứ lúc nào, tiến độ từng cấp giữ nguyên.
- **Luyện tập luôn ôn tất cả từ đã học** của ngôn ngữ đó (tự thêm + từ mọi cấp độ / chủ đề), **không phụ thuộc cấp đang chọn** — cấp đang chọn chỉ quyết định nguồn từ mới (`ReviewService.getRound` không lọc theo cấp). Nguồn từ mới hết hoặc trống (vd chưa tự thêm từ nào) thì vào thẳng phần ôn; chỉ khi không có từ nào để ôn mới hiện trạng thái kho trống.
- Học theo cấp độ: khi cần từ mới, backend chép ngẫu nhiên các từ của cấp đó (chưa có trong kho, theo `LIBRARY_ID` hoặc trùng cả 4 cột) sang `WORDS` kèm `LIBRARY_ID`, rồi học như từ thường. Nên phần ôn tập, Kho từ, thống kê dùng chung dữ liệu. "Kho của tôi" chỉ lấy từ user tự thêm (`LIBRARY_ID` null).
- Tiến độ một cấp = số từ có `LIBRARY_ID` thuộc cấp đó và đã học (trạng thái khác `NEW`).

### 5.7. Ngữ pháp – 12 thì (menu "Ngữ pháp", `/grammar`)
- Nội dung là **file tĩnh** `src/data/grammar/tenses.js` (không dùng DB, không lưu tiến độ). Tự soạn bằng tiếng Việt, đối chiếu British Council LearnEnglish / Cambridge Grammar; không chép nguyên văn nguồn nào.
- `/grammar`: bảng 12 thì chia 3 mốc (Hiện tại / Quá khứ / Tương lai) × 4 dạng (Đơn / Tiếp diễn / Hoàn thành / Hoàn thành tiếp diễn), mỗi thẻ có cấp độ (A1–C1), tên Việt + Anh, công thức khẳng định; bên dưới là **"Các thì dễ nhầm"** (6 cặp, accordion).
- `/grammar/:slug` (route `grammarTense`, `meta.nav = grammar` để menu vẫn sáng): khối tiêu đề gradient `hero` → **Công thức** (khẳng định / phủ định / nghi vấn, kèm dạng với to be nếu có, mỗi dạng 1 ví dụ) → **Cách dùng** (đánh số, ví dụ Anh + Việt) → **Dấu hiệu nhận biết** (chip) → **Trường hợp đặc biệt & lưu ý** → **So sánh với thì khác** (nếu có) → **Bài tập** ở cuối trang (`src/data/grammar/tenseExercises.js`, `GrammarExercises`): 3 cấp chọn bằng tab **Dễ (8) · Trung bình (8) · Khó (6)** = 22 câu/thì, 264 câu cho 12 thì. Dễ: chia động từ thể khẳng định, dấu hiệu rõ; Trung bình: phủ định, nghi vấn, trạng từ, for/since, bất quy tắc; Khó: phân biệt với thì dễ nhầm, động từ trạng thái, đọc ngữ cảnh. 2 dạng câu: **điền** (ô nhập nằm trong câu, Kiểm tra / Enter) và **chọn 1 trong 4** (chỉ tính lần chọn đầu, phương án đã chọn hiện vào chỗ trống, luôn tô xanh đáp án đúng). Đúng thì xanh + giải thích, sai thì đỏ + đáp án + giải thích. Mỗi tab hiện số câu đã làm; mỗi cấp có điểm, dòng "Hoàn thành cấp này!" và nút Làm lại riêng; đổi tab vẫn giữ kết quả. Chỉ chấm trên trình duyệt, không lưu → link thì trước / tiếp theo. Slug sai thì hiện trạng thái rỗng.
- Mọi câu ví dụ có nút loa (`ExampleSentence` + `SpeakButton`). Chấm bài dùng `utils/answer.js` (`matchesAnswer`, chung với câu gõ ở phần ôn): bỏ ký tự ẩn, chuẩn hóa NFC, nháy cong → nháy thẳng (doesn’t = doesn't), gộp khoảng trắng, không phân biệt hoa/thường; mỗi câu có thể có nhiều đáp án chấp nhận (vd dạng rút gọn và đầy đủ).

### 5.8. Bảng động từ bất quy tắc (menu "Bất quy tắc", `/irregular-verbs`)
- File tĩnh `src/data/grammar/irregularVerbs.js`: ~160 động từ, mỗi dòng V1 · V2 · V3 · nghĩa, đánh dấu ★ **thông dụng** (~60). Dạng có "/" là 2 cách đều đúng (learnt/learned, got/gotten). Nhóm quy luật tính tự động từ dạng đầu: **AAA** (cut–cut–cut), **ABB** (V2 = V3), **ABA** (V1 = V3), **ABC** (3 dạng khác nhau).
- Trang có: ô **tìm kiếm** (theo bất kỳ dạng nào hoặc nghĩa, dùng `normalizeAnswer`), **bộ lọc** Tất cả / ★ Thông dụng / A–A–A / A–B–B / A–B–A / A–B–C (kèm mô tả + ví dụ nhóm), số động từ đang hiện, chế độ **Tự kiểm tra** (che V2, V3; bấm ô "Xem" để mở từng ô; đổi bộ lọc hoặc tắt/bật thì che lại), mỗi dòng có **nút loa đọc cả 3 dạng**, mục **Lưu ý** (was/were, read đọc khác, -t/-ed Anh–Anh/Anh–Mỹ, lie–lay–lain vs lie–lied, hang–hanged, V2 vs V3 dùng khi nào). Desktop là bảng, mobile là danh sách thẻ "go – went – gone". Không gọi API, không lưu tiến độ.

### 5.9. Kỹ năng Nghe · Nói · Đọc · Viết (menu phụ tiếng Anh)
- **Không có thanh menu phụ** dưới header: các trang của mỗi ngôn ngữ là **thẻ** (`components/library/SectionCards`, kiểu thẻ ngôn ngữ trên Tổng quan: icon, tên, mô tả, nút "Mở …") ở trang chủ ngôn ngữ (`/english`, `/korean`), ngay dưới khối tiêu đề. Danh sách trang ở `router/sectionMenus.js`, mô tả ở `t.sections.desc`. Các trang con có breadcrumb "Tiếng Anh / Đọc" (trong `AppLayout`) để quay về.
- 4 kỹ năng tiếng Anh: **Nghe** (`/listening`), **Nói** (`/speaking`), **Đọc** (`/reading`, bài `/reading/:slug` – route `readingPassage`, `meta.nav = reading`), **Viết** (`/writing`). Nội dung là **file tĩnh** tự soạn trong `src/data/english/skills/` (`listening.js`, `speaking.js`, `reading.js`, `writing.js`), chia cấp **A1 · A2 · B1 · B2** bằng tab (`components/skills/LevelTabs`). Chấm trên trình duyệt; chữ giao diện ở `locales/skills.js` (khóa `skills` trong `vi.js`).
- **Lưu kết quả** (bảng `SKILL_RESULT`, V12; `composables/useSkillResults`, `components/skills/SkillResult`): **một bài = một bộ câu**, mã bài (`exercise`): Đọc = slug bài; Nghe = `dictation-a1` (8 câu chép chính tả của cấp) và `dialogue-a1-1` (từng hội thoại); Nói = `sentences-a1` và `pairs` (12 cặp âm, không cấp); Viết = `reorder-a1`, `translate-a1`. Làm xong cả bộ thì `POST /skills/results` ghi 1 dòng (số câu đúng / tổng); **đúng** = chép chính tả khớp 100% từ, câu nói ≥ `SPEAKING_PASS` (80%), cặp âm nghe ra đúng từ, sắp xếp / dịch đúng, trắc nghiệm chọn đúng lần đầu (`ChoiceQuiz` phát `complete`). Mỗi bộ hiện "Chưa làm" / "Đã làm (n lần) · cao nhất x/y" và nút **Làm lại cả bộ** khi đã xong; làm lại từng câu sau khi đã lưu **không** lưu lại (tránh đếm trùng trên biểu đồ), chỉ "Làm lại cả bộ" mới bắt đầu lượt mới. Đổi cấp rồi quay lại không lưu lại (trang Nói giữ câu trả lời theo cấp: `keepOnSwitch`). Danh sách bài Đọc có nhãn "Đã làm · x/y" và "Đã làm n/6" của cấp. Lưu lỗi thì hiện `AlertBox`.
- Chấm từng từ dùng chung `utils/wordDiff.js` (`compareWords`: so khớp theo dãy con chung dài nhất, bỏ dấu câu / hoa thường, nháy cong = nháy thẳng, số 0–20 = chữ "eight"; điểm % trừ cả từ thừa) và hiển thị bằng `components/skills/WordCheck` (từ đúng xanh, từ thiếu/sai đỏ). Câu hỏi trắc nghiệm dùng `components/skills/ChoiceQuiz` (chỉ tính lần chọn đầu, tô xanh đáp án đúng, có giải thích).
- **Nghe**: *Chép chính tả* 8 câu/cấp (loa `SpeakButton`, bấm lần 2 nghe chậm; gõ lại → `WordCheck` + nghĩa) và *Nghe hội thoại* 2 bài/cấp (đọc cả đoạn bằng `speak()`, nút Dừng; "Xem lời thoại" có loa từng câu + bản dịch; 2–3 câu hỏi `ChoiceQuiz`).
- **Nói**: 8 câu mẫu/cấp kèm mẹo phát âm, nút micro → `composables/useSpeechRecognition` (Web Speech API `SpeechRecognition`/`webkitSpeechRecognition`, `en-US`, 3 phương án nghe được, lấy phương án khớp nhất) → `WordCheck` + "Máy nghe được". **Cặp âm dễ nhầm** (12 cặp: ship/sheep, three/tree, they/day…): nói từng từ, đúng khi máy nghe ra đúng từ đó. Trình duyệt không hỗ trợ (Firefox) / micro bị chặn / không nghe thấy → `AlertBox` hướng dẫn. Micro chỉ chạy trên **https hoặc localhost**.
- **Đọc**: 28 bài — 6 bài/cấp A1–B2 và 4 bài C1 (tab C1 chỉ có ở trang Đọc). 2 bài đầu mỗi cấp nằm trong `reading.js`, các bài thêm ở `reading/<cấp>.js` và được nối vào `readingLevels`. Từ mới có thể khai báo `forms` khi bài dùng dạng khác (balconies, got used to) để vẫn tô sáng được. Thẻ bài ở `/reading`. Trang bài: khối tiêu đề gradient `hero`, "Nghe cả bài", "Xem bản dịch" (bản dịch dưới từng đoạn); từ mới tô sẵn trong bài (bấm = phát âm + sáng trong danh sách), cột **Từ mới trong bài** có nút **Thêm vào kho ôn tập** (`wordsApi.create`, 409 = "Đã có trong kho"). **Chạm vào từ bất kỳ** trong bài: phát âm + popup (đáy màn hình, trên bottom nav ở mobile; Esc / nút X để đóng) hiện nghĩa trong bài (nếu là từ mới) và các nghĩa trong kho A1–C2 (`GET /library/lookup`, backend thử cả dạng bỏ đuôi -s/-ed/-ing/-er/-est/-ly bằng `library/service/WordForms`; dạng quá khứ bất quy tắc được đổi về V1 bằng `irregularVerbs.js`), mỗi nghĩa có nút **Thêm vào kho ôn tập** → vào "Kho từ vựng của tôi" (từ tự thêm, `LIBRARY_ID` null); cuối bài 3–4 câu hỏi đọc hiểu + điểm, nút Làm lại.
- **Viết**: *Sắp xếp câu* 6 câu/cấp (bấm các ô chữ để ghép, bấm lại để bỏ; Kiểm tra khi dùng hết ô) và *Dịch câu Việt → Anh* 6 câu/cấp (nhiều đáp án chấp nhận, bỏ qua hoa/thường và dấu câu; sai thì `WordCheck` so với đáp án gần nhất). Luôn hiện đáp án mẫu kèm loa.

### 5.10. Chứng chỉ TOEIC · TOPIK (thẻ "Chứng chỉ" ở trang chủ ngôn ngữ)
- Tiếng Anh: **TOEIC** (`/toeic`, bài `/toeic/:level/:test` – route `toeicExam`); tiếng Hàn: **TOPIK** (`/korean/topik`, bài – route `koreanTopikExam`). Cùng giao diện `views/certificate/CertificateView` + `CertificateExamView` (prop `lang`), chữ giao diện ở `locales/certificate.js` (khóa `certificate`).
- Cấp: TOEIC 6 khoảng điểm `T0` (<300) · `T300` (300–450) · `T450` · `T600` · `T750` · `T850` (850–990); TOPIK `TOPIK1`–`TOPIK6`. Mỗi cấp **tối đa 10 đề** (`MAX_TESTS`), hiện TOEIC có đủ 10 đề/cấp, TOPIK 2 đề/cấp; thêm đề = thêm phần tử vào mảng `tests` của file cấp (`data/english/toeic/t600.js`, `data/korean/topik/topik3.js`…), không cần sửa code.
- Mỗi đề **30 câu**, 6 phần: Nghe (6 câu hỏi–đáp 3 lựa chọn, 1 hội thoại × 3, 1 bài nói × 3) + Đọc (8 câu điền, 1 đoạn điền 4 chỗ trống, 2 bài đọc × 3). Dữ liệu viết gọn `[câu hỏi, đáp án, chỉ số đúng, giải thích]`; `buildExam` đánh số 1–30 và **tráo đáp án cố định** theo seed (mulberry32, cùng đề luôn cùng thứ tự). Phần nghe đọc bằng `speak()` (`en-US` / `ko-KR`); trình duyệt không có giọng đọc thì hiện lời thoại.
- **Đạt khi đúng ≥ 80%** (`PASS_PERCENT`, 24/30). Nộp bài (còn câu chưa làm thì hỏi xác nhận) → điểm từng phần, Đạt / Chưa đạt, đáp án + giải thích từng câu, nút Làm lại / Đề tiếp theo / Về danh sách. Đạt hay chưa đạt đều **làm lại được**. Rời trang khi đang làm dở thì hỏi xác nhận.
- Lưu vào `SKILL_RESULT` với `skill = CERT` (V15), `level` = mã cấp ở trên (`Language.parseCertLevel`), `exercise` = `toeic-t600-1` / `topik-topik3-2`. Danh sách đề hiện "Chưa làm" / "Đã đạt" / "Chưa đạt", điểm cao nhất, số lần làm, "Đã đạt x/y đề" của cấp; tab cấp có dấu ✓ khi đạt hết đề. Câu của bài thi được tính vào lịch nhiệt và streak như bài kỹ năng.

## 6. Database

```
USERS               id, username (unique), password_hash, daily_goal, created_at, token_version (V11),
                    recovery_code_hash (V14, null = chưa có mã khôi phục)
WORDS               id, user_id, word, part_of_speech, phonetic, meaning, created_at, updated_at
USER_WORD_PROGRESS  id, user_id, word_id, status (NEW/LEARNING/REVIEW/MASTERED),
                    ease_factor, interval_days, repetitions, next_review_date,
                    last_reviewed_at, correct_count, wrong_count
STUDY_LOG           id, user_id, word_id, activity_type (LEARN/QUIZ/LISTEN), grade (AGAIN/HARD/GOOD/EASY, V13; null với LEARN và log cũ),
                    is_correct, created_at
VOCAB_LIBRARY       id, level_code (A1..C2), word, part_of_speech, phonetic, meaning, note
SKILL_RESULT        id, user_id, language_code, skill (LISTENING/SPEAKING/READING/WRITING/CERT — CERT thêm ở V15), level_code (null được),
                    exercise_key, correct, total, created_at          (V12; 1 dòng / lần làm xong 1 bộ)
```
- `USERS.STUDY_LEVEL` (A1..C2, null = kho tự thêm), `WORDS.LIBRARY_ID` (FK tới VOCAB_LIBRARY, null = tự thêm) — thêm ở V3.
- `NOTE` (V10, trên `VOCAB_LIBRARY` và `WORDS`, không bắt buộc): **mô tả phân biệt** các từ trùng cả nghĩa lẫn loại từ (vd coat "áo khoác dài, dày…" / jacket "áo khoác ngắn tới hông…"). Chỉ soạn cho ~770 mục trong kho có sẵn bị trùng nghĩa, không chứa chính từ đáp án. `WORDS.NOTE` được chép từ kho khi học theo cấp độ (`LibraryRepository.copyToBank`), từ tự thêm không có. Hiện dưới ngữ nghĩa ở mặt sau flashcard và ở gợi ý câu ôn dạng `MEANING`.

- Dùng `GENERATED BY DEFAULT AS IDENTITY`. Tên bảng và cột viết HOA, snake_case.
- Tạo index cho `user_id`, `(user_id, next_review_date)`, `(user_id, status)`.
- Mọi thay đổi schema phải qua file Flyway mới. Không sửa file migration đã chạy.

## 7. API (tiền tố `/api`)

```
POST   /auth/register | /auth/login  # register trả thêm recoveryCode (chỉ lần này)
POST   /auth/reset-password {username, recoveryCode, newPassword} → {token, user, recoveryCode mới}   # sai = 400 INVALID_RECOVERY
GET    /users/me                    PUT /users/me/settings      PUT /users/me/password {currentPassword, newPassword} → {token, user}
POST   /users/me/recovery-code {currentPassword} → {recoveryCode}   DELETE /users/me {currentPassword, username} → 204
       # user: {id, username, dailyGoal, createdAt, hasRecoveryCode}
GET    /words?q=&page=&size=        POST /words      PUT /words/{id}   DELETE /words/{id}
GET    /words/check?word=&partOfSpeech=&phonetic=&meaning=&excludeId=   # kiểm tra trùng khi nhập tay
POST   /words/import                # multipart file
GET    /words/import/template       # tải file mẫu
POST   /study/new?lang=&limit=      POST /study/new/{wordId}/remember   # POST vì có thể chép từ của cấp độ vào kho; remember bấm 2 lần không lỗi
GET    /study/review?lang=&exclude=1,2&ids=3,4&fresh=   # exclude / ids tối đa 200 id (vượt = 400 TOO_MANY_IDS); client chỉ gửi 200 id gần nhất. 1 lượt ôn 20–30 câu {questions: [{word, prompt: LISTEN|MEANING|PHONETIC, answer: CHOICE|TYPE, options}]}
GET    /study/today?lang=           # "Hôm nay đã học": 1 câu / từ học lần đầu hôm nay {questions, learnedCount = số từ}; không lưu gì
POST   /study/review/{wordId}/answer  {answer: CHOICE|TYPE, grade: AGAIN|HARD|GOOD|EASY}   # hoặc {correct} kiểu cũ
GET    /skills/results?skill=READING|CERT&lang=   # [{exercise, level, attempts, bestCorrect, bestTotal, lastCorrect, lastTotal, lastAt}]
POST   /skills/results {language, skill, level, exercise, correct, total}   # 201 + kết quả mới của bộ đó; correct > total / sai mã = 400; CERT: level = T0..T850 (en) / TOPIK1..TOPIK6 (ko)
GET    /stats/dashboard?lang=en     GET  /stats/activity?days=7&lang=      GET /stats/monthly?month=2026-10&lang=
       # activity/monthly: mỗi ngày {date, learned, reviewed, skillQuestions, skillExercises}
       # dashboard: 1 ngôn ngữ (mặc định en, vì mục tiêu ngày tính riêng từng ngôn ngữ); activity/monthly: bỏ lang = mọi ngôn ngữ
GET    /library/levels              # {currentLevel, myBank (toàn bộ kho), levels A1–C2}
GET    /library/lookup?lang=&word=  # nghĩa của 1 từ trong VOCAB_LIBRARY (thử cả dạng bỏ đuôi), tối đa 8 mục
PUT    /library/level {level}       # A1..C2 hoặc null = kho tự thêm
```

## 8. Thiết kế giao diện

Lấy cảm hứng từ phong cách landing page SaaS hiện đại: nền sáng, màu chủ đạo xanh dương, card bo tròn lớn, khoảng trắng rộng, có mockup dashboard ngay trong hero. Chỉ học phong cách, không sao chép logo, tên thương hiệu hay nội dung của bất kỳ template nào.

### 8.1. Design tokens (khai báo trong `tailwind.config.js`)

Giá trị màu đặt trong biến CSS `--c-<token>` ở `src/assets/main.css`: `:root` là giao diện Sáng (bảng dưới), `.dark` trên `<html>` là giao diện Tối **theo kiểu Facebook**: nền `canvas #18191A`, card `surface #242526`, viền `#3E4042`, chữ sáng `ink-900 #E4E6EB` / `ink-500 #B0B3B8`, nút `primary-600 #2D88FF`, nền badge `primary-50 #263951`, màu số liệu và success/danger dịu hơn. Component chỉ dùng tên token, không cần class `dark:`.
- Khối gradient nổi bật (card "Hôm nay", mặt sau flashcard) dùng token `hero-start` / `hero-end` (`from-hero-start to-hero-end`): xanh `#2563EB → #1D4ED8` ở giao diện Sáng, xanh tối `#263951 → #1E2836` ở giao diện Tối. Chữ trên khối này dùng `text-white` / `text-white/80`. Không dùng `bg-white` đặc, dùng `bg-surface`.

| Token | Giá trị | Dùng cho |
|---|---|---|
| `primary-600` | `#2563EB` | Nút chính, link, chữ nhấn trong tiêu đề |
| `primary-700` | `#1D4ED8` | Hover, nền section nổi bật |
| `primary-50` | `#EFF6FF` | Nền badge, icon box |
| `ink-900` | `#0F172A` | Tiêu đề |
| `ink-500` | `#64748B` | Mô tả, chữ phụ |
| `surface` | `#FFFFFF` | Card |
| `canvas` | `#F8FAFC` | Nền trang, xen kẽ giữa các section |
| `border` | `#E2E8F0` | Viền card, input |
| `success` | `#10B981` | Trả lời đúng |
| `danger` | `#EF4444` | Trả lời sai |
| Màu thẻ số liệu | `#14B8A6`, `#8B5CF6`, `#EC4899`, `#2563EB` | Teal, tím, hồng, xanh |

- Font: **Inter** (hỗ trợ tiếng Việt). Riêng phiên âm IPA dùng `font-mono` hoặc font có đủ ký tự IPA.
- Bo góc: card `rounded-2xl` (16px), section lớn và mockup `rounded-3xl` (24px), nút và badge `rounded-full`.
- Đổ bóng nhẹ: `shadow-sm` mặc định, `shadow-xl shadow-primary-600/10` cho mockup ở hero.
- Gradient nhấn: `bg-gradient-to-br from-primary-600 to-primary-700`, cộng một lớp blur xanh mờ phía sau mockup.
- Khoảng cách section: `py-20 md:py-28`. Container `max-w-6xl mx-auto px-4`.

### 8.2. Các mẫu thành phần lặp lại
- **Section label**: badge nhỏ dạng pill (`bg-primary-50 text-primary-600 text-xs font-medium`) đặt trên tiêu đề section.
- **Tiêu đề section**: căn giữa, `text-3xl md:text-4xl font-bold`, có thể tô `text-primary-600` cho 1–2 từ khóa. Đoạn mô tả bên dưới `text-ink-500 max-w-xl mx-auto`.
- **Feature card**: nền trắng, viền mảnh, ảnh minh họa hoặc mock UI nhỏ ở trên, tiêu đề và mô tả ngắn ở dưới.
- **Khối giới thiệu 2 cột**: chữ một bên, mock UI một bên, đổi bên xen kẽ giữa các khối. Có danh sách gạch đầu dòng với icon check xanh.
- **Stat card màu**: nền đặc theo 4 màu số liệu, chữ trắng, số lớn `text-4xl font-bold` và mô tả nhỏ.
- **FAQ**: accordion, mỗi mục là một card có icon `+` hoặc `−` bên phải.
- **CTA banner**: card lớn nền nhạt, tiêu đề lớn bên trái, ảnh chụp app bên phải, có nút chính.

### 8.3. Landing page (`/`, chưa đăng nhập)
Thứ tự các section:
1. **Navbar**: logo bên trái, menu (Tính năng, Cách học, Hỏi đáp), nút "Đăng nhập" (viền) và "Bắt đầu miễn phí" (primary).
2. **Hero**: badge "Học từ vựng thông minh". Tiêu đề lớn căn giữa, ví dụ "Nhớ 20 từ tiếng Anh mỗi ngày với **Flashcard**". Bên dưới là 2 nút và một mockup dashboard thật của app đặt trên nền gradient xanh.
3. **Vấn đề**: "Học trước quên sau?", kèm các chip nỗi đau của người học (học xong quên, không biết phát âm, không có lộ trình...).
4. **Giải pháp**: 3 feature card gồm Flashcard có phát âm, Ôn tập thông minh SM-2, Theo dõi tiến độ.
5. **Các khối 2 cột xen kẽ**: Thêm từ nhanh (form 4 ô + import Excel), Luyện tập (ôn trước rồi học mới, 5 dạng câu hỏi, có 2 câu mẫu thử được: chọn đáp án và gõ từ), Dashboard và streak.
6. **Demo**: section nền gradient `hero` (xanh ở giao diện Sáng, xanh tối ở giao diện Tối), tiêu đề trắng, ảnh mockup dashboard lớn.
7. **Số liệu**: 4 stat card màu (20 từ/ngày, 5 dạng câu hỏi ôn tập, SM-2, 100% miễn phí). Chỉ dùng số liệu thật, không bịa số người dùng.
8. **FAQ**: 4–6 câu hỏi (file Excel cần định dạng gì, có phát âm không, SM-2 là gì...).
9. **CTA banner**: "Bắt đầu xây kho từ vựng của bạn", có nút Đăng ký.
10. **Footer**: logo, mô tả ngắn, các cột link, copyright.

Không làm section bảng giá và không dùng testimonial giả. Nếu cần section nhận xét thì để placeholder và ghi chú TODO.

**Triển khai**: `views/LandingView.vue` ghép các section trong `components/landing/` (mỗi section một file, `DashboardMockup` dùng chung cho Hero và Demo). Toàn bộ chữ nằm ở `locales/landing.js` (gộp vào `vi.js` dưới khóa `landing`). Hiệu ứng hiện dần khi cuộn dùng directive `v-reveal` (tắt khi người dùng bật giảm chuyển động). Route `/` có `guestOnly`: đã đăng nhập thì vào thẳng Tổng quan. File `index.html` ở thư mục gốc chỉ là bản thiết kế tĩnh ban đầu, không dùng trong app.

### 8.4. Giao diện trong app (sau đăng nhập, `AppLayout`)
- **Desktop**: không có sidebar. **Header** dính trên cùng: logo bên trái, menu ở giữa có 4 mục: **Tổng quan · Từ vựng ▾ · Ngữ pháp · Bất quy tắc** (icon + chữ từ `lg`; màn `md` chỉ hiện icon có tooltip để không tràn header; mục đang chọn có `bg-primary-50 text-primary-600`). **Từ vựng** là menu xổ xuống gồm Luyện tập, Kho từ, Thêm từ; mục "Từ vựng" sáng khi đang ở một trong 3 trang đó (`route.meta.nav` cho trang con, vd chi tiết ngữ pháp). Menu đóng khi bấm ra ngoài, nhấn Esc hoặc chuyển trang, **menu người dùng** bên phải (avatar + tên).
- **Menu người dùng** (`UserMenu.vue`, bấm avatar để mở): Tài khoản, Giao diện Sáng/Tối, Đăng xuất.
- **Mobile**: header chỉ còn logo + avatar; menu chính chuyển thành bottom navigation 4 mục (Tổng quan · Từ vựng · Ngữ pháp · Bất quy tắc); bấm "Từ vựng" bật danh sách 3 mục phía trên thanh menu.
- **Dashboard**: card "Hôm nay" (lời chào + lịch nhiệt theo tháng 1 hàng, màu trắng trên gradient), rồi Kho từ vựng A1–C2.
- **Luyện tập**: tiêu đề kèm nhãn chế độ hiện tại ("Ôn từ đã học" / "Học từ mới") và nút "Kết thúc"; không có thông báo giữa các lượt; thanh tiến độ chỉ có ở phần học từ mới (x/mục tiêu hôm nay), phần ôn không có bộ đếm.
- **Flashcard**: thẻ rộng bằng thanh tiến độ (cùng nút Next), `rounded-3xl`, hiệu ứng lật 3D (`transform-style: preserve-3d`, 0.5s). Mặt trước chỉ có từ `text-4xl font-bold`, nút loa, và nút xoay tròn `primary-600` để lật. Mặt sau nền gradient `hero`: loại từ, phiên âm + nút loa nhỏ (`SpeakButton variant="hero"`, trắng mờ) ngay cạnh phiên âm, ngữ nghĩa; chừa khoảng trống dưới cho nút xoay. Bên dưới thẻ là nút Next.
- **Câu ôn** (`components/study/`): `QuestionPrompt` (card gợi ý: nút loa lớn / nghĩa + loại từ / "(loại từ) phiên âm `font-mono`" + nút loa, nghĩa ở dòng dưới), `ChoiceQuestion` (4 lựa chọn lưới 2×2 có số 1–4 ở đầu; chọn đúng thì ô đó `success`, chọn sai thì chỉ ô đó `danger`), `TypeQuestion` (input to căn giữa; hàng nút Gợi ý · Kiểm tra bên trái; gõ sai giữ nguyên chữ đã gõ, để trống thì điền từ đúng vào input), `NextButton` ("Tiếp tục →" bên phải hàng nút), `AnswerFeedback` (hiện dưới câu hỏi khi trả lời đúng, hoặc khi câu gõ trả lời sai), `GradeButtons` (Khó · Được · Dễ sau khi trả lời đúng, nằm trong `ReviewSession` dưới câu hỏi).

### 8.5. Quy tắc chung về UI
- Responsive cho 3 mức `sm`, `md`, `lg`. Không để cuộn ngang ở màn 360px.
- Phím tắt: `Space` lật thẻ, `Enter` / `→` từ tiếp theo, `1–4` chọn đáp án, `Enter` gửi, lưu hoặc tiếp tục (`useKeyboardShortcuts`, tự bỏ qua khi đang gõ trong ô nhập hoặc có popup).
- Mọi nút bấm có trạng thái hover, focus (`ring-2 ring-primary-600/40`), disabled và loading.
- Mọi request API tự bật **loading bar** mỏng trên đầu trang (`TopLoadingBar`); request chạy ngầm (vd kiểm tra trùng khi gõ) gửi kèm `{ silent: true }`. Trang tải nhiều dữ liệu có thêm skeleton.
- Trạng thái rỗng (kho trống, hết từ cần ôn) phải có minh họa, câu hướng dẫn và nút hành động.
- Toàn bộ text trên giao diện viết bằng tiếng Việt, gom vào một chỗ để dễ sửa.

## 9. Quy ước code

**Backend**
- Theo luồng controller → service → repository. Controller chỉ nhận và trả DTO (dùng Java `record`), không trả entity.
- Validate bằng Bean Validation. Xử lý lỗi tập trung ở `@RestControllerAdvice`, trả thông báo lỗi tiếng Việt theo dạng `{ code, message, details }`.
- Mọi query đều lọc theo `userId` của user đang đăng nhập.
- Đặt `@Transactional` ở tầng service. Import Excel đọc file **ngoài** transaction (không giữ kết nối DB lúc parse), chỉ bước insert theo batch (`WordService.insertBatch`) có transaction.
- Vi phạm ràng buộc DB (`DataIntegrityViolationException`, thường do 2 request đua nhau) trả **409 CONFLICT**, không phải 500. `remember` bấm 2 lần cùng lúc thì chạy lại trong transaction mới và trả kết quả bình thường.
- Mật khẩu: BCrypt chỉ nhận 72 **byte** → `@MaxUtf8Bytes` trên mật khẩu đăng ký / mật khẩu mới (400), `Passwords.matches` coi mật khẩu quá dài là sai (không ném lỗi). Đăng nhập với tên không tồn tại vẫn chạy BCrypt với hash giả (không lộ tài khoản qua thời gian phản hồi).
- JWT có claim `ver` = `USERS.TOKEN_VERSION` (V11); `JwtAuthFilter` bỏ token có `ver` cũ (cache 30 giây ở `TokenVersionCache`). Đổi mật khẩu tăng version (thiết bị khác bị đăng xuất) và trả token mới cho phiên hiện tại.
- **Quyết định thiết kế**: kết quả đúng/sai và mức nhớ do client gửi lên (`POST /study/review/{id}/answer {grade}`) và câu hỏi chứa sẵn đáp án. Chấp nhận được vì đây là app học cá nhân, gian lận chỉ hại chính người học; đổi sang chấm ở server chỉ cần khi có bảng xếp hạng / thi đua giữa người dùng.
- Thêm từ bằng tay và import Excel **chỉ cho tiếng Anh** (`WordService.ensureManualEntrySupported`, `?lang=ko` → 400 `MANUAL_ENTRY_NOT_SUPPORTED`); từ tiếng Hàn chỉ đến từ các cấp TOPIK.
- Viết test cho `Sm2Calculator`, `WordService` (kiểm tra trùng), `ExcelImportService`, `ReviewQuestionBuilder` (đáp án nhiễu của trắc nghiệm, bỏ từ "Đã nhớ"), `StreakCalculator`, `Passwords` / `@MaxUtf8Bytes`, `TokenVersionCache`, `WordForms` (tra nghĩa bỏ đuôi), `SkillResultService.validate` (cả cấp chứng chỉ), `RecoveryCodes` + đặt lại mật khẩu (`AuthServiceRecoveryTest`) và tạo mã mới / xóa tài khoản (`UserServiceAccountTest`).

**Frontend**
- Chỉ dùng `<script setup>` và Composition API. Component đặt tên PascalCase.
- Gọi API qua `src/api/`, không gọi axios trực tiếp trong component.
- Axios interceptor tự gắn JWT; khi nhận 401 thì xóa token và chuyển về `/login`.
- Route guard cho các trang cần đăng nhập.
- Phát âm gom vào composable `useSpeech()`, xử lý cả trường hợp trình duyệt không hỗ trợ. Nút loa (`SpeakButton`, loa lớn của câu nghe) dùng `speakTap()`: với mỗi từ, lần bấm 1, 3, 5… đọc tốc độ thường (0.9), lần 2, 4, 6… đọc chậm (`SLOW_RATE` 0.5); bộ đếm dùng chung mọi nút loa theo từ (không phân biệt hoa/thường). Phát tự động (thẻ hiện ra, trả lời đúng) dùng `speak()`, không tính vào lần bấm.
- Chỉ dùng class Tailwind và design token, không hard-code mã màu trong component.

## 10. Cách làm việc với Claude

- Làm theo thứ tự: khởi tạo project → auth/JWT → thêm từ và kho từ → luyện tập (ôn trắc nghiệm + nghe – gõ, học từ mới) → dashboard → landing page. Đã xong toàn bộ lộ trình.
- Mỗi bước: giải thích ngắn, viết code đầy đủ, kèm hướng dẫn chạy thử.
- Trước khi sửa schema DB, thêm thư viện mới hoặc đổi cấu trúc thư mục thì hỏi trước.
- Nếu yêu cầu chưa rõ thì hỏi lại, không tự đoán.
- Không commit secret, không tắt Spring Security để "chạy cho nhanh".

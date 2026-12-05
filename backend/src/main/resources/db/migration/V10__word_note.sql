-- V10: optional NOTE explaining how a word differs from others with the same meaning (e.g. coat vs jacket,
-- both "áo khoác"). Shown under the meaning on the flashcard and in meaning-based review questions.
-- Library notes are written only for entries sharing the same meaning and part of speech with another word.
-- WORDS.NOTE is copied from VOCAB_LIBRARY when a library word is copied into a user's bank.
-- Generated, do not edit by hand.

ALTER TABLE VOCAB_LIBRARY ADD (NOTE VARCHAR2(500 CHAR));
ALTER TABLE WORDS ADD (NOTE VARCHAR2(500 CHAR));

MERGE INTO VOCAB_LIBRARY v
USING (
SELECT LANGUAGE_CODE, WORD, PART_OF_SPEECH, MEANING, NOTE FROM (
  SELECT 'x' LANGUAGE_CODE, 'x' WORD, 'x' PART_OF_SPEECH, 'x' MEANING, 'x' NOTE FROM DUAL WHERE 1 = 0
UNION ALL SELECT 'en', 'afraid', 'adjective', 'sợ hãi', 'thường đứng sau động từ (be ~ of), không đứng trước danh từ' FROM DUAL
UNION ALL SELECT 'en', 'scared', 'adjective', 'sợ hãi', 'thân mật, hay dùng trong nói chuyện hằng ngày' FROM DUAL
UNION ALL SELECT 'en', 'frightened', 'adjective', 'sợ hãi', 'sợ đột ngột vì điều gì đó, trang trọng hơn' FROM DUAL
UNION ALL SELECT 'en', 'agree', 'verb', 'đồng ý', 'từ thông dụng, đi với with / to / that' FROM DUAL
UNION ALL SELECT 'en', 'concur', 'verb', 'đồng ý', 'trang trọng, dùng trong văn bản, cuộc họp' FROM DUAL
UNION ALL SELECT 'en', 'always', 'adverb', 'luôn luôn', 'thông dụng, đứng trước động từ thường' FROM DUAL
UNION ALL SELECT 'en', 'invariably', 'adverb', 'luôn luôn', 'trang trọng, nhấn mạnh "không bao giờ khác đi"' FROM DUAL
UNION ALL SELECT 'en', 'anyone', 'pronoun', 'bất kỳ ai', 'thông dụng hơn, dùng cả nói và viết' FROM DUAL
UNION ALL SELECT 'en', 'anybody', 'pronoun', 'bất kỳ ai', 'thân mật hơn, hay dùng khi nói' FROM DUAL
UNION ALL SELECT 'en', 'apartment', 'noun', 'căn hộ', 'kiểu Mỹ' FROM DUAL
UNION ALL SELECT 'en', 'flat', 'noun', 'căn hộ', 'kiểu Anh' FROM DUAL
UNION ALL SELECT 'en', 'area', 'noun', 'khu vực', 'từ chung cho mọi vùng, khu' FROM DUAL
UNION ALL SELECT 'en', 'zone', 'noun', 'khu vực', 'khu được phân chia cho mục đích riêng (vùng cấm, múi giờ)' FROM DUAL
UNION ALL SELECT 'en', 'begin', 'verb', 'bắt đầu', 'hơi trang trọng hơn, hay dùng cho câu chuyện, sự việc' FROM DUAL
UNION ALL SELECT 'en', 'start', 'verb', 'bắt đầu', 'thông dụng nhất; dùng được cho máy móc, xe (khởi động)' FROM DUAL
UNION ALL SELECT 'en', 'commence', 'verb', 'bắt đầu', 'rất trang trọng (lễ, thủ tục, văn bản)' FROM DUAL
UNION ALL SELECT 'en', 'believe', 'verb', 'tin tưởng', 'tin điều gì đó là thật' FROM DUAL
UNION ALL SELECT 'en', 'trust', 'verb', 'tin tưởng', 'tin cậy vào người / vật, giao phó được' FROM DUAL
UNION ALL SELECT 'en', 'below', 'preposition', 'bên dưới', 'thấp hơn một mức, không nhất thiết sát ngay dưới' FROM DUAL
UNION ALL SELECT 'en', 'underneath', 'preposition', 'bên dưới', 'ngay sát bên dưới, bị che khuất' FROM DUAL
UNION ALL SELECT 'en', 'bicycle', 'noun', 'xe đạp', 'dạng đầy đủ, trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'bike', 'noun', 'xe đạp', 'dạng ngắn, thân mật (cũng có thể là xe máy)' FROM DUAL
UNION ALL SELECT 'en', 'build', 'verb', 'xây dựng', 'thông dụng nhất (nhà, cầu, quan hệ...)' FROM DUAL
UNION ALL SELECT 'en', 'construct', 'verb', 'xây dựng', 'trang trọng, kỹ thuật (công trình lớn, câu, lý thuyết)' FROM DUAL
UNION ALL SELECT 'en', 'buy', 'verb', 'mua', 'thông dụng hằng ngày' FROM DUAL
UNION ALL SELECT 'en', 'purchase', 'verb', 'mua', 'trang trọng, dùng trong kinh doanh, văn bản' FROM DUAL
UNION ALL SELECT 'en', 'bye', 'exclamation', 'tạm biệt', 'thân mật, ngắn gọn' FROM DUAL
UNION ALL SELECT 'en', 'goodbye', 'exclamation', 'tạm biệt', 'đầy đủ, lịch sự hơn' FROM DUAL
UNION ALL SELECT 'en', 'can', 'modal verb', 'có thể', 'khả năng làm được hoặc xin phép thân mật' FROM DUAL
UNION ALL SELECT 'en', 'may', 'modal verb', 'có thể', 'xin phép lịch sự hoặc khả năng xảy ra (có lẽ)' FROM DUAL
UNION ALL SELECT 'en', 'change', 'verb', 'thay đổi', 'thông dụng, thay đổi hoàn toàn hoặc một phần' FROM DUAL
UNION ALL SELECT 'en', 'alter', 'verb', 'thay đổi', 'thay đổi một phần nhỏ (sửa quần áo, kế hoạch), trang trọng hơn' FROM DUAL
UNION ALL SELECT 'en', 'child', 'noun', 'đứa trẻ', 'trung tính, trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'kid', 'noun', 'đứa trẻ', 'thân mật, nói chuyện hằng ngày' FROM DUAL
UNION ALL SELECT 'en', 'choose', 'verb', 'chọn', 'thông dụng, chọn giữa các thứ' FROM DUAL
UNION ALL SELECT 'en', 'opt', 'verb', 'chọn', 'trang trọng, đi với for / to (chọn phương án)' FROM DUAL
UNION ALL SELECT 'en', 'close', 'verb', 'đóng', 'thông dụng, đóng nhẹ nhàng; cũng là kết thúc (cửa hàng, cuộc họp)' FROM DUAL
UNION ALL SELECT 'en', 'shut', 'verb', 'đóng', 'đóng hẳn, thường mạnh hoặc dứt khoát hơn' FROM DUAL
UNION ALL SELECT 'en', 'clothes', 'noun', 'quần áo', 'số nhiều, các món đồ mặc hằng ngày' FROM DUAL
UNION ALL SELECT 'en', 'clothing', 'noun', 'quần áo', 'danh từ không đếm được, trang trọng (ngành may mặc)' FROM DUAL
UNION ALL SELECT 'en', 'coat', 'noun', 'áo khoác', 'áo khoác dài, dày, mặc ngoài cùng khi trời lạnh' FROM DUAL
UNION ALL SELECT 'en', 'jacket', 'noun', 'áo khoác', 'áo khoác ngắn tới hông, nhẹ hơn (cũng là áo vest)' FROM DUAL
UNION ALL SELECT 'en', 'complete', 'verb', 'hoàn thành', 'làm xong hết một việc' FROM DUAL
UNION ALL SELECT 'en', 'accomplish', 'verb', 'hoàn thành', 'đạt được điều khó sau nhiều nỗ lực' FROM DUAL
UNION ALL SELECT 'en', 'cream', 'noun', 'kem', 'kem sữa (váng sữa) hoặc kem bôi da' FROM DUAL
UNION ALL SELECT 'en', 'ice cream', 'noun', 'kem', 'kem lạnh để ăn' FROM DUAL
UNION ALL SELECT 'en', 'create', 'verb', 'tạo ra', 'tạo ra cái mới từ ý tưởng (tác phẩm, sản phẩm)' FROM DUAL
UNION ALL SELECT 'en', 'generate', 'verb', 'tạo ra', 'sinh ra năng lượng, dữ liệu, lợi nhuận, ý tưởng' FROM DUAL
UNION ALL SELECT 'en', 'customer', 'noun', 'khách hàng', 'người mua hàng ở cửa hàng' FROM DUAL
UNION ALL SELECT 'en', 'client', 'noun', 'khách hàng', 'khách dùng dịch vụ chuyên môn (luật sư, ngân hàng)' FROM DUAL
UNION ALL SELECT 'en', 'describe', 'verb', 'miêu tả', 'thông dụng, kể lại đặc điểm bằng lời' FROM DUAL
UNION ALL SELECT 'en', 'depict', 'verb', 'miêu tả', 'miêu tả qua tranh ảnh, phim, nghệ thuật' FROM DUAL
UNION ALL SELECT 'en', 'portray', 'verb', 'miêu tả', 'khắc họa nhân vật, hình ảnh theo một cách nhìn' FROM DUAL
UNION ALL SELECT 'en', 'everybody', 'pronoun', 'mọi người', 'thân mật hơn, hay dùng khi nói' FROM DUAL
UNION ALL SELECT 'en', 'everyone', 'pronoun', 'mọi người', 'thông dụng, dùng cả nói và viết' FROM DUAL
UNION ALL SELECT 'en', 'fact', 'noun', 'sự thật', 'điều có thật, kiểm chứng được' FROM DUAL
UNION ALL SELECT 'en', 'truth', 'noun', 'sự thật', 'sự thật, trái với lời nói dối' FROM DUAL
UNION ALL SELECT 'en', 'false', 'adjective', 'sai', 'không đúng sự thật (thông tin, lời khai)' FROM DUAL
UNION ALL SELECT 'en', 'wrong', 'adjective', 'sai', 'sai nói chung (đáp án, việc làm, đạo đức)' FROM DUAL
UNION ALL SELECT 'en', 'famous', 'adjective', 'nổi tiếng', 'thông dụng nhất' FROM DUAL
UNION ALL SELECT 'en', 'well-known', 'adjective', 'nổi tiếng', 'được nhiều người biết, không nhất thiết lừng lẫy' FROM DUAL
UNION ALL SELECT 'en', 'celebrated', 'adjective', 'nổi tiếng', 'được ca ngợi, nổi danh vì tài năng' FROM DUAL
UNION ALL SELECT 'en', 'renowned', 'adjective', 'nổi tiếng', 'rất trang trọng, nổi danh vì chuyên môn' FROM DUAL
UNION ALL SELECT 'en', 'fantastic', 'adjective', 'tuyệt vời', 'thân mật, rất phổ biến khi nói' FROM DUAL
UNION ALL SELECT 'en', 'wonderful', 'adjective', 'tuyệt vời', 'tuyệt diệu, khiến vui sướng' FROM DUAL
UNION ALL SELECT 'en', 'superb', 'adjective', 'tuyệt vời', 'xuất sắc về chất lượng' FROM DUAL
UNION ALL SELECT 'en', 'fabulous', 'adjective', 'tuyệt vời', 'thân mật, cực kỳ tốt' FROM DUAL
UNION ALL SELECT 'en', 'terrific', 'adjective', 'tuyệt vời', 'thân mật, cực kỳ tốt (đôi khi = khủng khiếp)' FROM DUAL
UNION ALL SELECT 'en', 'farmer', 'noun', 'nông dân', 'người làm nông nói chung (có trang trại)' FROM DUAL
UNION ALL SELECT 'en', 'peasant', 'noun', 'nông dân', 'nông dân nghèo thời xưa, có thể mang nghĩa miệt thị' FROM DUAL
UNION ALL SELECT 'en', 'fast', 'adjective', 'nhanh', 'tốc độ cao khi di chuyển' FROM DUAL
UNION ALL SELECT 'en', 'quick', 'adjective', 'nhanh', 'xảy ra / làm trong thời gian ngắn' FROM DUAL
UNION ALL SELECT 'en', 'feeling', 'noun', 'cảm giác', 'thông dụng, cảm xúc hoặc cảm nhận' FROM DUAL
UNION ALL SELECT 'en', 'feel', 'noun', 'cảm giác', 'cảm giác khi chạm / không khí của nơi chốn (the ~ of)' FROM DUAL
UNION ALL SELECT 'en', 'film', 'noun', 'bộ phim', 'kiểu Anh' FROM DUAL
UNION ALL SELECT 'en', 'movie', 'noun', 'bộ phim', 'kiểu Mỹ' FROM DUAL
UNION ALL SELECT 'en', 'football', 'noun', 'bóng đá', 'kiểu Anh (ở Mỹ là bóng bầu dục)' FROM DUAL
UNION ALL SELECT 'en', 'soccer', 'noun', 'bóng đá', 'kiểu Mỹ' FROM DUAL
UNION ALL SELECT 'en', 'friend', 'noun', 'bạn bè', 'từ chung, thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'mate', 'noun', 'bạn bè', 'thân mật (Anh, Úc), bạn thân / bạn đồng hành' FROM DUAL
UNION ALL SELECT 'en', 'happen', 'verb', 'xảy ra', 'thông dụng nhất' FROM DUAL
UNION ALL SELECT 'en', 'occur', 'verb', 'xảy ra', 'trang trọng hơn, dùng trong văn viết' FROM DUAL
UNION ALL SELECT 'en', 'high', 'adjective', 'cao', 'độ cao của vật, núi, tường; mức độ (giá cao)' FROM DUAL
UNION ALL SELECT 'en', 'tall', 'adjective', 'cao', 'chiều cao của người, cây, tòa nhà (cao và hẹp)' FROM DUAL
UNION ALL SELECT 'en', 'hobby', 'noun', 'sở thích', 'thú vui lúc rảnh' FROM DUAL
UNION ALL SELECT 'en', 'penchant', 'noun', 'sở thích', 'rất trang trọng, thiên hướng thích điều gì (a ~ for)' FROM DUAL
UNION ALL SELECT 'en', 'holiday', 'noun', 'kỳ nghỉ', 'kiểu Anh (cũng là ngày lễ)' FROM DUAL
UNION ALL SELECT 'en', 'vacation', 'noun', 'kỳ nghỉ', 'kiểu Mỹ' FROM DUAL
UNION ALL SELECT 'en', 'however', 'adverb', 'tuy nhiên', 'đầu câu, có dấu phẩy, thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'though', 'adverb', 'tuy nhiên', 'thân mật, thường đặt cuối câu' FROM DUAL
UNION ALL SELECT 'en', 'nevertheless', 'adverb', 'tuy nhiên', 'trang trọng, "dù vậy vẫn"' FROM DUAL
UNION ALL SELECT 'en', 'nonetheless', 'adverb', 'tuy nhiên', 'trang trọng, nghĩa như nevertheless' FROM DUAL
UNION ALL SELECT 'en', 'improve', 'verb', 'cải thiện', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'ameliorate', 'verb', 'cải thiện', 'rất trang trọng (làm cho tình trạng xấu bớt tệ)' FROM DUAL
UNION ALL SELECT 'en', 'include', 'verb', 'bao gồm', 'thông dụng, gồm một phần trong tổng thể' FROM DUAL
UNION ALL SELECT 'en', 'consist', 'verb', 'bao gồm', 'đi với of, liệt kê toàn bộ thành phần' FROM DUAL
UNION ALL SELECT 'en', 'comprise', 'verb', 'bao gồm', 'trang trọng, gồm toàn bộ các phần' FROM DUAL
UNION ALL SELECT 'en', 'encompass', 'verb', 'bao gồm', 'bao trùm phạm vi rộng' FROM DUAL
UNION ALL SELECT 'en', 'interesting', 'adjective', 'thú vị', 'gây tò mò, đáng chú ý' FROM DUAL
UNION ALL SELECT 'en', 'entertaining', 'adjective', 'thú vị', 'mang lại niềm vui, giải trí' FROM DUAL
UNION ALL SELECT 'en', 'join', 'verb', 'tham gia', 'gia nhập, tham gia cùng ai / nhóm' FROM DUAL
UNION ALL SELECT 'en', 'participate', 'verb', 'tham gia', 'trang trọng, đi với in (hoạt động, sự kiện)' FROM DUAL
UNION ALL SELECT 'en', 'journey', 'noun', 'chuyến đi', 'chuyến đi dài, nhấn mạnh quá trình di chuyển' FROM DUAL
UNION ALL SELECT 'en', 'trip', 'noun', 'chuyến đi', 'chuyến đi ngắn, có quay về (du lịch, công tác)' FROM DUAL
UNION ALL SELECT 'en', 'kind', 'noun', 'loại', 'thông dụng, dùng cả nói và viết' FROM DUAL
UNION ALL SELECT 'en', 'sort', 'noun', 'loại', 'thân mật hơn, hay dùng khi nói' FROM DUAL
UNION ALL SELECT 'en', 'later', 'adverb', 'sau đó', 'thông dụng, "lát nữa, sau này"' FROM DUAL
UNION ALL SELECT 'en', 'afterwards', 'adverb', 'sau đó', 'sau một sự việc đã nói tới' FROM DUAL
UNION ALL SELECT 'en', 'subsequently', 'adverb', 'sau đó', 'trang trọng, văn viết' FROM DUAL
UNION ALL SELECT 'en', 'thereafter', 'adverb', 'sau đó', 'rất trang trọng, "từ đó về sau"' FROM DUAL
UNION ALL SELECT 'en', 'learn', 'verb', 'học', 'tiếp thu kiến thức, kỹ năng (kết quả)' FROM DUAL
UNION ALL SELECT 'en', 'study', 'verb', 'học', 'học có hệ thống, nghiên cứu (quá trình)' FROM DUAL
UNION ALL SELECT 'en', 'machine', 'noun', 'máy móc', 'một cỗ máy cụ thể (đếm được)' FROM DUAL
UNION ALL SELECT 'en', 'machinery', 'noun', 'máy móc', 'máy móc nói chung (không đếm được)' FROM DUAL
UNION ALL SELECT 'en', 'many', 'determiner', 'nhiều', 'đi với danh từ đếm được số nhiều' FROM DUAL
UNION ALL SELECT 'en', 'much', 'determiner', 'nhiều', 'đi với danh từ không đếm được' FROM DUAL
UNION ALL SELECT 'en', 'maybe', 'adverb', 'có lẽ', 'thân mật, đầu câu' FROM DUAL
UNION ALL SELECT 'en', 'probably', 'adverb', 'có lẽ', 'khả năng cao (khoảng 80%)' FROM DUAL
UNION ALL SELECT 'en', 'perhaps', 'adverb', 'có lẽ', 'trang trọng hơn một chút, khả năng vừa' FROM DUAL
UNION ALL SELECT 'en', 'presumably', 'adverb', 'có lẽ', 'suy đoán dựa trên lý lẽ' FROM DUAL
UNION ALL SELECT 'en', 'mother', 'noun', 'mẹ', 'trang trọng, trung tính' FROM DUAL
UNION ALL SELECT 'en', 'mum', 'noun', 'mẹ', 'thân mật (Anh), cách gọi trong gia đình' FROM DUAL
UNION ALL SELECT 'en', 'must', 'modal verb', 'phải', 'người nói tự thấy cần (bắt buộc từ bản thân)' FROM DUAL
UNION ALL SELECT 'en', 'have to', 'modal verb', 'phải', 'bắt buộc do quy định, hoàn cảnh bên ngoài' FROM DUAL
UNION ALL SELECT 'en', 'next', 'adjective', 'tiếp theo', 'thông dụng, ngay sau' FROM DUAL
UNION ALL SELECT 'en', 'subsequent', 'adjective', 'tiếp theo', 'trang trọng, xảy ra sau đó' FROM DUAL
UNION ALL SELECT 'en', 'often', 'adverb', 'thường xuyên', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'frequently', 'adverb', 'thường xuyên', 'trang trọng hơn, nhấn mạnh tần suất cao' FROM DUAL
UNION ALL SELECT 'en', 'perfect', 'adjective', 'hoàn hảo', 'thông dụng, không có lỗi' FROM DUAL
UNION ALL SELECT 'en', 'impeccable', 'adjective', 'hoàn hảo', 'rất trang trọng, hoàn hảo không chê vào đâu (cách cư xử, trang phục)' FROM DUAL
UNION ALL SELECT 'en', 'phone', 'noun', 'điện thoại', 'dạng ngắn, thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'telephone', 'noun', 'điện thoại', 'dạng đầy đủ, trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'photo', 'noun', 'bức ảnh', 'dạng ngắn, thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'photograph', 'noun', 'bức ảnh', 'dạng đầy đủ, trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'plane', 'noun', 'máy bay', 'thông dụng, máy bay chở khách' FROM DUAL
UNION ALL SELECT 'en', 'aircraft', 'noun', 'máy bay', 'trang trọng, mọi loại phương tiện bay (số nhiều không đổi)' FROM DUAL
UNION ALL SELECT 'en', 'problem', 'noun', 'vấn đề', 'vấn đề cần giải quyết, rắc rối' FROM DUAL
UNION ALL SELECT 'en', 'issue', 'noun', 'vấn đề', 'vấn đề để bàn luận, tranh cãi' FROM DUAL
UNION ALL SELECT 'en', 'put', 'verb', 'đặt, để', 'thông dụng nhất' FROM DUAL
UNION ALL SELECT 'en', 'lay', 'verb', 'đặt, để', 'đặt nằm xuống cẩn thận' FROM DUAL
UNION ALL SELECT 'en', 'place', 'verb', 'đặt, để', 'đặt cẩn thận vào vị trí, trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'quickly', 'adverb', 'một cách nhanh chóng', 'thông dụng, trong thời gian ngắn' FROM DUAL
UNION ALL SELECT 'en', 'rapidly', 'adverb', 'một cách nhanh chóng', 'tốc độ thay đổi, tăng trưởng rất nhanh' FROM DUAL
UNION ALL SELECT 'en', 'quiet', 'adjective', 'yên tĩnh', 'ít tiếng ồn, thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'tranquil', 'adjective', 'yên tĩnh', 'rất trang trọng, thanh bình, êm đềm' FROM DUAL
UNION ALL SELECT 'en', 'really', 'adverb', 'thực sự', 'thông dụng khi nói' FROM DUAL
UNION ALL SELECT 'en', 'truly', 'adverb', 'thực sự', 'trang trọng, chân thành' FROM DUAL
UNION ALL SELECT 'en', 'result', 'noun', 'kết quả', 'thông dụng, kết quả trực tiếp' FROM DUAL
UNION ALL SELECT 'en', 'outcome', 'noun', 'kết quả', 'kết cục cuối cùng của một quá trình' FROM DUAL
UNION ALL SELECT 'en', 'road', 'noun', 'con đường', 'đường cho xe chạy' FROM DUAL
UNION ALL SELECT 'en', 'pathway', 'noun', 'con đường', 'lối đi bộ, đường mòn; con đường (nghĩa bóng)' FROM DUAL
UNION ALL SELECT 'en', 'say', 'verb', 'nói', 'nói ra lời cụ thể, theo sau là điều được nói' FROM DUAL
UNION ALL SELECT 'en', 'speak', 'verb', 'nói', 'khả năng nói, nói một ngôn ngữ, phát biểu' FROM DUAL
UNION ALL SELECT 'en', 'shop', 'noun', 'cửa hàng', 'kiểu Anh, cửa hàng nhỏ' FROM DUAL
UNION ALL SELECT 'en', 'store', 'noun', 'cửa hàng', 'kiểu Mỹ, hoặc cửa hàng lớn' FROM DUAL
UNION ALL SELECT 'en', 'sick', 'adjective', 'ốm', 'kiểu Mỹ; ở Anh thường là buồn nôn' FROM DUAL
UNION ALL SELECT 'en', 'ill', 'adjective', 'ốm', 'kiểu Anh, không đứng trước danh từ' FROM DUAL
UNION ALL SELECT 'en', 'some', 'determiner', 'một vài', 'một ít, không rõ số lượng' FROM DUAL
UNION ALL SELECT 'en', 'several', 'determiner', 'một vài', 'nhiều hơn 2 nhưng không nhiều' FROM DUAL
UNION ALL SELECT 'en', 'somebody', 'pronoun', 'ai đó', 'thân mật hơn, hay dùng khi nói' FROM DUAL
UNION ALL SELECT 'en', 'someone', 'pronoun', 'ai đó', 'thông dụng, dùng cả nói và viết' FROM DUAL
UNION ALL SELECT 'en', 'sometimes', 'adverb', 'thỉnh thoảng', 'thông dụng, tần suất trung bình' FROM DUAL
UNION ALL SELECT 'en', 'occasionally', 'adverb', 'thỉnh thoảng', 'thỉnh thoảng lắm, ít hơn' FROM DUAL
UNION ALL SELECT 'en', 'stop', 'verb', 'dừng lại', 'thông dụng nhất' FROM DUAL
UNION ALL SELECT 'en', 'halt', 'verb', 'dừng lại', 'trang trọng, dừng hẳn đột ngột' FROM DUAL
UNION ALL SELECT 'en', 'story', 'noun', 'câu chuyện', 'thông dụng, câu chuyện thật hoặc hư cấu' FROM DUAL
UNION ALL SELECT 'en', 'tale', 'noun', 'câu chuyện', 'chuyện kể, truyện cổ, thường hư cấu' FROM DUAL
UNION ALL SELECT 'en', 'teenager', 'noun', 'thanh thiếu niên', 'thông dụng, tuổi 13–19' FROM DUAL
UNION ALL SELECT 'en', 'adolescent', 'noun', 'thanh thiếu niên', 'trang trọng, y học, tâm lý học' FROM DUAL
UNION ALL SELECT 'en', 'television', 'noun', 'ti vi', 'dạng đầy đủ' FROM DUAL
UNION ALL SELECT 'en', 'TV', 'noun', 'ti vi', 'dạng viết tắt, thân mật' FROM DUAL
UNION ALL SELECT 'en', 'topic', 'noun', 'chủ đề', 'đề tài để nói, viết' FROM DUAL
UNION ALL SELECT 'en', 'theme', 'noun', 'chủ đề', 'ý tưởng chính xuyên suốt tác phẩm, sự kiện' FROM DUAL
UNION ALL SELECT 'en', 'useful', 'adjective', 'hữu ích', 'có ích, dùng được việc' FROM DUAL
UNION ALL SELECT 'en', 'helpful', 'adjective', 'hữu ích', 'sẵn lòng giúp đỡ (người) hoặc giúp ích' FROM DUAL
UNION ALL SELECT 'en', 'usually', 'adverb', 'thường thường', 'thông dụng, chỉ thói quen' FROM DUAL
UNION ALL SELECT 'en', 'commonly', 'adverb', 'thường thường', 'phổ biến, nhiều người làm' FROM DUAL
UNION ALL SELECT 'en', 'wait', 'verb', 'chờ đợi', 'thông dụng, đi với for' FROM DUAL
UNION ALL SELECT 'en', 'await', 'verb', 'chờ đợi', 'trang trọng, không cần for' FROM DUAL
UNION ALL SELECT 'en', 'website', 'noun', 'trang web', 'cả trang web gồm nhiều trang' FROM DUAL
UNION ALL SELECT 'en', 'web page', 'noun', 'trang web', 'một trang đơn lẻ trong website' FROM DUAL
UNION ALL SELECT 'en', 'achieve', 'verb', 'đạt được', 'đạt được mục tiêu nhờ nỗ lực' FROM DUAL
UNION ALL SELECT 'en', 'obtain', 'verb', 'đạt được', 'trang trọng, có được thứ gì (giấy phép, thông tin)' FROM DUAL
UNION ALL SELECT 'en', 'attain', 'verb', 'đạt được', 'trang trọng, đạt tới mức độ cao' FROM DUAL
UNION ALL SELECT 'en', 'affect', 'verb', 'ảnh hưởng', 'tác động (thường tiêu cực, trực tiếp)' FROM DUAL
UNION ALL SELECT 'en', 'influence', 'verb', 'ảnh hưởng', 'ảnh hưởng gián tiếp tới suy nghĩ, hành vi' FROM DUAL
UNION ALL SELECT 'en', 'allow', 'verb', 'cho phép', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'permit', 'verb', 'cho phép', 'trang trọng, chính thức (luật, quy định)' FROM DUAL
UNION ALL SELECT 'en', 'almost', 'adverb', 'gần như', 'dùng được với any, no, never' FROM DUAL
UNION ALL SELECT 'en', 'nearly', 'adverb', 'gần như', 'kiểu Anh hay dùng, gần đạt tới con số' FROM DUAL
UNION ALL SELECT 'en', 'although', 'conjunction', 'mặc dù', 'thông dụng, đầu mệnh đề' FROM DUAL
UNION ALL SELECT 'en', 'though', 'conjunction', 'mặc dù', 'thân mật hơn' FROM DUAL
UNION ALL SELECT 'en', 'albeit', 'conjunction', 'mặc dù', 'rất trang trọng, đi với cụm từ ngắn' FROM DUAL
UNION ALL SELECT 'en', 'amount', 'noun', 'số lượng', 'đi với danh từ không đếm được' FROM DUAL
UNION ALL SELECT 'en', 'quantity', 'noun', 'số lượng', 'số lượng đo đếm được, trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'appearance', 'noun', 'vẻ bề ngoài', 'vẻ ngoài nói chung' FROM DUAL
UNION ALL SELECT 'en', 'semblance', 'noun', 'vẻ bề ngoài', 'rất trang trọng, chỉ có vẻ như vậy (a ~ of)' FROM DUAL
UNION ALL SELECT 'en', 'arrange', 'verb', 'sắp xếp', 'sắp đặt, bố trí; tổ chức sự kiện' FROM DUAL
UNION ALL SELECT 'en', 'sort', 'verb', 'sắp xếp', 'sắp xếp theo thứ tự (dữ liệu, tăng / giảm)' FROM DUAL
UNION ALL SELECT 'en', 'attractive', 'adjective', 'hấp dẫn', 'có sức hút về ngoại hình' FROM DUAL
UNION ALL SELECT 'en', 'appealing', 'adjective', 'hấp dẫn', 'hấp dẫn, khiến muốn thử' FROM DUAL
UNION ALL SELECT 'en', 'fascinating', 'adjective', 'hấp dẫn', 'cực kỳ cuốn hút, lôi cuốn' FROM DUAL
UNION ALL SELECT 'en', 'audience', 'noun', 'khán giả', 'khán giả xem biểu diễn, nghe' FROM DUAL
UNION ALL SELECT 'en', 'spectator', 'noun', 'khán giả', 'người xem thể thao, sự kiện' FROM DUAL
UNION ALL SELECT 'en', 'before', 'adverb', 'trước đây', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'previously', 'adverb', 'trước đây', 'trang trọng, văn viết' FROM DUAL
UNION ALL SELECT 'en', 'certainly', 'adverb', 'chắc chắn', 'trang trọng hơn, đồng ý lịch sự' FROM DUAL
UNION ALL SELECT 'en', 'definitely', 'adverb', 'chắc chắn', 'nhấn mạnh, rất chắc chắn' FROM DUAL
UNION ALL SELECT 'en', 'surely', 'adverb', 'chắc chắn', 'thể hiện ngạc nhiên hoặc mong đợi đồng ý' FROM DUAL
UNION ALL SELECT 'en', 'chance', 'noun', 'cơ hội', 'khả năng xảy ra hoặc cơ hội (thân mật)' FROM DUAL
UNION ALL SELECT 'en', 'opportunity', 'noun', 'cơ hội', 'cơ hội tốt để làm điều gì' FROM DUAL
UNION ALL SELECT 'en', 'check', 'noun', 'sự kiểm tra', 'kiểm tra nhanh' FROM DUAL
UNION ALL SELECT 'en', 'testing', 'noun', 'sự kiểm tra', 'thử nghiệm, chạy thử' FROM DUAL
UNION ALL SELECT 'en', 'inspection', 'noun', 'sự kiểm tra', 'kiểm tra chính thức, kỹ lưỡng' FROM DUAL
UNION ALL SELECT 'en', 'chef', 'noun', 'đầu bếp', 'đầu bếp chuyên nghiệp ở nhà hàng' FROM DUAL
UNION ALL SELECT 'en', 'cook', 'noun', 'đầu bếp', 'người nấu ăn nói chung' FROM DUAL
UNION ALL SELECT 'en', 'choice', 'noun', 'sự lựa chọn', 'thông dụng, quyền / hành động chọn' FROM DUAL
UNION ALL SELECT 'en', 'selection', 'noun', 'sự lựa chọn', 'tập hợp đã được chọn lọc' FROM DUAL
UNION ALL SELECT 'en', 'clear', 'adjective', 'rõ ràng', 'dễ hiểu, dễ thấy' FROM DUAL
UNION ALL SELECT 'en', 'explicit', 'adjective', 'rõ ràng', 'nói rõ ràng, trực tiếp, không ẩn ý' FROM DUAL
UNION ALL SELECT 'en', 'clever', 'adjective', 'thông minh', 'lanh lợi, nhanh trí (Anh)' FROM DUAL
UNION ALL SELECT 'en', 'intelligent', 'adjective', 'thông minh', 'trí tuệ cao, hiểu nhanh' FROM DUAL
UNION ALL SELECT 'en', 'competition', 'noun', 'cuộc thi', 'thông dụng, cạnh tranh nói chung' FROM DUAL
UNION ALL SELECT 'en', 'contest', 'noun', 'cuộc thi', 'cuộc thi có giải, có người thắng' FROM DUAL
UNION ALL SELECT 'en', 'completely', 'adverb', 'hoàn toàn', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'totally', 'adverb', 'hoàn toàn', 'thân mật, hay dùng khi nói' FROM DUAL
UNION ALL SELECT 'en', 'entirely', 'adverb', 'hoàn toàn', 'trang trọng hơn' FROM DUAL
UNION ALL SELECT 'en', 'utterly', 'adverb', 'hoàn toàn', 'thường đi với từ tiêu cực' FROM DUAL
UNION ALL SELECT 'en', 'wholly', 'adverb', 'hoàn toàn', 'rất trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'corner', 'noun', 'góc', 'góc phòng, góc phố' FROM DUAL
UNION ALL SELECT 'en', 'angle', 'noun', 'góc', 'góc (độ) hình học, góc nhìn' FROM DUAL
UNION ALL SELECT 'en', 'correctly', 'adverb', 'một cách chính xác', 'đúng, không sai' FROM DUAL
UNION ALL SELECT 'en', 'precisely', 'adverb', 'một cách chính xác', 'chính xác tuyệt đối, đúng y' FROM DUAL
UNION ALL SELECT 'en', 'crime', 'noun', 'tội phạm', 'tội ác, hành vi phạm tội' FROM DUAL
UNION ALL SELECT 'en', 'criminal', 'noun', 'tội phạm', 'kẻ phạm tội (người)' FROM DUAL
UNION ALL SELECT 'en', 'dark', 'noun', 'bóng tối', 'bóng tối, đi với the (in the ~)' FROM DUAL
UNION ALL SELECT 'en', 'darkness', 'noun', 'bóng tối', 'trạng thái tối, trang trọng hơn' FROM DUAL
UNION ALL SELECT 'en', 'deal', 'verb', 'giải quyết, xử lý', 'đi với with, xử lý việc, người' FROM DUAL
UNION ALL SELECT 'en', 'tackle', 'verb', 'giải quyết, xử lý', 'bắt tay giải quyết vấn đề khó' FROM DUAL
UNION ALL SELECT 'en', 'device', 'noun', 'thiết bị', 'một thiết bị nhỏ, cụ thể' FROM DUAL
UNION ALL SELECT 'en', 'equipment', 'noun', 'thiết bị', 'thiết bị nói chung (không đếm được)' FROM DUAL
UNION ALL SELECT 'en', 'disaster', 'noun', 'thảm họa', 'thông dụng, tai họa lớn' FROM DUAL
UNION ALL SELECT 'en', 'catastrophe', 'noun', 'thảm họa', 'trang trọng, thảm họa nghiêm trọng' FROM DUAL
UNION ALL SELECT 'en', 'discover', 'verb', 'khám phá', 'tìm ra điều chưa biết' FROM DUAL
UNION ALL SELECT 'en', 'explore', 'verb', 'khám phá', 'đi khám phá, tìm hiểu nơi chốn' FROM DUAL
UNION ALL SELECT 'en', 'disease', 'noun', 'bệnh tật', 'căn bệnh cụ thể, lây hoặc nghiêm trọng' FROM DUAL
UNION ALL SELECT 'en', 'illness', 'noun', 'bệnh tật', 'tình trạng bị ốm nói chung' FROM DUAL
UNION ALL SELECT 'en', 'document', 'noun', 'tài liệu', 'một tài liệu cụ thể (đếm được)' FROM DUAL
UNION ALL SELECT 'en', 'documentation', 'noun', 'tài liệu', 'tài liệu hướng dẫn nói chung' FROM DUAL
UNION ALL SELECT 'en', 'employee', 'noun', 'nhân viên', 'một nhân viên' FROM DUAL
UNION ALL SELECT 'en', 'staff', 'noun', 'nhân viên', 'toàn bộ nhân viên (tập thể)' FROM DUAL
UNION ALL SELECT 'en', 'engine', 'noun', 'động cơ', 'động cơ xe, máy bay (đốt nhiên liệu)' FROM DUAL
UNION ALL SELECT 'en', 'motor', 'noun', 'động cơ', 'mô tơ điện' FROM DUAL
UNION ALL SELECT 'en', 'motive', 'noun', 'động cơ', 'động cơ, lý do hành động' FROM DUAL
UNION ALL SELECT 'en', 'error', 'noun', 'lỗi', 'lỗi do nhầm, trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'fault', 'noun', 'lỗi', 'lỗi do ai, trách nhiệm; trục trặc' FROM DUAL
UNION ALL SELECT 'en', 'especially', 'adverb', 'đặc biệt là', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'particularly', 'adverb', 'đặc biệt là', 'trang trọng hơn một chút' FROM DUAL
UNION ALL SELECT 'en', 'everyday', 'adjective', 'hằng ngày', 'viết liền, nghĩa là bình thường, thường ngày' FROM DUAL
UNION ALL SELECT 'en', 'daily', 'adjective', 'hằng ngày', 'diễn ra mỗi ngày' FROM DUAL
UNION ALL SELECT 'en', 'evidence', 'noun', 'bằng chứng', 'bằng chứng nói chung (không đếm được)' FROM DUAL
UNION ALL SELECT 'en', 'proof', 'noun', 'bằng chứng', 'bằng chứng xác thực, chứng minh' FROM DUAL
UNION ALL SELECT 'en', 'exact', 'adjective', 'chính xác', 'đúng y, không hơn không kém' FROM DUAL
UNION ALL SELECT 'en', 'accurate', 'adjective', 'chính xác', 'chính xác, không có lỗi' FROM DUAL
UNION ALL SELECT 'en', 'precise', 'adjective', 'chính xác', 'chi tiết, rõ ràng, chính xác tới từng chút' FROM DUAL
UNION ALL SELECT 'en', 'except', 'preposition', 'ngoại trừ', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'but', 'preposition', 'ngoại trừ', 'dùng sau all, nothing, everyone...' FROM DUAL
UNION ALL SELECT 'en', 'expert', 'noun', 'chuyên gia', 'người giỏi chuyên môn' FROM DUAL
UNION ALL SELECT 'en', 'specialist', 'noun', 'chuyên gia', 'chuyên gia một lĩnh vực hẹp (bác sĩ chuyên khoa)' FROM DUAL
UNION ALL SELECT 'en', 'extremely', 'adverb', 'cực kỳ', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'super', 'adverb', 'cực kỳ', 'thân mật' FROM DUAL
UNION ALL SELECT 'en', 'fair', 'adjective', 'công bằng', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'equitable', 'adjective', 'công bằng', 'rất trang trọng (phân chia công bằng)' FROM DUAL
UNION ALL SELECT 'en', 'finally', 'adverb', 'cuối cùng', 'sau một thời gian dài; điều cuối cùng' FROM DUAL
UNION ALL SELECT 'en', 'eventually', 'adverb', 'cuối cùng', 'sau nhiều trở ngại, chậm trễ' FROM DUAL
UNION ALL SELECT 'en', 'fix', 'verb', 'sửa chữa', 'thông dụng, sửa nhanh' FROM DUAL
UNION ALL SELECT 'en', 'repair', 'verb', 'sửa chữa', 'sửa chữa đồ hỏng' FROM DUAL
UNION ALL SELECT 'en', 'rectify', 'verb', 'sửa chữa', 'rất trang trọng, sửa lỗi sai' FROM DUAL
UNION ALL SELECT 'en', 'focus', 'verb', 'tập trung', 'đi với on, chung chung' FROM DUAL
UNION ALL SELECT 'en', 'concentrate', 'verb', 'tập trung', 'tập trung tinh thần, sức lực' FROM DUAL
UNION ALL SELECT 'en', 'huge', 'adjective', 'khổng lồ', 'thông dụng, rất lớn' FROM DUAL
UNION ALL SELECT 'en', 'giant', 'adjective', 'khổng lồ', 'rất lớn, thường đứng trước danh từ' FROM DUAL
UNION ALL SELECT 'en', 'impossible', 'adjective', 'không thể', 'không thể xảy ra' FROM DUAL
UNION ALL SELECT 'en', 'unable', 'adjective', 'không thể', 'ai đó không thể làm (be ~ to)' FROM DUAL
UNION ALL SELECT 'en', 'injury', 'noun', 'vết thương', 'chấn thương do tai nạn' FROM DUAL
UNION ALL SELECT 'en', 'wound', 'noun', 'vết thương', 'vết thương do dao, súng' FROM DUAL
UNION ALL SELECT 'en', 'instruction', 'noun', 'sự hướng dẫn', 'chỉ dẫn cụ thể (đếm được)' FROM DUAL
UNION ALL SELECT 'en', 'guidance', 'noun', 'sự hướng dẫn', 'lời khuyên, định hướng (không đếm được)' FROM DUAL
UNION ALL SELECT 'en', 'lab', 'noun', 'phòng thí nghiệm', 'dạng ngắn, thân mật' FROM DUAL
UNION ALL SELECT 'en', 'laboratory', 'noun', 'phòng thí nghiệm', 'dạng đầy đủ' FROM DUAL
UNION ALL SELECT 'en', 'lawyer', 'noun', 'luật sư', 'từ chung' FROM DUAL
UNION ALL SELECT 'en', 'attorney', 'noun', 'luật sư', 'kiểu Mỹ' FROM DUAL
UNION ALL SELECT 'en', 'lazy', 'adjective', 'lười biếng', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'indolent', 'adjective', 'lười biếng', 'rất trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'lift', 'verb', 'nâng lên', 'nhấc lên bằng sức' FROM DUAL
UNION ALL SELECT 'en', 'raise', 'verb', 'nâng lên', 'nâng lên (tay, giá, mức)' FROM DUAL
UNION ALL SELECT 'en', 'lorry', 'noun', 'xe tải', 'kiểu Anh' FROM DUAL
UNION ALL SELECT 'en', 'truck', 'noun', 'xe tải', 'kiểu Mỹ' FROM DUAL
UNION ALL SELECT 'en', 'lucky', 'adjective', 'may mắn', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'fortunate', 'adjective', 'may mắn', 'trang trọng hơn' FROM DUAL
UNION ALL SELECT 'en', 'major', 'adjective', 'chính, chủ yếu', 'lớn, quan trọng' FROM DUAL
UNION ALL SELECT 'en', 'principal', 'adjective', 'chính, chủ yếu', 'chính, quan trọng nhất' FROM DUAL
UNION ALL SELECT 'en', 'manager', 'noun', 'người quản lý', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'superintendent', 'noun', 'người quản lý', 'người giám sát, quản lý công trình / tòa nhà' FROM DUAL
UNION ALL SELECT 'en', 'mostly', 'adverb', 'chủ yếu', 'phần lớn, thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'mainly', 'adverb', 'chủ yếu', 'chủ yếu, lý do chính' FROM DUAL
UNION ALL SELECT 'en', 'primarily', 'adverb', 'chủ yếu', 'trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'predominantly', 'adverb', 'chủ yếu', 'rất trang trọng, chiếm ưu thế' FROM DUAL
UNION ALL SELECT 'en', 'necessary', 'adjective', 'cần thiết', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'requisite', 'adjective', 'cần thiết', 'rất trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'normal', 'adjective', 'bình thường', 'chuẩn, như thường lệ' FROM DUAL
UNION ALL SELECT 'en', 'ordinary', 'adjective', 'bình thường', 'tầm thường, bình thường' FROM DUAL
UNION ALL SELECT 'en', 'own', 'verb', 'sở hữu', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'possess', 'verb', 'sở hữu', 'trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'please', 'verb', 'làm hài lòng', 'làm ai vui' FROM DUAL
UNION ALL SELECT 'en', 'satisfy', 'verb', 'làm hài lòng', 'đáp ứng yêu cầu' FROM DUAL
UNION ALL SELECT 'en', 'gratify', 'verb', 'làm hài lòng', 'rất trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'pleased', 'adjective', 'hài lòng', 'vui vì điều gì' FROM DUAL
UNION ALL SELECT 'en', 'satisfied', 'adjective', 'hài lòng', 'hài lòng vì đáp ứng mong đợi' FROM DUAL
UNION ALL SELECT 'en', 'content', 'adjective', 'hài lòng', 'không đứng trước danh từ, bằng lòng' FROM DUAL
UNION ALL SELECT 'en', 'prison', 'noun', 'nhà tù', 'thông dụng (Anh), giam lâu' FROM DUAL
UNION ALL SELECT 'en', 'jail', 'noun', 'nhà tù', 'kiểu Mỹ, giam ngắn hạn' FROM DUAL
UNION ALL SELECT 'en', 'prize', 'noun', 'giải thưởng', 'phần thưởng cuộc thi, xổ số' FROM DUAL
UNION ALL SELECT 'en', 'award', 'noun', 'giải thưởng', 'giải thưởng chính thức vì thành tích' FROM DUAL
UNION ALL SELECT 'en', 'produce', 'verb', 'sản xuất', 'thông dụng, sản xuất / tạo ra' FROM DUAL
UNION ALL SELECT 'en', 'manufacture', 'verb', 'sản xuất', 'sản xuất hàng loạt bằng máy' FROM DUAL
UNION ALL SELECT 'en', 'progress', 'noun', 'sự tiến bộ', 'không đếm được, tiến bộ dần' FROM DUAL
UNION ALL SELECT 'en', 'advance', 'noun', 'sự tiến bộ', 'bước tiến lớn (khoa học, kỹ thuật)' FROM DUAL
UNION ALL SELECT 'en', 'protect', 'verb', 'bảo vệ', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'safeguard', 'verb', 'bảo vệ', 'trang trọng, bảo vệ quyền lợi' FROM DUAL
UNION ALL SELECT 'en', 'rate', 'noun', 'tỷ lệ', 'tốc độ, tỷ lệ (tăng trưởng, sinh)' FROM DUAL
UNION ALL SELECT 'en', 'proportion', 'noun', 'tỷ lệ', 'tỷ lệ phần trăm trong tổng thể' FROM DUAL
UNION ALL SELECT 'en', 'realize', 'verb', 'nhận ra', 'nhận thức ra sự thật' FROM DUAL
UNION ALL SELECT 'en', 'recognize', 'verb', 'nhận ra', 'nhận ra người, vật đã biết' FROM DUAL
UNION ALL SELECT 'en', 'recently', 'adverb', 'gần đây', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'lately', 'adverb', 'gần đây', 'dùng với thì hiện tại hoàn thành' FROM DUAL
UNION ALL SELECT 'en', 'reduce', 'verb', 'giảm', 'làm giảm (chủ động)' FROM DUAL
UNION ALL SELECT 'en', 'decrease', 'verb', 'giảm', 'giảm đi (tự thay đổi hoặc làm giảm)' FROM DUAL
UNION ALL SELECT 'en', 'relationship', 'noun', 'mối quan hệ', 'mối quan hệ giữa người với người' FROM DUAL
UNION ALL SELECT 'en', 'relation', 'noun', 'mối quan hệ', 'quan hệ giữa sự vật, nhà nước; người thân' FROM DUAL
UNION ALL SELECT 'en', 'remove', 'verb', 'loại bỏ', 'thông dụng, bỏ ra' FROM DUAL
UNION ALL SELECT 'en', 'eliminate', 'verb', 'loại bỏ', 'loại bỏ hoàn toàn' FROM DUAL
UNION ALL SELECT 'en', 'rent', 'verb', 'thuê', 'thuê nhà, xe (trả tiền định kỳ)' FROM DUAL
UNION ALL SELECT 'en', 'hire', 'verb', 'thuê', 'thuê người làm, thuê đồ ngắn hạn' FROM DUAL
UNION ALL SELECT 'en', 'replace', 'verb', 'thay thế', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'supersede', 'verb', 'thay thế', 'rất trang trọng, thay thế cái cũ đã lỗi thời' FROM DUAL
UNION ALL SELECT 'en', 'reporter', 'noun', 'phóng viên', 'phóng viên đưa tin' FROM DUAL
UNION ALL SELECT 'en', 'correspondent', 'noun', 'phóng viên', 'phóng viên thường trú ở nước ngoài' FROM DUAL
UNION ALL SELECT 'en', 'request', 'noun', 'yêu cầu', 'lời yêu cầu, đề nghị' FROM DUAL
UNION ALL SELECT 'en', 'requirement', 'noun', 'yêu cầu', 'điều kiện bắt buộc' FROM DUAL
UNION ALL SELECT 'en', 'scary', 'adjective', 'đáng sợ', 'thân mật' FROM DUAL
UNION ALL SELECT 'en', 'frightening', 'adjective', 'đáng sợ', 'trang trọng hơn' FROM DUAL
UNION ALL SELECT 'en', 'search', 'verb', 'tìm kiếm', 'thông dụng, lục tìm kỹ (đi với for)' FROM DUAL
UNION ALL SELECT 'en', 'seek', 'verb', 'tìm kiếm', 'trang trọng, tìm (lời khuyên, sự giúp đỡ)' FROM DUAL
UNION ALL SELECT 'en', 'solve', 'verb', 'giải quyết', 'giải quyết vấn đề, câu đố' FROM DUAL
UNION ALL SELECT 'en', 'resolve', 'verb', 'giải quyết', 'giải quyết mâu thuẫn, tranh chấp' FROM DUAL
UNION ALL SELECT 'en', 'suggestion', 'noun', 'lời gợi ý', 'đề xuất, lời đề nghị' FROM DUAL
UNION ALL SELECT 'en', 'hint', 'noun', 'lời gợi ý', 'gợi ý nhỏ, ám chỉ' FROM DUAL
UNION ALL SELECT 'en', 'symbol', 'noun', 'biểu tượng', 'biểu tượng nói chung' FROM DUAL
UNION ALL SELECT 'en', 'icon', 'noun', 'biểu tượng', 'biểu tượng trên màn hình máy tính' FROM DUAL
UNION ALL SELECT 'en', 'target', 'noun', 'mục tiêu', 'mục tiêu cụ thể, con số' FROM DUAL
UNION ALL SELECT 'en', 'objective', 'noun', 'mục tiêu', 'mục tiêu chiến lược, trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'top', 'noun', 'đỉnh', 'phần trên cùng' FROM DUAL
UNION ALL SELECT 'en', 'peak', 'noun', 'đỉnh', 'đỉnh núi, đỉnh điểm' FROM DUAL
UNION ALL SELECT 'en', 'variety', 'noun', 'sự đa dạng', 'nhiều loại khác nhau' FROM DUAL
UNION ALL SELECT 'en', 'diversity', 'noun', 'sự đa dạng', 'đa dạng về văn hóa, sắc tộc' FROM DUAL
UNION ALL SELECT 'en', 'war', 'noun', 'chiến tranh', 'cuộc chiến cụ thể' FROM DUAL
UNION ALL SELECT 'en', 'warfare', 'noun', 'chiến tranh', 'hoạt động chiến tranh nói chung' FROM DUAL
UNION ALL SELECT 'en', 'while', 'conjunction', 'trong khi', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'whilst', 'conjunction', 'trong khi', 'kiểu Anh, trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'whole', 'adjective', 'toàn bộ', 'đi với the / a, thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'entire', 'adjective', 'toàn bộ', 'nhấn mạnh hơn' FROM DUAL
UNION ALL SELECT 'en', 'wide', 'adjective', 'rộng', 'thông dụng, rộng (khoảng cách)' FROM DUAL
UNION ALL SELECT 'en', 'broad', 'adjective', 'rộng', 'rộng (vai, nghĩa bóng)' FROM DUAL
UNION ALL SELECT 'en', 'admit', 'verb', 'thừa nhận', 'thừa nhận điều sai / xấu' FROM DUAL
UNION ALL SELECT 'en', 'acknowledge', 'verb', 'thừa nhận', 'công nhận chính thức' FROM DUAL
UNION ALL SELECT 'en', 'ban', 'verb', 'cấm', 'thông dụng, chính thức' FROM DUAL
UNION ALL SELECT 'en', 'prohibit', 'verb', 'cấm', 'trang trọng, luật lệ' FROM DUAL
UNION ALL SELECT 'en', 'battle', 'noun', 'trận chiến', 'trận đánh cụ thể' FROM DUAL
UNION ALL SELECT 'en', 'combat', 'noun', 'trận chiến', 'giao tranh, chiến đấu' FROM DUAL
UNION ALL SELECT 'en', 'bear', 'verb', 'chịu đựng', 'chịu đựng, thường dùng với can''t' FROM DUAL
UNION ALL SELECT 'en', 'endure', 'verb', 'chịu đựng', 'chịu đựng lâu dài, kiên trì' FROM DUAL
UNION ALL SELECT 'en', 'cheerful', 'adjective', 'vui vẻ', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'jovial', 'adjective', 'vui vẻ', 'rất trang trọng, vui tính, hòa nhã' FROM DUAL
UNION ALL SELECT 'en', 'chest', 'noun', 'ngực', 'ngực (cả nam nữ)' FROM DUAL
UNION ALL SELECT 'en', 'breast', 'noun', 'ngực', 'ngực phụ nữ, ngực gà' FROM DUAL
UNION ALL SELECT 'en', 'cloth', 'noun', 'vải', 'vải nói chung, khăn lau' FROM DUAL
UNION ALL SELECT 'en', 'fabric', 'noun', 'vải', 'chất liệu vải, kết cấu' FROM DUAL
UNION ALL SELECT 'en', 'competitor', 'noun', 'đối thủ cạnh tranh', 'đối thủ cạnh tranh nói chung' FROM DUAL
UNION ALL SELECT 'en', 'contender', 'noun', 'đối thủ cạnh tranh', 'người có khả năng thắng' FROM DUAL
UNION ALL SELECT 'en', 'complex', 'adjective', 'phức tạp', 'nhiều thành phần' FROM DUAL
UNION ALL SELECT 'en', 'complicated', 'adjective', 'phức tạp', 'khó hiểu, rắc rối' FROM DUAL
UNION ALL SELECT 'en', 'confused', 'adjective', 'bối rối', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'perplexed', 'adjective', 'bối rối', 'rất trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'consequence', 'noun', 'hậu quả', 'hậu quả trực tiếp' FROM DUAL
UNION ALL SELECT 'en', 'aftermath', 'noun', 'hậu quả', 'hậu quả sau thảm họa' FROM DUAL
UNION ALL SELECT 'en', 'repercussion', 'noun', 'hậu quả', 'hậu quả lâu dài, gián tiếp' FROM DUAL
UNION ALL SELECT 'en', 'convince', 'verb', 'thuyết phục', 'làm ai tin điều gì' FROM DUAL
UNION ALL SELECT 'en', 'persuade', 'verb', 'thuyết phục', 'thuyết phục ai làm gì' FROM DUAL
UNION ALL SELECT 'en', 'cruel', 'adjective', 'tàn nhẫn', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'ruthless', 'adjective', 'tàn nhẫn', 'không chút thương xót' FROM DUAL
UNION ALL SELECT 'en', 'doubt', 'noun', 'sự nghi ngờ', 'nghi ngờ điều gì' FROM DUAL
UNION ALL SELECT 'en', 'suspicion', 'noun', 'sự nghi ngờ', 'nghi ngờ ai làm sai' FROM DUAL
UNION ALL SELECT 'en', 'effective', 'adjective', 'hiệu quả', 'đạt kết quả mong muốn' FROM DUAL
UNION ALL SELECT 'en', 'efficient', 'adjective', 'hiệu quả', 'hiệu suất cao, ít lãng phí' FROM DUAL
UNION ALL SELECT 'en', 'entertainment', 'noun', 'sự giải trí', 'giải trí nói chung' FROM DUAL
UNION ALL SELECT 'en', 'recreation', 'noun', 'sự giải trí', 'hoạt động thư giãn lúc rảnh' FROM DUAL
UNION ALL SELECT 'en', 'explosion', 'noun', 'vụ nổ', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'blast', 'noun', 'vụ nổ', 'vụ nổ mạnh (bom)' FROM DUAL
UNION ALL SELECT 'en', 'face', 'verb', 'đối mặt', 'đối mặt nói chung' FROM DUAL
UNION ALL SELECT 'en', 'confront', 'verb', 'đối mặt', 'đương đầu trực tiếp' FROM DUAL
UNION ALL SELECT 'en', 'freedom', 'noun', 'sự tự do', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'liberty', 'noun', 'sự tự do', 'tự do về chính trị, quyền' FROM DUAL
UNION ALL SELECT 'en', 'frighten', 'verb', 'làm sợ hãi', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'scare', 'verb', 'làm sợ hãi', 'thân mật' FROM DUAL
UNION ALL SELECT 'en', 'glad', 'adjective', 'vui mừng', 'thông dụng, không đứng trước danh từ' FROM DUAL
UNION ALL SELECT 'en', 'delighted', 'adjective', 'vui mừng', 'rất vui mừng' FROM DUAL
UNION ALL SELECT 'en', 'goods', 'noun', 'hàng hóa', 'hàng hóa nói chung' FROM DUAL
UNION ALL SELECT 'en', 'commodity', 'noun', 'hàng hóa', 'hàng hóa nguyên liệu (dầu, gạo)' FROM DUAL
UNION ALL SELECT 'en', 'highlight', 'verb', 'làm nổi bật', 'thông dụng, làm nổi bật' FROM DUAL
UNION ALL SELECT 'en', 'accentuate', 'verb', 'làm nổi bật', 'rất trang trọng, nhấn mạnh đặc điểm' FROM DUAL
UNION ALL SELECT 'en', 'illegal', 'adjective', 'bất hợp pháp', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'unlawful', 'adjective', 'bất hợp pháp', 'trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'income', 'noun', 'thu nhập', 'thu nhập nói chung' FROM DUAL
UNION ALL SELECT 'en', 'earnings', 'noun', 'thu nhập', 'tiền kiếm được từ làm việc' FROM DUAL
UNION ALL SELECT 'en', 'intention', 'noun', 'ý định', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'intent', 'noun', 'ý định', 'trang trọng, pháp lý' FROM DUAL
UNION ALL SELECT 'en', 'killing', 'noun', 'vụ giết người', 'hành động giết nói chung' FROM DUAL
UNION ALL SELECT 'en', 'murder', 'noun', 'vụ giết người', 'giết người có chủ ý (tội danh)' FROM DUAL
UNION ALL SELECT 'en', 'leading', 'adjective', 'hàng đầu', 'dẫn đầu, quan trọng nhất' FROM DUAL
UNION ALL SELECT 'en', 'premier', 'adjective', 'hàng đầu', 'trang trọng, đứng đầu' FROM DUAL
UNION ALL SELECT 'en', 'liquid', 'noun', 'chất lỏng', 'chất lỏng nói chung' FROM DUAL
UNION ALL SELECT 'en', 'fluid', 'noun', 'chất lỏng', 'chất lưu (lỏng hoặc khí)' FROM DUAL
UNION ALL SELECT 'en', 'mystery', 'noun', 'điều bí ẩn', 'điều bí ẩn nói chung' FROM DUAL
UNION ALL SELECT 'en', 'enigma', 'noun', 'điều bí ẩn', 'rất trang trọng, người / vật khó hiểu' FROM DUAL
UNION ALL SELECT 'en', 'partly', 'adverb', 'một phần', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'partially', 'adverb', 'một phần', 'trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'pleasant', 'adjective', 'dễ chịu', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'pleasing', 'adjective', 'dễ chịu', 'dễ chịu cho giác quan' FROM DUAL
UNION ALL SELECT 'en', 'pretend', 'verb', 'giả vờ', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'feign', 'verb', 'giả vờ', 'rất trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'prisoner', 'noun', 'tù nhân', 'tù nhân nói chung' FROM DUAL
UNION ALL SELECT 'en', 'inmate', 'noun', 'tù nhân', 'người bị giam (tù, bệnh viện tâm thần)' FROM DUAL
UNION ALL SELECT 'en', 'prove', 'verb', 'chứng minh', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'substantiate', 'verb', 'chứng minh', 'rất trang trọng, chứng minh bằng bằng chứng' FROM DUAL
UNION ALL SELECT 'en', 'quote', 'verb', 'trích dẫn', 'thông dụng, trích nguyên văn' FROM DUAL
UNION ALL SELECT 'en', 'cite', 'verb', 'trích dẫn', 'trang trọng, dẫn nguồn' FROM DUAL
UNION ALL SELECT 'en', 'related', 'adjective', 'có liên quan', 'có quan hệ' FROM DUAL
UNION ALL SELECT 'en', 'associated', 'adjective', 'có liên quan', 'liên kết với nhau' FROM DUAL
UNION ALL SELECT 'en', 'relevant', 'adjective', 'có liên quan', 'liên quan tới vấn đề đang bàn' FROM DUAL
UNION ALL SELECT 'en', 'respect', 'noun', 'sự tôn trọng', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'deference', 'noun', 'sự tôn trọng', 'rất trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'rule', 'verb', 'cai trị', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'govern', 'verb', 'cai trị', 'điều hành nhà nước' FROM DUAL
UNION ALL SELECT 'en', 'scan', 'verb', 'quét', 'quét bằng máy, đọc lướt' FROM DUAL
UNION ALL SELECT 'en', 'sweep', 'verb', 'quét', 'quét bằng chổi' FROM DUAL
UNION ALL SELECT 'en', 'shy', 'adjective', 'nhút nhát', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'timid', 'adjective', 'nhút nhát', 'rất trang trọng, nhút nhát, thiếu tự tin' FROM DUAL
UNION ALL SELECT 'en', 'silly', 'adjective', 'ngớ ngẩn', 'thông dụng, nhẹ nhàng' FROM DUAL
UNION ALL SELECT 'en', 'inane', 'adjective', 'ngớ ngẩn', 'rất trang trọng, vô nghĩa' FROM DUAL
UNION ALL SELECT 'en', 'threat', 'noun', 'mối đe dọa', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'menace', 'noun', 'mối đe dọa', 'rất trang trọng, mối nguy hiểm thường trực' FROM DUAL
UNION ALL SELECT 'en', 'trend', 'noun', 'xu hướng', 'xu hướng chung' FROM DUAL
UNION ALL SELECT 'en', 'propensity', 'noun', 'xu hướng', 'rất trang trọng, khuynh hướng tự nhiên' FROM DUAL
UNION ALL SELECT 'en', 'weapon', 'noun', 'vũ khí', 'vũ khí cụ thể (đếm được)' FROM DUAL
UNION ALL SELECT 'en', 'arms', 'noun', 'vũ khí', 'vũ khí nói chung (số nhiều)' FROM DUAL
UNION ALL SELECT 'en', 'weaponry', 'noun', 'vũ khí', 'vũ khí nói chung (không đếm được)' FROM DUAL
UNION ALL SELECT 'en', 'win', 'noun', 'chiến thắng', 'chiến thắng trong thi đấu' FROM DUAL
UNION ALL SELECT 'en', 'victory', 'noun', 'chiến thắng', 'chiến thắng quan trọng, chiến tranh' FROM DUAL
UNION ALL SELECT 'en', 'actual', 'adjective', 'thực tế', 'có thật, thực sự' FROM DUAL
UNION ALL SELECT 'en', 'realistic', 'adjective', 'thực tế', 'thực tế, hợp lý' FROM DUAL
UNION ALL SELECT 'en', 'appropriate', 'adjective', 'thích hợp', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'apt', 'adjective', 'thích hợp', 'trang trọng, rất phù hợp' FROM DUAL
UNION ALL SELECT 'en', 'assess', 'verb', 'đánh giá', 'đánh giá tình hình, năng lực' FROM DUAL
UNION ALL SELECT 'en', 'evaluate', 'verb', 'đánh giá', 'đánh giá giá trị, hiệu quả' FROM DUAL
UNION ALL SELECT 'en', 'assessment', 'noun', 'sự đánh giá', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'appraisal', 'noun', 'sự đánh giá', 'đánh giá chính thức (nhân viên, tài sản)' FROM DUAL
UNION ALL SELECT 'en', 'cancel', 'verb', 'hủy bỏ', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'rescind', 'verb', 'hủy bỏ', 'rất trang trọng, pháp lý' FROM DUAL
UNION ALL SELECT 'en', 'conduct', 'verb', 'tiến hành', 'tiến hành (nghiên cứu, khảo sát)' FROM DUAL
UNION ALL SELECT 'en', 'proceed', 'verb', 'tiến hành', 'tiếp tục tiến hành' FROM DUAL
UNION ALL SELECT 'en', 'constantly', 'adverb', 'liên tục', 'liên tục không ngừng' FROM DUAL
UNION ALL SELECT 'en', 'continually', 'adverb', 'liên tục', 'liên tục lặp đi lặp lại' FROM DUAL
UNION ALL SELECT 'en', 'creation', 'noun', 'sự sáng tạo', 'sự tạo ra, tác phẩm' FROM DUAL
UNION ALL SELECT 'en', 'creativity', 'noun', 'sự sáng tạo', 'khả năng sáng tạo' FROM DUAL
UNION ALL SELECT 'en', 'criticism', 'noun', 'sự chỉ trích', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'censure', 'noun', 'sự chỉ trích', 'rất trang trọng, khiển trách chính thức' FROM DUAL
UNION ALL SELECT 'en', 'declare', 'verb', 'tuyên bố', 'thông dụng, chính thức' FROM DUAL
UNION ALL SELECT 'en', 'proclaim', 'verb', 'tuyên bố', 'trang trọng, công bố' FROM DUAL
UNION ALL SELECT 'en', 'delay', 'verb', 'trì hoãn', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'procrastinate', 'verb', 'trì hoãn', 'rất trang trọng, chần chừ vì lười' FROM DUAL
UNION ALL SELECT 'en', 'emphasize', 'verb', 'nhấn mạnh', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'stress', 'verb', 'nhấn mạnh', 'nhấn mạnh trong lời nói' FROM DUAL
UNION ALL SELECT 'en', 'enhance', 'verb', 'nâng cao', 'thông dụng, nâng cao chất lượng' FROM DUAL
UNION ALL SELECT 'en', 'heighten', 'verb', 'nâng cao', 'làm tăng cảm xúc' FROM DUAL
UNION ALL SELECT 'en', 'establish', 'verb', 'thành lập', 'thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'found', 'verb', 'thành lập', 'thành lập tổ chức' FROM DUAL
UNION ALL SELECT 'en', 'ethical', 'adjective', 'thuộc đạo đức', 'thuộc đạo đức nghề nghiệp' FROM DUAL
UNION ALL SELECT 'en', 'moral', 'adjective', 'thuộc đạo đức', 'thuộc đạo đức cá nhân' FROM DUAL
UNION ALL SELECT 'en', 'figure', 'verb', 'cho rằng, tính toán', 'thân mật (Mỹ)' FROM DUAL
UNION ALL SELECT 'en', 'reckon', 'verb', 'cho rằng, tính toán', 'thân mật (Anh)' FROM DUAL
UNION ALL SELECT 'en', 'greatly', 'adverb', 'rất nhiều', 'bổ nghĩa cho động từ / tính từ (~ improved), trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'plenty', 'adverb', 'rất nhiều', 'thân mật, đi sau động từ hoặc trước more (~ more)' FROM DUAL
UNION ALL SELECT 'en', 'harmful', 'adjective', 'có hại', 'thông dụng, gây hại cho sức khỏe, môi trường' FROM DUAL
UNION ALL SELECT 'en', 'detrimental', 'adjective', 'có hại', 'rất trang trọng, gây thiệt hại (đi với to)' FROM DUAL
UNION ALL SELECT 'en', 'hence', 'adverb', 'do đó', 'rất trang trọng, thường đi với cụm danh từ ngắn' FROM DUAL
UNION ALL SELECT 'en', 'consequently', 'adverb', 'do đó', 'trang trọng, nối hai câu chỉ kết quả' FROM DUAL
UNION ALL SELECT 'en', 'heritage', 'noun', 'di sản', 'di sản văn hóa, truyền thống của cả dân tộc' FROM DUAL
UNION ALL SELECT 'en', 'legacy', 'noun', 'di sản', 'thứ một người / thời kỳ để lại cho đời sau' FROM DUAL
UNION ALL SELECT 'en', 'investigation', 'noun', 'cuộc điều tra', 'điều tra kỹ (cảnh sát, nghiên cứu)' FROM DUAL
UNION ALL SELECT 'en', 'inquiry', 'noun', 'cuộc điều tra', 'cuộc điều tra chính thức của chính phủ; cũng là câu hỏi thăm' FROM DUAL
UNION ALL SELECT 'en', 'limited', 'adjective', 'có hạn', 'bị giới hạn, không nhiều (thông dụng)' FROM DUAL
UNION ALL SELECT 'en', 'finite', 'adjective', 'có hạn', 'có giới hạn tự nhiên, không vô tận (tài nguyên)' FROM DUAL
UNION ALL SELECT 'en', 'lyric', 'noun', 'lời bài hát', 'dạng số ít, dùng như tính từ (thơ trữ tình) hoặc một câu' FROM DUAL
UNION ALL SELECT 'en', 'lyrics', 'noun', 'lời bài hát', 'dạng số nhiều, toàn bộ lời bài hát (thông dụng)' FROM DUAL
UNION ALL SELECT 'en', 'maintain', 'verb', 'duy trì', 'giữ nguyên mức độ, bảo dưỡng máy móc' FROM DUAL
UNION ALL SELECT 'en', 'sustain', 'verb', 'duy trì', 'duy trì lâu dài, nuôi dưỡng sự sống / phát triển' FROM DUAL
UNION ALL SELECT 'en', 'minimum', 'adjective', 'tối thiểu', 'mức thấp nhất cho phép (danh từ hoặc đứng trước danh từ)' FROM DUAL
UNION ALL SELECT 'en', 'minimal', 'adjective', 'tối thiểu', 'rất ít, không đáng kể' FROM DUAL
UNION ALL SELECT 'en', 'modify', 'verb', 'sửa đổi', 'thay đổi một phần cho phù hợp (máy móc, kế hoạch)' FROM DUAL
UNION ALL SELECT 'en', 'amend', 'verb', 'sửa đổi', 'sửa văn bản luật, hợp đồng' FROM DUAL
UNION ALL SELECT 'en', 'monitor', 'verb', 'giám sát', 'theo dõi liên tục bằng thiết bị, số liệu' FROM DUAL
UNION ALL SELECT 'en', 'oversee', 'verb', 'giám sát', 'chịu trách nhiệm giám sát công việc, dự án' FROM DUAL
UNION ALL SELECT 'en', 'motivation', 'noun', 'động lực', 'lý do, mong muốn khiến ai làm việc gì' FROM DUAL
UNION ALL SELECT 'en', 'impetus', 'noun', 'động lực', 'rất trang trọng, lực đẩy khiến sự việc xảy ra nhanh hơn' FROM DUAL
UNION ALL SELECT 'en', 'mysterious', 'adjective', 'bí ẩn', 'thông dụng, khó hiểu, khó giải thích' FROM DUAL
UNION ALL SELECT 'en', 'enigmatic', 'adjective', 'bí ẩn', 'rất trang trọng, khó đoán (nụ cười, con người)' FROM DUAL
UNION ALL SELECT 'en', 'opponent', 'noun', 'đối thủ', 'đối thủ trong một trận đấu, cuộc tranh luận' FROM DUAL
UNION ALL SELECT 'en', 'rival', 'noun', 'đối thủ', 'đối thủ cạnh tranh lâu dài, ngang tài' FROM DUAL
UNION ALL SELECT 'en', 'outstanding', 'adjective', 'nổi bật', 'xuất sắc, vượt trội về chất lượng' FROM DUAL
UNION ALL SELECT 'en', 'striking', 'adjective', 'nổi bật', 'gây chú ý ngay vì khác lạ, ấn tượng' FROM DUAL
UNION ALL SELECT 'en', 'overcome', 'verb', 'vượt qua', 'thông dụng, vượt qua khó khăn, cảm xúc' FROM DUAL
UNION ALL SELECT 'en', 'surmount', 'verb', 'vượt qua', 'rất trang trọng, vượt qua trở ngại lớn' FROM DUAL
UNION ALL SELECT 'en', 'participation', 'noun', 'sự tham gia', 'hành động tham gia chủ động' FROM DUAL
UNION ALL SELECT 'en', 'involvement', 'noun', 'sự tham gia', 'dính líu, có liên quan (kể cả bị động)' FROM DUAL
UNION ALL SELECT 'en', 'preserve', 'verb', 'bảo tồn', 'giữ nguyên trạng (di tích, thực phẩm, truyền thống)' FROM DUAL
UNION ALL SELECT 'en', 'conserve', 'verb', 'bảo tồn', 'tiết kiệm, bảo vệ để không cạn (năng lượng, thiên nhiên)' FROM DUAL
UNION ALL SELECT 'en', 'rapid', 'adjective', 'nhanh chóng', 'diễn ra với tốc độ nhanh (tăng trưởng, thay đổi)' FROM DUAL
UNION ALL SELECT 'en', 'prompt', 'adjective', 'nhanh chóng', 'làm ngay, không chậm trễ (trả lời, xử lý)' FROM DUAL
UNION ALL SELECT 'en', 'reinforce', 'verb', 'củng cố', 'làm vững thêm bằng cách bổ sung (ý kiến, kết cấu)' FROM DUAL
UNION ALL SELECT 'en', 'strengthen', 'verb', 'củng cố', 'làm cho mạnh hơn, thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'consolidate', 'verb', 'củng cố', 'gộp lại để vững chắc (vị thế, quyền lực)' FROM DUAL
UNION ALL SELECT 'en', 'bolster', 'verb', 'củng cố', 'chống đỡ, tiếp thêm (niềm tin, nền kinh tế)' FROM DUAL
UNION ALL SELECT 'en', 'remarkable', 'adjective', 'đáng chú ý', 'khác thường, đáng ngạc nhiên' FROM DUAL
UNION ALL SELECT 'en', 'notable', 'adjective', 'đáng chú ý', 'đáng được ghi nhận, quan trọng' FROM DUAL
UNION ALL SELECT 'en', 'reputation', 'noun', 'danh tiếng', 'tiếng tốt hoặc xấu mà người khác đánh giá' FROM DUAL
UNION ALL SELECT 'en', 'fame', 'noun', 'danh tiếng', 'tình trạng được nhiều người biết đến' FROM DUAL
UNION ALL SELECT 'en', 'resident', 'noun', 'cư dân', 'người sống ở một tòa nhà, khu vực cụ thể' FROM DUAL
UNION ALL SELECT 'en', 'inhabitant', 'noun', 'cư dân', 'dân cư của một vùng, quốc gia (trang trọng)' FROM DUAL
UNION ALL SELECT 'en', 'reveal', 'verb', 'tiết lộ', 'thông dụng, để lộ ra, cho biết' FROM DUAL
UNION ALL SELECT 'en', 'disclose', 'verb', 'tiết lộ', 'công bố chính thức thông tin vốn giữ kín' FROM DUAL
UNION ALL SELECT 'en', 'divulge', 'verb', 'tiết lộ', 'tiết lộ bí mật lẽ ra không được nói' FROM DUAL
UNION ALL SELECT 'en', 'ridiculous', 'adjective', 'lố bịch', 'thông dụng, vô lý đến buồn cười' FROM DUAL
UNION ALL SELECT 'en', 'ludicrous', 'adjective', 'lố bịch', 'rất trang trọng, vô lý tới mức phi lý' FROM DUAL
UNION ALL SELECT 'en', 'sentence', 'verb', 'kết án', 'tuyên mức án cho người có tội' FROM DUAL
UNION ALL SELECT 'en', 'convict', 'verb', 'kết án', 'tòa tuyên bố ai đó có tội' FROM DUAL
UNION ALL SELECT 'en', 'spectacular', 'adjective', 'ngoạn mục', 'hoành tráng, gây ấn tượng mạnh (màn trình diễn)' FROM DUAL
UNION ALL SELECT 'en', 'breathtaking', 'adjective', 'ngoạn mục', 'đẹp tới mức nín thở (phong cảnh)' FROM DUAL
UNION ALL SELECT 'en', 'strain', 'noun', 'sự căng thẳng', 'áp lực đè nặng lên người, vật (stress, căng cơ)' FROM DUAL
UNION ALL SELECT 'en', 'tension', 'noun', 'sự căng thẳng', 'căng thẳng giữa người với người, bầu không khí' FROM DUAL
UNION ALL SELECT 'en', 'substantial', 'adjective', 'đáng kể', 'lớn, chắc chắn (số tiền, bữa ăn)' FROM DUAL
UNION ALL SELECT 'en', 'considerable', 'adjective', 'đáng kể', 'lớn về mức độ, số lượng (trang trọng)' FROM DUAL
UNION ALL SELECT 'en', 'temporary', 'adjective', 'tạm thời', 'thông dụng, chỉ trong thời gian ngắn' FROM DUAL
UNION ALL SELECT 'en', 'interim', 'adjective', 'tạm thời', 'trong lúc chờ cái chính thức (lãnh đạo, báo cáo)' FROM DUAL
UNION ALL SELECT 'en', 'provisional', 'adjective', 'tạm thời', 'tạm thời, có thể thay đổi sau (kết quả, kế hoạch)' FROM DUAL
UNION ALL SELECT 'en', 'tendency', 'noun', 'khuynh hướng', 'thông dụng, thường hay làm gì' FROM DUAL
UNION ALL SELECT 'en', 'inclination', 'noun', 'khuynh hướng', 'rất trang trọng, mong muốn / xu hướng bên trong' FROM DUAL
UNION ALL SELECT 'en', 'transformation', 'noun', 'sự biến đổi', 'thay đổi hoàn toàn về bản chất' FROM DUAL
UNION ALL SELECT 'en', 'variation', 'noun', 'sự biến đổi', 'khác biệt nhỏ so với bản gốc, biến thể' FROM DUAL
UNION ALL SELECT 'en', 'transition', 'noun', 'sự chuyển đổi', 'giai đoạn chuyển từ trạng thái này sang khác' FROM DUAL
UNION ALL SELECT 'en', 'conversion', 'noun', 'sự chuyển đổi', 'đổi thứ này thành thứ khác (tiền tệ, đơn vị)' FROM DUAL
UNION ALL SELECT 'en', 'undermine', 'verb', 'làm suy yếu', 'làm suy yếu dần, ngấm ngầm' FROM DUAL
UNION ALL SELECT 'en', 'weaken', 'verb', 'làm suy yếu', 'thông dụng, làm yếu đi' FROM DUAL
UNION ALL SELECT 'en', 'impair', 'verb', 'làm suy yếu', 'rất trang trọng, làm giảm chức năng (thị lực, trí nhớ)' FROM DUAL
UNION ALL SELECT 'en', 'vague', 'adjective', 'mơ hồ', 'thông dụng, không rõ ràng' FROM DUAL
UNION ALL SELECT 'en', 'nebulous', 'adjective', 'mơ hồ', 'rất trang trọng, mù mờ như sương' FROM DUAL
UNION ALL SELECT 'en', 'verify', 'verb', 'xác minh', 'kiểm tra để xác nhận đúng sai' FROM DUAL
UNION ALL SELECT 'en', 'ascertain', 'verb', 'xác minh', 'trang trọng, tìm ra sự thật chắc chắn' FROM DUAL
UNION ALL SELECT 'en', 'wealthy', 'adjective', 'giàu có', 'thông dụng, nhiều tiền của' FROM DUAL
UNION ALL SELECT 'en', 'affluent', 'adjective', 'giàu có', 'trang trọng, sung túc (khu vực, xã hội)' FROM DUAL
UNION ALL SELECT 'en', 'wise', 'adjective', 'khôn ngoan', 'thông dụng, khôn ngoan từ kinh nghiệm' FROM DUAL
UNION ALL SELECT 'en', 'sagacious', 'adjective', 'khôn ngoan', 'rất trang trọng, sáng suốt' FROM DUAL
UNION ALL SELECT 'en', 'adjust', 'verb', 'điều chỉnh', 'chỉnh nhẹ cho phù hợp' FROM DUAL
UNION ALL SELECT 'en', 'regulate', 'verb', 'điều chỉnh', 'kiểm soát bằng luật, quy định' FROM DUAL
UNION ALL SELECT 'en', 'allegedly', 'adverb', 'được cho là', 'theo lời cáo buộc, chưa chứng minh (báo chí, pháp lý)' FROM DUAL
UNION ALL SELECT 'en', 'supposedly', 'adverb', 'được cho là', 'theo người ta nói, người nói nghi ngờ' FROM DUAL
UNION ALL SELECT 'en', 'alliance', 'noun', 'liên minh', 'liên minh lâu dài giữa các nước, tổ chức' FROM DUAL
UNION ALL SELECT 'en', 'coalition', 'noun', 'liên minh', 'liên minh tạm thời của các đảng chính trị' FROM DUAL
UNION ALL SELECT 'en', 'cautious', 'adjective', 'thận trọng', 'thông dụng, cẩn thận tránh rủi ro' FROM DUAL
UNION ALL SELECT 'en', 'prudent', 'adjective', 'thận trọng', 'rất trang trọng, khôn ngoan, biết lo xa' FROM DUAL
UNION ALL SELECT 'en', 'comprehensive', 'adjective', 'toàn diện', 'đầy đủ mọi mặt, chi tiết' FROM DUAL
UNION ALL SELECT 'en', 'holistic', 'adjective', 'toàn diện', 'nhìn tổng thể, coi các phần liên kết thành một' FROM DUAL
UNION ALL SELECT 'en', 'compulsory', 'adjective', 'bắt buộc', 'thông dụng (Anh), bắt buộc theo quy định' FROM DUAL
UNION ALL SELECT 'en', 'mandatory', 'adjective', 'bắt buộc', 'trang trọng, bắt buộc theo luật' FROM DUAL
UNION ALL SELECT 'en', 'controversial', 'adjective', 'gây tranh cãi', 'thông dụng, gây tranh luận' FROM DUAL
UNION ALL SELECT 'en', 'contentious', 'adjective', 'gây tranh cãi', 'rất trang trọng, dễ gây bất đồng' FROM DUAL
UNION ALL SELECT 'en', 'dedicated', 'adjective', 'tận tâm', 'tận tụy, dồn hết tâm sức' FROM DUAL
UNION ALL SELECT 'en', 'conscientious', 'adjective', 'tận tâm', 'rất trang trọng, chu đáo, cẩn thận trong công việc' FROM DUAL
UNION ALL SELECT 'en', 'devote', 'verb', 'cống hiến', 'dành thời gian, công sức (thông dụng)' FROM DUAL
UNION ALL SELECT 'en', 'dedicate', 'verb', 'cống hiến', 'hiến dâng; đề tặng tác phẩm' FROM DUAL
UNION ALL SELECT 'en', 'dilemma', 'noun', 'tình thế khó xử', 'thông dụng, phải chọn giữa hai điều khó' FROM DUAL
UNION ALL SELECT 'en', 'quandary', 'noun', 'tình thế khó xử', 'rất trang trọng, lúng túng không biết làm gì' FROM DUAL
UNION ALL SELECT 'en', 'disappointment', 'noun', 'sự thất vọng', 'buồn vì không như mong đợi' FROM DUAL
UNION ALL SELECT 'en', 'frustration', 'noun', 'sự thất vọng', 'bực bội vì không làm được' FROM DUAL
UNION ALL SELECT 'en', 'duration', 'noun', 'khoảng thời gian', 'thời gian diễn ra từ đầu tới cuối' FROM DUAL
UNION ALL SELECT 'en', 'span', 'noun', 'khoảng thời gian', 'trọn khoảng từ đầu tới cuối (tuổi thọ, sự chú ý)' FROM DUAL
UNION ALL SELECT 'en', 'fatal', 'adjective', 'gây chết người', 'gây tử vong (tai nạn, bệnh)' FROM DUAL
UNION ALL SELECT 'en', 'lethal', 'adjective', 'gây chết người', 'đủ sức gây chết người (vũ khí, liều thuốc)' FROM DUAL
UNION ALL SELECT 'en', 'flourish', 'verb', 'phát triển mạnh', 'phát đạt, nở rộ' FROM DUAL
UNION ALL SELECT 'en', 'thrive', 'verb', 'phát triển mạnh', 'lớn mạnh nhờ điều kiện tốt' FROM DUAL
UNION ALL SELECT 'en', 'forthcoming', 'adjective', 'sắp tới', 'trang trọng, sắp diễn ra (sự kiện chính thức)' FROM DUAL
UNION ALL SELECT 'en', 'upcoming', 'adjective', 'sắp tới', 'thân mật, sắp diễn ra' FROM DUAL
UNION ALL SELECT 'en', 'gaze', 'verb', 'nhìn chăm chú', 'nhìn lâu, say mê' FROM DUAL
UNION ALL SELECT 'en', 'peer', 'verb', 'nhìn chăm chú', 'nhìn kỹ vì khó thấy' FROM DUAL
UNION ALL SELECT 'en', 'hesitate', 'verb', 'do dự', 'thông dụng, ngập ngừng' FROM DUAL
UNION ALL SELECT 'en', 'vacillate', 'verb', 'do dự', 'rất trang trọng, cứ phân vân qua lại' FROM DUAL
UNION ALL SELECT 'en', 'humble', 'adjective', 'khiêm tốn', 'khiêm nhường, không kiêu ngạo' FROM DUAL
UNION ALL SELECT 'en', 'modest', 'adjective', 'khiêm tốn', 'không khoe khoang; cũng là vừa phải, nhỏ' FROM DUAL
UNION ALL SELECT 'en', 'intervention', 'noun', 'sự can thiệp', 'can thiệp có chủ đích để giúp' FROM DUAL
UNION ALL SELECT 'en', 'interference', 'noun', 'sự can thiệp', 'can thiệp không được mong muốn, xen vào' FROM DUAL
UNION ALL SELECT 'en', 'invisible', 'adjective', 'vô hình', 'không nhìn thấy bằng mắt' FROM DUAL
UNION ALL SELECT 'en', 'intangible', 'adjective', 'vô hình', 'không sờ thấy, trừu tượng (tài sản vô hình)' FROM DUAL
UNION ALL SELECT 'en', 'loyal', 'adjective', 'trung thành', 'thông dụng, không phản bội' FROM DUAL
UNION ALL SELECT 'en', 'faithful', 'adjective', 'trung thành', 'chung thủy, đáng tin cậy' FROM DUAL
UNION ALL SELECT 'en', 'obsess', 'verb', 'ám ảnh', 'nghĩ về điều gì quá mức (đi với about / over)' FROM DUAL
UNION ALL SELECT 'en', 'haunt', 'verb', 'ám ảnh', 'ký ức đáng sợ cứ quay lại; ma ám' FROM DUAL
UNION ALL SELECT 'en', 'obstacle', 'noun', 'trở ngại', 'thông dụng, vật cản' FROM DUAL
UNION ALL SELECT 'en', 'impediment', 'noun', 'trở ngại', 'rất trang trọng, cản trở (cả tật nói)' FROM DUAL
UNION ALL SELECT 'en', 'optimistic', 'adjective', 'lạc quan', 'thông dụng, tin vào tương lai tốt đẹp' FROM DUAL
UNION ALL SELECT 'en', 'sanguine', 'adjective', 'lạc quan', 'rất trang trọng, lạc quan bình thản' FROM DUAL
UNION ALL SELECT 'en', 'privilege', 'noun', 'đặc quyền', 'quyền lợi đặc biệt; quyền truy cập (bảo mật)' FROM DUAL
UNION ALL SELECT 'en', 'prerogative', 'noun', 'đặc quyền', 'rất trang trọng, quyền riêng do địa vị' FROM DUAL
UNION ALL SELECT 'en', 'removal', 'noun', 'sự loại bỏ', 'sự dời đi, gỡ bỏ' FROM DUAL
UNION ALL SELECT 'en', 'elimination', 'noun', 'sự loại bỏ', 'loại bỏ hoàn toàn; bị loại khỏi cuộc thi' FROM DUAL
UNION ALL SELECT 'en', 'revelation', 'noun', 'sự tiết lộ', 'điều được hé lộ gây bất ngờ' FROM DUAL
UNION ALL SELECT 'en', 'disclosure', 'noun', 'sự tiết lộ', 'việc công bố thông tin chính thức' FROM DUAL
UNION ALL SELECT 'en', 'revival', 'noun', 'sự hồi sinh', 'sự trở lại / sống lại (phong trào, vở kịch)' FROM DUAL
UNION ALL SELECT 'en', 'resurgence', 'noun', 'sự hồi sinh', 'rất trang trọng, sự trỗi dậy mạnh mẽ trở lại' FROM DUAL
UNION ALL SELECT 'en', 'ruling', 'noun', 'phán quyết', 'quyết định chính thức của tòa án, cơ quan' FROM DUAL
UNION ALL SELECT 'en', 'verdict', 'noun', 'phán quyết', 'phán quyết có tội / vô tội của bồi thẩm đoàn' FROM DUAL
UNION ALL SELECT 'en', 'shortage', 'noun', 'sự thiếu hụt', 'không đủ cung cấp (thực phẩm, nhân lực)' FROM DUAL
UNION ALL SELECT 'en', 'deficiency', 'noun', 'sự thiếu hụt', 'thiếu chất (vitamin), thiếu sót' FROM DUAL
UNION ALL SELECT 'en', 'skeptical', 'adjective', 'hoài nghi', 'cách viết Mỹ' FROM DUAL
UNION ALL SELECT 'en', 'sceptical', 'adjective', 'hoài nghi', 'cách viết Anh' FROM DUAL
UNION ALL SELECT 'en', 'spokesman', 'noun', 'người phát ngôn', 'người phát ngôn nam' FROM DUAL
UNION ALL SELECT 'en', 'spokesperson', 'noun', 'người phát ngôn', 'người phát ngôn, trung tính giới tính' FROM DUAL
UNION ALL SELECT 'en', 'symbolic', 'adjective', 'mang tính biểu tượng', 'tượng trưng cho điều gì' FROM DUAL
UNION ALL SELECT 'en', 'iconic', 'adjective', 'mang tính biểu tượng', 'nổi tiếng, tiêu biểu cho một thời kỳ' FROM DUAL
UNION ALL SELECT 'en', 'toxic', 'adjective', 'độc hại', 'thông dụng, có độc' FROM DUAL
UNION ALL SELECT 'en', 'noxious', 'adjective', 'độc hại', 'rất trang trọng, độc hại (khí)' FROM DUAL
UNION ALL SELECT 'en', 'viable', 'adjective', 'khả thi', 'có thể tồn tại, thành công lâu dài' FROM DUAL
UNION ALL SELECT 'en', 'feasible', 'adjective', 'khả thi', 'có thể thực hiện được' FROM DUAL
UNION ALL SELECT 'en', 'violation', 'noun', 'sự vi phạm', 'vi phạm luật, quyền (thông dụng)' FROM DUAL
UNION ALL SELECT 'en', 'breach', 'noun', 'sự vi phạm', 'vi phạm hợp đồng, an ninh' FROM DUAL
UNION ALL SELECT 'en', 'transgression', 'noun', 'sự vi phạm', 'rất trang trọng, vi phạm đạo đức, tôn giáo' FROM DUAL
UNION ALL SELECT 'en', 'abundance', 'noun', 'sự dồi dào', 'thông dụng, nhiều quá mức cần' FROM DUAL
UNION ALL SELECT 'en', 'profusion', 'noun', 'sự dồi dào', 'rất trang trọng, rất nhiều (hoa, màu sắc)' FROM DUAL
UNION ALL SELECT 'en', 'alert', 'adjective', 'cảnh giác', 'tỉnh táo, nhanh nhạy' FROM DUAL
UNION ALL SELECT 'en', 'vigilant', 'adjective', 'cảnh giác', 'rất trang trọng, luôn canh chừng nguy hiểm' FROM DUAL
UNION ALL SELECT 'en', 'aspire', 'verb', 'khao khát', 'mong đạt tới mục tiêu cao (đi với to)' FROM DUAL
UNION ALL SELECT 'en', 'yearn', 'verb', 'khao khát', 'khao khát mãnh liệt điều khó có (đi với for)' FROM DUAL
UNION ALL SELECT 'en', 'bulletin', 'noun', 'bản tin', 'tin ngắn chính thức (phát thanh, truyền hình)' FROM DUAL
UNION ALL SELECT 'en', 'newsletter', 'noun', 'bản tin', 'bản tin định kỳ của tổ chức gửi thành viên' FROM DUAL
UNION ALL SELECT 'en', 'calm', 'verb', 'làm dịu', 'thông dụng, làm bình tĩnh lại (thường đi với down)' FROM DUAL
UNION ALL SELECT 'en', 'soothe', 'verb', 'làm dịu', 'xoa dịu đau đớn, cảm xúc' FROM DUAL
UNION ALL SELECT 'en', 'compel', 'verb', 'bắt buộc', 'ép buộc bằng sức ép, hoàn cảnh' FROM DUAL
UNION ALL SELECT 'en', 'oblige', 'verb', 'bắt buộc', 'buộc theo luật, nghĩa vụ; cũng là giúp đỡ' FROM DUAL
UNION ALL SELECT 'en', 'dependence', 'noun', 'sự phụ thuộc', 'phụ thuộc, không tự lo được' FROM DUAL
UNION ALL SELECT 'en', 'reliance', 'noun', 'sự phụ thuộc', 'tin cậy, dựa vào' FROM DUAL
UNION ALL SELECT 'en', 'dispose', 'verb', 'vứt bỏ', 'trang trọng, đi với of' FROM DUAL
UNION ALL SELECT 'en', 'dump', 'verb', 'vứt bỏ', 'thân mật, đổ / vứt bừa' FROM DUAL
UNION ALL SELECT 'en', 'infamous', 'adjective', 'khét tiếng', 'nổi tiếng vì điều xấu (sự kiện, hành động)' FROM DUAL
UNION ALL SELECT 'en', 'notorious', 'adjective', 'khét tiếng', 'khét tiếng xấu (người, nơi chốn)' FROM DUAL
UNION ALL SELECT 'en', 'integral', 'adjective', 'không thể thiếu', 'là phần không thể tách rời của tổng thể' FROM DUAL
UNION ALL SELECT 'en', 'indispensable', 'adjective', 'không thể thiếu', 'rất cần, thiếu thì không được' FROM DUAL
UNION ALL SELECT 'en', 'militant', 'adjective', 'hiếu chiến', 'hành động cực đoan vì chính trị' FROM DUAL
UNION ALL SELECT 'en', 'bellicose', 'adjective', 'hiếu chiến', 'rất trang trọng, hiếu chiến, thích gây chiến' FROM DUAL
UNION ALL SELECT 'en', 'missile', 'noun', 'tên lửa', 'tên lửa có điều khiển, mang đầu đạn' FROM DUAL
UNION ALL SELECT 'en', 'rocket', 'noun', 'tên lửa', 'tên lửa đẩy tàu vũ trụ, pháo hoa' FROM DUAL
UNION ALL SELECT 'en', 'persuasive', 'adjective', 'có sức thuyết phục', 'thông dụng, thuyết phục được người khác' FROM DUAL
UNION ALL SELECT 'en', 'cogent', 'adjective', 'có sức thuyết phục', 'rất trang trọng, lập luận chặt chẽ' FROM DUAL
UNION ALL SELECT 'en', 'popularity', 'noun', 'sự phổ biến', 'được nhiều người yêu thích' FROM DUAL
UNION ALL SELECT 'en', 'prevalence', 'noun', 'sự phổ biến', 'mức độ phổ biến (bệnh, hiện tượng)' FROM DUAL
UNION ALL SELECT 'en', 'postpone', 'verb', 'hoãn lại', 'thông dụng, hoãn sang thời điểm khác' FROM DUAL
UNION ALL SELECT 'en', 'adjourn', 'verb', 'hoãn lại', 'tạm hoãn cuộc họp, phiên tòa' FROM DUAL
UNION ALL SELECT 'en', 'prolonged', 'adjective', 'kéo dài', 'kéo dài hơn bình thường' FROM DUAL
UNION ALL SELECT 'en', 'protracted', 'adjective', 'kéo dài', 'rất trang trọng, kéo dài dằng dai (tranh chấp)' FROM DUAL
UNION ALL SELECT 'en', 'puzzle', 'verb', 'làm bối rối', 'thông dụng, làm khó hiểu' FROM DUAL
UNION ALL SELECT 'en', 'baffle', 'verb', 'làm bối rối', 'làm hoàn toàn bối rối, không hiểu nổi' FROM DUAL
UNION ALL SELECT 'en', 'rage', 'noun', 'cơn thịnh nộ', 'cơn giận dữ dội khó kiểm soát' FROM DUAL
UNION ALL SELECT 'en', 'wrath', 'noun', 'cơn thịnh nộ', 'rất trang trọng, cơn thịnh nộ (văn chương)' FROM DUAL
UNION ALL SELECT 'en', 'refusal', 'noun', 'sự từ chối', 'từ chối làm điều được yêu cầu' FROM DUAL
UNION ALL SELECT 'en', 'rejection', 'noun', 'sự từ chối', 'bác bỏ đề xuất, đơn xin; bị ruồng bỏ' FROM DUAL
UNION ALL SELECT 'en', 'regain', 'verb', 'lấy lại', 'lấy lại thứ đã mất (sức khỏe, quyền)' FROM DUAL
UNION ALL SELECT 'en', 'retrieve', 'verb', 'lấy lại', 'tìm lại, truy xuất (đồ vật, dữ liệu)' FROM DUAL
UNION ALL SELECT 'en', 'ruin', 'verb', 'làm hỏng', 'thông dụng, phá hủy hoàn toàn' FROM DUAL
UNION ALL SELECT 'en', 'mar', 'verb', 'làm hỏng', 'rất trang trọng, làm hỏng một phần, làm mất vẻ đẹp' FROM DUAL
UNION ALL SELECT 'en', 'scream', 'verb', 'la hét', 'hét to vì sợ hãi, đau đớn' FROM DUAL
UNION ALL SELECT 'en', 'yell', 'verb', 'la hét', 'quát to vì tức giận, muốn gọi' FROM DUAL
UNION ALL SELECT 'en', 'standpoint', 'noun', 'quan điểm', 'lập trường, góc nhìn trang trọng' FROM DUAL
UNION ALL SELECT 'en', 'viewpoint', 'noun', 'quan điểm', 'quan điểm cá nhân, thông dụng' FROM DUAL
UNION ALL SELECT 'en', 'supplier', 'noun', 'nhà cung cấp', 'nhà cung cấp hàng hóa, nguyên liệu' FROM DUAL
UNION ALL SELECT 'en', 'vendor', 'noun', 'nhà cung cấp', 'nhà cung cấp phần mềm, dịch vụ công nghệ' FROM DUAL
UNION ALL SELECT 'en', 'trainee', 'noun', 'thực tập sinh', 'người đang được đào tạo nghề' FROM DUAL
UNION ALL SELECT 'en', 'intern', 'noun', 'thực tập sinh', 'thực tập sinh ngắn hạn tại công ty' FROM DUAL
UNION ALL SELECT 'en', 'violate', 'verb', 'vi phạm', 'vi phạm luật, quyền (thông dụng)' FROM DUAL
UNION ALL SELECT 'en', 'infringe', 'verb', 'vi phạm', 'xâm phạm quyền (bản quyền, sở hữu trí tuệ)' FROM DUAL
UNION ALL SELECT 'en', 'adamant', 'adjective', 'kiên quyết', 'khăng khăng không chịu đổi ý' FROM DUAL
UNION ALL SELECT 'en', 'resolute', 'adjective', 'kiên quyết', 'quyết tâm, không lay chuyển (tích cực)' FROM DUAL
UNION ALL SELECT 'en', 'adept', 'adjective', 'thành thạo', 'khéo léo, giỏi (đi với at)' FROM DUAL
UNION ALL SELECT 'en', 'proficient', 'adjective', 'thành thạo', 'thành thạo kỹ năng qua luyện tập (đi với in)' FROM DUAL
UNION ALL SELECT 'en', 'admonish', 'verb', 'khiển trách', 'nhắc nhở nghiêm, nhẹ nhàng' FROM DUAL
UNION ALL SELECT 'en', 'rebuke', 'verb', 'khiển trách', 'trách mắng gay gắt' FROM DUAL
UNION ALL SELECT 'en', 'reprimand', 'verb', 'khiển trách', 'khiển trách chính thức (cấp trên)' FROM DUAL
UNION ALL SELECT 'en', 'adroit', 'adjective', 'khéo léo', 'khéo léo về trí tuệ, xử lý tình huống' FROM DUAL
UNION ALL SELECT 'en', 'deft', 'adjective', 'khéo léo', 'khéo léo về đôi tay, nhanh gọn' FROM DUAL
UNION ALL SELECT 'en', 'aggravate', 'verb', 'làm trầm trọng thêm', 'làm tệ hơn; thân mật là làm bực mình' FROM DUAL
UNION ALL SELECT 'en', 'exacerbate', 'verb', 'làm trầm trọng thêm', 'rất trang trọng, làm trầm trọng thêm (vấn đề, bệnh)' FROM DUAL
UNION ALL SELECT 'en', 'alienate', 'verb', 'làm xa lánh', 'làm ai xa lánh, cảm thấy bị cô lập' FROM DUAL
UNION ALL SELECT 'en', 'estrange', 'verb', 'làm xa lánh', 'làm rạn nứt quan hệ gia đình (thường bị động)' FROM DUAL
UNION ALL SELECT 'en', 'animosity', 'noun', 'sự thù địch', 'hận thù cá nhân giữa người với người' FROM DUAL
UNION ALL SELECT 'en', 'hostility', 'noun', 'sự thù địch', 'thái độ thù địch, chống đối' FROM DUAL
UNION ALL SELECT 'en', 'apathy', 'noun', 'sự thờ ơ', 'thiếu hứng thú, không muốn làm gì' FROM DUAL
UNION ALL SELECT 'en', 'indifference', 'noun', 'sự thờ ơ', 'không quan tâm, mặc kệ' FROM DUAL
UNION ALL SELECT 'en', 'blatant', 'adjective', 'trắng trợn', 'lộ liễu, trơ trẽn (nói dối)' FROM DUAL
UNION ALL SELECT 'en', 'flagrant', 'adjective', 'trắng trợn', 'vi phạm nghiêm trọng, ngang nhiên' FROM DUAL
UNION ALL SELECT 'en', 'candid', 'adjective', 'thẳng thắn', 'thẳng thắn, thật lòng' FROM DUAL
UNION ALL SELECT 'en', 'forthright', 'adjective', 'thẳng thắn', 'nói thẳng không vòng vo' FROM DUAL
UNION ALL SELECT 'en', 'capricious', 'adjective', 'thất thường', 'thay đổi tâm trạng thất thường' FROM DUAL
UNION ALL SELECT 'en', 'erratic', 'adjective', 'thất thường', 'hoạt động không ổn định, khó đoán' FROM DUAL
UNION ALL SELECT 'en', 'commendable', 'adjective', 'đáng khen', 'đáng khen vì có nỗ lực' FROM DUAL
UNION ALL SELECT 'en', 'laudable', 'adjective', 'đáng khen', 'đáng ca ngợi về mục đích' FROM DUAL
UNION ALL SELECT 'en', 'concise', 'adjective', 'súc tích', 'ngắn gọn, rõ ràng' FROM DUAL
UNION ALL SELECT 'en', 'pithy', 'adjective', 'súc tích', 'ngắn gọn mà sâu sắc' FROM DUAL
UNION ALL SELECT 'en', 'credulous', 'adjective', 'cả tin', 'rất trang trọng, dễ tin' FROM DUAL
UNION ALL SELECT 'en', 'gullible', 'adjective', 'cả tin', 'thông dụng, dễ bị lừa' FROM DUAL
UNION ALL SELECT 'en', 'culprit', 'noun', 'thủ phạm', 'thủ phạm; nguyên nhân gây vấn đề' FROM DUAL
UNION ALL SELECT 'en', 'perpetrator', 'noun', 'thủ phạm', 'trang trọng, kẻ gây ra tội ác' FROM DUAL
UNION ALL SELECT 'en', 'discerning', 'adjective', 'sáng suốt', 'có con mắt tinh tường' FROM DUAL
UNION ALL SELECT 'en', 'judicious', 'adjective', 'sáng suốt', 'phán đoán sáng suốt, khôn ngoan' FROM DUAL
UNION ALL SELECT 'en', 'dubious', 'adjective', 'đáng ngờ', 'đáng nghi về chất lượng, tính xác thực' FROM DUAL
UNION ALL SELECT 'en', 'suspicious', 'adjective', 'đáng ngờ', 'đáng nghi về bảo mật, hoạt động bất thường' FROM DUAL
UNION ALL SELECT 'en', 'finesse', 'noun', 'sự khéo léo', 'kỹ năng tinh tế, khéo léo' FROM DUAL
UNION ALL SELECT 'en', 'ingenuity', 'noun', 'sự khéo léo', 'tài sáng tạo, óc phát minh' FROM DUAL
UNION ALL SELECT 'en', 'hamper', 'verb', 'cản trở', 'cản trở, làm chậm lại' FROM DUAL
UNION ALL SELECT 'en', 'hinder', 'verb', 'cản trở', 'gây khó khăn cho tiến trình' FROM DUAL
UNION ALL SELECT 'en', 'impede', 'verb', 'cản trở', 'rất trang trọng, cản trở di chuyển, tiến độ' FROM DUAL
UNION ALL SELECT 'en', 'harbinger', 'noun', 'điềm báo', 'người / vật báo hiệu điều sắp tới' FROM DUAL
UNION ALL SELECT 'en', 'portent', 'noun', 'điềm báo', 'rất trang trọng, điềm gở' FROM DUAL
UNION ALL SELECT 'en', 'pragmatic', 'adjective', 'thực dụng', 'thực tế, giải quyết vấn đề hợp lý' FROM DUAL
UNION ALL SELECT 'en', 'utilitarian', 'adjective', 'thực dụng', 'chú trọng công năng hơn vẻ đẹp' FROM DUAL
UNION ALL SELECT 'en', 'relinquish', 'verb', 'từ bỏ', 'rất trang trọng, buông bỏ quyền, kiểm soát' FROM DUAL
UNION ALL SELECT 'en', 'renounce', 'verb', 'từ bỏ', 'tuyên bố từ bỏ chính thức (quốc tịch, niềm tin)' FROM DUAL
UNION ALL SELECT 'en', 'retribution', 'noun', 'sự báo thù', 'hình phạt thích đáng' FROM DUAL
UNION ALL SELECT 'en', 'vengeance', 'noun', 'sự báo thù', 'trả thù cá nhân' FROM DUAL
UNION ALL SELECT 'en', 'rigorous', 'adjective', 'nghiêm ngặt', 'kỹ lưỡng, chi tiết, chặt chẽ' FROM DUAL
UNION ALL SELECT 'en', 'stringent', 'adjective', 'nghiêm ngặt', 'nghiêm ngặt về quy định, luật lệ' FROM DUAL
UNION ALL SELECT 'en', 'steadfast', 'adjective', 'kiên định', 'kiên định, không thay đổi lòng trung thành' FROM DUAL
UNION ALL SELECT 'en', 'unwavering', 'adjective', 'kiên định', 'không dao động, vững vàng' FROM DUAL
UNION ALL SELECT 'ko', '믿다', 'verb', 'tin tưởng', 'tin, thông dụng (믿음)' FROM DUAL
UNION ALL SELECT 'ko', '신뢰하다', 'verb', 'tin tưởng', 'tin cậy, trang trọng (Hán Hàn)' FROM DUAL
UNION ALL SELECT 'ko', '점점', 'adverb', 'dần dần', 'dần dần, thông dụng khi nói' FROM DUAL
UNION ALL SELECT 'ko', '점차', 'adverb', 'dần dần', 'dần dần, trang trọng, văn viết' FROM DUAL
UNION ALL SELECT 'ko', '능력', 'noun', 'năng lực', 'năng lực, khả năng (thông dụng)' FROM DUAL
UNION ALL SELECT 'ko', '역량', 'noun', 'năng lực', 'năng lực tiềm tàng, trang trọng' FROM DUAL
UNION ALL SELECT 'ko', '갈등', 'noun', 'mâu thuẫn', 'xung đột giữa người với người' FROM DUAL
UNION ALL SELECT 'ko', '모순', 'noun', 'mâu thuẫn', 'mâu thuẫn trong lý luận, lời nói' FROM DUAL
UNION ALL SELECT 'ko', '효과적', 'noun', 'tính hiệu quả', 'mang lại hiệu quả (tính từ / phó từ)' FROM DUAL
UNION ALL SELECT 'ko', '효율성', 'noun', 'tính hiệu quả', 'hiệu suất, ít tốn kém' FROM DUAL
UNION ALL SELECT 'ko', '게다가', 'adverb', 'hơn nữa', 'hơn nữa, thông dụng khi nói' FROM DUAL
UNION ALL SELECT 'ko', '더욱이', 'adverb', 'hơn nữa', 'hơn nữa, trang trọng, văn viết' FROM DUAL
)) s
ON (v.LANGUAGE_CODE = s.LANGUAGE_CODE AND v.WORD = s.WORD AND v.PART_OF_SPEECH = s.PART_OF_SPEECH AND v.MEANING = s.MEANING)
WHEN MATCHED THEN UPDATE SET v.NOTE = s.NOTE;

-- Words already copied into users' banks get the note too
UPDATE WORDS w
SET w.NOTE = (SELECT v.NOTE FROM VOCAB_LIBRARY v WHERE v.ID = w.LIBRARY_ID)
WHERE w.LIBRARY_ID IS NOT NULL
  AND EXISTS (SELECT 1 FROM VOCAB_LIBRARY v WHERE v.ID = w.LIBRARY_ID AND v.NOTE IS NOT NULL);

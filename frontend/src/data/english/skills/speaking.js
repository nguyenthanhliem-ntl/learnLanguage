// Speaking practice (static content, written for this app).
// - sentences: read the sentence aloud; the browser's speech recognition checks it word by word.
// - minimalPairs: pairs of words Vietnamese learners often confuse; say each word and see whether it was recognized.

export const speakingLevels = [
  {
    code: 'A1',
    tip: 'Đọc chậm, rõ từng từ. Chú ý âm cuối như -s, -t, -d (cats, want, played).',
    sentences: [
      { text: 'Good morning. How are you?', vi: 'Chào buổi sáng. Bạn khỏe không?' },
      { text: 'I live in a small house.', vi: 'Tôi sống trong một ngôi nhà nhỏ.' },
      { text: 'My favourite colour is blue.', vi: 'Màu yêu thích của tôi là màu xanh dương.' },
      { text: 'There are three cats in the garden.', vi: 'Có ba con mèo trong vườn.' },
      { text: 'I want a glass of water, please.', vi: 'Cho tôi một cốc nước.' },
      { text: 'What time is it now?', vi: 'Bây giờ là mấy giờ?' },
      { text: 'She works in a hospital.', vi: 'Cô ấy làm việc ở bệnh viện.' },
      { text: 'Thank you very much for your help.', vi: 'Cảm ơn bạn rất nhiều vì đã giúp.' },
    ],
  },
  {
    code: 'A2',
    tip: 'Nối âm giữa các từ (an apple → a-napple) và nhấn vào từ mang nghĩa chính.',
    sentences: [
      { text: 'I watched an interesting film last night.', vi: 'Tối qua tôi xem một bộ phim hay.' },
      { text: 'Could you speak a little more slowly?', vi: 'Bạn nói chậm hơn một chút được không?' },
      { text: 'We are planning a trip to the mountains.', vi: 'Chúng tôi đang lên kế hoạch đi núi.' },
      { text: 'The weather is getting warmer every day.', vi: 'Thời tiết ấm lên mỗi ngày.' },
      { text: 'He bought a birthday present for his mother.', vi: 'Anh ấy mua quà sinh nhật cho mẹ.' },
      { text: 'How long does it take to get there?', vi: 'Đến đó mất bao lâu?' },
      { text: 'I\'m sorry, I didn\'t hear what you said.', vi: 'Xin lỗi, tôi không nghe rõ bạn nói gì.' },
      { text: 'Let\'s meet in front of the cinema at eight.', vi: 'Hẹn gặp trước rạp phim lúc tám giờ nhé.' },
    ],
  },
  {
    code: 'B1',
    tip: 'Giữ nhịp tự nhiên: từ quan trọng đọc rõ, từ chức năng (a, the, to, of) đọc nhẹ và nhanh.',
    sentences: [
      { text: 'I\'ve been working here since last September.', vi: 'Tôi làm việc ở đây từ tháng Chín năm ngoái.' },
      { text: 'If I had more free time, I would learn to cook.', vi: 'Nếu có nhiều thời gian rảnh hơn, tôi sẽ học nấu ăn.' },
      { text: 'In my opinion, reading is the best way to relax.', vi: 'Theo tôi, đọc sách là cách thư giãn tốt nhất.' },
      { text: 'The problem is that we don\'t have enough staff.', vi: 'Vấn đề là chúng ta không có đủ nhân viên.' },
      { text: 'Would you mind closing the door, please?', vi: 'Phiền bạn đóng cửa giúp được không?' },
      { text: 'I\'m looking forward to hearing from you.', vi: 'Tôi mong sớm nhận được hồi âm của bạn.' },
      { text: 'Technology has changed the way we communicate.', vi: 'Công nghệ đã thay đổi cách chúng ta giao tiếp.' },
      { text: 'It depends on how much time we have.', vi: 'Còn tùy vào việc chúng ta có bao nhiêu thời gian.' },
    ],
  },
  {
    code: 'B2',
    tip: 'Luyện ngữ điệu: lên giọng cuối câu hỏi Yes/No, xuống giọng cuối câu trần thuật và câu hỏi Wh-.',
    sentences: [
      { text: 'Despite the difficulties, the project was completed on time.', vi: 'Dù gặp khó khăn, dự án vẫn hoàn thành đúng hạn.' },
      { text: 'I would rather discuss this in person than by email.', vi: 'Tôi muốn bàn chuyện này trực tiếp hơn là qua email.' },
      { text: 'There\'s no point in worrying about things you can\'t control.', vi: 'Lo lắng về những điều không kiểm soát được thì chẳng ích gì.' },
      { text: 'The results were far better than anyone had predicted.', vi: 'Kết quả tốt hơn nhiều so với dự đoán của mọi người.' },
      { text: 'We need to strike a balance between cost and quality.', vi: 'Chúng ta cần cân bằng giữa chi phí và chất lượng.' },
      { text: 'Could you elaborate on what you mentioned earlier?', vi: 'Bạn có thể nói rõ hơn điều bạn vừa đề cập không?' },
      { text: 'Public transport should be affordable for everyone.', vi: 'Giao thông công cộng nên có giá phải chăng với mọi người.' },
      { text: 'Looking back, I wish I had taken that opportunity.', vi: 'Nhìn lại, tôi ước mình đã nắm lấy cơ hội đó.' },
    ],
  },
]

// Sounds that are hard for Vietnamese speakers: each pair differs by one sound
export const minimalPairs = [
  { sound: '/iː/ – /ɪ/', note: 'Âm dài, kéo môi sang hai bên / âm ngắn, thả lỏng.', pair: [{ word: 'sheep', ipa: '/ʃiːp/', vi: 'con cừu' }, { word: 'ship', ipa: '/ʃɪp/', vi: 'con tàu' }] },
  { sound: '/iː/ – /ɪ/', note: 'Âm dài / âm ngắn.', pair: [{ word: 'leave', ipa: '/liːv/', vi: 'rời đi' }, { word: 'live', ipa: '/lɪv/', vi: 'sống' }] },
  { sound: '/æ/ – /e/', note: '/æ/ mở miệng rộng, hạ hàm / /e/ mở vừa.', pair: [{ word: 'bad', ipa: '/bæd/', vi: 'tệ' }, { word: 'bed', ipa: '/bed/', vi: 'cái giường' }] },
  { sound: '/θ/ – /t/', note: '/θ/ đặt lưỡi giữa hai hàm răng rồi thổi hơi.', pair: [{ word: 'three', ipa: '/θriː/', vi: 'số ba' }, { word: 'tree', ipa: '/triː/', vi: 'cái cây' }] },
  { sound: '/ð/ – /d/', note: '/ð/ lưỡi giữa hai răng, rung cổ họng.', pair: [{ word: 'they', ipa: '/ðeɪ/', vi: 'họ' }, { word: 'day', ipa: '/deɪ/', vi: 'ngày' }] },
  { sound: '/ʃ/ – /s/', note: '/ʃ/ chu môi, đẩy hơi như "suỵt".', pair: [{ word: 'she', ipa: '/ʃiː/', vi: 'cô ấy' }, { word: 'see', ipa: '/siː/', vi: 'nhìn thấy' }] },
  { sound: '/v/ – /b/', note: '/v/ răng trên chạm môi dưới.', pair: [{ word: 'very', ipa: '/ˈveri/', vi: 'rất' }, { word: 'berry', ipa: '/ˈberi/', vi: 'quả mọng' }] },
  { sound: '/l/ – /n/', note: 'Đầu lưỡi chạm lợi trên, /l/ hơi đi hai bên lưỡi, /n/ đi qua mũi.', pair: [{ word: 'light', ipa: '/laɪt/', vi: 'ánh sáng' }, { word: 'night', ipa: '/naɪt/', vi: 'ban đêm' }] },
  { sound: '/r/ – /l/', note: '/r/ cong lưỡi, không chạm vòm miệng.', pair: [{ word: 'rice', ipa: '/raɪs/', vi: 'cơm, gạo' }, { word: 'lice', ipa: '/laɪs/', vi: 'chấy, rận' }] },
  { sound: 'Âm cuối /t/ – /d/', note: 'Phát âm rõ âm cuối, đừng nuốt mất.', pair: [{ word: 'write', ipa: '/raɪt/', vi: 'viết' }, { word: 'ride', ipa: '/raɪd/', vi: 'cưỡi, đi xe' }] },
  { sound: 'Âm cuối /s/ – không /s/', note: 'Số nhiều phải có âm /s/ hoặc /z/ ở cuối.', pair: [{ word: 'cats', ipa: '/kæts/', vi: 'những con mèo' }, { word: 'cat', ipa: '/kæt/', vi: 'con mèo' }] },
  { sound: '/ʊ/ – /uː/', note: 'Âm ngắn / âm dài, tròn môi.', pair: [{ word: 'full', ipa: '/fʊl/', vi: 'đầy' }, { word: 'fool', ipa: '/fuːl/', vi: 'kẻ ngốc' }] },
]

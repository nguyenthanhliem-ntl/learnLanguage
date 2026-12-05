// Listening practice (static content, written for this app). Per level:
// - dictation: listen to a sentence and type it; checked word by word.
// - dialogues: a short conversation read aloud, then multiple-choice questions (answer = index in options).

export const listeningLevels = [
  {
    code: 'A1',
    dictation: [
      { text: 'My name is Anna and I am a student.', vi: 'Tên tôi là Anna và tôi là học sinh.' },
      { text: 'I have two brothers and one sister.', vi: 'Tôi có hai anh trai và một chị gái.' },
      { text: 'We eat breakfast at seven o\'clock.', vi: 'Chúng tôi ăn sáng lúc bảy giờ.' },
      { text: 'The cat is under the table.', vi: 'Con mèo ở dưới gầm bàn.' },
      { text: 'Can you open the window, please?', vi: 'Bạn mở cửa sổ giúp mình được không?' },
      { text: 'It is very cold today.', vi: 'Hôm nay trời rất lạnh.' },
      { text: 'She goes to school by bus.', vi: 'Cô ấy đi học bằng xe buýt.' },
      { text: 'I like apples but I don\'t like bananas.', vi: 'Tôi thích táo nhưng không thích chuối.' },
    ],
    dialogues: [
      {
        title: 'Ở quán cà phê',
        lines: [
          { speaker: 'A', text: 'Hello. Can I help you?' },
          { speaker: 'B', text: 'Yes, please. A cup of coffee and a sandwich.' },
          { speaker: 'A', text: 'Small or large coffee?' },
          { speaker: 'B', text: 'Large, please. How much is that?' },
          { speaker: 'A', text: 'That\'s six dollars.' },
        ],
        vi: 'A: Xin chào, tôi giúp gì được ạ? – B: Vâng, một cốc cà phê và một bánh mì kẹp. – A: Cà phê nhỏ hay lớn ạ? – B: Lớn nhé. Bao nhiêu tiền? – A: Sáu đô la.',
        questions: [
          { q: 'Người khách gọi những gì?', options: ['Trà và bánh ngọt', 'Cà phê và bánh mì kẹp', 'Nước cam và bánh mì kẹp', 'Chỉ cà phê'], answer: 1 },
          { q: 'Tổng cộng bao nhiêu tiền?', options: ['2 đô la', '5 đô la', '6 đô la', '16 đô la'], answer: 2 },
        ],
      },
      {
        title: 'Làm quen',
        lines: [
          { speaker: 'A', text: 'Hi, I\'m Tom. What\'s your name?' },
          { speaker: 'B', text: 'I\'m Linh. Nice to meet you.' },
          { speaker: 'A', text: 'Nice to meet you too. Where are you from?' },
          { speaker: 'B', text: 'I\'m from Vietnam. I live in Da Nang.' },
        ],
        vi: 'A: Chào, mình là Tom. Bạn tên gì? – B: Mình là Linh. Rất vui được gặp bạn. – A: Mình cũng vậy. Bạn đến từ đâu? – B: Mình đến từ Việt Nam, sống ở Đà Nẵng.',
        questions: [
          { q: 'Linh sống ở đâu?', options: ['Hà Nội', 'Đà Nẵng', 'Huế', 'TP. Hồ Chí Minh'], answer: 1 },
          { q: 'Ai hỏi tên trước?', options: ['Linh', 'Tom', 'Cả hai cùng lúc', 'Không ai hỏi'], answer: 1 },
        ],
      },
    ],
  },
  {
    code: 'A2',
    dictation: [
      { text: 'I usually get up early on weekdays.', vi: 'Tôi thường dậy sớm vào các ngày trong tuần.' },
      { text: 'Last summer we visited our grandparents.', vi: 'Mùa hè năm ngoái chúng tôi đến thăm ông bà.' },
      { text: 'The museum is closed on Mondays.', vi: 'Bảo tàng đóng cửa vào thứ Hai.' },
      { text: 'He was watching TV when I called him.', vi: 'Anh ấy đang xem ti vi khi tôi gọi.' },
      { text: 'Could you tell me the way to the station?', vi: 'Bạn chỉ giúp tôi đường đến nhà ga được không?' },
      { text: 'I am going to buy a new phone next month.', vi: 'Tháng sau tôi định mua điện thoại mới.' },
      { text: 'This bag is cheaper than that one.', vi: 'Cái túi này rẻ hơn cái kia.' },
      { text: 'We didn\'t go out because it was raining.', vi: 'Chúng tôi không ra ngoài vì trời mưa.' },
    ],
    dialogues: [
      {
        title: 'Hỏi đường',
        lines: [
          { speaker: 'A', text: 'Excuse me, is there a bank near here?' },
          { speaker: 'B', text: 'Yes. Go straight and turn left at the traffic lights.' },
          { speaker: 'A', text: 'Is it far?' },
          { speaker: 'B', text: 'No, it\'s about five minutes on foot. It\'s next to the post office.' },
        ],
        vi: 'A: Xin lỗi, gần đây có ngân hàng không? – B: Có. Đi thẳng rồi rẽ trái ở đèn giao thông. – A: Có xa không? – B: Không, đi bộ khoảng năm phút. Nó ở cạnh bưu điện.',
        questions: [
          { q: 'Rẽ ở đâu?', options: ['Rẽ phải ở bưu điện', 'Rẽ trái ở đèn giao thông', 'Rẽ trái ở ngân hàng', 'Không cần rẽ'], answer: 1 },
          { q: 'Ngân hàng ở cạnh đâu?', options: ['Bưu điện', 'Bệnh viện', 'Siêu thị', 'Nhà ga'], answer: 0 },
        ],
      },
      {
        title: 'Kế hoạch cuối tuần',
        lines: [
          { speaker: 'A', text: 'What are you doing this weekend?' },
          { speaker: 'B', text: 'I\'m going to the beach with my family on Saturday.' },
          { speaker: 'A', text: 'That sounds great. What about Sunday?' },
          { speaker: 'B', text: 'On Sunday I have to study for my English test.' },
        ],
        vi: 'A: Cuối tuần này bạn làm gì? – B: Thứ Bảy mình đi biển với gia đình. – A: Nghe hay đấy. Còn Chủ nhật? – B: Chủ nhật mình phải ôn bài kiểm tra tiếng Anh.',
        questions: [
          { q: 'Thứ Bảy B làm gì?', options: ['Ôn thi', 'Đi biển với gia đình', 'Đi làm', 'Ở nhà nghỉ ngơi'], answer: 1 },
          { q: 'Vì sao Chủ nhật B bận?', options: ['Phải đi làm thêm', 'Phải ôn bài kiểm tra tiếng Anh', 'Phải về quê', 'Bị ốm'], answer: 1 },
        ],
      },
    ],
  },
  {
    code: 'B1',
    dictation: [
      { text: 'I have been learning English for three years.', vi: 'Tôi đã học tiếng Anh được ba năm.' },
      { text: 'If it rains tomorrow, we will stay at home.', vi: 'Nếu mai trời mưa, chúng tôi sẽ ở nhà.' },
      { text: 'The film was more interesting than I expected.', vi: 'Bộ phim hay hơn tôi tưởng.' },
      { text: 'She asked me whether I had finished the report.', vi: 'Cô ấy hỏi tôi đã làm xong báo cáo chưa.' },
      { text: 'You should drink more water when you exercise.', vi: 'Bạn nên uống nhiều nước hơn khi tập thể dục.' },
      { text: 'The meeting has been moved to Thursday afternoon.', vi: 'Cuộc họp đã được dời sang chiều thứ Năm.' },
      { text: 'I used to play football every day after school.', vi: 'Hồi trước ngày nào tan học tôi cũng đá bóng.' },
      { text: 'Although he was tired, he kept working.', vi: 'Dù mệt, anh ấy vẫn tiếp tục làm việc.' },
    ],
    dialogues: [
      {
        title: 'Đặt phòng khách sạn',
        lines: [
          { speaker: 'A', text: 'Good afternoon, Sunrise Hotel. How can I help you?' },
          { speaker: 'B', text: 'Hi, I\'d like to book a double room for two nights, from the twelfth of May.' },
          { speaker: 'A', text: 'Certainly. Would you like breakfast included? It\'s ten dollars extra per night.' },
          { speaker: 'B', text: 'Yes, please. And could I have a room with a sea view?' },
          { speaker: 'A', text: 'I\'m afraid those are fully booked, but we have one with a garden view.' },
        ],
        vi: 'B đặt phòng đôi 2 đêm từ ngày 12/5, lấy kèm bữa sáng (thêm 10 đô/đêm). Phòng nhìn ra biển đã hết, chỉ còn phòng nhìn ra vườn.',
        questions: [
          { q: 'Khách đặt phòng mấy đêm?', options: ['Một đêm', 'Hai đêm', 'Ba đêm', 'Mười hai đêm'], answer: 1 },
          { q: 'Vì sao khách không có phòng nhìn ra biển?', options: ['Giá quá đắt', 'Khách đổi ý', 'Loại phòng đó đã kín chỗ', 'Khách sạn không có phòng đó'], answer: 2 },
          { q: 'Bữa sáng tính thế nào?', options: ['Miễn phí', 'Thêm 10 đô mỗi đêm', 'Thêm 10 đô cả kỳ nghỉ', 'Không có bữa sáng'], answer: 1 },
        ],
      },
      {
        title: 'Xin nghỉ làm',
        lines: [
          { speaker: 'A', text: 'Hi Mark, do you have a minute? I wanted to ask about next Friday.' },
          { speaker: 'B', text: 'Sure. What\'s up?' },
          { speaker: 'A', text: 'My sister is getting married, so I\'d like to take the day off.' },
          { speaker: 'B', text: 'That should be fine. Just make sure someone can cover your customer calls.' },
        ],
        vi: 'A xin nghỉ thứ Sáu tuần sau vì em gái cưới. Quản lý đồng ý nhưng dặn phải nhờ người trực các cuộc gọi khách hàng.',
        questions: [
          { q: 'Vì sao A muốn nghỉ?', options: ['Bị ốm', 'Đi du lịch', 'Chị/em gái cưới', 'Chuyển nhà'], answer: 2 },
          { q: 'Mark yêu cầu A điều gì?', options: ['Làm bù vào thứ Bảy', 'Nhờ người lo các cuộc gọi khách hàng', 'Viết đơn xin nghỉ', 'Nghỉ thêm một ngày'], answer: 1 },
        ],
      },
    ],
  },
  {
    code: 'B2',
    dictation: [
      { text: 'Had I known about the traffic, I would have left earlier.', vi: 'Nếu biết trước kẹt xe, tôi đã đi sớm hơn.' },
      { text: 'The new policy is expected to reduce pollution significantly.', vi: 'Chính sách mới được kỳ vọng sẽ giảm ô nhiễm đáng kể.' },
      { text: 'Not only did she win the race, but she also broke the record.', vi: 'Cô ấy không chỉ thắng cuộc đua mà còn phá kỷ lục.' },
      { text: 'It is essential that every employee attends the training.', vi: 'Điều thiết yếu là mọi nhân viên đều tham gia khóa đào tạo.' },
      { text: 'The company has been struggling to attract young talent.', vi: 'Công ty đang chật vật thu hút nhân tài trẻ.' },
      { text: 'By the time we arrived, the concert had already started.', vi: 'Khi chúng tôi đến thì buổi hòa nhạc đã bắt đầu rồi.' },
      { text: 'Working remotely requires a great deal of self-discipline.', vi: 'Làm việc từ xa đòi hỏi rất nhiều kỷ luật tự giác.' },
      { text: 'There is little evidence to support his claim.', vi: 'Có rất ít bằng chứng ủng hộ khẳng định của anh ấy.' },
    ],
    dialogues: [
      {
        title: 'Phỏng vấn xin việc',
        lines: [
          { speaker: 'A', text: 'So, why do you want to leave your current job?' },
          { speaker: 'B', text: 'I\'ve learned a lot there, but I feel I\'m ready for more responsibility.' },
          { speaker: 'A', text: 'Our team works with clients overseas. How comfortable are you with that?' },
          { speaker: 'B', text: 'Very comfortable. In my last project I coordinated with a team in Japan every week.' },
          { speaker: 'A', text: 'Great. And when would you be able to start?' },
          { speaker: 'B', text: 'I need to give one month\'s notice, so early next month at the latest.' },
        ],
        vi: 'Ứng viên muốn đổi việc để nhận nhiều trách nhiệm hơn, đã từng phối hợp hằng tuần với một nhóm ở Nhật, và cần báo trước một tháng nên chậm nhất đầu tháng sau mới đi làm được.',
        questions: [
          { q: 'Vì sao ứng viên muốn nghỉ việc hiện tại?', options: ['Lương thấp', 'Muốn nhận nhiều trách nhiệm hơn', 'Không hợp đồng nghiệp', 'Công ty sắp đóng cửa'], answer: 1 },
          { q: 'Ứng viên đã từng làm việc với nhóm ở đâu?', options: ['Hàn Quốc', 'Singapore', 'Nhật Bản', 'Mỹ'], answer: 2 },
          { q: 'Khi nào ứng viên có thể bắt đầu?', options: ['Ngay lập tức', 'Tuần sau', 'Chậm nhất đầu tháng sau', 'Sau ba tháng'], answer: 2 },
        ],
      },
      {
        title: 'Bàn về làm việc từ xa',
        lines: [
          { speaker: 'A', text: 'Do you think working from home is actually more productive?' },
          { speaker: 'B', text: 'For focused tasks, definitely. There are far fewer interruptions.' },
          { speaker: 'A', text: 'But don\'t you miss talking to colleagues face to face?' },
          { speaker: 'B', text: 'I do, which is why I go to the office twice a week. It\'s the best of both worlds.' },
        ],
        vi: 'B thấy làm ở nhà hiệu quả hơn cho việc cần tập trung vì ít bị làm phiền, nhưng vẫn nhớ gặp đồng nghiệp nên lên văn phòng hai lần mỗi tuần.',
        questions: [
          { q: 'Theo B, làm ở nhà có lợi gì?', options: ['Lương cao hơn', 'Ít bị làm phiền hơn', 'Được nghỉ nhiều hơn', 'Không phải họp'], answer: 1 },
          { q: 'B lên văn phòng bao lâu một lần?', options: ['Mỗi ngày', 'Hai lần mỗi tuần', 'Một lần mỗi tháng', 'Không bao giờ'], answer: 1 },
        ],
      },
    ],
  },
]

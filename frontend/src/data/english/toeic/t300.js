// TOEIC practice tests, band 300–450 (Elementary): past / future simple, basic prepositions, everyday office
// situations, short e-mails and notices. Format: see ./index.js
export default [
  {
    id: 1,
    qr: [
      ['When did you start working here?', ['About two years ago.', 'In the main office.', 'Yes, I like it.'], 0, '"When did..." hỏi thời điểm trong quá khứ.'],
      ['Who is going to lead the training session?', ['On Thursday afternoon.', 'Ms. Clark from Human Resources.', 'It was very useful.'], 1, '"Who" hỏi người → tên + bộ phận.'],
      ['Would you like some more tea?', ['No, thanks. I\'m fine.', 'At the corner store.', 'I like the color.'], 0, 'Lời mời → nhận / từ chối lịch sự.'],
      ['Why is the printer not working?', ['It\'s out of paper.', 'Print two copies.', 'Next to the window.'], 0, '"Why" hỏi lý do → hết giấy.'],
      ['How do you get to work?', ['Usually by subway.', 'At eight thirty.', 'For three years.'], 0, '"How do you get to..." hỏi phương tiện.'],
      ['Let\'s take a short break.', ['That sounds good.', 'It broke yesterday.', 'A large one, please.'], 0, 'Đề nghị → đồng ý: That sounds good.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hi, I\'d like to book a table for four people on Saturday evening.'],
        ['Woman', 'Certainly. What time would you like?'],
        ['Man', 'Seven o\'clock, if possible.'],
        ['Woman', 'I\'m sorry, we\'re full at seven. We have a table at eight. Is that OK?'],
        ['Man', 'Yes, eight is fine. My name is David Park.'],
      ],
      questions: [
        ['Why is the man calling?', ['To order food', 'To reserve a table', 'To ask for a job', 'To change a flight'], 1, '"book a table" = đặt bàn.'],
        ['How many people will come?', ['Two', 'Three', 'Four', 'Eight'], 2, '"a table for four people".'],
        ['What time will the man go to the restaurant?', ['At six', 'At seven', 'At eight', 'At nine'], 2, 'Bảy giờ đã kín, anh ấy đồng ý 8 giờ.'],
      ],
    },
    talk: {
      text: 'Good morning, everyone. Before we start, a quick reminder. The company picnic is next Friday at Riverside Park. Lunch will be provided, but please bring your own drinks. If you want to join, write your name on the list in the break room by Wednesday.',
      questions: [
        ['What event is the speaker talking about?', ['A training course', 'A company picnic', 'A sales meeting', 'A birthday party'], 1, '"The company picnic is next Friday".'],
        ['What should people bring?', ['Food', 'Drinks', 'Chairs', 'Games'], 1, '"Lunch will be provided, but please bring your own drinks."'],
        ['How can people join?', ['By sending an e-mail', 'By calling the park', 'By writing their name on a list', 'By paying a fee'], 2, '"write your name on the list in the break room".'],
      ],
    },
    sentences: [
      ['Mr. Brown ___ to Tokyo last month.', ['travel', 'travels', 'traveled', 'traveling'], 2, '"last month" → quá khứ đơn: traveled.'],
      ['We ___ a new manager next week.', ['had', 'will have', 'have had', 'having'], 1, '"next week" → tương lai: will have.'],
      ['The report is ___ the folder on my desk.', ['in', 'at', 'on', 'to'], 0, 'in the folder: trong tập hồ sơ.'],
      ['Please send me the file ___ e-mail.', ['by', 'with', 'on', 'for'], 0, 'by e-mail / by phone: bằng phương tiện.'],
      ['This room is ___ than the other one.', ['big', 'bigger', 'biggest', 'more big'], 1, 'So sánh hơn của tính từ ngắn: bigger.'],
      ['Did you ___ the new menu yet?', ['see', 'saw', 'seen', 'seeing'], 0, 'Did + động từ nguyên mẫu.'],
      ['Ms. Garcia is very ___. She always finishes her work on time.', ['careful', 'carefully', 'care', 'cared'], 0, 'Sau "is very" cần tính từ: careful.'],
      ['The bank is closed, ___ I can\'t get any money.', ['because', 'so', 'but', 'or'], 1, 'Chỉ kết quả: so (nên).'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Hi team,\nOur team meeting is moving (1) ___ Room 302 to Room 410 this week. Room 302 is (2) ___ painted. The meeting time does not change. It (3) ___ at 10 a.m. on Thursday. Please (4) ___ your sales reports with you.\nThanks,\nKevin',
      questions: [
        [null, ['from', 'at', 'of', 'by'], 0, 'move from A to B: chuyển từ A sang B.'],
        [null, ['being', 'been', 'be', 'to be'], 0, 'Bị động tiếp diễn: is being painted (đang được sơn).'],
        [null, ['start', 'starts', 'started', 'starting'], 1, 'Lịch cố định dùng hiện tại đơn: It starts.'],
        [null, ['bring', 'brings', 'brought', 'bringing'], 0, 'Câu mệnh lệnh: Please + V nguyên mẫu.'],
      ],
    },
    passages: [
      {
        title: 'Advertisement',
        text: 'SUNNY FITNESS CENTER – Now Open!\nJoin this month and get 50% off your first three months.\n• Open 6 a.m. – 10 p.m. every day\n• Free parking\n• Classes: yoga, swimming, dance\nVisit us at 45 Oak Street or call 555-0147.',
        questions: [
          ['What is being advertised?', ['A restaurant', 'A gym', 'A school', 'A hotel'], 1, 'Fitness center = phòng tập.'],
          ['What do new members get this month?', ['A free bag', 'Half price for three months', 'Free classes for a year', 'A free parking space'], 1, '"50% off your first three months".'],
          ['Which class is NOT mentioned?', ['Yoga', 'Swimming', 'Dance', 'Tennis'], 3, 'Chỉ có yoga, swimming, dance.'],
        ],
      },
      {
        title: 'E-mail',
        text: 'From: Sarah Kim\nTo: Office Staff\nSubject: Lost umbrella\n\nHello everyone,\nI left a black umbrella in the meeting room on the 3rd floor yesterday afternoon. It has a wooden handle. If you find it, please leave it at the front desk. Thank you!\nSarah',
        questions: [
          ['Why did Sarah write the e-mail?', ['To invite staff to a meeting', 'To find something she lost', 'To sell an umbrella', 'To report bad weather'], 1, 'Cô ấy để quên ô và nhờ tìm.'],
          ['Where did she leave the item?', ['At the front desk', 'In her car', 'In a meeting room', 'In the cafeteria'], 2, '"in the meeting room on the 3rd floor".'],
          ['What is true about the umbrella?', ['It is black.', 'It is new.', 'It is large.', 'It is red.'], 0, '"a black umbrella ... wooden handle".'],
        ],
      },
    ],
  },
  {
    id: 2,
    qr: [
      ['Have you met our new assistant?', ['Not yet. What\'s her name?', 'I\'ll meet you at noon.', 'Yes, it\'s new.'], 0, 'Câu hỏi đã gặp chưa → chưa, hỏi tên.'],
      ['Where should I put these boxes?', ['In the storage room, please.', 'They\'re very heavy.', 'Yesterday morning.'], 0, '"Where" → nơi đặt.'],
      ['How long is the flight to Singapore?', ['About six hours.', 'It\'s at gate 12.', 'Two tickets, please.'], 0, '"How long" hỏi thời lượng.'],
      ['Could you turn on the air conditioner?', ['Sure, it is hot today.', 'Turn left at the corner.', 'No, it\'s not mine.'], 0, 'Lời nhờ → đồng ý.'],
      ['Is the meeting today or tomorrow?', ['It\'s tomorrow morning.', 'Yes, it is.', 'In room five.'], 0, 'Câu hỏi lựa chọn → chọn một (không trả lời Yes/No).'],
      ['Why don\'t we order pizza for lunch?', ['That\'s a good idea.', 'Because it was late.', 'I ordered it last week.'], 0, '"Why don\'t we..." là lời đề nghị → đồng ý.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Excuse me, does this bus go to the airport?'],
        ['Man', 'No, it doesn\'t. You need the number 9 bus. It stops across the street.'],
        ['Woman', 'How often does it come?'],
        ['Man', 'Every twenty minutes. The trip takes about forty minutes.'],
      ],
      questions: [
        ['Where does the woman want to go?', ['To a hotel', 'To the airport', 'To a museum', 'To the train station'], 1, '"does this bus go to the airport?"'],
        ['Which bus should the woman take?', ['Number 2', 'Number 9', 'Number 20', 'Number 40'], 1, '"You need the number 9 bus."'],
        ['How often does the bus come?', ['Every 9 minutes', 'Every 20 minutes', 'Every 40 minutes', 'Every hour'], 1, '"Every twenty minutes."'],
      ],
    },
    talk: {
      text: 'Thank you for calling Green Bank. Our office hours are from nine a.m. to five p.m., Monday to Friday. To check your account, press one. To report a lost card, press two. To speak to a staff member, please stay on the line.',
      questions: [
        ['What kind of business is this?', ['A bank', 'A hospital', 'A travel agency', 'A post office'], 0, '"Thank you for calling Green Bank".'],
        ['When is the office open?', ['Every day', 'Weekends only', 'Monday to Friday', 'Monday to Saturday'], 2, '"Monday to Friday".'],
        ['What should a caller do to report a lost card?', ['Press one', 'Press two', 'Stay on the line', 'Visit the office'], 1, '"To report a lost card, press two."'],
      ],
    },
    sentences: [
      ['I ___ my keys at home this morning.', ['forget', 'forgot', 'forgotten', 'will forget'], 1, '"this morning" (đã qua) → quá khứ: forgot.'],
      ['The train ___ at 6:45 tomorrow.', ['leaves', 'left', 'leaving', 'has left'], 0, 'Lịch tàu xe dùng hiện tại đơn cho tương lai.'],
      ['Please wait ___ the reception area.', ['in', 'on', 'to', 'of'], 0, 'in the area: trong khu vực.'],
      ['This is the ___ restaurant in town.', ['good', 'better', 'best', 'well'], 2, 'So sánh nhất: the best.'],
      ['She is good ___ math.', ['in', 'at', 'on', 'for'], 1, 'be good at: giỏi về.'],
      ['We need ___ paper for the printer.', ['many', 'a few', 'some', 'an'], 2, 'paper là danh từ không đếm được → some.'],
      ['He works ___ in the office.', ['quiet', 'quietly', 'quieter', 'quietness'], 1, 'Bổ nghĩa cho động từ → trạng từ quietly.'],
      ['I called you, ___ you didn\'t answer.', ['so', 'and', 'but', 'because'], 2, 'Hai ý trái ngược → but.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Dear Customers,\nFrom May 1, our store hours will (1) ___. We will open at 8 a.m. (2) ___ of 9 a.m. We will also stay open (3) ___ on Fridays, until 10 p.m. We hope these new hours (4) ___ shopping easier for you.\nThe Management',
      questions: [
        [null, ['change', 'changes', 'changing', 'changed'], 0, 'will + V nguyên mẫu.'],
        [null, ['instead', 'because', 'before', 'without'], 0, 'instead of: thay vì.'],
        [null, ['late', 'later', 'lately', 'latest'], 1, 'stay open later: mở cửa muộn hơn.'],
        [null, ['make', 'makes', 'made', 'making'], 0, 'hope (that) + S + V: these hours make (số nhiều).'],
      ],
    },
    passages: [
      {
        title: 'Schedule',
        text: 'WELCOME DAY FOR NEW EMPLOYEES – Monday, June 3\n9:00 – 9:30   Welcome talk (Room A)\n9:30 – 11:00  Office tour\n11:00 – 12:00 Computer setup (IT Room)\n12:00 – 1:00  Lunch with your team\n1:00 – 3:00   Safety training (Room B)',
        questions: [
          ['What happens at 11:00?', ['Office tour', 'Computer setup', 'Lunch', 'Safety training'], 1, '"11:00 – 12:00 Computer setup".'],
          ['Where is the safety training?', ['Room A', 'Room B', 'The IT Room', 'The cafeteria'], 1, '"Safety training (Room B)".'],
          ['Who will new employees have lunch with?', ['The president', 'Other new employees only', 'Their team', 'IT staff'], 2, '"Lunch with your team".'],
        ],
      },
      {
        title: 'Online review',
        text: 'I stayed at the Harbor Hotel for two nights last week. The room was clean and the staff were friendly. The breakfast was good, but the coffee was cold. The hotel is near the train station, so it is easy to find. I will stay here again.\n– Mark T.',
        questions: [
          ['How long did Mark stay at the hotel?', ['One night', 'Two nights', 'One week', 'Two weeks'], 1, '"for two nights".'],
          ['What did Mark NOT like?', ['The room', 'The staff', 'The coffee', 'The location'], 2, '"the coffee was cold".'],
          ['Why is the hotel easy to find?', ['It is very tall.', 'It is near the train station.', 'It has a big sign.', 'It is next to the harbor.'], 1, '"near the train station, so it is easy to find".'],
        ],
      },
    ],
  },
]

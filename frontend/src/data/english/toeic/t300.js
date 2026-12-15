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
  {
    id: 3,
    qr: [
      ['Where did you put the sales report?', ['In the top drawer.', 'Yes, it sold well.', 'Last Friday.'], 0, '"Where" hỏi nơi để → ngăn kéo trên cùng.'],
      ['How long will the meeting take?', ['About an hour.', 'In Room 5.', 'Mr. Lee will.'], 0, '"How long" hỏi thời lượng.'],
      ['Can you send me the price list?', ["Sure, I'll e-mail it now.", "It's very expensive.", 'I listed them.'], 0, 'Nhờ gửi → đồng ý và gửi ngay.'],
      ['Who did you have lunch with?', ['A client from Chicago.', 'At an Italian restaurant.', 'Around noon.'], 0, '"Who" → người đi cùng.'],
      ['Is the new copier easy to use?', ['Yes, very simple.', 'Two copies, please.', 'It came yesterday.'], 0, 'Hỏi dễ dùng không → Yes, very simple.'],
      ["Why don't we order some pizza?", ['Good idea. I\'m hungry.', 'Because it was late.', 'Two large boxes.'], 0, '"Why don\'t we..." là lời đề nghị → đồng ý.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hi, Mike. Did you finish the slides for tomorrow\'s presentation?'],
        ['Man', 'Almost. I still need to add the sales numbers from last month.'],
        ['Woman', 'Jenny in Accounting has those numbers. You should ask her.'],
        ['Man', 'Good idea. I\'ll go to her office after lunch.'],
      ],
      questions: [
        ['What are the speakers talking about?', ['A presentation', 'A lunch order', 'A new employee', 'A trip'], 0, '"the slides for tomorrow\'s presentation".'],
        ['What does the man still need to do?', ['Print the slides', 'Add sales numbers', 'Book a room', 'Call a customer'], 1, '"I still need to add the sales numbers".'],
        ['What will the man do after lunch?', ['Visit Jenny', 'Give the presentation', 'Go home', 'Meet a client'], 0, '"I\'ll go to her office after lunch."'],
      ],
    },
    talk: {
      text: 'Thank you for calling Green Valley Dental Clinic. Our office is closed now. Our regular hours are eight a.m. to six p.m., Monday through Friday, and nine to one on Saturday. If you want to make an appointment, please leave your name and phone number after the beep.',
      questions: [
        ['Who is this message for?', ['Callers to a dental clinic', 'Hotel guests', 'Store customers', 'New employees'], 0, '"Thank you for calling Green Valley Dental Clinic".'],
        ['When does the office close on Saturday?', ['At 9 a.m.', 'At 1 p.m.', 'At 6 p.m.', 'It is closed all day.'], 1, '"nine to one on Saturday".'],
        ['What should callers do to make an appointment?', ['Visit the office', 'Send an e-mail', 'Leave a message', 'Call back on Monday'], 2, '"leave your name and phone number after the beep".'],
      ],
    },
    sentences: [
      ['The manager ___ the documents yesterday.', ['sign', 'signs', 'signed', 'signing'], 2, '"yesterday" → quá khứ đơn: signed.'],
      ['I ___ you the details tomorrow morning.', ['will send', 'sent', 'sending', 'have sent'], 0, '"tomorrow" → tương lai: will send.'],
      ['Please arrive ___ 8:30 so we can start on time.', ['by', 'until', 'during', 'since'], 0, 'by + thời điểm: chậm nhất là.'],
      ['This year\'s sales are ___ than last year\'s.', ['higher', 'high', 'highest', 'more high'], 0, 'So sánh hơn: higher than.'],
      ['Our new office is ___ to the train station.', ['close', 'closely', 'closed', 'closing'], 0, 'be close to: gần với.'],
      ['Mr. Patel is on vacation, ___ he will not attend the meeting.', ['so', 'but', 'because', 'or'], 0, 'Chỉ kết quả → so.'],
      ['Could you ___ me with these boxes?', ['help', 'helps', 'helped', 'helping'], 0, 'Could you + động từ nguyên mẫu.'],
      ['All employees must wear their ID cards ___ work.', ['at', 'on', 'in', 'by'], 0, 'at work: ở nơi làm việc.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Parking Lot Repairs\nThe parking lot behind Building C will be (1) ___ next Monday and Tuesday. During this time, please park in the (2) ___ lot on Pine Street. A free shuttle bus will take you (3) ___ the office every 15 minutes. We (4) ___ for any trouble.',
      questions: [
        [null, ['closed', 'close', 'closing', 'closes'], 0, 'will be + V3 (bị động): will be closed.'],
        [null, ['public', 'publicly', 'publish', 'publicity'], 0, 'Tính từ trước danh từ "lot" → public.'],
        [null, ['to', 'at', 'on', 'of'], 0, 'take you to the office: đưa bạn tới văn phòng.'],
        [null, ['apologize', 'apology', 'apologizing', 'apologized'], 0, 'Chủ ngữ "We" + động từ hiện tại → apologize.'],
      ],
    },
    passages: [
      {
        title: 'Invitation',
        text: 'You are invited!\nGrand Opening of Brightway Bookstore\nSaturday, May 10, 10 a.m. – 4 p.m.\n• 20% off all books\n• Free coffee for the first 50 customers\n• Meet children\'s book writer Emma Ross at 2 p.m.',
        questions: [
          ['What is the event?', ['A book sale online', 'The opening of a bookstore', 'A writing class', 'A coffee festival'], 1, '"Grand Opening of Brightway Bookstore".'],
          ['Who will get free coffee?', ['Everyone', 'Children', 'The first 50 customers', 'People who buy two books'], 2, '"Free coffee for the first 50 customers".'],
          ['What will happen at 2 p.m.?', ['The store will close.', 'A writer will visit.', 'A sale will start.', 'A concert will begin.'], 1, '"Meet ... Emma Ross at 2 p.m."'],
        ],
      },
      {
        title: 'E-mail',
        text: 'To: All staff\nFrom: IT Department\nSubject: Password change\n\nPlease change your computer password before Friday. Your new password must have at least eight letters and one number. If you need help, call the IT desk at extension 220.',
        questions: [
          ['What should staff do before Friday?', ['Buy a new computer', 'Change their password', 'Attend a training', 'Call their manager'], 1, '"Please change your computer password before Friday."'],
          ['What must the new password include?', ['A number', 'A capital letter', 'A symbol', 'Their name'], 0, '"at least eight letters and one number".'],
          ['How can staff get help?', ['By e-mailing their manager', 'By calling extension 220', 'By visiting the front desk', 'By reading a manual'], 1, '"call the IT desk at extension 220".'],
        ],
      },
    ],
  },
  {
    id: 4,
    qr: [
      ['When will the package arrive?', ['By Thursday at the latest.', 'From our Seoul office.', 'It was heavy.'], 0, '"When will" → thời điểm tương lai.'],
      ['Which floor is the meeting room on?', ['The sixth floor.', 'At three o\'clock.', 'It has twenty chairs.'], 0, '"Which floor" → tầng mấy.'],
      ['Did you enjoy the conference?', ['Yes, the speakers were great.', 'In Singapore.', 'I bought a ticket.'], 0, 'Hỏi cảm nhận → Yes + lý do.'],
      ["I can't find my glasses.", ['They\'re on your desk.', 'A glass of water.', 'I can see them later.'], 0, 'Báo mất kính → chỉ chỗ.'],
      ['How much does the taxi cost?', ['About twenty dollars.', 'About twenty minutes.', 'By taxi.'], 0, '"How much" → giá tiền.'],
      ['Should I call the client now or later?', ['Now is better.', 'Yes, he did.', 'His name is Ken.'], 0, 'Câu hỏi lựa chọn → chọn một: Now.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Excuse me, I ordered a chicken salad, but this is a beef salad.'],
        ['Woman', 'Oh, I\'m so sorry. I\'ll bring you the right one right away.'],
        ['Man', 'Thanks. Could I also get some more water?'],
        ['Woman', 'Of course. And your drink today is free because of our mistake.'],
      ],
      questions: [
        ['Where does the conversation take place?', ['In a restaurant', 'In a supermarket', 'In an office', 'On an airplane'], 0, 'Gọi món salad, phục vụ → nhà hàng.'],
        ['What is the problem?', ['The food is cold.', 'The man got the wrong dish.', 'The bill is wrong.', 'The table is dirty.'], 1, 'Gọi salad gà nhưng nhận salad bò.'],
        ['What will the man get for free?', ['A salad', 'A dessert', 'His drink', 'A coupon'], 2, '"your drink today is free".'],
      ],
    },
    talk: {
      text: 'Hello, everyone, and welcome to the City Art Museum. My name is Laura, and I\'m your guide today. The tour takes about one hour. We\'ll start on the first floor with modern paintings, then go upstairs to see old photographs. Please don\'t touch the art, and please turn off your camera flash.',
      questions: [
        ['Who is the speaker?', ['A painter', 'A tour guide', 'A photographer', 'A museum guard'], 1, '"I\'m your guide today".'],
        ['What will the listeners see first?', ['Old photographs', 'Modern paintings', 'A film', 'Sculptures'], 1, '"start on the first floor with modern paintings".'],
        ['What are listeners asked NOT to do?', ['Take any photos', 'Use a camera flash', 'Talk to the guide', 'Go upstairs'], 1, '"turn off your camera flash".'],
      ],
    },
    sentences: [
      ['We ___ the project last week.', ['complete', 'completed', 'will complete', 'completing'], 1, '"last week" → quá khứ: completed.'],
      ['The flight ___ at 6 p.m. tomorrow.', ['leaves', 'left', 'leaving', 'has left'], 0, 'Lịch trình cố định dùng hiện tại đơn.'],
      ['Ms. Lopez has worked here ___ 2019.', ['since', 'for', 'from', 'at'], 0, 'since + mốc thời gian.'],
      ['The meeting was ___ because the manager was sick.', ['canceled', 'cancel', 'canceling', 'cancels'], 0, 'was + V3 (bị động): was canceled.'],
      ['Please read the instructions ___ before you start.', ['carefully', 'careful', 'care', 'caring'], 0, 'Trạng từ bổ nghĩa cho động từ "read".'],
      ['There are ___ chairs in the room for everyone.', ['enough', 'much', 'a little', 'every'], 0, 'enough + danh từ số nhiều: đủ.'],
      ['The store is open ___ Monday to Saturday.', ['from', 'between', 'since', 'on'], 0, 'from ... to ...'],
      ['I\'m interested ___ the marketing position.', ['in', 'on', 'at', 'for'], 0, 'be interested in.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Ms. Wong,\nThank you for your order (1) ___ March 3. Unfortunately, the blue chairs you ordered are (2) ___ out of stock. We (3) ___ more next week. Would you like to wait, or would you like gray chairs (4) ___?\nBest regards,\nOffice Plus',
      questions: [
        [null, ['on', 'at', 'in', 'by'], 0, 'on + ngày: on March 3.'],
        [null, ['currently', 'current', 'currency', 'currents'], 0, 'Trạng từ bổ nghĩa: currently out of stock (hiện đang hết hàng).'],
        [null, ['will receive', 'received', 'receive', 'receiving'], 0, '"next week" → tương lai: will receive.'],
        [null, ['instead', 'either', 'also', 'too much'], 0, 'instead: thay vào đó.'],
      ],
    },
    passages: [
      {
        title: 'Notice',
        text: 'CAFETERIA NEWS\nStarting Monday, the cafeteria will open at 7:30 a.m. instead of 8:00 a.m. Breakfast will be served until 10:00. We are also adding a salad bar at lunch. Please give us your ideas for new dishes at the counter.',
        questions: [
          ['What will change on Monday?', ['The cafeteria will close.', 'The opening time', 'The prices', 'The location'], 1, 'Mở cửa lúc 7:30 thay vì 8:00.'],
          ['What is being added?', ['A coffee shop', 'A salad bar', 'A dinner menu', 'More tables'], 1, '"adding a salad bar at lunch".'],
          ['What are workers asked to do?', ['Share ideas for dishes', 'Come early', 'Pay in cash', 'Bring their own cups'], 0, '"give us your ideas for new dishes".'],
        ],
      },
      {
        title: 'Text message chain',
        text: 'Alex (9:12): Hi Maria, are you in the office? I left my laptop charger on my desk.\nMaria (9:15): Yes, I see it. Do you need it now?\nAlex (9:16): Yes, I\'m in Meeting Room B. Could you bring it here?\nMaria (9:17): Sure, I\'ll be there in five minutes.',
        questions: [
          ['What did Alex forget?', ['His phone', 'His laptop charger', 'His keys', 'His notebook'], 1, '"I left my laptop charger".'],
          ['Where is Alex?', ['At home', 'In Meeting Room B', 'At his desk', 'In the cafeteria'], 1, '"I\'m in Meeting Room B".'],
          ['What will Maria probably do next?', ['Call Alex', 'Bring the charger to Alex', 'Buy a new charger', 'Go to a meeting'], 1, '"I\'ll be there in five minutes."'],
        ],
      },
    ],
  },
  {
    id: 5,
    qr: [
      ['Who is responsible for ordering supplies?', ['Kate in the front office.', 'Some pens and paper.', 'Every Monday.'], 0, '"Who" → người phụ trách.'],
      ['Why was the train late?', ['There was a problem with the signal.', 'At platform 3.', 'Yes, very late.'], 0, '"Why" → lý do.'],
      ['Have you met our new manager?', ["Not yet.", 'At ten o\'clock.', 'In the meeting room.'], 0, 'Have you ... ? → Not yet.'],
      ['Where can I get a map of the city?', ['At the hotel front desk.', "It's a big city.", 'Last year.'], 0, '"Where" → nơi lấy bản đồ.'],
      ['Would you like to join us for dinner?', ["I'd love to.", 'I already joined.', "It's delicious."], 0, 'Lời mời → I\'d love to.'],
      ['How many copies do you need?', ['Fifteen, please.', 'Black and white.', 'By noon.'], 0, '"How many" → số lượng.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hello, I\'m calling about the apartment for rent on Elm Street.'],
        ['Man', 'Yes, it\'s still available. It has two bedrooms and a small balcony.'],
        ['Woman', 'How much is the rent?'],
        ['Man', 'Nine hundred dollars a month. Would you like to see it this weekend?'],
        ['Woman', 'Yes, Saturday morning would be great.'],
      ],
      questions: [
        ['Why is the woman calling?', ['To ask about an apartment', 'To pay her rent', 'To report a problem', 'To sell a house'], 0, '"calling about the apartment for rent".'],
        ['How many bedrooms does the apartment have?', ['One', 'Two', 'Three', 'Four'], 1, '"two bedrooms".'],
        ['When will the woman see the apartment?', ['Friday evening', 'Saturday morning', 'Sunday afternoon', 'Monday morning'], 1, '"Saturday morning would be great."'],
      ],
    },
    talk: {
      text: 'Attention, please. Flight 208 to Bangkok is now boarding at Gate 12. Passengers with small children and passengers who need help may board first. Please have your boarding pass and passport ready. Thank you.',
      questions: [
        ['Where is the announcement being made?', ['At an airport', 'At a train station', 'At a bus stop', 'On a ship'], 0, 'Flight, gate, boarding pass → sân bay.'],
        ['Who can board first?', ['Business passengers', 'Passengers with small children', 'Airline staff', 'Passengers in the back rows'], 1, '"Passengers with small children ... may board first."'],
        ['What should passengers have ready?', ['Their tickets and bags', 'Their boarding pass and passport', 'Their seat number', 'Their phone'], 1, '"have your boarding pass and passport ready".'],
      ],
    },
    sentences: [
      ['She ___ for the company for ten years.', ['has worked', 'works', 'working', 'work'], 0, 'for ten years (tới nay) → hiện tại hoàn thành.'],
      ['The tickets ___ sold out quickly last night.', ['were', 'was', 'are', 'be'], 0, 'Chủ ngữ số nhiều, quá khứ → were.'],
      ['Please call me ___ you arrive at the hotel.', ['when', 'what', 'which', 'who'], 0, 'when: khi.'],
      ['This printer is ___ than the old one.', ['faster', 'fast', 'fastest', 'more fast'], 0, 'So sánh hơn: faster than.'],
      ['We need to finish the report ___ Friday.', ['by', 'at', 'since', 'for'], 0, 'by Friday: chậm nhất thứ Sáu.'],
      ['The new software is very ___.', ['useful', 'use', 'usefully', 'used to'], 0, 'be very + tính từ → useful.'],
      ['Mr. Choi asked me ___ the door.', ['to close', 'close', 'closing', 'closed'], 0, 'ask somebody to do something.'],
      ['I didn\'t go to the party ___ I was tired.', ['because', 'so', 'but', 'and'], 0, 'Chỉ lý do → because.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Holiday Hours\nPlease note that the library will be closed (1) ___ December 24 to December 26. Books that are due during this time can be (2) ___ on December 27 without a late fee. You can also renew books (3) ___ on our website. We wish you a (4) ___ holiday!',
      questions: [
        [null, ['from', 'at', 'on', 'since'], 0, 'from ... to ...'],
        [null, ['returned', 'return', 'returning', 'returns'], 0, 'can be + V3 (bị động).'],
        [null, ['online', 'onto', 'inline', 'on time'], 0, 'renew online: gia hạn trực tuyến.'],
        [null, ['happy', 'happily', 'happiness', 'happier than'], 0, 'Tính từ trước danh từ → a happy holiday.'],
      ],
    },
    passages: [
      {
        title: 'Job advertisement',
        text: 'PART-TIME SALES ASSISTANT WANTED\nCity Shoes is looking for a friendly sales assistant.\n• 20 hours a week, including weekends\n• Some experience in sales is helpful but not necessary\n• $14 per hour\nSend your résumé to jobs@cityshoes.com by June 15.',
        questions: [
          ['What kind of job is advertised?', ['A full-time manager', 'A part-time sales assistant', 'A delivery driver', 'A shoe designer'], 1, '"PART-TIME SALES ASSISTANT".'],
          ['What is true about the job?', ['It includes weekend work.', 'It needs five years of experience.', 'It pays $20 an hour.', 'It is 40 hours a week.'], 0, '"20 hours a week, including weekends".'],
          ['How should people apply?', ['By visiting the store', 'By sending a résumé by e-mail', 'By calling the manager', 'By filling out a form online'], 1, '"Send your résumé to jobs@cityshoes.com".'],
        ],
      },
      {
        title: 'E-mail',
        text: 'Hi Tom,\nI\'m sorry, but I can\'t come to the training on Wednesday. I have to visit a customer in Busan that day. Can I join the next training session instead? Please let me know when it is.\nThanks,\nRachel',
        questions: [
          ['Why is Rachel writing?', ['To say she can\'t attend a training', 'To invite Tom to Busan', 'To ask for a day off', 'To order a product'], 0, '"I can\'t come to the training on Wednesday."'],
          ['Why can\'t she come?', ['She is sick.', 'She has to visit a customer.', 'She is on vacation.', 'She has another training.'], 1, '"I have to visit a customer in Busan".'],
          ['What does Rachel ask Tom?', ['The date of the next training', 'The address of the customer', 'The price of the training', 'The name of the trainer'], 0, '"Please let me know when it is."'],
        ],
      },
    ],
  },
  {
    id: 6,
    qr: [
      ['What time does the bank open?', ['At nine thirty.', 'On Main Street.', 'Yes, it is.'], 0, '"What time" → giờ.'],
      ['Did Mr. Ito leave a message?', ['Yes, he asked you to call him.', 'He is leaving tomorrow.', 'It was a long message.'], 0, 'Hỏi có để lại lời nhắn → nội dung lời nhắn.'],
      ['Where is the closest subway station?', ['Two blocks from here.', 'Every five minutes.', 'Line 2.'], 0, '"Where" → khoảng cách / vị trí.'],
      ['How was the training course?', ['Very helpful.', 'For two days.', 'In the main hall.'], 0, '"How was" → nhận xét.'],
      ['Would you mind opening the window?', ['Not at all.', 'Yes, it is open.', 'I mind my own business.'], 0, '"Would you mind..." → Not at all (sẵn lòng).'],
      ['Is this the bus to the city center?', ['No, you need the number 5.', 'It costs two dollars.', "It's very crowded."], 0, 'Hỏi đúng xe không → chỉ xe khác.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hi, Susan. The air conditioner in our office is very loud today.'],
        ['Woman', 'I know. I called the building manager this morning.'],
        ['Man', 'When will someone come to fix it?'],
        ['Woman', 'A technician will come at three this afternoon.'],
      ],
      questions: [
        ['What is the problem?', ['The air conditioner is loud.', 'The lights are broken.', 'The office is too small.', 'The window won\'t open.'], 0, '"The air conditioner ... is very loud".'],
        ['Who did the woman call?', ['A coworker', 'The building manager', 'A customer', 'Her boss'], 1, '"I called the building manager".'],
        ['What will happen at three o\'clock?', ['A technician will come.', 'The office will close.', 'A meeting will start.', 'The man will leave.'], 0, '"A technician will come at three".'],
      ],
    },
    talk: {
      text: 'Hi, this is Daniel from Fresh Farm Deliveries. I\'m calling about your order for tomorrow. We don\'t have any strawberries this week, so we will send you blueberries instead at the same price. If that\'s not OK, please call us back before five p.m. today.',
      questions: [
        ['Why is Daniel calling?', ['To talk about an order', 'To ask for payment', 'To offer a job', 'To cancel a meeting'], 0, '"I\'m calling about your order".'],
        ['What is not available?', ['Blueberries', 'Strawberries', 'Apples', 'Milk'], 1, '"We don\'t have any strawberries this week".'],
        ['What should the listener do if they do not want the change?', ['Send an e-mail', 'Call back before 5 p.m.', 'Visit the farm', 'Pay more'], 1, '"please call us back before five p.m. today".'],
      ],
    },
    sentences: [
      ['They ___ a new store in Da Nang next year.', ['will open', 'opened', 'open', 'have opened'], 0, '"next year" → tương lai.'],
      ['When I arrived, the meeting ___ already started.', ['had', 'has', 'was', 'is'], 0, 'Việc xảy ra trước một mốc quá khứ → had started.'],
      ['Please write your answers ___ pencil.', ['in', 'by', 'on', 'at'], 0, 'write in pencil / in pen: viết bằng bút chì.'],
      ['Mr. Kim is the ___ person in our team.', ['youngest', 'young', 'younger', 'most young'], 0, 'So sánh nhất: the youngest.'],
      ['I would like ___ an appointment, please.', ['to make', 'make', 'making', 'made'], 0, 'would like + to V.'],
      ['The package was delivered ___ the wrong address.', ['to', 'at', 'in', 'for'], 0, 'deliver to: giao tới.'],
      ['Everyone enjoyed the dinner. It was ___.', ['delicious', 'deliciously', 'delicacy', 'delight'], 0, 'be + tính từ → delicious.'],
      ['You can pay by card ___ in cash.', ['or', 'but', 'so', 'nor'], 0, 'Lựa chọn → or.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Hi Lucy,\nWelcome to the team! Your first day is next Monday. Please come to the front desk (1) ___ 9 a.m. I will (2) ___ you around the office and introduce you to everyone. In the afternoon, you will have a (3) ___ session with Mr. Davis. Let me know if you have any (4) ___.\nBest,\nHannah',
      questions: [
        [null, ['at', 'on', 'in', 'since'], 0, 'at + giờ.'],
        [null, ['show', 'shows', 'showed', 'showing'], 0, 'will + động từ nguyên mẫu: show you around (dẫn đi xem).'],
        [null, ['training', 'trained', 'trainer', 'trains'], 0, 'a training session: buổi đào tạo.'],
        [null, ['questions', 'question', 'questioned', 'questioning'], 0, 'any + danh từ số nhiều (câu hỏi).'],
      ],
    },
    passages: [
      {
        title: 'Product label',
        text: 'QUICK CLEAN Kitchen Spray\n• Cleans tables, sinks, and stoves\n• Do not use on wood\n• Keep away from children\n• Spray, wait one minute, then wipe with a dry cloth',
        questions: [
          ['What is the product used for?', ['Cleaning a kitchen', 'Washing clothes', 'Cooking food', 'Painting walls'], 0, '"Kitchen Spray ... Cleans tables, sinks, and stoves".'],
          ['Where should the product NOT be used?', ['On sinks', 'On stoves', 'On wood', 'On tables'], 2, '"Do not use on wood".'],
          ['What should users do after spraying?', ['Wash with water', 'Wait one minute', 'Open a window', 'Spray again'], 1, '"Spray, wait one minute, then wipe".'],
        ],
      },
      {
        title: 'Notice',
        text: 'Lunch & Learn\nJoin us on Thursday at 12:00 in the training room for a talk about healthy eating. Lunch will be provided. Seats are limited to 25 people, so please sign up with Ben in Human Resources by Tuesday.',
        questions: [
          ['What is the talk about?', ['Healthy eating', 'Computer skills', 'Saving money', 'Team building'], 0, '"a talk about healthy eating".'],
          ['How many people can attend?', ['12', '20', '25', '50'], 2, '"Seats are limited to 25 people".'],
          ['How can people join?', ['Sign up with Ben', 'Send an e-mail to the speaker', 'Arrive early', 'Pay at the door'], 0, '"sign up with Ben in Human Resources".'],
        ],
      },
    ],
  },
  {
    id: 7,
    qr: [
      ['How often does the shuttle bus run?', ['Every twenty minutes.', 'To the airport.', 'It costs five dollars.'], 0, '"How often" → tần suất.'],
      ['Who will pick up the client at the airport?', ['Ryan will.', 'At 4 p.m.', 'Terminal 2.'], 0, '"Who" → người đón.'],
      ['Did you order the new desks?', ['Yes, they\'ll arrive Monday.', 'In the order form.', 'Four legs.'], 0, 'Câu hỏi Did → Yes + thông tin thêm.'],
      ['Why is the office so cold?', ['The heater is broken.', 'Yes, I\'m cold.', 'Bring a jacket tomorrow.'], 0, '"Why" → lý do.'],
      ['Could you check this e-mail for mistakes?', ["Sure, send it to me.", 'I checked out yesterday.', "It's a long mistake."], 0, 'Nhờ kiểm tra → đồng ý.'],
      ['When is the deadline for the project?', ['The end of this month.', 'Ms. Hall\'s team.', 'It\'s a big project.'], 0, '"When" → thời hạn.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hi, Paul. Are you going to the trade fair in Hanoi next week?'],
        ['Man', 'Yes, I\'m flying there on Tuesday. Are you going too?'],
        ['Woman', 'I am, but I\'m taking the train on Wednesday. Can you set up our booth on Tuesday?'],
        ['Man', 'No problem. I\'ll bring the posters and brochures.'],
      ],
      questions: [
        ['What event are the speakers talking about?', ['A trade fair', 'A training course', 'A sports event', 'A company dinner'], 0, '"the trade fair in Hanoi".'],
        ['How will the woman travel?', ['By plane', 'By train', 'By car', 'By bus'], 1, '"I\'m taking the train on Wednesday".'],
        ['What will the man do on Tuesday?', ['Set up the booth', 'Meet a client', 'Print brochures', 'Book a hotel'], 0, 'Cô nhờ dựng gian hàng hôm thứ Ba, anh đồng ý.'],
      ],
    },
    talk: {
      text: 'Good morning, shoppers. Today only, all winter coats are forty percent off on the third floor. Also, customers who spend more than one hundred dollars will get a free scarf. This offer ends at eight p.m. tonight. Thank you for shopping at Westfield Department Store.',
      questions: [
        ['What is on sale?', ['Winter coats', 'Shoes', 'Scarves', 'Bags'], 0, '"all winter coats are forty percent off".'],
        ['How can customers get a free scarf?', ['By spending over $100', 'By visiting the third floor', 'By using a coupon', 'By signing up online'], 0, '"spend more than one hundred dollars will get a free scarf".'],
        ['When does the offer end?', ['At noon', 'At 6 p.m.', 'At 8 p.m.', 'Tomorrow'], 2, '"ends at eight p.m. tonight".'],
      ],
    },
    sentences: [
      ['The office ___ cleaned every evening.', ['is', 'are', 'was being', 'be'], 0, 'Bị động hiện tại đơn, chủ ngữ số ít → is cleaned.'],
      ['I ___ my keys. I can\'t find them anywhere.', ['have lost', 'lose', 'am losing', 'will lose'], 0, 'Kết quả còn ở hiện tại → hiện tại hoàn thành.'],
      ['He usually goes to work ___ foot.', ['on', 'by', 'in', 'with'], 0, 'on foot: đi bộ.'],
      ['This is the ___ expensive hotel in the city.', ['most', 'more', 'much', 'very'], 0, 'So sánh nhất tính từ dài: the most expensive.'],
      ['Ms. Tanaka is ___ a phone call right now.', ['on', 'in', 'at', 'with'], 0, 'be on a phone call: đang nghe điện thoại.'],
      ['We stayed at home ___ it was raining.', ['because', 'because of', 'so', 'although'], 0, 'because + mệnh đề.'],
      ['Please ___ the form and give it to the receptionist.', ['fill out', 'fill up', 'fill on', 'fill to'], 0, 'fill out a form: điền mẫu đơn.'],
      ['The restaurant is famous ___ its seafood.', ['for', 'of', 'with', 'about'], 0, 'be famous for: nổi tiếng về.'],
    ],
    completion: {
      title: 'Notice',
      text: 'New Recycling Rules\nStarting next month, all offices must (1) ___ paper, plastic, and glass. Blue boxes for paper will be placed (2) ___ each printer. Plastic and glass should go in the green bins in the kitchen. Thank you for helping us (3) ___ waste. If you have questions, please (4) ___ the facilities team.',
      questions: [
        [null, ['separate', 'separately', 'separation', 'separated'], 0, 'must + động từ nguyên mẫu → separate (phân loại).'],
        [null, ['next to', 'among', 'during', 'through'], 0, 'next to each printer: cạnh mỗi máy in.'],
        [null, ['reduce', 'reduced', 'reducing', 'reduction'], 0, 'help somebody + V nguyên mẫu → reduce.'],
        [null, ['contact', 'contacts', 'contacted', 'contacting'], 0, 'please + động từ nguyên mẫu.'],
      ],
    },
    passages: [
      {
        title: 'Schedule',
        text: 'NEW EMPLOYEE ORIENTATION – Monday\n9:00 Welcome and company history (Room 101)\n10:30 Office tour\n12:00 Lunch with team leaders (Cafeteria)\n1:30 Computer and e-mail setup (IT Office)\n3:00 Questions and answers',
        questions: [
          ['Where will the new employees have lunch?', ['In Room 101', 'In the cafeteria', 'In the IT office', 'Outside the office'], 1, '"Lunch with team leaders (Cafeteria)".'],
          ['What will happen at 1:30?', ['An office tour', 'Computer setup', 'A welcome talk', 'A question session'], 1, '"1:30 Computer and e-mail setup".'],
          ['Who will eat lunch with the new employees?', ['The president', 'Team leaders', 'IT staff', 'Customers'], 1, '"Lunch with team leaders".'],
        ],
      },
      {
        title: 'Customer review',
        text: 'I stayed at the Harbor Inn for three nights last week. The room was clean and the staff were very kind. The breakfast was good, but the Wi-Fi was slow in my room. The location is perfect – just five minutes from the beach. I will stay here again. – J. Moreno',
        questions: [
          ['How long did the writer stay?', ['One night', 'Two nights', 'Three nights', 'One week'], 2, '"for three nights".'],
          ['What was the problem?', ['The room was dirty.', 'The Wi-Fi was slow.', 'The staff were rude.', 'The breakfast was bad.'], 1, '"the Wi-Fi was slow in my room".'],
          ['What does the writer say about the location?', ['It is far from the beach.', 'It is close to the beach.', 'It is noisy.', 'It is hard to find.'], 1, '"just five minutes from the beach".'],
        ],
      },
    ],
  },
  {
    id: 8,
    qr: [
      ['Where should I park my car?', ['In the lot behind the building.', 'It\'s a new car.', 'For two hours.'], 0, '"Where" → chỗ đỗ xe.'],
      ['What did the customer complain about?', ['The late delivery.', 'She called at ten.', 'Yes, she did.'], 0, '"What ... complain about" → nội dung phàn nàn.'],
      ['Are you coming to the meeting?', ["Yes, I'll be there soon.", 'It was a good meeting.', 'In the conference room.'], 0, 'Hỏi có đến họp → Yes.'],
      ['How long have you lived in Seoul?', ['For about five years.', 'Near the river.', 'I like it there.'], 0, '"How long have you" → for + khoảng thời gian.'],
      ['Can I borrow your stapler?', ["Sure. It's in my top drawer.", 'Yes, I bought it.', 'Twenty pages.'], 0, 'Xin mượn → đồng ý, chỉ chỗ.'],
      ['Which restaurant did you choose for the party?', ['The Thai place downtown.', 'At seven thirty.', 'Twenty guests.'], 0, '"Which restaurant" → tên / mô tả nhà hàng.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hello, this is Greg from Room 512. The TV in my room isn\'t working.'],
        ['Woman', 'I\'m sorry, sir. Did you try the power button on the side of the TV?'],
        ['Man', 'Yes, I did. Nothing happens.'],
        ['Woman', 'I\'ll send someone from maintenance in ten minutes.'],
      ],
      questions: [
        ['Where does the man probably work or stay?', ['At a hotel', 'At a TV station', 'At an electronics store', 'At a school'], 0, '"Room 512", maintenance → khách sạn.'],
        ['What is the problem?', ['The TV is not working.', 'The room is too cold.', 'The door is locked.', 'The light is broken.'], 0, '"The TV in my room isn\'t working."'],
        ['What will the woman do?', ['Send someone to the room', 'Give the man a new room', 'Call a TV company', 'Turn on the TV'], 0, '"I\'ll send someone from maintenance".'],
      ],
    },
    talk: {
      text: 'Hi, Jessica. This is Brian from the Sales Department. I got your e-mail about the meeting with Lee Company. Unfortunately, I have a dentist appointment on Thursday morning. Can we have the meeting on Thursday afternoon instead? Please let me know. Thanks.',
      questions: [
        ['Where does Brian work?', ['In Sales', 'In Accounting', 'At Lee Company', 'At a dentist\'s office'], 0, '"Brian from the Sales Department".'],
        ['Why can\'t Brian come on Thursday morning?', ['He has a dentist appointment.', 'He is on vacation.', 'He has another meeting.', 'He is visiting a client.'], 0, '"I have a dentist appointment on Thursday morning".'],
        ['What does Brian want to do?', ['Cancel the meeting', 'Change the meeting time', 'Meet at Lee Company', 'Send a report'], 1, '"Can we have the meeting on Thursday afternoon instead?"'],
      ],
    },
    sentences: [
      ['The new employees ___ trained by Mr. Lim last week.', ['were', 'was', 'are', 'have'], 0, 'Bị động quá khứ, chủ ngữ số nhiều → were trained.'],
      ['Have you ___ the report yet?', ['finished', 'finish', 'finishing', 'to finish'], 0, 'Hiện tại hoàn thành: have + V3.'],
      ['The meeting room is ___ the end of the hallway.', ['at', 'in', 'on', 'to'], 0, 'at the end of: ở cuối.'],
      ['I prefer coffee ___ tea.', ['to', 'than', 'from', 'over than'], 0, 'prefer A to B.'],
      ['Please speak more ___. I can\'t hear you.', ['loudly', 'loud', 'louder', 'loudness'], 0, 'Trạng từ bổ nghĩa động từ: speak more loudly.'],
      ['There isn\'t ___ milk in the fridge.', ['any', 'some', 'many', 'a few'], 0, 'Câu phủ định, danh từ không đếm được → any.'],
      ['We will start the meeting ___ everyone arrives.', ['as soon as', 'during', 'since', 'unless'], 0, 'as soon as: ngay khi.'],
      ['Ms. Rivera is ___ charge of the sales team.', ['in', 'on', 'at', 'for'], 0, 'in charge of: phụ trách.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Mr. Novak,\nThank you for staying at Green Hill Hotel. We hope you (1) ___ your visit. We would like to hear about your (2) ___. Please take a few minutes to answer our online survey. As a thank-you gift, you will (3) ___ a 10% discount on your next stay. We look forward to (4) ___ you again.',
      questions: [
        [null, ['enjoyed', 'enjoy', 'enjoying', 'enjoys'], 0, 'Chuyến ở đã kết thúc → quá khứ: enjoyed.'],
        [null, ['experience', 'experienced', 'experiencing', 'experiences of'], 0, 'Sau tính từ sở hữu "your" cần danh từ.'],
        [null, ['receive', 'received', 'receiving', 'receives'], 0, 'will + động từ nguyên mẫu.'],
        [null, ['seeing', 'see', 'saw', 'seen'], 0, 'look forward to + V-ing.'],
      ],
    },
    passages: [
      {
        title: 'Advertisement',
        text: 'QUICK FIX Phone Repair\nBroken screen? Battery problems? We can help!\n• Most repairs done in 1 hour\n• 6-month warranty on all repairs\n• Open 7 days a week, 9 a.m. – 9 p.m.\n• 10% off for students with an ID card',
        questions: [
          ['What does the business do?', ['Sells new phones', 'Repairs phones', 'Teaches computer classes', 'Makes batteries'], 1, '"Phone Repair".'],
          ['How long do most repairs take?', ['10 minutes', '1 hour', '1 day', '6 days'], 1, '"Most repairs done in 1 hour".'],
          ['Who can get a discount?', ['Students', 'Seniors', 'New customers', 'Business owners'], 0, '"10% off for students".'],
        ],
      },
      {
        title: 'Memo',
        text: 'To: All employees\nFrom: Office Manager\nThe kitchen refrigerator will be cleaned every Friday at 4 p.m. Please take home any food you want to keep before that time. Any food left in the refrigerator will be thrown away. Thank you.',
        questions: [
          ['What is the memo about?', ['Cleaning the refrigerator', 'Buying new food', 'A party on Friday', 'A new kitchen'], 0, '"The kitchen refrigerator will be cleaned".'],
          ['When will the cleaning happen?', ['Every morning', 'Every Monday', 'Every Friday afternoon', 'Once a month'], 2, '"every Friday at 4 p.m."'],
          ['What will happen to food left in the refrigerator?', ['It will be given away.', 'It will be thrown away.', 'It will be kept for a week.', 'It will be moved.'], 1, '"will be thrown away".'],
        ],
      },
    ],
  },
  {
    id: 9,
    qr: [
      ['When does the next train to Busan leave?', ['In fifteen minutes.', 'From platform 6.', 'Yes, it leaves.'], 0, '"When" → thời gian.'],
      ['Who designed the new logo?', ['An outside agency.', 'It\'s blue and white.', 'Last spring.'], 0, '"Who" → người / đơn vị thiết kế.'],
      ['Why did you move to a new apartment?', ['It\'s closer to my office.', 'Last month.', 'On the fifth floor.'], 0, '"Why" → lý do.'],
      ['Do you want the window seat or the aisle seat?', ['The window seat, please.', 'Yes, I do.', 'Seat 12.'], 0, 'Câu hỏi lựa chọn → chọn một.'],
      ['How did the presentation go?', ['It went very well.', 'By subway.', 'At two o\'clock.'], 0, '"How did ... go" → kết quả.'],
      ["The printer is out of ink again.", ["I'll order some more.", 'Print it in color.', 'It\'s on the desk.'], 0, 'Báo hết mực → sẽ đặt thêm.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hi, I\'d like to open a savings account.'],
        ['Man', 'Sure. Do you have a photo ID with you?'],
        ['Woman', 'Yes, here\'s my passport.'],
        ['Man', 'Great. Please fill out this form. It will take about ten minutes.'],
      ],
      questions: [
        ['Where are the speakers?', ['At a bank', 'At a passport office', 'At a hotel', 'At a library'], 0, 'Mở tài khoản tiết kiệm → ngân hàng.'],
        ['What does the man ask for?', ['A photo ID', 'Some money', 'A phone number', 'A credit card'], 0, '"Do you have a photo ID with you?"'],
        ['What will the woman do next?', ['Fill out a form', 'Take a photo', 'Go home', 'Call her office'], 0, '"Please fill out this form."'],
      ],
    },
    talk: {
      text: 'Welcome to today\'s cooking class. Today, we\'re going to make a simple vegetable soup. First, wash your hands and put on an apron. All the vegetables are on the table in front of you. We\'ll begin by cutting the carrots and onions. At the end of the class, you can take your soup home.',
      questions: [
        ['Who is the speaker?', ['A cooking teacher', 'A farmer', 'A restaurant customer', 'A store manager'], 0, '"Welcome to today\'s cooking class".'],
        ['What will the listeners make?', ['Vegetable soup', 'A salad', 'Bread', 'A cake'], 0, '"make a simple vegetable soup".'],
        ['What will listeners do first?', ['Cut vegetables', 'Wash their hands', 'Buy vegetables', 'Taste the soup'], 1, '"First, wash your hands and put on an apron."'],
      ],
    },
    sentences: [
      ['Our sales ___ by 10% last quarter.', ['increased', 'increase', 'increasing', 'will increase'], 0, '"last quarter" → quá khứ.'],
      ['The documents ___ to you tomorrow.', ['will be sent', 'sent', 'are sending', 'send'], 0, 'Bị động tương lai: will be sent.'],
      ['I have known Mr. Ali ___ many years.', ['for', 'since', 'during', 'ago'], 0, 'for + khoảng thời gian.'],
      ['Could you tell me ___ the station is?', ['where', 'what', 'who', 'which'], 0, 'Hỏi vị trí → where.'],
      ['This road is ___ busy in the morning.', ['very', 'much', 'many', 'more than'], 0, 'very + tính từ.'],
      ['The museum is closed ___ Mondays.', ['on', 'in', 'at', 'by'], 0, 'on + thứ (số nhiều = mỗi thứ Hai).'],
      ['She decided ___ a new car.', ['to buy', 'buying', 'buy', 'bought'], 0, 'decide + to V.'],
      ['Please wait here ___ I come back.', ['until', 'by', 'during', 'since'], 0, 'until: cho đến khi.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Fire Drill\nA fire drill will (1) ___ place on Wednesday at 10:30 a.m. When you hear the alarm, please leave the building (2) ___ the nearest stairs. Do not use the elevators. Everyone should (3) ___ in the parking lot. The drill will last about 15 (4) ___.',
      questions: [
        [null, ['take', 'make', 'have', 'do'], 0, 'take place: diễn ra.'],
        [null, ['using', 'use', 'used', 'uses'], 0, 'leave the building using ...: rời tòa nhà bằng (cách dùng) ...'],
        [null, ['meet', 'meets', 'met', 'meeting'], 0, 'should + động từ nguyên mẫu.'],
        [null, ['minutes', 'minute', 'minutely', 'minuted'], 0, '15 + danh từ số nhiều: minutes.'],
      ],
    },
    passages: [
      {
        title: 'Online order',
        text: 'ORDER CONFIRMATION #45821\nItem: Wireless headphones (black) x 1\nPrice: $59.00\nShipping: Free\nEstimated delivery: April 8 – April 10\nQuestions? E-mail help@soundshop.com',
        questions: [
          ['What did the customer buy?', ['A phone', 'Headphones', 'A speaker', 'A computer'], 1, '"Wireless headphones".'],
          ['How much was shipping?', ['$0', '$5', '$9', '$59'], 0, '"Shipping: Free".'],
          ['When will the item probably arrive?', ['April 1', 'April 4', 'Between April 8 and 10', 'April 21'], 2, '"Estimated delivery: April 8 – April 10".'],
        ],
      },
      {
        title: 'E-mail',
        text: 'Hi Chris,\nThe client from Tokyo wants to visit our factory next Thursday. Could you show them around in the morning? After that, we will have lunch at the Garden Restaurant. I will join you there at 12:30.\nThanks,\nMegan',
        questions: [
          ['Who will visit next Thursday?', ['A client from Tokyo', 'A new employee', 'A factory worker', 'A restaurant owner'], 0, '"The client from Tokyo wants to visit".'],
          ['What does Megan ask Chris to do?', ['Show the client around the factory', 'Book a flight', 'Cook lunch', 'Send a contract'], 0, '"Could you show them around in the morning?"'],
          ['When will Megan join them?', ['In the morning', 'At 12:30', 'At 3:00', 'On Friday'], 1, '"I will join you there at 12:30."'],
        ],
      },
    ],
  },
  {
    id: 10,
    qr: [
      ['Where is the welcome party being held?', ['In the hotel ballroom.', 'At seven tonight.', 'About fifty people.'], 0, '"Where" → địa điểm.'],
      ['How much is a one-way ticket to Hue?', ['Forty dollars.', 'About two hours.', 'From gate 3.'], 0, '"How much" → giá.'],
      ['Has the mail arrived yet?', ['Not yet, it usually comes at noon.', 'Yes, I mailed it.', 'It\'s a big box.'], 0, 'Hỏi thư tới chưa → chưa, thường tới buổi trưa.'],
      ['Why don\'t you take a day off?', ['Maybe I will next week.', 'Because it\'s Monday.', 'At home.'], 0, 'Lời khuyên → phản hồi.'],
      ['Who\'s in charge of the new project?', ['Mr. Owen is.', 'Next month.', 'It\'s very new.'], 0, '"Who" → người phụ trách.'],
      ['Would you like a receipt?', ['Yes, please.', 'I received it.', 'Twenty dollars.'], 0, 'Lời hỏi lịch sự → Yes, please.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hi, Emma. I heard you\'re moving to the Singapore office.'],
        ['Woman', 'Yes, I start there in two months. I\'m very excited.'],
        ['Man', 'That\'s great news! Do you need help finding an apartment?'],
        ['Woman', 'Thanks, but the company will find one for me.'],
      ],
      questions: [
        ['What is the woman going to do?', ['Move to another office', 'Start her own company', 'Take a vacation', 'Buy a house'], 0, '"moving to the Singapore office".'],
        ['When will the woman start in Singapore?', ['Next week', 'In two weeks', 'In two months', 'Next year'], 2, '"I start there in two months."'],
        ['Who will find an apartment for the woman?', ['The man', 'Her company', 'A friend', 'Her family'], 1, '"the company will find one for me".'],
      ],
    },
    talk: {
      text: 'Attention, all drivers. Because of road work, Main Street will be closed between First Avenue and Fifth Avenue this weekend. Please use River Road instead. The road will open again on Monday at six a.m. We are sorry for the trouble.',
      questions: [
        ['What is the announcement about?', ['A road closure', 'A new bus line', 'A parking fee', 'A car show'], 0, '"Main Street will be closed".'],
        ['Why is the road closed?', ['Because of road work', 'Because of a parade', 'Because of snow', 'Because of an accident'], 0, '"Because of road work".'],
        ['When will the road open again?', ['Saturday morning', 'Sunday evening', 'Monday at 6 a.m.', 'Next Friday'], 2, '"open again on Monday at six a.m."'],
      ],
    },
    sentences: [
      ['The package ___ yesterday afternoon.', ['arrived', 'arrives', 'arriving', 'has arrive'], 0, '"yesterday" → quá khứ.'],
      ['I think it ___ rain later today.', ['will', 'is', 'does', 'has'], 0, 'Dự đoán → will.'],
      ['He is good ___ fixing computers.', ['at', 'in', 'on', 'with'], 0, 'be good at + V-ing.'],
      ['We need ___ information before we decide.', ['more', 'many', 'a few', 'several'], 0, 'information không đếm được → more.'],
      ['The tickets are ___ at the front desk.', ['available', 'avail', 'availability', 'availably'], 0, 'be + tính từ: available (có sẵn).'],
      ['___ you finish the work, you can go home.', ['After', 'During', 'Since then', 'For'], 0, 'After + mệnh đề: sau khi.'],
      ['Let\'s meet ___ the lobby at 3 p.m.', ['in', 'on', 'to', 'into'], 0, 'in the lobby: ở sảnh.'],
      ['My computer is ___ slow. I need a new one.', ['too', 'enough', 'so much', 'very much'], 0, 'too + tính từ: quá (tiêu cực).'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear customer,\nYour library card will (1) ___ on June 30. To renew it, please visit any of our branches (2) ___ a photo ID. You can also renew your card online. If you do not renew it, you will not be (3) ___ to borrow books. Thank you for (4) ___ the City Library.',
      questions: [
        [null, ['expire', 'expires', 'expired', 'expiring'], 0, 'will + động từ nguyên mẫu: will expire (hết hạn).'],
        [null, ['with', 'by', 'from', 'about'], 0, 'with a photo ID: mang theo giấy tờ có ảnh.'],
        [null, ['able', 'ability', 'ably', 'enable'], 0, 'be able to: có thể.'],
        [null, ['using', 'use', 'used', 'uses'], 0, 'Sau giới từ "for" dùng V-ing.'],
      ],
    },
    passages: [
      {
        title: 'Sign',
        text: 'MEETING ROOMS\nRoom A: up to 6 people (TV screen)\nRoom B: up to 12 people (projector)\nRoom C: up to 30 people (projector, microphones)\nBook rooms on the company website. Please clean the room after use.',
        questions: [
          ['Which room is best for 25 people?', ['Room A', 'Room B', 'Room C', 'Any room'], 2, 'Chỉ Room C chứa tới 30 người.'],
          ['Which room has a TV screen?', ['Room A', 'Room B', 'Room C', 'All rooms'], 0, '"Room A ... (TV screen)".'],
          ['How can employees book a room?', ['By calling reception', 'On the company website', 'By e-mailing the manager', 'At the front desk'], 1, '"Book rooms on the company website."'],
        ],
      },
      {
        title: 'Text message',
        text: 'Hi Dan, I\'m stuck in traffic and will be about 20 minutes late for our 10 o\'clock meeting. Please start without me. The slides are in the shared folder. – Grace',
        questions: [
          ['Why will Grace be late?', ['Her car broke down.', 'She is in heavy traffic.', 'She missed the bus.', 'She is sick.'], 1, '"I\'m stuck in traffic".'],
          ['About what time will Grace arrive?', ['9:40', '10:00', '10:20', '11:00'], 2, 'Cuộc họp 10:00, trễ khoảng 20 phút → 10:20.'],
          ['Where are the slides?', ['In an e-mail', 'In the shared folder', 'On Grace\'s desk', 'On a USB drive'], 1, '"The slides are in the shared folder."'],
        ],
      },
    ],
  },
]

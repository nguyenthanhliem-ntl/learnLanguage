// TOEIC practice tests, band 450–600 (Intermediate): present perfect, comparatives, gerund / infinitive,
// common business vocabulary, indirect replies. Format: see ./index.js
export default [
  {
    id: 1,
    qr: [
      ['Has the shipment arrived yet?', ['It should be here this afternoon.', 'I\'ll ship it to Boston.', 'Yes, I arrived early.'], 0, 'Trả lời gián tiếp: chưa tới, chiều nay sẽ tới.'],
      ['Which projector should I use for the presentation?', ['The one in Room 5 works better.', 'At two o\'clock.', 'She presented it well.'], 0, '"Which" → chọn cái nào: cái ở phòng 5.'],
      ['Why don\'t you ask Kevin for help?', ['He\'s on vacation this week.', 'Because I helped him.', 'Yes, I asked about it.'], 0, 'Lời gợi ý → giải thích vì sao không làm được.'],
      ['How often do you check your e-mail?', ['Several times a day.', 'For about an hour.', 'At my desk.'], 0, '"How often" hỏi tần suất.'],
      ['The client wants to change the meeting date.', ['To which day?', 'I\'ll change my clothes.', 'The meeting room is free.'], 0, 'Câu thông báo → hỏi lại chi tiết.'],
      ['Didn\'t you send the invoice last week?', ['I thought Maria did.', 'It costs 300 dollars.', 'Next week is fine.'], 0, 'Câu hỏi phủ định → trả lời gián tiếp (tưởng Maria gửi).'],
    ],
    conversation: {
      lines: [
        ['Man', 'Jenny, have you finished the sales report for the second quarter?'],
        ['Woman', 'Almost. I\'m still waiting for the numbers from the Chicago office.'],
        ['Man', 'The director wants it before Friday\'s meeting.'],
        ['Woman', 'I\'ll call Chicago right now and ask them to send the figures today.'],
      ],
      questions: [
        ['What are the speakers discussing?', ['A sales report', 'A trip to Chicago', 'A job interview', 'A new office'], 0, '"the sales report for the second quarter".'],
        ['Why hasn\'t the woman finished?', ['She was sick.', 'She is waiting for some numbers.', 'Her computer broke.', 'She was on a business trip.'], 1, '"waiting for the numbers from the Chicago office".'],
        ['What will the woman do next?', ['Meet the director', 'Call another office', 'Go to Chicago', 'Cancel a meeting'], 1, '"I\'ll call Chicago right now".'],
      ],
    },
    talk: {
      text: 'Attention, passengers on Flight 208 to Seoul. Because of bad weather, the departure time has been changed from 2:15 to 3:30. The boarding gate has also changed to Gate 17. We are sorry for the delay. Passengers can get a free drink at the cafe near Gate 15 by showing their boarding pass.',
      questions: [
        ['What is the main reason for the announcement?', ['A flight has been canceled.', 'A flight has been delayed.', 'A gate is closed for cleaning.', 'Passengers must check in again.'], 1, 'Giờ bay lùi từ 2:15 sang 3:30 → bị hoãn.'],
        ['What caused the change?', ['A technical problem', 'Bad weather', 'A late crew', 'Heavy traffic'], 1, '"Because of bad weather".'],
        ['What can passengers get near Gate 15?', ['A free meal', 'A free drink', 'A new ticket', 'A hotel voucher'], 1, '"get a free drink at the cafe near Gate 15".'],
      ],
    },
    sentences: [
      ['Ms. Tanaka ___ for this company since 2018.', ['works', 'worked', 'has worked', 'is working'], 2, '"since 2018" → hiện tại hoàn thành.'],
      ['The new software is much ___ to use than the old one.', ['easy', 'easier', 'easiest', 'more easy'], 1, 'So sánh hơn: much easier than.'],
      ['We are looking forward to ___ you at the conference.', ['see', 'seeing', 'saw', 'be seen'], 1, 'look forward to + V-ing.'],
      ['Please submit your expense ___ by the end of the month.', ['reports', 'reported', 'reporting', 'reporter'], 0, 'Danh từ ghép: expense reports (báo cáo chi phí).'],
      ['The manager decided ___ the meeting until next week.', ['postpone', 'postponing', 'to postpone', 'postponed'], 2, 'decide + to V.'],
      ['All employees must wear their ID cards ___ they are in the building.', ['while', 'during', 'since', 'unless'], 0, 'while + mệnh đề: trong khi.'],
      ['The hotel offers free ___ to the airport.', ['transport', 'transported', 'transports', 'transporting'], 0, 'Sau tính từ "free" cần danh từ.'],
      ['Mr. Davis will be ___ of the new marketing team.', ['charge', 'in charge', 'charged', 'charging'], 1, 'be in charge of: phụ trách.'],
    ],
    completion: {
      title: 'Letter to customers',
      text: 'Dear Valued Customer,\nWe are pleased to announce that our online store has a new design. It is now (1) ___ to find products and check out. In addition, customers who sign up for our newsletter will (2) ___ a 10% discount on their next order. If you have any (3) ___ about the new website, please contact our support team. We look forward to (4) ___ you soon.',
      questions: [
        [null, ['easy', 'easier', 'easily', 'ease'], 1, 'So sánh với thiết kế cũ → easier.'],
        [null, ['receive', 'received', 'receiving', 'receipt'], 0, 'will + V nguyên mẫu.'],
        [null, ['questions', 'questioned', 'question', 'questioning'], 0, 'any + danh từ số nhiều (đếm được).'],
        [null, ['serve', 'serving', 'served', 'to serve'], 1, 'look forward to + V-ing.'],
      ],
    },
    passages: [
      {
        title: 'Job advertisement',
        text: 'Front Desk Clerk – Lakeview Hotel\nWe are looking for a friendly front desk clerk to join our team.\nRequirements:\n• At least one year of experience in customer service\n• Good English skills; a second language is a plus\n• Able to work weekends and evening shifts\nTo apply, send your résumé to jobs@lakeview.com by March 15.',
        questions: [
          ['What is one requirement for the job?', ['A university degree', 'Experience in customer service', 'A driver\'s license', 'Experience in cooking'], 1, '"At least one year of experience in customer service".'],
          ['What is said about a second language?', ['It is required.', 'It is helpful but not required.', 'Training will be provided.', 'It must be Spanish.'], 1, '"a plus" = điểm cộng, không bắt buộc.'],
          ['How should people apply?', ['By visiting the hotel', 'By calling the manager', 'By sending a résumé by e-mail', 'By filling out a form online'], 2, '"send your résumé to jobs@lakeview.com".'],
        ],
      },
      {
        title: 'Memo',
        text: 'To: All Staff\nFrom: Facilities Department\nRe: Parking lot repairs\n\nThe east parking lot will be closed from Monday, April 8, to Wednesday, April 10, for repairs. During this time, please park in the west lot or at the City Center garage. The company will pay for garage parking if you keep your receipt. The east lot will reopen on Thursday morning.',
        questions: [
          ['What is the memo mainly about?', ['A new parking fee', 'The temporary closing of a parking lot', 'A change in office hours', 'A company move'], 1, 'Bãi đỗ phía đông đóng cửa tạm để sửa.'],
          ['What should employees do to get their parking paid for?', ['Ask the manager', 'Keep the receipt', 'Park in the east lot', 'Register online'], 1, '"if you keep your receipt".'],
          ['When will the east lot be available again?', ['Monday', 'Wednesday', 'Thursday', 'Friday'], 2, '"will reopen on Thursday morning".'],
        ],
      },
    ],
  },
  {
    id: 2,
    qr: [
      ['Who\'s responsible for ordering office supplies?', ['Linda in the admin team.', 'Some pens and paper.', 'They\'re in the cabinet.'], 0, '"Who" → người phụ trách.'],
      ['Should we take a taxi or walk to the restaurant?', ['It\'s only five minutes away.', 'I\'ll take the steak.', 'Yes, we should.'], 0, 'Câu hỏi lựa chọn → gợi ý đi bộ vì gần.'],
      ['When will the renovations be completed?', ['By the end of the month.', 'The new lobby.', 'It was renovated.'], 0, '"When" → mốc thời gian.'],
      ['I can\'t find the contract you sent.', ['I\'ll e-mail it to you again.', 'It\'s a two-year contract.', 'Yes, I found it.'], 0, 'Phản hồi vấn đề → gửi lại.'],
      ['Aren\'t you coming to the training session?', ['I have to meet a client then.', 'The train was late.', 'It\'s in Room B.'], 0, 'Câu hỏi phủ định → lý do không đi.'],
      ['How was your trip to Madrid?', ['It was very productive.', 'I went by plane.', 'For four days.'], 0, '"How was..." hỏi cảm nhận.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hello, I bought this coffee machine here last week, but it doesn\'t heat the water properly.'],
        ['Man', 'I\'m sorry about that. Do you have your receipt?'],
        ['Woman', 'Yes, here it is.'],
        ['Man', 'Thank you. We can give you a new machine or a full refund. Which would you prefer?'],
        ['Woman', 'I\'d like a new one, please.'],
      ],
      questions: [
        ['What is the problem with the product?', ['It is the wrong color.', 'It does not heat water well.', 'It is too expensive.', 'It is missing a part.'], 1, '"it doesn\'t heat the water properly".'],
        ['What does the man ask for?', ['A receipt', 'A phone number', 'A credit card', 'An address'], 0, '"Do you have your receipt?"'],
        ['What does the woman decide to do?', ['Get a refund', 'Exchange the machine', 'Repair the machine', 'Buy a different brand'], 1, '"I\'d like a new one" → đổi máy mới.'],
      ],
    },
    talk: {
      text: 'Hi, Mr. Wilson. This is Rachel from Bright Print. I\'m calling about your order of five hundred business cards. Unfortunately, the color of the logo was not correct in the first printing, so we have to print them again. Your cards will be ready on Friday instead of Wednesday. We\'ll give you a twenty percent discount for the delay.',
      questions: [
        ['What did Mr. Wilson order?', ['Posters', 'Business cards', 'Brochures', 'Envelopes'], 1, '"your order of five hundred business cards".'],
        ['What was the problem?', ['The size was wrong.', 'The name was misspelled.', 'The logo color was incorrect.', 'The paper was damaged.'], 2, '"the color of the logo was not correct".'],
        ['What will Mr. Wilson receive?', ['Free delivery', 'A discount', 'Extra cards', 'A full refund'], 1, '"a twenty percent discount for the delay".'],
      ],
    },
    sentences: [
      ['The company has ___ opened a new branch in Hanoi.', ['recent', 'recently', 'recentness', 'more recent'], 1, 'Trạng từ đứng giữa has và V3: has recently opened.'],
      ['Customers can return items ___ 30 days of purchase.', ['within', 'between', 'among', 'since'], 0, 'within + khoảng thời gian: trong vòng.'],
      ['I\'m not used to ___ so early in the morning.', ['work', 'working', 'worked', 'works'], 1, 'be used to + V-ing: quen với việc.'],
      ['The seminar was ___ interesting that nobody left early.', ['such', 'so', 'too', 'very'], 1, 'so + adj + that.'],
      ['Please ___ the attached document before the meeting.', ['review', 'reviewer', 'reviewing', 'reviewed'], 0, 'Câu mệnh lệnh: Please + V.'],
      ['The new printer is ___ than the old one.', ['more reliable', 'most reliable', 'reliabler', 'reliable'], 0, 'Tính từ dài: more reliable than.'],
      ['Neither the manager ___ his assistant was at the meeting.', ['or', 'nor', 'and', 'but'], 1, 'neither ... nor.'],
      ['Our sales increased ___ 15 percent last year.', ['by', 'on', 'at', 'with'], 0, 'increase by + %: tăng thêm.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Ms. Romero,\nThank you for (1) ___ for the position of marketing assistant. We were impressed with your experience. We would like to invite you to an interview on Tuesday, May 14, at 10 a.m. The interview will last (2) ___ one hour. Please bring a copy of your portfolio. If this time is not (3) ___ for you, let us know and we will arrange another time. (4) ___, please reply to confirm.\nSincerely,\nPaul Grant, HR Manager',
      questions: [
        [null, ['apply', 'applying', 'applied', 'application'], 1, 'Thank you for + V-ing.'],
        [null, ['about', 'over', 'along', 'during'], 0, 'about + số lượng: khoảng.'],
        [null, ['convenient', 'convenience', 'conveniently', 'convene'], 0, 'be + tính từ: convenient (thuận tiện).'],
        [null, ['Otherwise', 'In any case', 'Instead', 'However'], 1, 'In any case: dù thế nào (cũng hãy trả lời xác nhận).'],
      ],
    },
    passages: [
      {
        title: 'Article',
        text: 'Greenfield Library Opens Café\nThe Greenfield Public Library opened a small café on its first floor last Monday. The café sells coffee, tea and light snacks. "Many visitors stay here for hours to study or work," said head librarian Joan Miller. "Now they don\'t have to leave the building to get something to eat." Drinks with lids are allowed in the reading rooms, but food must stay in the café area.',
        questions: [
          ['What is the article mainly about?', ['A new library building', 'A café inside a library', 'A coffee company', 'A reading program'], 1, 'Thư viện mở quán cà phê bên trong.'],
          ['Why did the library open the café?', ['To raise money for books', 'Because visitors stay for a long time', 'Because a nearby café closed', 'To hire more staff'], 1, '"Many visitors stay here for hours..."'],
          ['What is allowed in the reading rooms?', ['Snacks', 'Covered drinks', 'Hot meals', 'Anything from the café'], 1, '"Drinks with lids are allowed in the reading rooms".'],
        ],
      },
      {
        title: 'Invoice',
        text: 'OFFICEPRO SUPPLIES – INVOICE #4471\nCustomer: Harper & Lee Law Office\nDate: October 2\n\nPrinter paper (10 boxes) ..... $120\nBlack ink cartridges (4) ....... $96\nDesk chairs (2) ................ $340\nDelivery ....................... FREE (orders over $300)\nTOTAL .......................... $556\nPayment due: October 30',
        questions: [
          ['How much did the ink cartridges cost?', ['$96', '$120', '$340', '$556'], 0, '"Black ink cartridges (4) ... $96".'],
          ['Why was delivery free?', ['The customer is new.', 'The order was over $300.', 'It was a holiday sale.', 'The customer picked it up.'], 1, '"FREE (orders over $300)".'],
          ['By when must the customer pay?', ['October 2', 'October 4', 'October 30', 'November 2'], 2, '"Payment due: October 30".'],
        ],
      },
    ],
  },
]

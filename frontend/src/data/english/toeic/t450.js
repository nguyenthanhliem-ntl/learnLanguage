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
  {
    id: 3,
    qr: [
      ['Who\'s going to replace Ms. Hart while she\'s away?', ['Tom from Marketing will cover for her.', 'She\'ll be back on the 20th.', 'In the main office.'], 0, '"Who" → người thay thế.'],
      ['Do you know when the training starts?', ['Let me check the schedule.', 'Yes, it was a long train.', 'In Conference Room A.'], 0, 'Trả lời gián tiếp: để tôi xem lịch.'],
      ['Shouldn\'t we order more paper?', ['I already did this morning.', 'Two hundred pages.', 'The printer is new.'], 0, 'Câu hỏi phủ định → đã làm rồi.'],
      ['Where can I find the expense forms?', ['They\'re on the company intranet.', 'About fifty dollars.', 'Every month.'], 0, '"Where" → nơi lấy mẫu đơn.'],
      ['The elevator is out of order again.', ['Then let\'s take the stairs.', 'In alphabetical order.', 'On the third floor.'], 0, 'Câu thông báo → đề xuất xử lý.'],
      ['Would you rather meet in person or online?', ['Online works better for me.', 'Yes, I would.', 'We met last week.'], 0, 'Câu hỏi lựa chọn → chọn một.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Martin, the customer from Lima Foods called again about their order.'],
        ['Man', 'Is it the shipment that was supposed to arrive on Monday?'],
        ['Woman', 'Yes. It still hasn\'t arrived, and they need the boxes for a store opening on Friday.'],
        ['Man', 'I\'ll call the shipping company and ask them to send it by express delivery.'],
      ],
      questions: [
        ['What is the problem?', ['An order is late.', 'A product is damaged.', 'A price is wrong.', 'A store has closed.'], 0, 'Lô hàng lẽ ra tới thứ Hai nhưng chưa tới.'],
        ['Why does the customer need the boxes?', ['For a store opening', 'For a trade show', 'For a meeting', 'For a sale'], 0, '"they need the boxes for a store opening on Friday".'],
        ['What will the man do?', ['Contact the shipping company', 'Give a refund', 'Visit the customer', 'Cancel the order'], 0, '"I\'ll call the shipping company".'],
      ],
    },
    talk: {
      text: 'Good afternoon. Thank you for attending this workshop on time management. In the first part, I\'ll explain three simple ways to plan your workday. After a short break, you\'ll work in small groups to make a weekly plan. Please make sure you have the handout I gave you at the door.',
      questions: [
        ['What is the workshop about?', ['Managing time', 'Writing reports', 'Selling products', 'Using software'], 0, '"a workshop on time management".'],
        ['What will listeners do after the break?', ['Watch a video', 'Work in groups', 'Take a test', 'Leave early'], 1, '"you\'ll work in small groups".'],
        ['What should listeners have?', ['A laptop', 'A handout', 'A calendar', 'A name tag'], 1, '"make sure you have the handout".'],
      ],
    },
    sentences: [
      ['The board ___ the new budget at yesterday\'s meeting.', ['approved', 'approves', 'has approved', 'approving'], 0, '"yesterday" → quá khứ đơn.'],
      ['Customers can avoid ___ in line by ordering online.', ['waiting', 'to wait', 'wait', 'waited'], 0, 'avoid + V-ing.'],
      ['The conference room is ___ enough for 40 people.', ['large', 'largely', 'largest', 'enlarge'], 0, 'tính từ + enough: large enough.'],
      ['Ms. Okafor gave a very ___ presentation on market trends.', ['informative', 'inform', 'information', 'informatively'], 0, 'Tính từ trước danh từ "presentation".'],
      ['Please let me know ___ you need any help.', ['if', 'unless', 'though', 'whether or not'], 0, 'let me know if: báo tôi nếu.'],
      ['Our sales have increased ___ since we opened the new store.', ['steadily', 'steady', 'steadiness', 'steadied'], 0, 'Trạng từ bổ nghĩa cho "increased".'],
      ['The package must be signed ___ by the receiver.', ['for', 'to', 'at', 'with'], 0, 'sign for a package: ký nhận.'],
      ['Neither the manager ___ his assistant was in the office.', ['nor', 'or', 'and', 'but'], 0, 'neither ... nor ...'],
    ],
    completion: {
      title: 'Memo',
      text: 'To: All Staff\nRe: New coffee machine\nWe have (1) ___ a new coffee machine in the second-floor break room. It makes coffee, tea, and hot chocolate. To keep the machine in good (2) ___, please empty the water tray when it is full. Instructions are posted (3) ___ the machine. If it stops working, please (4) ___ the office manager instead of trying to fix it yourself.',
      questions: [
        [null, ['installed', 'install', 'installing', 'installation'], 0, 'have + V3 (hiện tại hoàn thành).'],
        [null, ['condition', 'conditional', 'conditioned', 'conditionally'], 0, 'in good condition: ở tình trạng tốt.'],
        [null, ['above', 'among', 'along', 'across from each'], 0, 'posted above the machine: dán phía trên máy.'],
        [null, ['inform', 'information', 'informed', 'informative'], 0, 'please + động từ nguyên mẫu.'],
      ],
    },
    passages: [
      {
        title: 'Advertisement',
        text: 'Riverside Business Center – Office Space for Rent\n• Small offices for 2–10 people\n• Monthly or yearly contracts\n• Shared kitchen, meeting rooms, and 24-hour security\n• 5-minute walk from Central Station\nSign a yearly contract before June 30 and get the first month free. Call 555-0193 to arrange a visit.',
        questions: [
          ['What is being offered?', ['Office space', 'Apartments', 'Storage rooms', 'Hotel rooms'], 0, '"Office Space for Rent".'],
          ['What is mentioned about the location?', ['It is near a station.', 'It is by the river.', 'It has free parking.', 'It is downtown.'], 0, '"5-minute walk from Central Station".'],
          ['How can customers get one month free?', ['Sign a yearly contract before June 30', 'Rent for 10 people', 'Visit before June', 'Pay in cash'], 0, '"Sign a yearly contract before June 30 and get the first month free."'],
        ],
      },
      {
        title: 'E-mail',
        text: 'From: Laura Chen\nTo: Mark Evans\nSubject: Sales training\n\nHi Mark,\nThank you for running the sales training last Tuesday. Everyone found it very useful, especially the role-play exercises. Several people have asked if you could do a second session on handling difficult customers. Would you be available sometime next month?\nBest,\nLaura',
        questions: [
          ['Why did Laura write to Mark?', ['To thank him and ask about another session', 'To complain about a training', 'To invite him to a party', 'To ask for a report'], 0, 'Cảm ơn buổi đào tạo và hỏi về buổi thứ hai.'],
          ['What part of the training did people like most?', ['The videos', 'The role-play exercises', 'The handouts', 'The lunch'], 1, '"especially the role-play exercises".'],
          ['What topic do people want next?', ['Writing e-mails', 'Handling difficult customers', 'Using new software', 'Making presentations'], 1, '"handling difficult customers".'],
        ],
      },
    ],
  },
  {
    id: 4,
    qr: [
      ['How much will it cost to repair the copier?', ['The technician is still checking it.', 'About ten copies.', 'It was repaired last year.'], 0, 'Trả lời gián tiếp: chưa biết, thợ đang kiểm tra.'],
      ['When are the new uniforms arriving?', ['They were delivered this morning.', 'They\'re dark blue.', 'From a company in Osaka.'], 0, 'Trả lời: đã giao sáng nay.'],
      ['Why is the parking lot so full today?', ['There\'s a conference in the building.', 'Yes, it is.', 'Park near the entrance.'], 0, '"Why" → lý do.'],
      ['Are you taking the 3 o\'clock train or the 4 o\'clock?', ['Whichever arrives first.', 'Yes, I\'m taking it.', 'From Platform 2.'], 0, 'Câu hỏi lựa chọn → trả lời linh hoạt.'],
      ['Could you review my report before I submit it?', ['I\'d be happy to.', 'It was a good review.', 'Submit it by Friday.'], 0, 'Lời nhờ → đồng ý.'],
      ['Haven\'t you met Mr. Silva before?', ['Yes, at last year\'s conference.', 'He\'s from Brazil.', 'I\'ll meet him at five.'], 0, 'Câu hỏi phủ định → Yes + bối cảnh.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hi, I\'m calling to ask about the accounting position you advertised.'],
        ['Woman', 'Yes, we\'re still accepting applications. Do you have experience with tax reports?'],
        ['Man', 'Yes, I\'ve prepared tax reports for small businesses for five years.'],
        ['Woman', 'Great. Please send your résumé to our HR manager by e-mail. The deadline is Friday.'],
      ],
      questions: [
        ['Why is the man calling?', ['To ask about a job', 'To file a tax report', 'To order a product', 'To change an appointment'], 0, '"ask about the accounting position".'],
        ['What experience does the man have?', ['Preparing tax reports', 'Managing a store', 'Teaching accounting', 'Selling software'], 0, '"I\'ve prepared tax reports ... for five years".'],
        ['What does the woman ask the man to do?', ['E-mail his résumé', 'Visit the office', 'Call back on Friday', 'Fill out a form'], 0, '"Please send your résumé ... by e-mail."'],
      ],
    },
    talk: {
      text: 'Welcome to Harbor Tours. Our boat trip around the bay will last about ninety minutes. On the way, we\'ll pass the old lighthouse and the fish market. Drinks and snacks are available at the back of the boat. For your safety, please stay seated while the boat is moving.',
      questions: [
        ['How long is the trip?', ['30 minutes', '60 minutes', '90 minutes', '2 hours'], 2, '"about ninety minutes".'],
        ['What will the listeners see?', ['A lighthouse', 'A castle', 'A bridge', 'An island'], 0, '"pass the old lighthouse".'],
        ['What are listeners asked to do?', ['Stay seated while moving', 'Buy tickets', 'Take photos', 'Wear a life jacket'], 0, '"please stay seated while the boat is moving".'],
      ],
    },
    sentences: [
      ['We ___ three new staff members so far this year.', ['have hired', 'hire', 'hiring', 'had been hired'], 0, '"so far this year" → hiện tại hoàn thành.'],
      ['Mr. Wu is considering ___ to the Hong Kong office.', ['transferring', 'to transfer', 'transfer', 'transferred'], 0, 'consider + V-ing.'],
      ['This year\'s conference was ___ more successful than last year\'s.', ['much', 'very', 'many', 'most'], 0, 'much + so sánh hơn: much more successful.'],
      ['Please keep your receipt as ___ of purchase.', ['proof', 'prove', 'proven', 'proving'], 0, 'proof of purchase: bằng chứng mua hàng (danh từ).'],
      ['The store will be closed ___ the national holiday.', ['during', 'while', 'among', 'within that'], 0, 'during + danh từ.'],
      ['Ms. Bell asked us ___ the meeting room before noon.', ['to leave', 'leaving', 'leave', 'left'], 0, 'ask somebody to V.'],
      ['The new policy will take ___ on July 1.', ['effect', 'effective', 'effectively', 'affect'], 0, 'take effect: có hiệu lực.'],
      ['Employees ___ want to join the trip should sign up by Friday.', ['who', 'which', 'whose', 'what'], 0, 'Đại từ quan hệ chỉ người làm chủ ngữ → who.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Library Renovation\nThe Main Street Library will close for renovation from August 1 to September 15. During this time, books can be returned at the Park Avenue branch. (1) ___ the renovation, the library will have a new children\'s area and more computers. We are sorry for any (2) ___ this may cause. Library members can also borrow e-books (3) ___ our website. For (4) ___ information, please visit the front desk.',
      questions: [
        [null, ['After', 'Before', 'Unless', 'Although'], 0, 'Sau khi sửa chữa thư viện sẽ có khu mới → After.'],
        [null, ['inconvenience', 'inconvenient', 'inconveniently', 'convenient'], 0, 'any + danh từ: inconvenience (sự bất tiện).'],
        [null, ['through', 'across', 'among', 'beyond'], 0, 'through our website: qua trang web.'],
        [null, ['more', 'many', 'much more of', 'most of'], 0, 'For more information: để biết thêm thông tin.'],
      ],
    },
    passages: [
      {
        title: 'Invoice',
        text: 'GREENLEAF OFFICE SUPPLIES – INVOICE #2291\nCustomer: Bright Design Ltd.\n10 boxes of printer paper ... $45.00\n5 ink cartridges ... $120.00\nDelivery ... $0.00 (orders over $100)\nTOTAL ... $165.00\nPayment due: within 30 days',
        questions: [
          ['What did Bright Design buy?', ['Furniture', 'Office supplies', 'Computers', 'Food'], 1, 'Giấy in và hộp mực.'],
          ['Why was delivery free?', ['The order was over $100.', 'It was a first order.', 'They paid in cash.', 'They picked it up.'], 0, '"$0.00 (orders over $100)".'],
          ['When must the customer pay?', ['Today', 'Within 7 days', 'Within 30 days', 'At the end of the year'], 2, '"Payment due: within 30 days".'],
        ],
      },
      {
        title: 'Text message chain',
        text: 'Nina (2:05): The client just arrived for the 2:30 meeting. Is Room 4 ready?\nOscar (2:07): Not yet – the projector isn\'t connecting.\nNina (2:08): Should we use Room 6 instead?\nOscar (2:09): Good idea. I\'ll move the laptop there now. Please take the client up in ten minutes.',
        questions: [
          ['What is the problem with Room 4?', ['It is too small.', 'The projector is not working.', 'Someone is using it.', 'It is locked.'], 1, '"the projector isn\'t connecting".'],
          ['What do they decide to do?', ['Cancel the meeting', 'Use another room', 'Buy a projector', 'Meet the next day'], 1, 'Chuyển sang phòng 6.'],
          ['At 2:09, what does Oscar mean by "Good idea"?', ['He agrees to use Room 6.', 'He likes the client.', 'He wants a new projector.', 'He will call a technician.'], 0, 'Đồng ý với đề xuất dùng phòng 6.'],
        ],
      },
    ],
  },
  {
    id: 5,
    qr: [
      ['Which supplier offers the lowest prices?', ['I\'ll compare their quotes today.', 'They supply paper.', 'It\'s on the lowest shelf.'], 0, 'Trả lời gián tiếp: sẽ so sánh báo giá.'],
      ['Has anyone seen my umbrella?', ['There\'s one by the front door.', 'It\'s going to rain.', 'I saw that movie.'], 0, 'Hỏi tìm ô → chỉ chỗ.'],
      ['When should I submit the travel request?', ['At least two weeks before your trip.', 'To Madrid.', 'By plane.'], 0, '"When" → thời hạn.'],
      ['Why was the product launch postponed?', ['Some parts arrived late.', 'Next Thursday at noon.', 'It\'s a new product.'], 0, '"Why" → lý do.'],
      ['I\'m thinking of buying a new laptop.', ['What\'s wrong with your old one?', 'It\'s on top of the desk.', 'I think so too, thanks.'], 0, 'Câu thông báo → hỏi lại tự nhiên.'],
      ['Do you want me to book a taxi for you?', ['That would be great, thanks.', 'Yes, I read that book.', 'It\'s a yellow taxi.'], 0, 'Lời đề nghị giúp → cảm ơn.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Daniel, did you see the e-mail about the new expense system?'],
        ['Man', 'Yes. Starting next month, we have to submit receipts through the mobile app.'],
        ['Woman', 'I haven\'t downloaded it yet. Is it easy to use?'],
        ['Man', 'Very easy. You just take a photo of the receipt. I can show you after lunch.'],
      ],
      questions: [
        ['What are the speakers discussing?', ['A new expense system', 'A business trip', 'A lunch meeting', 'A new phone'], 0, '"the new expense system".'],
        ['What will employees have to do next month?', ['Use an app to submit receipts', 'Pay for their own lunch', 'Get a new phone', 'Print all receipts'], 0, '"submit receipts through the mobile app".'],
        ['What does the man offer to do?', ['Show the woman how to use it', 'Pay for lunch', 'Download the app for her', 'Send her receipts'], 0, '"I can show you after lunch."'],
      ],
    },
    talk: {
      text: 'This is Radio 98 with your traffic update. There\'s heavy traffic on Highway 1 going north because of an accident near Exit 12. Drivers should use Route 5 instead. The accident should be cleared in about an hour. We\'ll have more news at the top of the hour.',
      questions: [
        ['What caused the traffic?', ['An accident', 'Road repairs', 'Bad weather', 'A parade'], 0, '"because of an accident near Exit 12".'],
        ['What does the speaker suggest?', ['Using Route 5', 'Leaving early', 'Taking the train', 'Waiting at home'], 0, '"Drivers should use Route 5 instead."'],
        ['When will the road probably be clear?', ['In 10 minutes', 'In about an hour', 'Tomorrow morning', 'This evening'], 1, '"cleared in about an hour".'],
      ],
    },
    sentences: [
      ['By the time we arrived, the presentation ___.', ['had already begun', 'already begins', 'has already begun', 'will begin'], 0, 'Hành động xảy ra trước mốc quá khứ → quá khứ hoàn thành.'],
      ['The company plans ___ a new factory in Vietnam.', ['to build', 'building', 'build', 'built'], 0, 'plan + to V.'],
      ['The hotel staff were extremely ___ during our stay.', ['helpful', 'help', 'helpfully', 'helping'], 0, 'be + tính từ: helpful.'],
      ['All applications must be submitted ___ May 31.', ['no later than', 'not until', 'as soon', 'since'], 0, 'no later than: chậm nhất là.'],
      ['The workshop is open to ___ who is interested.', ['anyone', 'someone else', 'no one', 'each other'], 0, 'open to anyone: mở cho bất kỳ ai.'],
      ['Mr. Kang\'s ___ to the director position surprised everyone.', ['promotion', 'promote', 'promoted', 'promotional'], 0, 'Sở hữu cách + danh từ.'],
      ['Please make sure the lights are turned off ___ you leave.', ['before', 'during', 'by', 'until then'], 0, 'before + mệnh đề.'],
      ['The new model is ___ lighter and cheaper than the old one.', ['both', 'either', 'neither', 'not only'], 0, 'both A and B.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Ms. Romero,\nThank you for your interest in our catering service. Our lunch packages start at $12 per person and (1) ___ a main dish, salad, and drink. For groups of more than 50 people, we offer a 10% (2) ___. Please let us know your preferred menu at least three days (3) ___ the event. We look forward to (4) ___ with you.\nSincerely,\nFresh Table Catering',
      questions: [
        [null, ['include', 'includes', 'including', 'included'], 0, 'Chủ ngữ số nhiều "packages" → include.'],
        [null, ['discount', 'discounted', 'discounting', 'discounts of'], 0, 'a 10% + danh từ số ít: discount.'],
        [null, ['before', 'after', 'during', 'since'], 0, 'three days before the event.'],
        [null, ['working', 'work', 'worked', 'to work'], 0, 'look forward to + V-ing.'],
      ],
    },
    passages: [
      {
        title: 'Notice',
        text: 'IMPORTANT: Building Security\nFrom March 1, all visitors must sign in at the reception desk and wear a visitor badge. Employees must use their ID cards to enter the building after 7 p.m. Lost ID cards should be reported to Security immediately. A replacement card costs $10.',
        questions: [
          ['What must visitors do from March 1?', ['Sign in and wear a badge', 'Show their passport', 'Pay $10', 'Enter before 7 p.m.'], 0, '"sign in at the reception desk and wear a visitor badge".'],
          ['When do employees need their ID cards to enter?', ['Always', 'After 7 p.m.', 'Before 9 a.m.', 'On weekends only'], 1, '"use their ID cards to enter the building after 7 p.m."'],
          ['How much is a new ID card?', ['$1', '$7', '$10', 'It is free.'], 2, '"A replacement card costs $10."'],
        ],
      },
      {
        title: 'Article',
        text: 'Local Bakery Wins Award\nSunrise Bakery on Hill Street has won the city\'s "Best Small Business" award. The bakery opened only three years ago, but it now has 15 employees. Owner Maria Lopez says the secret is simple: fresh ingredients and friendly service. The bakery plans to open a second shop next spring.',
        questions: [
          ['What is the article mainly about?', ['A bakery that won an award', 'A new city law', 'A cooking contest', 'A job fair'], 0, 'Tiệm bánh đoạt giải "Best Small Business".'],
          ['How long has the bakery been open?', ['One year', 'Three years', 'Five years', 'Fifteen years'], 1, '"opened only three years ago".'],
          ['What does the bakery plan to do?', ['Open a second shop', 'Hire a new owner', 'Move to Hill Street', 'Close in the spring'], 0, '"plans to open a second shop next spring".'],
        ],
      },
    ],
  },
  {
    id: 6,
    qr: [
      ['Who approved the budget for the event?', ['The finance director did.', 'About five thousand dollars.', 'Next month\'s event.'], 0, '"Who" → người phê duyệt.'],
      ['Is there a pharmacy near here?', ['There\'s one across from the bank.', 'I need some medicine.', 'It\'s near the end of the month.'], 0, 'Hỏi có hiệu thuốc → chỉ vị trí.'],
      ['How did you hear about our company?', ['A friend recommended it.', 'I heard it on Tuesday.', 'Yes, it\'s a good company.'], 0, '"How did you hear" → nguồn thông tin.'],
      ['Shall I print the agenda or just e-mail it?', ['E-mail is fine.', 'Yes, you shall.', 'It\'s on page two.'], 0, 'Câu hỏi lựa chọn → chọn e-mail.'],
      ['The air conditioner is making a strange noise.', ['I\'ll call maintenance.', 'It\'s very strange weather.', 'Turn up the music.'], 0, 'Báo sự cố → gọi bảo trì.'],
      ['Weren\'t you supposed to be in London this week?', ['My trip was canceled.', 'London is very big.', 'I\'ll be there by train.'], 0, 'Câu hỏi phủ định → giải thích chuyến đi bị hủy.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Jessica, the printer on our floor has been jammed all morning.'],
        ['Woman', 'I know. I called the repair company, but they can\'t come until tomorrow.'],
        ['Man', 'I need to print 30 copies of the contract for this afternoon.'],
        ['Woman', 'You can use the printer in the marketing office on the fourth floor.'],
      ],
      questions: [
        ['What is the problem?', ['A printer is jammed.', 'A contract is missing.', 'A meeting was canceled.', 'An office is locked.'], 0, '"the printer ... has been jammed all morning".'],
        ['When will the repair company come?', ['This morning', 'This afternoon', 'Tomorrow', 'Next week'], 2, '"they can\'t come until tomorrow".'],
        ['What does the woman suggest?', ['Using another printer', 'Sending the contract by e-mail', 'Buying a new printer', 'Printing it tomorrow'], 0, 'Dùng máy in ở phòng marketing tầng 4.'],
      ],
    },
    talk: {
      text: 'Hello, Mr. Jensen. This is Kelly from Park Street Car Service. Your car is ready. We changed the oil and replaced the front tires. The total is two hundred and forty dollars. You can pick up your car any time before seven tonight. If you need to come tomorrow, please let us know.',
      questions: [
        ['Where does the speaker work?', ['At a car service center', 'At a bank', 'At a car rental office', 'At a parking garage'], 0, '"Park Street Car Service".'],
        ['What was replaced?', ['The front tires', 'The battery', 'The windows', 'The lights'], 0, '"replaced the front tires".'],
        ['What should Mr. Jensen do if he cannot come today?', ['Let the shop know', 'Pay in advance', 'Call a taxi', 'Come before seven'], 0, '"If you need to come tomorrow, please let us know."'],
      ],
    },
    sentences: [
      ['The marketing team ___ on the new campaign for two months, and it will finish next week.', ['has been working', 'works', 'worked', 'is worked'], 0, 'for two months (tới nay, vẫn tiếp tục) → hiện tại hoàn thành tiếp diễn.'],
      ['The CEO is expected ___ the new strategy at the meeting.', ['to announce', 'announcing', 'announce', 'announced'], 0, 'be expected to V.'],
      ['Thank you for your ___ in this matter.', ['patience', 'patient', 'patiently', 'patients'], 0, 'Sau tính từ sở hữu cần danh từ: patience (sự kiên nhẫn).'],
      ['The seminar will be held ___ the Grand Hotel.', ['at', 'on', 'to', 'into'], 0, 'at + địa điểm cụ thể.'],
      ['___ the heavy rain, the outdoor concert continued.', ['Despite', 'Although', 'Because', 'Even'], 0, 'Despite + danh từ.'],
      ['Could you please send me a ___ of the contract?', ['copy', 'copied', 'copying', 'copier'], 0, 'a copy of: một bản sao.'],
      ['Customers ___ orders are over $50 will receive free shipping.', ['whose', 'who', 'which', 'whom'], 0, 'whose + danh từ: sở hữu.'],
      ['The meeting has been ___ until further notice.', ['postponed', 'postponing', 'postpone', 'postponement'], 0, 'has been + V3 (bị động).'],
    ],
    completion: {
      title: 'Notice',
      text: 'Volunteer Day\nEach year, our company spends one day (1) ___ the local community. This year, we will help clean Riverside Park on Saturday, April 22. Gloves and bags will be (2) ___. Lunch will be served at noon. Employees who take part will (3) ___ an extra day off. To (4) ___, please reply to this e-mail by April 15.',
      questions: [
        [null, ['helping', 'help', 'helped', 'to helping'], 0, 'spend time + V-ing.'],
        [null, ['provided', 'provide', 'providing', 'provision'], 0, 'will be + V3 (bị động).'],
        [null, ['receive', 'received', 'receiving', 'receipt'], 0, 'will + động từ nguyên mẫu.'],
        [null, ['register', 'registration', 'registered', 'registering'], 0, 'To + động từ nguyên mẫu (mục đích).'],
      ],
    },
    passages: [
      {
        title: 'Web page',
        text: 'CITY GYM – Membership Options\nBasic ($30/month): gym access 6 a.m. – 10 p.m.\nPlus ($45/month): gym access 24 hours + group classes\nPremium ($70/month): Plus + 2 personal training sessions per month\nAll members get a free fitness check on their first visit.',
        questions: [
          ['Which option includes group classes?', ['Basic only', 'Plus and Premium', 'Premium only', 'All options'], 1, 'Plus có group classes, Premium = Plus + ...'],
          ['How much is the cheapest membership?', ['$30', '$45', '$70', 'Free'], 0, '"Basic ($30/month)".'],
          ['What do all new members get?', ['A free fitness check', 'A free T-shirt', 'Two training sessions', '24-hour access'], 0, '"All members get a free fitness check on their first visit."'],
        ],
      },
      {
        title: 'E-mail',
        text: 'Hi Ben,\nI\'m writing to let you know that I\'ll be out of the office from May 3 to May 7 for a conference in Berlin. During that time, please send any questions about the Hanson account to Kim Park. I\'ll check my e-mail once a day, but I may not reply quickly.\nThanks,\nAnna',
        questions: [
          ['Why will Anna be away?', ['She is attending a conference.', 'She is on vacation.', 'She is moving to Berlin.', 'She is sick.'], 0, '"for a conference in Berlin".'],
          ['Who should Ben contact about the Hanson account?', ['Anna', 'Kim Park', 'The Berlin office', 'Mr. Hanson'], 1, '"send any questions ... to Kim Park".'],
          ['What does Anna say about her e-mail?', ['She will not check it.', 'She may reply slowly.', 'She will reply every hour.', 'She has a new address.'], 1, '"I may not reply quickly."'],
        ],
      },
    ],
  },
  {
    id: 7,
    qr: [
      ['Where will the company retreat be held this year?', ['They haven\'t decided yet.', 'For three days.', 'Everyone is invited.'], 0, 'Trả lời gián tiếp: chưa quyết định.'],
      ['How many people signed up for the workshop?', ['Over forty so far.', 'On the sign at the door.', 'It\'s a two-day workshop.'], 0, '"How many" → số lượng.'],
      ['Didn\'t Mr. Ross call you back?', ['No, I\'m still waiting.', 'He\'s at the back.', 'I\'ll call a taxi.'], 0, 'Câu hỏi phủ định → chưa, vẫn đang chờ.'],
      ['Why are the lights off in the lobby?', ['They\'re replacing the bulbs.', 'Turn left at the lobby.', 'It\'s very light.'], 0, '"Why" → lý do.'],
      ['Let\'s ask the client for more time.', ['I\'m not sure they\'ll agree.', 'It\'s ten past three.', 'Ask at the front desk.'], 0, 'Đề nghị → bày tỏ e ngại.'],
      ['Would you like me to carry those boxes?', ['Thanks, they\'re quite heavy.', 'I like boxes.', 'Put them in the car.'], 0, 'Đề nghị giúp → nhận lời.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hi, Raj. How was the trade show in Singapore?'],
        ['Man', 'It went really well. We collected over 200 business cards from potential customers.'],
        ['Woman', 'That\'s impressive. Are you going to contact them all?'],
        ['Man', 'Yes, but first I\'ll sort them by country. Could you help me send follow-up e-mails next week?'],
      ],
      questions: [
        ['What event did the man attend?', ['A trade show', 'A training course', 'A board meeting', 'A product launch'], 0, '"the trade show in Singapore".'],
        ['What will the man do first?', ['Sort the business cards', 'Fly to Singapore', 'Call each customer', 'Write a report'], 0, '"first I\'ll sort them by country".'],
        ['What does the man ask the woman to do?', ['Help send e-mails', 'Print business cards', 'Book a flight', 'Meet a customer'], 0, '"help me send follow-up e-mails".'],
      ],
    },
    talk: {
      text: 'Good morning, team. I have some good news. Our online sales went up by fifteen percent last quarter, mainly because of the new mobile app. To keep this growth, we\'ll start a social media campaign next month. Ms. Lee will lead the project, so please send her your ideas by Friday.',
      questions: [
        ['What is the good news?', ['Online sales increased.', 'A new office opened.', 'The company won an award.', 'Costs went down.'], 0, '"online sales went up by fifteen percent".'],
        ['What helped increase sales?', ['A new mobile app', 'Lower prices', 'A TV advertisement', 'More stores'], 0, '"mainly because of the new mobile app".'],
        ['What are listeners asked to do?', ['Send ideas to Ms. Lee', 'Download the app', 'Attend a meeting', 'Write a report'], 0, '"send her your ideas by Friday".'],
      ],
    },
    sentences: [
      ['The shipment ___ by the time the store opens tomorrow.', ['will have arrived', 'has arrived', 'arrived', 'arrives already'], 0, 'by the time + tương lai → tương lai hoàn thành.'],
      ['Mr. Patel suggested ___ the project into two parts.', ['dividing', 'to divide', 'divide', 'divided'], 0, 'suggest + V-ing.'],
      ['Our customer service team responds to e-mails ___ 24 hours.', ['within', 'among', 'along', 'between'], 0, 'within + khoảng thời gian: trong vòng.'],
      ['The new office is ___ larger than the old one.', ['considerably', 'considerable', 'consider', 'consideration'], 0, 'Trạng từ bổ nghĩa cho tính từ so sánh.'],
      ['Please ___ that all doors are locked before leaving.', ['ensure', 'assure', 'secure', 'sure'], 0, 'ensure that: đảm bảo rằng.'],
      ['The manager was impressed ___ Sara\'s sales results.', ['by', 'on', 'for', 'of'], 0, 'be impressed by/with.'],
      ['This is the hotel ___ we stayed last year.', ['where', 'which', 'who', 'what'], 0, 'Chỉ nơi chốn → where.'],
      ['The flight was delayed ___ a technical problem.', ['due to', 'because', 'so that', 'in case'], 0, 'due to + danh từ.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Mr. Haddad,\nThank you for (1) ___ our factory last week. We hope the tour was useful. As you requested, I have attached our latest product catalog and price list. Please note that the prices are (2) ___ until the end of this year. If you place an order of more than 1,000 units, we can offer (3) ___ delivery. Please do not hesitate to contact me (4) ___ you have any questions.\nKind regards,\nYuki Sato',
      questions: [
        [null, ['visiting', 'visit', 'visited', 'visitor'], 0, 'Sau giới từ "for" → V-ing.'],
        [null, ['valid', 'validity', 'validate', 'validly'], 0, 'be + tính từ: valid (có hiệu lực).'],
        [null, ['free', 'freely', 'freedom', 'freed'], 0, 'Tính từ trước danh từ: free delivery.'],
        [null, ['if', 'unless', 'whether', 'although'], 0, 'contact me if ...: liên hệ nếu ...'],
      ],
    },
    passages: [
      {
        title: 'Notice',
        text: 'Employee Parking Update\nBecause of construction on the east side of the building, parking spaces in Lot B will not be available from October 2 to October 20. Employees who usually park in Lot B may park in Lot D at no cost. A shuttle will run between Lot D and the main entrance every ten minutes from 7 a.m. to 7 p.m.',
        questions: [
          ['Why is Lot B closed?', ['Because of construction', 'For cleaning', 'For an event', 'Because of a storm'], 0, '"Because of construction".'],
          ['Where can affected employees park?', ['In Lot A', 'In Lot C', 'In Lot D', 'On the street'], 2, '"may park in Lot D at no cost".'],
          ['What is true about the shuttle?', ['It runs every ten minutes.', 'It costs $2.', 'It runs all night.', 'It stops at Lot B.'], 0, '"every ten minutes from 7 a.m. to 7 p.m."'],
        ],
      },
      {
        title: 'Online review',
        text: 'I bought the ZoomBook 14 laptop for work two months ago. It is light and the battery lasts about ten hours, which is great for business trips. However, the keyboard is a little small, and it took me a week to get used to it. Overall, I would recommend it to people who travel a lot. – Pat K.',
        questions: [
          ['What does the writer like about the laptop?', ['Its long battery life', 'Its large keyboard', 'Its low price', 'Its big screen'], 0, '"the battery lasts about ten hours, which is great".'],
          ['What was a problem at first?', ['The keyboard was small.', 'It was heavy.', 'The screen broke.', 'It was slow.'], 0, '"the keyboard is a little small".'],
          ['Who does the writer recommend the laptop to?', ['Students', 'People who travel often', 'Gamers', 'Designers'], 1, '"people who travel a lot".'],
        ],
      },
    ],
  },
  {
    id: 8,
    qr: [
      ['When is the new branch opening?', ['It\'s been delayed until spring.', 'On Oak Street.', 'A big branch.'], 0, 'Trả lời: bị lùi tới mùa xuân.'],
      ['Who should I give these invoices to?', ['Leave them with the accounting team.', 'About 500 dollars.', 'They were sent yesterday.'], 0, '"Who" → giao cho bộ phận kế toán.'],
      ['Is the cafeteria still serving lunch?', ['Only until 2 o\'clock.', 'I had a sandwich.', 'It\'s on the first floor.'], 0, 'Hỏi còn phục vụ không → chỉ tới 2 giờ.'],
      ['How about holding the meeting outside?', ['It might be too hot.', 'I held it yesterday.', 'Outside the building.'], 0, 'Đề nghị → nêu lo ngại.'],
      ['Your presentation was excellent.', ['Thank you, I practiced a lot.', 'It\'s presented on Monday.', 'Yes, the present was nice.'], 0, 'Khen → cảm ơn.'],
      ['Which form do I need to fill out?', ['The blue one for new customers.', 'With a black pen.', 'Fill it up.'], 0, '"Which" → chỉ mẫu đơn cụ thể.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hello, this is Victor Gomez. I have a reservation for tonight, but my flight was delayed.'],
        ['Woman', 'I\'m sorry to hear that, Mr. Gomez. What time do you expect to arrive?'],
        ['Man', 'Probably around midnight. Will my room still be available?'],
        ['Woman', 'Yes, I\'ll make a note that you\'re arriving late. The front desk is open 24 hours.'],
      ],
      questions: [
        ['Who is the woman?', ['A hotel employee', 'A flight attendant', 'A taxi driver', 'A travel agent'], 0, 'Nhận đặt phòng, quầy lễ tân → nhân viên khách sạn.'],
        ['Why is the man calling?', ['He will arrive late.', 'He wants to cancel.', 'He lost his luggage.', 'He wants a bigger room.'], 0, '"my flight was delayed" → đến muộn.'],
        ['What will the woman do?', ['Make a note about his late arrival', 'Cancel his reservation', 'Send a car to the airport', 'Give him a discount'], 0, '"I\'ll make a note that you\'re arriving late."'],
      ],
    },
    talk: {
      text: 'Welcome to the Annual Small Business Conference. Before we begin, a few announcements. Lunch will be served in the Garden Hall at 12:30. The afternoon sessions have been moved from Room C to Room E because of a problem with the sound system. Finally, please complete the survey in your welcome pack before you leave.',
      questions: [
        ['Where will lunch be served?', ['In Room C', 'In Room E', 'In the Garden Hall', 'In the lobby'], 2, '"Lunch will be served in the Garden Hall".'],
        ['Why were the afternoon sessions moved?', ['A sound system problem', 'Too many people', 'A cleaning schedule', 'A late speaker'], 0, '"because of a problem with the sound system".'],
        ['What are listeners asked to do?', ['Complete a survey', 'Register online', 'Buy lunch tickets', 'Change rooms now'], 0, '"please complete the survey in your welcome pack".'],
      ],
    },
    sentences: [
      ['Since joining the company, Ms. Diaz ___ several major projects.', ['has managed', 'manages', 'managing', 'will manage'], 0, 'Since + mốc → hiện tại hoàn thành.'],
      ['The technician recommended ___ the old cables.', ['replacing', 'to replace', 'replace', 'replaced'], 0, 'recommend + V-ing.'],
      ['Profits this year were ___ higher than expected.', ['significantly', 'significant', 'significance', 'signify'], 0, 'Trạng từ bổ nghĩa cho tính từ.'],
      ['The tickets can be purchased either online ___ at the box office.', ['or', 'nor', 'and', 'but'], 0, 'either ... or ...'],
      ['Please contact Mr. Ito, ___ is in charge of customer relations.', ['who', 'which', 'whom', 'whose'], 0, 'Mệnh đề quan hệ chỉ người làm chủ ngữ → who.'],
      ['The new software will help us work more ___.', ['efficiently', 'efficient', 'efficiency', 'efficiencies'], 0, 'Trạng từ bổ nghĩa cho "work".'],
      ['Applicants must have at least three years of ___ in sales.', ['experience', 'experienced', 'experiencing', 'experiential'], 0, 'of + danh từ.'],
      ['The store will remain open ___ the renovation work is being done.', ['while', 'during', 'despite', 'throughout'], 0, 'while + mệnh đề.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Attention, Customers\nOur store will be changing its opening hours (1) ___ February 1. We will open at 10 a.m. and close at 8 p.m., Monday (2) ___ Saturday. On Sundays, we will be closed. This change will allow our staff to spend more time (3) ___ their families. We thank you for your continued (4) ___.',
      questions: [
        [null, ['starting', 'started', 'starts', 'start'], 0, 'starting + ngày: bắt đầu từ.'],
        [null, ['through', 'among', 'over', 'beside'], 0, 'Monday through Saturday: từ thứ Hai đến thứ Bảy.'],
        [null, ['with', 'by', 'at', 'for'], 0, 'spend time with: dành thời gian với.'],
        [null, ['support', 'supportive', 'supported', 'supporting'], 0, 'continued + danh từ: support.'],
      ],
    },
    passages: [
      {
        title: 'Event schedule',
        text: 'GREEN CITY FOOD FESTIVAL – Saturday, June 8\n10:00 Opening ceremony (Main Stage)\n11:00 – 3:00 Food stalls open (over 40 local restaurants)\n1:00 Cooking show with Chef Ana Lima (Tent 2)\n4:00 Live music (Main Stage)\nEntry is free. Food tickets can be bought at the entrance.',
        questions: [
          ['What happens at 1:00?', ['A cooking show', 'The opening ceremony', 'Live music', 'The festival closes'], 0, '"1:00 Cooking show with Chef Ana Lima".'],
          ['Where will the live music be?', ['In Tent 2', 'On the Main Stage', 'At the entrance', 'In a restaurant'], 1, '"4:00 Live music (Main Stage)".'],
          ['What is true about the festival?', ['Entry is free.', 'It lasts two days.', 'Food is free.', 'Tickets must be bought online.'], 0, '"Entry is free."'],
        ],
      },
      {
        title: 'E-mail',
        text: 'Hi Olivia,\nI received the samples of the new packaging this morning. The design looks great, but the boxes are a little too small for our larger bottles. Could you ask the designer to make them about 2 centimeters taller? We need the final version by the end of the month.\nThanks,\nMarcus',
        questions: [
          ['What did Marcus receive?', ['Packaging samples', 'Bottles', 'A contract', 'A price list'], 0, '"the samples of the new packaging".'],
          ['What is the problem?', ['The boxes are too small.', 'The color is wrong.', 'The boxes are damaged.', 'The price is too high.'], 0, '"the boxes are a little too small".'],
          ['When does Marcus need the final version?', ['Tomorrow', 'Next week', 'By the end of the month', 'Next year'], 2, '"by the end of the month".'],
        ],
      },
    ],
  },
  {
    id: 9,
    qr: [
      ['Why hasn\'t the report been sent out yet?', ['We\'re waiting for the final numbers.', 'I sent it to Tokyo.', 'It\'s a monthly report.'], 0, '"Why hasn\'t" → lý do chưa gửi.'],
      ['How do I connect to the guest Wi-Fi?', ['The password is on the card in your room.', 'It\'s very fast.', 'Since last year.'], 0, 'Hỏi cách → chỉ chỗ có mật khẩu.'],
      ['Where did you buy your new jacket?', ['It was a gift from my sister.', 'Last weekend.', 'It\'s waterproof.'], 0, 'Trả lời gián tiếp: được tặng.'],
      ['Are we meeting the clients today or tomorrow?', ['Tomorrow at ten.', 'Yes, we are.', 'In the meeting room.'], 0, 'Câu hỏi lựa chọn → chọn một.'],
      ['I left my notebook in the taxi.', ['You should call the taxi company.', 'Take a taxi.', 'It\'s a new notebook.'], 0, 'Báo sự cố → lời khuyên.'],
      ['Can you finish the design by Friday?', ['I\'ll do my best.', 'It\'s a nice design.', 'On Friday morning, yes it was.'], 0, 'Câu hỏi khả năng → trả lời gián tiếp.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Thomas, our team is growing. We need a bigger meeting room for our weekly meetings.'],
        ['Man', 'I agree. Room 302 only has eight chairs, and we now have twelve people.'],
        ['Woman', 'What about the conference room on the sixth floor?'],
        ['Man', 'It\'s usually free on Monday mornings. I\'ll book it for the next three months.'],
      ],
      questions: [
        ['What problem are the speakers discussing?', ['Their meeting room is too small.', 'Their team is too small.', 'A meeting was canceled.', 'A chair is broken.'], 0, 'Phòng 302 có 8 ghế, nhóm có 12 người.'],
        ['How many people are on the team now?', ['Six', 'Eight', 'Ten', 'Twelve'], 3, '"we now have twelve people".'],
        ['What will the man do?', ['Book a conference room', 'Buy more chairs', 'Move the meeting to Friday', 'Hire new staff'], 0, '"I\'ll book it for the next three months."'],
      ],
    },
    talk: {
      text: 'Thank you for calling Blue Star Airlines. Due to a high number of calls, your waiting time may be longer than usual. To check your flight status or change your booking, please visit our website or use our mobile app. If you would like to stay on the line, please press 1. To request a call back, press 2.',
      questions: [
        ['Why might callers wait longer than usual?', ['There are many calls.', 'The office is closed.', 'The system is broken.', 'It is a holiday.'], 0, '"Due to a high number of calls".'],
        ['What can callers do on the website?', ['Change their booking', 'Order food', 'Talk to a pilot', 'Buy luggage'], 0, '"To check your flight status or change your booking".'],
        ['What should callers do to get a call back?', ['Press 1', 'Press 2', 'Send an e-mail', 'Visit the airport'], 1, '"To request a call back, press 2."'],
      ],
    },
    sentences: [
      ['The documents ___ to all departments by noon yesterday.', ['had been sent', 'have sent', 'were sending', 'send'], 0, 'Bị động, đã hoàn tất trước mốc quá khứ → had been sent.'],
      ['We look forward to ___ your feedback.', ['receiving', 'receive', 'received', 'be received'], 0, 'look forward to + V-ing.'],
      ['The museum is ___ located near the central station.', ['conveniently', 'convenient', 'convenience', 'conveniences'], 0, 'Trạng từ bổ nghĩa cho phân từ "located".'],
      ['Mr. Brown will retire at the end of the year, ___ he has worked here for 30 years.', ['after', 'unless', 'so that', 'in order'], 0, 'after + mệnh đề: sau khi.'],
      ['Last month, none of the applicants ___ enough experience for the position.', ['had', 'have had', 'having', 'to have'], 0, 'Quá khứ đơn, câu trần thuật về việc đã xét tuyển → had.'],
      ['Please read the safety ___ carefully.', ['instructions', 'instruct', 'instructive', 'instructed'], 0, 'the safety + danh từ.'],
      ['The project was completed ahead ___ schedule.', ['of', 'to', 'by', 'on'], 0, 'ahead of schedule: trước thời hạn.'],
      ['Ms. Tran is the person ___ you should talk to about the order.', ['whom', 'whose', 'which', 'what'], 0, 'Tân ngữ chỉ người → whom.'],
    ],
    completion: {
      title: 'Letter',
      text: 'Dear Ms. Kowalski,\nWe are pleased to (1) ___ you a position as Marketing Assistant at Orion Media. Your start date will be March 4. Please (2) ___ and return the attached contract by February 20. On your first day, you will attend an orientation session (3) ___ the morning. If you have any questions about your benefits, please contact our HR team. We are (4) ___ to welcome you to our team.\nSincerely,\nDavid Hall',
      questions: [
        [null, ['offer', 'offered', 'offering', 'offers'], 0, 'be pleased to + V nguyên mẫu.'],
        [null, ['sign', 'signed', 'signing', 'signature'], 0, 'please + động từ nguyên mẫu.'],
        [null, ['in', 'on', 'at', 'by'], 0, 'in the morning.'],
        [null, ['excited', 'exciting', 'excite', 'excitement'], 0, 'Cảm xúc của người → excited.'],
      ],
    },
    passages: [
      {
        title: 'Advertisement',
        text: 'LEARN ENGLISH FOR BUSINESS\nEvening classes at Pacific Language School\n• Small classes (max. 8 students)\n• Focus on meetings, e-mails, and presentations\n• Tuesdays and Thursdays, 7 – 9 p.m.\n• 10-week course: $450\nRegister before September 1 and get a free textbook.',
        questions: [
          ['What is the course about?', ['English for business', 'Computer skills', 'Accounting', 'Public speaking only'], 0, '"LEARN ENGLISH FOR BUSINESS".'],
          ['How many students can be in a class?', ['Up to 5', 'Up to 8', 'Up to 10', 'Up to 20'], 1, '"max. 8 students".'],
          ['What will people get if they register before September 1?', ['A free textbook', 'A discount', 'A free class', 'A certificate'], 0, '"get a free textbook".'],
        ],
      },
      {
        title: 'Memo',
        text: 'To: Sales Team\nFrom: Regional Manager\nSubject: Monthly meeting\nThis month\'s sales meeting will take place online instead of at the head office. A link will be e-mailed to you on the morning of the meeting. Please prepare a short update on your top three customers. The meeting will last about 45 minutes.',
        questions: [
          ['What has changed about the meeting?', ['It will be held online.', 'It will be longer.', 'It has been canceled.', 'It will be at a hotel.'], 0, '"will take place online instead of at the head office".'],
          ['When will the link be sent?', ['A week before', 'The day before', 'On the morning of the meeting', 'After the meeting'], 2, '"on the morning of the meeting".'],
          ['What should team members prepare?', ['An update on top customers', 'A sales budget', 'A product demo', 'A travel plan'], 0, '"a short update on your top three customers".'],
        ],
      },
    ],
  },
  {
    id: 10,
    qr: [
      ['How soon can you deliver the furniture?', ['Within three business days.', 'It\'s very comfortable.', 'Two sofas and a table.'], 0, '"How soon" → khoảng thời gian.'],
      ['Who\'s giving the welcome speech?', ['I believe it\'s the vice president.', 'At the start of the event.', 'It was a short speech.'], 0, '"Who" → người phát biểu.'],
      ['Why don\'t we take a short break?', ['Sure, let\'s meet back in ten minutes.', 'Because it\'s broken.', 'Yes, we didn\'t.'], 0, 'Đề nghị nghỉ → đồng ý.'],
      ['Wasn\'t the store supposed to open at nine?', ['The manager is running late.', 'It\'s a large store.', 'Nine dollars.'], 0, 'Câu hỏi phủ định → giải thích.'],
      ['Where are the extra chairs kept?', ['In the storage room downstairs.', 'Ten more chairs.', 'Keep them, please.'], 0, '"Where" → chỗ cất.'],
      ['Do you mind if I open the window?', ['No, go ahead.', 'Yes, it\'s open.', 'I don\'t mind the rain.'], 0, '"Do you mind if" → No, go ahead (không phiền).'],
    ],
    conversation: {
      lines: [
        ['Man', 'Lucy, I just saw that our website is down.'],
        ['Woman', 'Oh no. We\'re launching the summer sale this afternoon.'],
        ['Man', 'I already called the web hosting company. They said it\'s a server problem and should be fixed within an hour.'],
        ['Woman', 'OK. Let\'s post a message on social media so customers know what\'s happening.'],
      ],
      questions: [
        ['What problem are the speakers discussing?', ['The website is not working.', 'A sale was canceled.', 'A customer complained.', 'The office has no power.'], 0, '"our website is down".'],
        ['What is happening this afternoon?', ['A summer sale starts.', 'A meeting with the hosting company.', 'A new website design.', 'A staff party.'], 0, '"launching the summer sale this afternoon".'],
        ['What does the woman suggest?', ['Posting a message on social media', 'Canceling the sale', 'Calling every customer', 'Buying a new server'], 0, '"Let\'s post a message on social media".'],
      ],
    },
    talk: {
      text: 'Hi, everyone. This is a reminder that our office will move to the new building on Park Avenue next weekend. Please pack your personal items in the boxes provided by Thursday evening. The moving company will take everything on Friday. Your new desk numbers will be sent by e-mail on Wednesday.',
      questions: [
        ['What is the talk mainly about?', ['An office move', 'A new project', 'A holiday', 'A training session'], 0, '"our office will move to the new building".'],
        ['When should employees finish packing?', ['By Wednesday', 'By Thursday evening', 'On Friday', 'On the weekend'], 1, '"pack ... by Thursday evening".'],
        ['How will employees learn their new desk numbers?', ['By e-mail', 'At a meeting', 'From the moving company', 'On a sign'], 0, '"will be sent by e-mail on Wednesday".'],
      ],
    },
    sentences: [
      ['If the weather ___ good tomorrow, the picnic will be held outdoors.', ['is', 'will be', 'was', 'would be'], 0, 'Câu điều kiện loại 1: If + hiện tại đơn.'],
      ['Employees are not allowed ___ personal calls during meetings.', ['to make', 'making', 'make', 'made'], 0, 'be allowed to V.'],
      ['The new design is ___ to the previous one.', ['superior', 'better', 'more good', 'best'], 0, 'superior to: tốt hơn (đi với "to").'],
      ['Ms. Ahmed works ___ as a translator and a tour guide.', ['both', 'either', 'neither', 'also'], 0, 'both A and B.'],
      ['Please send the payment ___ the end of the week.', ['by', 'until', 'since', 'for'], 0, 'by + thời điểm: hạn chót.'],
      ['The staff were ___ about the new bonus system.', ['enthusiastic', 'enthusiasm', 'enthusiastically', 'enthuse'], 0, 'be + tính từ.'],
      ['The company has received ___ complaints about the product.', ['several', 'much', 'a little', 'every'], 0, 'several + danh từ số nhiều.'],
      ['___ you have finished the test, you may leave the room.', ['Once', 'During', 'Despite', 'Unless then'], 0, 'Once + mệnh đề: một khi.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Members,\nThe Westside Community Center is (1) ___ volunteers for our summer reading program for children. Volunteers will read stories and help with simple activities. No experience is (2) ___, but you should enjoy working with children. The program runs every Saturday morning in July and August. If you are interested, please fill out the form on our website (3) ___ June 15. Thank you for (4) ___ our community!',
      questions: [
        [null, ['seeking', 'seek', 'sought', 'seeks'], 0, 'is + V-ing (hiện tại tiếp diễn): đang tìm.'],
        [null, ['required', 'require', 'requiring', 'requirement'], 0, 'is + V3 (bị động): không yêu cầu kinh nghiệm.'],
        [null, ['by', 'at', 'until', 'in'], 0, 'by + ngày: hạn chót.'],
        [null, ['supporting', 'support', 'supported', 'supportive'], 0, 'Sau giới từ "for" → V-ing.'],
      ],
    },
    passages: [
      {
        title: 'Notice',
        text: 'Elevator Maintenance\nThe elevators in the east wing will be inspected on Saturday, November 12, from 8 a.m. to 5 p.m. During this time, please use the elevators in the west wing. Visitors with wheelchairs can contact the security desk for help. We apologize for any inconvenience.',
        questions: [
          ['What will happen on November 12?', ['The elevators will be inspected.', 'The building will close.', 'New elevators will be installed.', 'There will be a fire drill.'], 0, '"The elevators ... will be inspected".'],
          ['Which elevators can people use?', ['East wing', 'West wing', 'Service elevator', 'None'], 1, '"use the elevators in the west wing".'],
          ['Who should visitors with wheelchairs contact?', ['The security desk', 'The building owner', 'The elevator company', 'The front office'], 0, '"contact the security desk for help".'],
        ],
      },
      {
        title: 'Text message chain',
        text: 'Hana (4:10): Did you get the catering order for tomorrow\'s workshop?\nLeo (4:12): Yes, sandwiches and fruit for 30 people.\nHana (4:13): We now have 35 people registered.\nLeo (4:15): I\'ll call the caterer and add five more. They said changes are OK until 6 p.m.',
        questions: [
          ['What are they discussing?', ['Food for a workshop', 'A room booking', 'A new employee', 'A delivery problem'], 0, 'Đơn đặt đồ ăn cho buổi hội thảo.'],
          ['How many people will attend?', ['30', '35', '40', '45'], 1, '"We now have 35 people registered."'],
          ['What will Leo do?', ['Update the catering order', 'Cancel the workshop', 'Buy fruit', 'Send an invitation'], 0, '"I\'ll call the caterer and add five more."'],
        ],
      },
    ],
  },
]

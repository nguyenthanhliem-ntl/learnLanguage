// TOEIC practice tests, band 600–750 (Upper-intermediate): passive voice, relative clauses, word forms,
// conjunctions vs prepositions, indirect answers, business e-mails and notices. Format: see ./index.js
export default [
  {
    id: 1,
    qr: [
      ['Where can I find the updated budget figures?', ['Anna has them on her laptop.', 'It\'s over budget.', 'They were updated yesterday.'], 0, 'Trả lời gián tiếp: hỏi Anna (người đang giữ).'],
      ['Why was the shipment delayed?', ['There was a problem at customs.', 'It\'ll be shipped by air.', 'About three days late.'], 0, '"Why" → lý do: vướng hải quan.'],
      ['Would you mind reviewing my proposal before I submit it?', ['Not at all. Send it over.', 'Yes, I submitted it.', 'It was a great proposal.'], 0, '"Would you mind...?" → Not at all = sẵn lòng.'],
      ['The new branch manager starts on Monday, doesn\'t she?', ['Actually, her start date was moved.', 'At the main branch.', 'Yes, she managed it well.'], 0, 'Câu hỏi đuôi → thông tin đã thay đổi.'],
      ['How many people have registered for the workshop?', ['We\'re still counting the online forms.', 'In the large conference room.', 'Registration closes on Friday.'], 0, 'Trả lời gián tiếp: chưa có số liệu.'],
      ['I think we should hire a temporary assistant.', ['Is there enough money in the budget?', 'He\'s a great assistant.', 'For about a month.'], 0, 'Đáp lại ý kiến bằng câu hỏi về ngân sách.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hi, Daniel. Did you hear that the Lexington project has been approved?'],
        ['Man', 'Yes, great news. But the client wants the first design by the end of next week, which is two weeks earlier than we planned.'],
        ['Woman', 'That\'s tight. Should we ask the graphics team to help?'],
        ['Man', 'Good idea. I\'ll talk to their supervisor this afternoon and see who\'s available.'],
      ],
      questions: [
        ['What news does the woman mention?', ['A project was approved.', 'A client canceled an order.', 'A team member resigned.', 'A design won an award.'], 0, '"the Lexington project has been approved".'],
        ['What problem does the man mention?', ['The budget was reduced.', 'The deadline is earlier than planned.', 'The client dislikes the design.', 'The team is too large.'], 1, '"two weeks earlier than we planned".'],
        ['What will the man do this afternoon?', ['Meet the client', 'Speak with a supervisor', 'Finish the first design', 'Revise the budget'], 1, '"I\'ll talk to their supervisor this afternoon".'],
      ],
    },
    talk: {
      text: 'Welcome to this month\'s staff meeting. First, I\'m happy to report that our customer satisfaction scores rose by twelve percent this quarter, largely thanks to the new online chat service. However, we\'ve received complaints that chat responses are slow in the evenings. Starting next month, we\'ll extend two support staff shifts until 9 p.m. Now, I\'d like Mr. Okafor to present the details of the schedule.',
      questions: [
        ['What led to higher customer satisfaction?', ['Lower prices', 'A new online chat service', 'Longer store hours', 'A loyalty program'], 1, '"largely thanks to the new online chat service".'],
        ['What problem is mentioned?', ['The chat service is slow in the evenings.', 'Staff are working too many hours.', 'Customers cannot find the website.', 'Phone lines are often busy.'], 0, '"chat responses are slow in the evenings".'],
        ['What will Mr. Okafor do next?', ['Answer customer complaints', 'Explain a schedule', 'Introduce a new employee', 'Present sales results'], 1, '"present the details of the schedule".'],
      ],
    },
    sentences: [
      ['The quarterly report ___ to all department heads yesterday.', ['sent', 'was sent', 'has sent', 'is sending'], 1, 'Bị động quá khứ: was sent.'],
      ['Applicants ___ résumés are incomplete will not be considered.', ['who', 'whose', 'which', 'whom'], 1, 'whose + danh từ: hồ sơ của họ.'],
      ['The board approved the plan ___ some concerns about its cost.', ['although', 'despite', 'because', 'even'], 1, 'despite + danh từ; although + mệnh đề.'],
      ['Ms. Patel gave a very ___ presentation on market trends.', ['inform', 'information', 'informative', 'informatively'], 2, 'Trước danh từ cần tính từ: informative.'],
      ['Employees are required to ___ their timesheets every Friday.', ['submit', 'submission', 'submitting', 'submitted'], 0, 'be required to + V.'],
      ['The warehouse is located ___ the highway and the river.', ['among', 'between', 'through', 'across'], 1, 'between A and B.'],
      ['Sales have been ___ higher this year than last year.', ['significant', 'significance', 'significantly', 'signify'], 2, 'Trạng từ bổ nghĩa cho tính từ "higher".'],
      ['Please let me know ___ you need any further information.', ['if', 'that', 'what', 'unless'], 0, 'let me know if...: cho tôi biết nếu...'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Mr. Haddad,\nThank you for staying at the Bayview Hotel. We hope you enjoyed your visit. We are always looking for ways to improve our (1) ___. We would be grateful if you could (2) ___ a short online survey about your stay. It should take no more than five minutes. As a thank-you, you will receive a voucher for a free breakfast, (3) ___ can be used during your next visit. (4) ___ Please click the link below to begin.\nSincerely,\nGuest Relations',
      questions: [
        [null, ['services', 'serves', 'served', 'servant'], 0, 'Sau tính từ sở hữu "our" cần danh từ: services.'],
        [null, ['complete', 'completion', 'completely', 'completed'], 0, 'could + V nguyên mẫu.'],
        [null, ['who', 'which', 'what', 'where'], 1, 'Mệnh đề quan hệ không xác định chỉ vật: , which.'],
        [null, ['Your opinion is very important to us.', 'Breakfast is served from 6 to 10 a.m.', 'Our hotel has 200 rooms.', 'Check-out time is noon.'], 0, 'Câu phù hợp ngữ cảnh mời khảo sát: ý kiến của bạn rất quan trọng.'],
      ],
    },
    passages: [
      {
        title: 'Notice',
        text: 'IMPORTANT: System Maintenance\nOur online banking service will be unavailable from 11:00 p.m. on Saturday, July 20, until 5:00 a.m. on Sunday, July 21, while we upgrade our security systems. During this period, ATMs and card payments will continue to work normally. Customers who need help may call our 24-hour hotline at 1-800-555-0199. We apologize for any inconvenience.',
        questions: [
          ['Why will the online service be unavailable?', ['A holiday', 'A security upgrade', 'A power outage', 'A move to a new office'], 1, '"while we upgrade our security systems".'],
          ['What is stated about ATMs?', ['They will be closed.', 'They will work as usual.', 'They will charge a fee.', 'They will be replaced.'], 1, '"ATMs and card payments will continue to work normally".'],
          ['How long will the service be unavailable?', ['Two hours', 'Five hours', 'Six hours', 'Eleven hours'], 2, 'Từ 23:00 tới 05:00 = 6 giờ.'],
        ],
      },
      {
        title: 'E-mail',
        text: 'From: Grace Liu, Procurement\nTo: Martin Shaw, Shaw Office Furniture\nSubject: Order #8812\n\nDear Mr. Shaw,\nWe received the 20 desks we ordered, but three of them were damaged during delivery: their surfaces are badly scratched. Could you send replacements by the end of next week? We are opening a new office on the 28th and need all desks by then. Please let me know when the damaged desks can be collected.\nRegards,\nGrace Liu',
        questions: [
          ['Why did Ms. Liu write to Mr. Shaw?', ['To place a new order', 'To report damaged items', 'To cancel an order', 'To ask for a price list'], 1, '"three of them were damaged during delivery".'],
          ['Why are the desks needed soon?', ['A new office is opening.', 'Employees are complaining.', 'An inspection is planned.', 'The old desks were sold.'], 0, '"We are opening a new office on the 28th".'],
          ['What does Ms. Liu ask Mr. Shaw to tell her?', ['The price of new desks', 'When the damaged desks will be picked up', 'The name of the driver', 'How to repair the scratches'], 1, '"let me know when the damaged desks can be collected".'],
        ],
      },
    ],
  },
  {
    id: 2,
    qr: [
      ['Who approved the new travel policy?', ['It came from the finance director.', 'To Singapore and Tokyo.', 'Yes, it was approved.'], 0, '"Who" → người phê duyệt.'],
      ['Isn\'t the cafeteria open on weekends?', ['Only on Saturdays.', 'Some salads and soup.', 'I\'ll open the window.'], 0, 'Câu hỏi phủ định → chỉ mở thứ Bảy.'],
      ['When are you planning to launch the new product line?', ['That depends on the test results.', 'For a business lunch.', 'The line was very long.'], 0, 'Trả lời gián tiếp: còn tùy kết quả thử nghiệm.'],
      ['Should I print the handouts now or later?', ['The presenter hasn\'t finished them yet.', 'Yes, you should.', 'In color, please.'], 0, 'Câu hỏi lựa chọn → lý do chưa in được.'],
      ['How did the negotiations go?', ['We reached an agreement.', 'By train.', 'It\'s ten minutes away.'], 0, '"How did ... go?" hỏi kết quả.'],
      ['Our supplier has raised its prices again.', ['Maybe we should look for another one.', 'They were raised in Canada.', 'The price tag is missing.'], 0, 'Phản hồi vấn đề → đề xuất giải pháp.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hi, I\'m calling about the apartment on Elm Street that was advertised online. Is it still available?'],
        ['Woman', 'Yes, it is. It has two bedrooms and was renovated last year. The rent is 1,400 dollars a month, including water.'],
        ['Man', 'That sounds good. Is parking included?'],
        ['Woman', 'There\'s a parking space, but it\'s an extra 80 dollars a month. Would you like to see the apartment on Thursday?'],
      ],
      questions: [
        ['Why is the man calling?', ['To ask about an apartment', 'To complain about repairs', 'To pay his rent', 'To sell a car'], 0, 'Gọi hỏi căn hộ được quảng cáo.'],
        ['What is included in the rent?', ['Electricity', 'Water', 'Internet', 'Parking'], 1, '"including water".'],
        ['What does the woman offer to do?', ['Reduce the rent', 'Show the apartment', 'Send photos', 'Renovate the kitchen'], 1, '"Would you like to see the apartment on Thursday?"'],
      ],
    },
    talk: {
      text: 'Hello, this is Tom Becker from Becker Consulting. I\'m calling to confirm our meeting next Tuesday about your company\'s new training program. I\'d like to suggest that we start at 1 p.m. instead of 10 a.m., because my morning flight may arrive late. Also, could you send me the list of participants before the meeting? That way, I can prepare materials for each department. Please call me back at 555-0123.',
      questions: [
        ['What is the purpose of the meeting?', ['To discuss a training program', 'To sign a contract', 'To interview a candidate', 'To plan a trip'], 0, '"about your company\'s new training program".'],
        ['Why does the speaker want to change the time?', ['He has another meeting.', 'His flight may be late.', 'The room is not available.', 'A participant is sick.'], 1, '"my morning flight may arrive late".'],
        ['What does the speaker ask for?', ['A list of participants', 'A meeting room number', 'Directions to the office', 'A copy of the contract'], 0, '"send me the list of participants".'],
      ],
    },
    sentences: [
      ['The conference room must ___ before the clients arrive.', ['clean', 'be cleaned', 'cleaning', 'have cleaned'], 1, 'Bị động với must: must be cleaned.'],
      ['The candidate ___ we interviewed yesterday has accepted our offer.', ['whom', 'whose', 'what', 'where'], 0, 'whom làm tân ngữ của "interviewed".'],
      ['___ the heavy rain, the outdoor event went ahead as planned.', ['Although', 'In spite of', 'Because of', 'Even though'], 1, 'In spite of + danh từ: mặc dù.'],
      ['The marketing team worked ___ to finish the campaign on time.', ['efficient', 'efficiency', 'efficiently', 'more efficient'], 2, 'Bổ nghĩa động từ "worked" → trạng từ.'],
      ['Mr. Rossi is ___ for training all new sales staff.', ['responsible', 'responsibility', 'responsibly', 'respond'], 0, 'be responsible for: chịu trách nhiệm.'],
      ['By the time the meeting started, most of the documents ___.', ['were distributed', 'had been distributed', 'have distributed', 'distribute'], 1, 'Quá khứ hoàn thành bị động: hành động xong trước mốc quá khứ.'],
      ['The new policy will take ___ on January 1.', ['effect', 'affect', 'effective', 'effectively'], 0, 'take effect: có hiệu lực.'],
      ['Please contact Ms. Chen, ___ handles all customer complaints.', ['who', 'which', 'whose', 'whom'], 0, 'who làm chủ ngữ của "handles".'],
    ],
    completion: {
      title: 'Article',
      text: 'Riverside Mall to Expand\nRiverside Mall announced on Monday that it will add a new wing with 40 stores and a cinema. Construction is (1) ___ to begin in March and finish next year. The mall\'s manager, Peter Owens, said the expansion will create about 300 jobs. "We have seen a steady (2) ___ in visitors over the past three years," he said. (3) ___ Some local residents, however, are worried about increased traffic. The city plans to widen the road near the mall (4) ___ the project is completed.',
      questions: [
        [null, ['expected', 'expecting', 'expectation', 'expects'], 0, 'be expected to + V: dự kiến.'],
        [null, ['increase', 'increased', 'increasingly', 'increases'], 0, 'a steady + danh từ: một sự tăng đều.'],
        [null, ['The mall currently has 120 stores.', 'Cinemas are very popular in summer.', 'Mr. Owens moved to the city last year.', 'Traffic is always light on Mondays.'], 0, 'Câu bổ sung thông tin về trung tâm thương mại hợp mạch nhất.'],
        [null, ['before', 'during', 'while', 'until'], 0, 'before + mệnh đề: trước khi dự án hoàn thành.'],
      ],
    },
    passages: [
      {
        title: 'Web page',
        text: 'QuickShip Express – Delivery Options\n• Standard: 3–5 business days, free for orders over $50\n• Express: next business day, $15\n• Same-day: within the city only, orders placed before 11 a.m., $25\nAll deliveries can be tracked online with the number in your confirmation e-mail. Packages that cannot be delivered are kept at the nearest QuickShip center for seven days.',
        questions: [
          ['How much does express delivery cost?', ['Free', '$15', '$25', '$50'], 1, '"Express: next business day, $15".'],
          ['What is a condition for same-day delivery?', ['The order must be over $50.', 'The order must be placed before 11 a.m.', 'The customer must be a member.', 'The package must be small.'], 1, '"orders placed before 11 a.m." (và trong thành phố).'],
          ['What happens to packages that cannot be delivered?', ['They are returned to the sender at once.', 'They are kept at a center for a week.', 'They are delivered the next day.', 'They are thrown away.'], 1, '"kept at the nearest QuickShip center for seven days".'],
        ],
      },
      {
        title: 'Memo',
        text: 'To: All Employees\nFrom: Human Resources\nSubject: New flexible working policy\n\nStarting September 1, employees may work from home up to two days per week, with their manager\'s approval. Core hours, when all staff must be available online or in the office, are 10 a.m. to 3 p.m. Employees in customer-facing roles, such as reception and store staff, are not included in this policy. Please discuss your preferred schedule with your manager before August 25.',
        questions: [
          ['What is the purpose of the memo?', ['To announce a new working policy', 'To introduce a new manager', 'To change the office location', 'To report on sales'], 0, 'Thông báo chính sách làm việc linh hoạt.'],
          ['What are "core hours"?', ['Hours for lunch breaks', 'Hours when everyone must be available', 'Hours when the office is closed', 'Overtime hours'], 1, '"when all staff must be available".'],
          ['Who cannot use the new policy?', ['Managers', 'New employees', 'Reception staff', 'IT staff'], 2, '"customer-facing roles, such as reception and store staff".'],
        ],
      },
    ],
  },
]

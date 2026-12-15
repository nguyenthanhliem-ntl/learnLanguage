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
  {
    id: 3,
    qr: [
      ['Who\'s going to take notes at the board meeting?', ['Ms. Fischer usually does.', 'In the boardroom.', 'They noted the changes.'], 0, '"Who" → người thường đảm nhận.'],
      ['Has the contract with Delta Foods been renewed?', ['Legal is still reviewing the terms.', 'It was a new contract.', 'They delivered the food.'], 0, 'Trả lời gián tiếp: pháp chế còn đang xem.'],
      ['Why don\'t we move the launch to October?', ['That would give us more time to test.', 'It launched in October.', 'Because it moved.'], 0, 'Đồng ý với đề xuất kèm lý do.'],
      ['When will the new uniforms be ready?', ['The supplier hasn\'t confirmed a date.', 'They\'re dark green.', 'All the sales staff.'], 0, 'Trả lời gián tiếp: chưa có ngày.'],
      ['You\'re attending the conference in Lisbon, aren\'t you?', ['Only for the first two days.', 'It\'s in Portugal.', 'I attended to it.'], 0, 'Câu hỏi đuôi → trả lời kèm chi tiết.'],
      ['Should we hire a caterer or order from a restaurant?', ['Let\'s compare the prices first.', 'Yes, we should.', 'A table for ten.'], 0, 'Câu hỏi lựa chọn → trả lời gián tiếp.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Monica, I just looked at the survey results from our hotel guests.'],
        ['Woman', 'How do they look?'],
        ['Man', 'Most guests liked the rooms, but many said check-in took too long, especially on Friday evenings.'],
        ['Woman', 'Maybe we should let guests check in online before they arrive. I\'ll ask our IT team whether that\'s possible.'],
      ],
      questions: [
        ['Where do the speakers most likely work?', ['At a hotel', 'At a travel agency', 'At an airport', 'At a software company'], 0, '"our hotel guests".'],
        ['What did guests complain about?', ['Slow check-in', 'Small rooms', 'Expensive meals', 'Noisy neighbors'], 0, '"check-in took too long".'],
        ['What does the woman plan to do?', ['Contact the IT team', 'Hire more staff', 'Lower prices', 'Send another survey'], 0, '"I\'ll ask our IT team whether that\'s possible."'],
      ],
    },
    talk: {
      text: 'Good morning, and thank you for joining today\'s webinar on digital marketing for small businesses. I\'m Rachel Kim, a consultant with fifteen years of experience. Today, I\'ll show you how to use social media to reach new customers without a large budget. At the end, there will be time for questions, so please type them into the chat box at any time.',
      questions: [
        ['Who most likely are the listeners?', ['Small business owners', 'University students', 'Software developers', 'Journalists'], 0, 'Webinar về marketing cho doanh nghiệp nhỏ.'],
        ['What will the speaker talk about?', ['Using social media to find customers', 'Applying for bank loans', 'Hiring new staff', 'Designing a store'], 0, '"how to use social media to reach new customers".'],
        ['What are listeners asked to do?', ['Type questions in the chat box', 'Turn on their cameras', 'Download a file', 'Answer a survey'], 0, '"please type them into the chat box".'],
      ],
    },
    sentences: [
      ['The renovation of the lobby is expected ___ by the end of May.', ['to be completed', 'completing', 'to complete', 'complete'], 0, 'be expected to + bị động (to be completed).'],
      ['The company\'s profits rose ___ the successful launch of its new product.', ['following', 'while', 'whereas', 'although'], 0, 'following + danh từ: sau (sự kiện).'],
      ['Only employees ___ have completed the safety training may operate the machine.', ['who', 'whose', 'which', 'whom'], 0, 'Mệnh đề quan hệ chỉ người làm chủ ngữ.'],
      ['The new website is ___ easier to navigate than the old one.', ['considerably', 'considerable', 'consideration', 'considerate'], 0, 'Trạng từ bổ nghĩa cho so sánh hơn.'],
      ['Mr. Ortiz has been ___ for the position of regional director.', ['recommended', 'recommending', 'recommendation', 'recommend'], 0, 'has been + V3 (bị động).'],
      ['Please keep all receipts ___ you can be reimbursed for your expenses.', ['so that', 'such as', 'in spite of', 'as well'], 0, 'so that + mệnh đề: để mà.'],
      ['The hotel provides a shuttle service ___ the airport and the city center.', ['between', 'among', 'along', 'across'], 0, 'between A and B.'],
      ['Customer ___ has improved since we introduced the new training program.', ['satisfaction', 'satisfy', 'satisfied', 'satisfying'], 0, 'Danh từ ghép: customer satisfaction.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Ms. Grant,\nThank you for your order of 200 printed T-shirts. Unfortunately, the color you selected is (1) ___ unavailable from our supplier. (2) ___ We can offer you a similar shade of blue at no extra cost, or we can wait until the original color is back in stock in about three weeks. Please let us know which option you (3) ___. We sincerely apologize for the (4) ___.\nBest regards,\nPrintPro Customer Service',
      questions: [
        [null, ['temporarily', 'temporary', 'temporariness', 'temporize'], 0, 'Trạng từ bổ nghĩa cho tính từ "unavailable".'],
        [null, ['We understand that you need the shirts for an event.', 'Our factory opened in 1998.', 'T-shirts are popular in summer.', 'You can pay by credit card.'], 0, 'Câu nối ý: biết khách cần áo cho sự kiện → đưa ra phương án.'],
        [null, ['prefer', 'preference', 'preferable', 'preferably'], 0, 'Chủ ngữ "you" + động từ: prefer.'],
        [null, ['inconvenience', 'inconvenient', 'inconveniently', 'convenience'], 0, 'the + danh từ: inconvenience.'],
      ],
    },
    passages: [
      {
        title: 'Article',
        text: 'Greenway Bikes Expands to Three New Cities\nGreenway Bikes, the city bike-sharing company, announced on Monday that it will start service in Hamilton, Brookfield, and Easton next spring. Since launching four years ago, the company has grown to more than 300,000 members. Riders use a mobile app to unlock bikes and pay by the minute. CEO Laura Diaz said the company chose the three cities because of their new bike lanes and strong support from local governments.',
        questions: [
          ['What is the article mainly about?', ['A company\'s expansion', 'A new bike lane', 'A change in prices', 'A new CEO'], 0, 'Mở rộng sang 3 thành phố mới.'],
          ['How do riders pay?', ['By the minute', 'By the month', 'In cash', 'Per kilometer'], 0, '"pay by the minute".'],
          ['Why were the three cities chosen?', ['They have new bike lanes and government support.', 'They have the most people.', 'They are near the head office.', 'They have no buses.'], 0, '"because of their new bike lanes and strong support from local governments".'],
        ],
      },
      {
        title: 'Memo',
        text: 'To: All Department Managers\nFrom: Finance Department\nRe: Budget requests\nPlease submit your budget requests for next year by October 15. Requests should include a short explanation for any increase of more than 10% compared to this year. Late requests may not be included in the first review. The finance team will hold a short online session on October 3 to explain the new request form.',
        questions: [
          ['What is the purpose of the memo?', ['To ask for budget requests', 'To announce a new manager', 'To report this year\'s results', 'To cancel a meeting'], 0, 'Yêu cầu nộp đề xuất ngân sách.'],
          ['When must an explanation be included?', ['When the increase is over 10%', 'For every request', 'When the request is late', 'When spending decreases'], 0, '"for any increase of more than 10%".'],
          ['What will happen on October 3?', ['An online session about the form', 'The budget deadline', 'The first review', 'A department party'], 0, '"a short online session on October 3".'],
        ],
      },
    ],
  },
  {
    id: 4,
    qr: [
      ['How long will the system update take?', ['It depends on how much data we have.', 'It updated yesterday.', 'Since this morning.'], 0, 'Trả lời gián tiếp: tùy lượng dữ liệu.'],
      ['Didn\'t the clients ask for a discount?', ['Yes, but we can only offer five percent.', 'They count very fast.', 'In the discount store.'], 0, 'Câu hỏi phủ định → Yes + giới hạn.'],
      ['Where should we hold the farewell party for Mr. Lee?', ['How about the rooftop restaurant?', 'He\'s leaving next Friday.', 'About thirty guests.'], 0, 'Trả lời bằng một đề xuất.'],
      ['Why is the sales figure lower this month?', ['Two of our biggest clients delayed orders.', 'The figures are on page three.', 'It\'s lower than the table.'], 0, '"Why" → lý do.'],
      ['I can\'t open the shared folder.', ['You might need permission from IT.', 'It\'s a blue folder.', 'Share it with everyone.'], 0, 'Báo lỗi → gợi ý nguyên nhân.'],
      ['Which candidate did you choose?', ['We\'re interviewing one more person tomorrow.', 'She\'s a great choice.', 'For the sales position.'], 0, 'Trả lời gián tiếp: chưa chọn, còn phỏng vấn.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hi, I\'m calling from Lin Architecture. We ordered twenty desk chairs from your store last week, but only fifteen were delivered.'],
        ['Man', 'I\'m sorry about that. Let me check your order... Yes, the other five were out of stock. They should arrive at our warehouse on Thursday.'],
        ['Woman', 'We have new employees starting on Friday, so we really need them by then.'],
        ['Man', 'I understand. I\'ll arrange for them to be delivered first thing Friday morning, free of charge.'],
      ],
      questions: [
        ['What problem does the woman mention?', ['Part of an order is missing.', 'The chairs are damaged.', 'She was charged twice.', 'The chairs are the wrong color.'], 0, 'Đặt 20 ghế nhưng chỉ nhận 15.'],
        ['Why does the woman need the chairs by Friday?', ['New staff are starting.', 'The office is moving.', 'Clients are visiting.', 'There is a training session.'], 0, '"new employees starting on Friday".'],
        ['What does the man offer?', ['Free delivery on Friday morning', 'A full refund', 'Different chairs', 'A discount on the next order'], 0, '"delivered first thing Friday morning, free of charge".'],
      ],
    },
    talk: {
      text: 'Attention, all staff. As you know, our company will be switching to a new e-mail system next Monday. Your current e-mails and contacts will be moved automatically over the weekend. On Monday morning, you\'ll receive a temporary password by text message. Please change it as soon as you log in. If you have any problems, the IT help desk will have extra staff available all week.',
      questions: [
        ['What will happen next Monday?', ['A new e-mail system will be used.', 'New computers will be installed.', 'The office will be closed.', 'The IT team will move.'], 0, '"switching to a new e-mail system next Monday".'],
        ['How will employees receive their temporary password?', ['By text message', 'By e-mail', 'From their manager', 'At the help desk'], 0, '"by text message".'],
        ['What does the speaker say about the help desk?', ['It will have extra staff.', 'It will be closed on Monday.', 'It has moved.', 'It only accepts e-mails.'], 0, '"extra staff available all week".'],
      ],
    },
    sentences: [
      ['The proposal ___ by the committee before it is sent to the client.', ['will be reviewed', 'reviews', 'is reviewing', 'reviewed'], 0, 'Bị động tương lai.'],
      ['___ the heavy traffic, most of the participants arrived on time.', ['Despite', 'Although', 'Because', 'Unless'], 0, 'Despite + danh từ.'],
      ['The manager asked that all reports ___ in by Friday.', ['be handed', 'are handed', 'handed', 'handing'], 0, 'Thể giả định: ask that + S + (be) V3.'],
      ['Ms. Nguyen is known for her ___ to detail.', ['attention', 'attentive', 'attend', 'attentively'], 0, 'attention to detail: sự chú ý tới chi tiết.'],
      ['The museum, ___ was built in 1890, is being restored.', ['which', 'that', 'who', 'where'], 0, 'Mệnh đề không xác định (có dấu phẩy) chỉ vật → which.'],
      ['We will need ___ staff during the holiday season.', ['additional', 'addition', 'additionally', 'add'], 0, 'Tính từ trước danh từ.'],
      ['The meeting was so long ___ several people left early.', ['that', 'so', 'as', 'then'], 0, 'so + tính từ + that: quá ... đến nỗi.'],
      ['Please ___ the attached document and send it back signed.', ['review', 'reviewer', 'reviewing', 'reviewed'], 0, 'Câu mệnh lệnh: Please + V nguyên mẫu.'],
    ],
    completion: {
      title: 'Notice',
      text: 'To All Tenants:\nThe building\'s main entrance will be closed for repairs from June 5 to June 9. During this period, please use the side entrance on Clark Street. (1) ___ Deliveries should also be sent to the side entrance. We have (2) ___ the security staff about the change. We understand this may be (3) ___ and appreciate your patience. If you have any questions, please (4) ___ the building management office.',
      questions: [
        [null, ['It will be open from 7 a.m. to 10 p.m.', 'The repairs cost a lot of money.', 'Clark Street is very busy.', 'The building is 30 years old.'], 0, 'Câu bổ sung thông tin về lối vào phụ (giờ mở cửa).'],
        [null, ['informed', 'informative', 'information', 'informing'], 0, 'have + V3 (hiện tại hoàn thành): đã thông báo.'],
        [null, ['inconvenient', 'inconvenience', 'inconveniently', 'convenience'], 0, 'be + tính từ.'],
        [null, ['contact', 'contacting', 'contacted', 'contacts'], 0, 'please + động từ nguyên mẫu.'],
      ],
    },
    passages: [
      {
        title: 'Web page',
        text: 'Harbor City Museum – Visitor Information\nOpening hours: Tuesday – Sunday, 9:30 a.m. – 5:30 p.m. (Thursdays until 9 p.m.)\nAdmission: Adults $15, Students and Seniors $10, Children under 12 free\nGuided tours: daily at 11 a.m. and 2 p.m. (included in admission)\nSpecial exhibition "Ships of the World" – additional $5, until August 31',
        questions: [
          ['On which day can visitors stay latest?', ['Tuesday', 'Thursday', 'Saturday', 'Sunday'], 1, '"Thursdays until 9 p.m."'],
          ['How much would a student pay to see the special exhibition?', ['$10', '$15', '$20', '$5'], 1, 'Sinh viên $10 + triển lãm đặc biệt $5 = $15.'],
          ['What is suggested about the guided tours?', ['They are free with admission.', 'They must be booked online.', 'They run only on weekends.', 'They are for children only.'], 0, '"(included in admission)".'],
        ],
      },
      {
        title: 'E-mail',
        text: 'From: Kenji Watanabe\nTo: Sophie Martin\nSubject: Visit next week\n\nDear Sophie,\nI\'m looking forward to visiting your factory on Tuesday. I would like to see the new packaging line you mentioned. My flight arrives at 9:40 a.m., so I should be at your office by 11:00. Could you recommend a hotel near the factory for Tuesday night? I\'m flying back on Wednesday afternoon.\nBest regards,\nKenji',
        questions: [
          ['Why is Kenji visiting?', ['To see a factory', 'To attend a conference', 'To interview for a job', 'To take a vacation'], 0, '"visiting your factory on Tuesday".'],
          ['What does Kenji want to see?', ['A new packaging line', 'A new office', 'A product sample', 'A warehouse'], 0, '"the new packaging line".'],
          ['What does Kenji ask Sophie for?', ['A hotel recommendation', 'A ride from the airport', 'A meeting agenda', 'A product price'], 0, '"Could you recommend a hotel near the factory".'],
        ],
      },
    ],
  },
  {
    id: 5,
    qr: [
      ['Who\'s responsible for updating the client database?', ['That\'s changed since the restructuring.', 'It was updated last night.', 'About 5,000 clients.'], 0, 'Trả lời gián tiếp: đã thay đổi sau tái cơ cấu.'],
      ['Is the meeting with the bank still on for Thursday?', ['As far as I know.', 'I\'ll meet you at the bank.', 'On Thursday, it was raining.'], 0, 'Xác nhận lịch → As far as I know (theo tôi biết là vậy).'],
      ['How did you manage to finish so quickly?', ['Mark helped me with the data.', 'I managed the team.', 'About two hours.'], 0, 'Hỏi cách làm được → có người giúp.'],
      ['Why don\'t you apply for the manager position?', ['I don\'t think I have enough experience.', 'I applied the cream.', 'Because she\'s the manager.'], 0, 'Gợi ý → giải thích lý do không làm.'],
      ['The printer on the third floor is working again.', ['Great, I need to print some forms.', 'It works on the third floor.', 'Print it in color.'], 0, 'Thông báo → phản ứng phù hợp.'],
      ['When are we supposed to receive the samples?', ['They were shipped this morning.', 'Sample the new menu.', 'In the receiving area.'], 0, 'Trả lời gián tiếp: đã gửi sáng nay.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hi, Grace. I\'m putting together the schedule for the product training next month.'],
        ['Woman', 'Great. Will it be in person or online?'],
        ['Man', 'In person, at the head office. But some staff from the regional branches can\'t travel that week.'],
        ['Woman', 'Then why don\'t we record the sessions and share the videos with them afterward?'],
      ],
      questions: [
        ['What is the man working on?', ['A training schedule', 'A product design', 'A travel budget', 'A sales report'], 0, '"the schedule for the product training".'],
        ['What problem does the man mention?', ['Some staff cannot travel.', 'The head office is too small.', 'The trainer is sick.', 'The product is late.'], 0, '"some staff from the regional branches can\'t travel".'],
        ['What does the woman suggest?', ['Recording the sessions', 'Changing the date', 'Canceling the training', 'Hiring a new trainer'], 0, '"record the sessions and share the videos".'],
      ],
    },
    talk: {
      text: 'You\'re listening to Business Today. Local electronics maker Vexon announced yesterday that it will build a new factory just outside the city. The factory is expected to create about 600 jobs when it opens in two years. Vexon said it chose the location because of its good highway connections and the skilled workforce in the area. Construction will begin in March.',
      questions: [
        ['What did Vexon announce?', ['A new factory', 'A new product', 'A merger', 'A new CEO'], 0, '"will build a new factory".'],
        ['How many jobs will be created?', ['About 60', 'About 200', 'About 600', 'About 2,000'], 2, '"about 600 jobs".'],
        ['Why was the location chosen?', ['Good highways and skilled workers', 'Low land prices', 'Government money', 'Close to the airport'], 0, '"good highway connections and the skilled workforce".'],
      ],
    },
    sentences: [
      ['By next March, Ms. Choi ___ at the company for twenty years.', ['will have worked', 'has worked', 'works', 'worked'], 0, 'By + mốc tương lai → tương lai hoàn thành.'],
      ['The CEO\'s speech was ___ received by the employees.', ['warmly', 'warm', 'warmth', 'warmer'], 0, 'Trạng từ bổ nghĩa cho "received".'],
      ['Any changes to the schedule must be approved ___ the project manager.', ['by', 'from', 'with', 'of'], 0, 'Bị động: approved by.'],
      ['The new branch will open ___ the local government grants permission.', ['once', 'during', 'despite', 'whether'], 0, 'once + mệnh đề: ngay khi.'],
      ['Mr. Grant is the person ___ advice I value most.', ['whose', 'who', 'whom', 'which'], 0, 'whose + danh từ.'],
      ['All visitors must present a valid ___ at the entrance.', ['identification', 'identify', 'identified', 'identical'], 0, 'a valid + danh từ.'],
      ['The team succeeded ___ reducing costs by 15 percent.', ['in', 'at', 'on', 'for'], 0, 'succeed in + V-ing.'],
      ['___ you need further assistance, please call our help line.', ['Should', 'Would', 'Had', 'Were'], 0, 'Đảo ngữ điều kiện loại 1: Should you need = If you need.'],
    ],
    completion: {
      title: 'Article',
      text: 'Local Café Goes Green\nThe Daily Grind, a popular café on Elm Street, has stopped using plastic cups and straws. (1) ___, it now offers paper straws and a 10% discount to customers who bring their own cups. Owner Jake Miller said the change was (2) ___ by customer feedback. "Many of our regular customers asked us to reduce waste," he said. (3) ___ The café also plans to (4) ___ its leftover coffee grounds to local gardeners.',
      questions: [
        [null, ['Instead', 'Otherwise', 'Therefore', 'Moreover then'], 0, 'Instead: thay vào đó (thay cho đồ nhựa).'],
        [null, ['inspired', 'inspiring', 'inspiration', 'inspire'], 0, 'was + V3 (bị động): được truyền cảm hứng bởi.'],
        [null, ['So far, the response has been very positive.', 'The café opened in 2010.', 'Coffee prices have risen.', 'Elm Street is downtown.'], 0, 'Câu nối tiếp ý phản hồi của khách hàng.'],
        [null, ['donate', 'donation', 'donated', 'donor'], 0, 'plan to + V nguyên mẫu.'],
      ],
    },
    passages: [
      {
        title: 'Job advertisement',
        text: 'Logistics Coordinator – Full-time\nNorthstar Shipping is seeking an organized coordinator to manage delivery schedules for our East Asia routes.\nResponsibilities: tracking shipments, communicating with drivers and customers, preparing weekly reports.\nRequirements: 2+ years in logistics; strong Excel skills; Korean or Japanese is a plus.\nWe offer: flexible hours, health insurance, and one work-from-home day per week.\nApply by May 20 via our careers page.',
        questions: [
          ['What is one responsibility of the job?', ['Tracking shipments', 'Driving trucks', 'Selling services', 'Hiring staff'], 0, '"tracking shipments".'],
          ['What is NOT required but helpful?', ['Korean or Japanese', 'Excel skills', 'Logistics experience', 'Organization skills'], 0, '"Korean or Japanese is a plus".'],
          ['What benefit is mentioned?', ['One work-from-home day a week', 'A company car', 'Free meals', 'Annual bonus'], 0, '"one work-from-home day per week".'],
        ],
      },
      {
        title: 'Text message chain',
        text: 'Ana (10:02): The projector in the training room isn\'t turning on. The session starts at 10:30.\nPaul (10:04): Did you check the power cable behind the cabinet?\nAna (10:06): Yes, it\'s plugged in.\nPaul (10:07): Then take the portable one from my office. It\'s in the gray bag under my desk.\nAna (10:08): Got it. Thanks!',
        questions: [
          ['What problem does Ana have?', ['A projector won\'t turn on.', 'She is late for training.', 'The room is locked.', 'She lost a cable.'], 0, '"The projector ... isn\'t turning on."'],
          ['At 10:06, what does Ana mean by "Yes, it\'s plugged in"?', ['The cable is not the problem.', 'She fixed the projector.', 'She found Paul\'s office.', 'The session has started.'], 0, 'Đã kiểm tra dây nguồn → không phải do dây.'],
          ['What will Ana probably do next?', ['Get a projector from Paul\'s office', 'Cancel the session', 'Call a technician', 'Buy a new cable'], 0, '"take the portable one from my office".'],
        ],
      },
    ],
  },
  {
    id: 6,
    qr: [
      ['How much should we budget for the trade show?', ['Last year we spent about 20,000 dollars.', 'It\'s in Hall B.', 'They showed the new model.'], 0, 'Trả lời gián tiếp: dựa vào số năm ngoái.'],
      ['Where are the copies of the annual report?', ['They\'re still at the printer\'s.', 'It was a good year.', 'Two hundred copies.'], 0, 'Trả lời: vẫn ở nhà in.'],
      ['Do you want to discuss this now or after lunch?', ['I\'m free now.', 'Yes, I discussed it.', 'I had a sandwich.'], 0, 'Câu hỏi lựa chọn → trả lời gián tiếp (rảnh ngay).'],
      ['The client approved the final design.', ['That\'s a relief.', 'Design it again.', 'Approve it by e-mail.'], 0, 'Tin tốt → phản ứng phù hợp.'],
      ['Why wasn\'t Mr. Han at the meeting?', ['He had a dentist appointment.', 'He met them yesterday.', 'In Meeting Room 3.'], 0, '"Why" → lý do vắng mặt.'],
      ['Could you show the new intern how to use the scanner?', ['Sure, after I finish this e-mail.', 'It\'s a new scanner.', 'She\'s from the university.'], 0, 'Nhờ giúp → đồng ý kèm điều kiện thời gian.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Peter, have you seen the latest numbers for our online store?'],
        ['Man', 'Yes. Visits are up, but fewer people are actually completing their purchases.'],
        ['Woman', 'I wonder if it\'s because of the new shipping fees we added last month.'],
        ['Man', 'Could be. Let\'s try offering free shipping on orders over fifty dollars for a few weeks and see what happens.'],
      ],
      questions: [
        ['What are the speakers discussing?', ['Online sales results', 'A new store location', 'A staff schedule', 'A delivery problem'], 0, '"the latest numbers for our online store".'],
        ['What does the woman think might be the cause?', ['New shipping fees', 'A website error', 'Higher prices', 'Bad reviews'], 0, '"because of the new shipping fees".'],
        ['What does the man propose?', ['Offering free shipping on some orders', 'Removing some products', 'Hiring a web designer', 'Closing the online store'], 0, '"free shipping on orders over fifty dollars".'],
      ],
    },
    talk: {
      text: 'Hello, Ms. Alvarez. This is Tom Becker from Westwood Realty. I\'m calling about the office space on Pine Street that you visited last week. The owner has agreed to lower the rent by five percent if you sign a three-year lease. He also said he can paint the walls before you move in. Please call me back at 555-0172 to discuss the details.',
      questions: [
        ['Why is the speaker calling?', ['To discuss an office rental', 'To sell a house', 'To cancel a visit', 'To ask for payment'], 0, '"calling about the office space".'],
        ['What has the owner agreed to do?', ['Lower the rent', 'Add parking spaces', 'Shorten the lease', 'Install new furniture'], 0, '"lower the rent by five percent".'],
        ['What condition must Ms. Alvarez meet?', ['Sign a three-year lease', 'Pay a deposit today', 'Move in next week', 'Paint the walls herself'], 0, '"if you sign a three-year lease".'],
      ],
    },
    sentences: [
      ['The office ___ while the staff are on holiday.', ['will be repainted', 'repaints', 'is repainting', 'repainted'], 0, 'Bị động tương lai.'],
      ['Customers have complained about the ___ of the delivery service.', ['reliability', 'reliable', 'reliably', 'rely'], 0, 'the + danh từ + of.'],
      ['Ms. Bauer will lead the workshop ___ Mr. Ito is away.', ['while', 'during', 'within', 'throughout'], 0, 'while + mệnh đề.'],
      ['The new policy applies to all employees, ___ of their position.', ['regardless', 'regarding', 'regard', 'regarded'], 0, 'regardless of: bất kể.'],
      ['The proposal was rejected ___ it was too expensive.', ['because', 'because of', 'due to', 'owing'], 0, 'because + mệnh đề.'],
      ['We are pleased to announce the ___ of our new branch in Hanoi.', ['opening', 'open', 'opened', 'opens'], 0, 'the + danh từ (V-ing dùng như danh từ) + of.'],
      ['The machine must be cleaned ___ after each use.', ['thoroughly', 'thorough', 'thoroughness', 'through'], 0, 'Trạng từ bổ nghĩa cho "cleaned".'],
      ['Had we known about the delay, we ___ the meeting.', ['would have postponed', 'will postpone', 'postponed', 'would postpone'], 0, 'Đảo ngữ điều kiện loại 3: would have + V3.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Valued Member,\nWe are writing to let you know about upcoming changes to the Sunrise Fitness membership. (1) ___ July 1, the monthly fee for the standard plan will increase from $40 to $45. This (2) ___ will help us cover the cost of new equipment and longer opening hours. (3) ___ Members who renew for a full year before June 30 will keep the current price. Thank you for your continued (4) ___.\nSunrise Fitness Management',
      questions: [
        [null, ['Effective', 'Effect', 'Effectively', 'Affecting'], 0, 'Effective + ngày: có hiệu lực từ.'],
        [null, ['increase', 'increasing', 'increased', 'increasingly'], 0, 'This + danh từ: increase (sự tăng).'],
        [null, ['We will now be open until midnight on weekdays.', 'Our trainers are very friendly.', 'The gym was built in 2005.', 'Please bring your own towel.'], 0, 'Câu cụ thể hóa "longer opening hours".'],
        [null, ['membership', 'member', 'membering', 'membered'], 0, 'continued + danh từ: membership.'],
      ],
    },
    passages: [
      {
        title: 'Notice',
        text: 'Riverside Apartments – Recycling Changes\nStarting April 1, the city will collect recycling on Tuesdays instead of Fridays. Please place paper and cardboard in the blue bins, and plastic and glass in the green bins. Large boxes must be flattened. Bins should be placed at the curb no earlier than 6 p.m. the night before collection.',
        questions: [
          ['What will change on April 1?', ['The day of recycling collection', 'The color of the bins', 'The cost of collection', 'The building manager'], 0, 'Thu gom vào thứ Ba thay vì thứ Sáu.'],
          ['Where should glass be placed?', ['In the blue bins', 'In the green bins', 'In large boxes', 'At the front office'], 1, '"plastic and glass in the green bins".'],
          ['When is the earliest residents can put bins out?', ['Monday at 6 p.m.', 'Tuesday at 6 a.m.', 'Thursday at 6 p.m.', 'Friday morning'], 0, 'Thu vào thứ Ba → sớm nhất 6 giờ tối thứ Hai.'],
        ],
      },
      {
        title: 'Letter',
        text: 'Dear Mr. Owusu,\nThank you for your application for the position of Senior Accountant. We were impressed by your experience. However, we have decided to offer the position to a candidate whose background more closely matches our current needs. We would like to keep your résumé on file and will contact you if a suitable position becomes available in the next twelve months.\nSincerely,\nHelen Park, HR Manager',
        questions: [
          ['What is the purpose of the letter?', ['To inform an applicant he was not selected', 'To invite an applicant to an interview', 'To offer a job', 'To ask for references'], 0, 'Thông báo đã chọn ứng viên khác.'],
          ['What does the company plan to do with the résumé?', ['Keep it on file', 'Return it', 'Send it to another company', 'Delete it'], 0, '"keep your résumé on file".'],
          ['What is suggested about Mr. Owusu?', ['He may be contacted in the future.', 'He works for the company now.', 'He applied for a manager role.', 'He has no experience.'], 0, '"will contact you if a suitable position becomes available".'],
        ],
      },
    ],
  },
  {
    id: 7,
    qr: [
      ['When is the deadline for the grant application?', ['I\'ll have to check the website.', 'It was granted last year.', 'To the city council.'], 0, 'Trả lời gián tiếp: phải xem trang web.'],
      ['Who\'s been chosen to lead the Tokyo office?', ['They haven\'t announced it yet.', 'It\'s a large office.', 'Since last April.'], 0, 'Trả lời gián tiếp: chưa công bố.'],
      ['Isn\'t the warehouse closed on Sundays?', ['Not during the holiday season.', 'It\'s near the port.', 'Close the door, please.'], 0, 'Câu hỏi phủ định → ngoại lệ.'],
      ['Why are we changing suppliers?', ['The current one keeps missing deadlines.', 'We supply office furniture.', 'Next quarter.'], 0, '"Why" → lý do.'],
      ['I\'ve booked a table for six at Luigi\'s.', ['Didn\'t you say eight people were coming?', 'I like Italian music.', 'It\'s a big table.'], 0, 'Phản hồi bằng câu hỏi kiểm tra lại.'],
      ['Would you prefer a morning or afternoon interview?', ['Either is fine with me.', 'Yes, I would.', 'The interview went well.'], 0, 'Câu hỏi lựa chọn → cái nào cũng được.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hi, Sandra. The marketing agency sent three logo options for our new product line.'],
        ['Woman', 'I saw them. I like the second one, but the colors look too dark on our website.'],
        ['Man', 'I agree. Should we ask them for a brighter version?'],
        ['Woman', 'Yes, and let\'s also ask them to send a version for social media. I\'ll e-mail them this afternoon.'],
      ],
      questions: [
        ['What are the speakers discussing?', ['Logo designs', 'Website prices', 'A product launch date', 'A social media budget'], 0, '"three logo options".'],
        ['What does the woman say about the second option?', ['Its colors are too dark.', 'It is too expensive.', 'It is too similar to another logo.', 'It is too small.'], 0, '"the colors look too dark on our website".'],
        ['What will the woman do this afternoon?', ['E-mail the agency', 'Update the website', 'Meet the designer', 'Approve the logo'], 0, '"I\'ll e-mail them this afternoon."'],
      ],
    },
    talk: {
      text: 'Good evening, and welcome aboard Coastal Railways service 412 to Port Allen. We will be stopping at Fairview, Lakeside, and Milton. A trolley service with snacks and drinks will pass through the train shortly. Please note that Car 3 is a quiet car, so phone calls are not allowed there. We expect to arrive in Port Allen at 9:45 p.m.',
      questions: [
        ['Where is the announcement being made?', ['On a train', 'On a plane', 'On a ship', 'At a bus terminal'], 0, '"welcome aboard Coastal Railways".'],
        ['What is mentioned about Car 3?', ['Phone calls are not allowed.', 'It is for first-class passengers.', 'Food is served there.', 'It is closed.'], 0, '"Car 3 is a quiet car, so phone calls are not allowed".'],
        ['What will happen shortly?', ['A snack trolley will come through.', 'The train will stop at Port Allen.', 'Tickets will be checked.', 'The lights will be turned off.'], 0, '"A trolley service ... will pass through the train shortly."'],
      ],
    },
    sentences: [
      ['The report, ___ was published last week, has received a lot of attention.', ['which', 'that', 'what', 'who'], 0, 'Mệnh đề quan hệ không xác định chỉ vật → which.'],
      ['Employees should keep their passwords ___.', ['confidential', 'confidence', 'confidentially', 'confide'], 0, 'keep + tân ngữ + tính từ.'],
      ['The construction was delayed ___ a shortage of materials.', ['owing to', 'because', 'whereas', 'so that'], 0, 'owing to + danh từ.'],
      ['Mr. Silva, ___ team won the sales award, will speak at the dinner.', ['whose', 'who', 'whom', 'which'], 0, 'whose + danh từ.'],
      ['We regret ___ you that your order has been delayed.', ['to inform', 'informing', 'inform', 'informed'], 0, 'regret to V: lấy làm tiếc phải (thông báo).'],
      ['The manual is ___ available in English and Spanish.', ['currently', 'current', 'currency', 'currents'], 0, 'Trạng từ bổ nghĩa cho tính từ "available".'],
      ['The board will vote on the proposal ___ its next meeting.', ['at', 'in', 'on', 'by'], 0, 'at the meeting.'],
      ['If the shipment had arrived on time, we ___ the deadline.', ['would have met', 'would meet', 'will meet', 'met'], 0, 'Điều kiện loại 3.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Hi everyone,\nAs many of you know, our team has (1) ___ the Customer Excellence Award for the second year in a row. (2) ___ To celebrate, we will have a team lunch at Garden Bistro on Friday at 12:30. The company will cover the cost, so please let me know about any dietary (3) ___ by Wednesday. Thank you all for your (4) ___ work.\nBest,\nLinda',
      questions: [
        [null, ['won', 'win', 'winning', 'winner'], 0, 'has + V3: has won.'],
        [null, ['This is a result of everyone\'s hard work.', 'Garden Bistro opened last year.', 'The award is made of glass.', 'Customers sometimes complain.'], 0, 'Câu nối ý: thành quả nhờ mọi người.'],
        [null, ['restrictions', 'restrict', 'restricted', 'restrictive'], 0, 'dietary restrictions: kiêng khem ăn uống (danh từ).'],
        [null, ['dedicated', 'dedication', 'dedicate', 'dedicatedly'], 0, 'Tính từ trước danh từ "work".'],
      ],
    },
    passages: [
      {
        title: 'Advertisement',
        text: 'ClearView Window Cleaning – Commercial Services\nWe clean windows for offices, shops, and hotels of all sizes.\n• Fully insured, trained staff\n• Early-morning and weekend service available at no extra charge\n• 15% off your first service if you book a 12-month contract\nRequest a free quote at www.clearview-clean.com.',
        questions: [
          ['Who is the advertisement for?', ['Businesses', 'Home owners', 'Window makers', 'Students'], 0, 'Commercial services cho văn phòng, cửa hàng, khách sạn.'],
          ['What is offered at no extra charge?', ['Weekend service', 'A first cleaning', 'New windows', 'Insurance'], 0, '"Early-morning and weekend service available at no extra charge".'],
          ['How can a customer get a discount?', ['By booking a 12-month contract', 'By booking online', 'By paying in cash', 'By referring a friend'], 0, '"15% off ... if you book a 12-month contract".'],
        ],
      },
      {
        title: 'Memo',
        text: 'To: All Staff\nFrom: Human Resources\nRe: Annual health check\nThis year\'s free health checks will be held in Conference Room A from September 10 to 12. Each check takes about 20 minutes. Please sign up for a time slot using the online calendar by September 5. Employees who cannot attend on these dates may visit City Clinic before the end of September and submit the receipt for reimbursement.',
        questions: [
          ['What is the memo about?', ['Health checks', 'A new clinic', 'A training session', 'Insurance changes'], 0, '"annual health check".'],
          ['How should employees sign up?', ['Using the online calendar', 'By calling HR', 'At Conference Room A', 'At City Clinic'], 0, '"sign up for a time slot using the online calendar".'],
          ['What can employees who miss the dates do?', ['Visit a clinic and be repaid', 'Skip the check this year', 'Attend in October', 'Ask HR for a home visit'], 0, 'Đi City Clinic rồi nộp hóa đơn để được hoàn tiền.'],
        ],
      },
    ],
  },
  {
    id: 8,
    qr: [
      ['How many units did we sell in the first quarter?', ['The figures will be out on Monday.', 'Units 3 and 4.', 'A quarter past two.'], 0, 'Trả lời gián tiếp: số liệu thứ Hai mới có.'],
      ['Where\'s the nearest place to get a quick lunch?', ['There\'s a food truck across the street.', 'At about noon.', 'I had a quick look.'], 0, '"Where" → địa điểm.'],
      ['Has the new software been installed on all computers?', ['Only in the sales department so far.', 'It\'s a software company.', 'All the new computers.'], 0, 'Trả lời: mới cài ở phòng sales.'],
      ['You\'ll be at the client dinner tonight, won\'t you?', ['I\'m afraid something came up.', 'It\'s at seven.', 'Dinner was delicious.'], 0, 'Câu hỏi đuôi → trả lời gián tiếp: có việc đột xuất.'],
      ['Why is the conference room locked?', ['The board is meeting in there.', 'Yes, it\'s a large room.', 'Conference Room B.'], 0, '"Why" → lý do.'],
      ['Let\'s ask the IT department to upgrade our laptops.', ['They said there\'s no budget this year.', 'I upgraded to business class.', 'It\'s a new laptop.'], 0, 'Đáp lại đề xuất bằng thông tin hạn chế.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hi, this is Mei from Orchid Events. I\'m calling about the conference you\'re planning for October.'],
        ['Man', 'Thanks for calling back. We need a room for about 150 people and a smaller room for workshops.'],
        ['Woman', 'Our main hall can hold 200, and we have three smaller rooms. Would you like to come and see them?'],
        ['Man', 'Yes. I\'m free on Thursday afternoon. Could I visit around two?'],
      ],
      questions: [
        ['Who most likely is the woman?', ['An event venue staff member', 'A conference speaker', 'A hotel guest', 'A travel agent'], 0, 'Giới thiệu hội trường và phòng nhỏ → nhân viên địa điểm tổ chức sự kiện.'],
        ['How many people will attend the conference?', ['About 50', 'About 100', 'About 150', 'About 200'], 2, '"a room for about 150 people".'],
        ['What does the man want to do on Thursday?', ['Visit the venue', 'Sign a contract', 'Hold a workshop', 'Pay a deposit'], 0, '"Could I visit around two?"'],
      ],
    },
    talk: {
      text: 'Hi, Mr. Russo. This is Karen from Bright Smile Dental. I\'m calling to remind you of your appointment tomorrow at 10:30 with Dr. Hughes. Please arrive ten minutes early to update your insurance information. If you need to reschedule, please call us at least 24 hours in advance, or a cancellation fee of twenty dollars may apply.',
      questions: [
        ['What is the purpose of the call?', ['To remind a patient of an appointment', 'To offer a discount', 'To cancel an appointment', 'To ask for payment'], 0, '"to remind you of your appointment".'],
        ['Why should Mr. Russo arrive early?', ['To update insurance information', 'To meet a new dentist', 'To pay a fee', 'To fill out a survey'], 0, '"to update your insurance information".'],
        ['What might happen if he cancels late?', ['He may be charged a fee.', 'He will lose his insurance.', 'He cannot book again.', 'He must see another dentist.'], 0, '"a cancellation fee of twenty dollars may apply".'],
      ],
    },
    sentences: [
      ['The new safety rules ___ into effect next month.', ['will come', 'came', 'have come', 'coming'], 0, '"next month" → tương lai.'],
      ['Ms. Romero is responsible ___ training new staff.', ['for', 'to', 'of', 'with'], 0, 'be responsible for + V-ing.'],
      ['The conference attracted more participants than ___ expected.', ['originally', 'original', 'origin', 'originate'], 0, 'Trạng từ bổ nghĩa cho "expected".'],
      ['Not only did the team finish early, ___ they also stayed under budget.', ['but', 'and', 'so', 'or'], 0, 'Not only ... but (also) ...'],
      ['The company is looking for a candidate ___ can speak three languages.', ['who', 'which', 'whose', 'whom'], 0, 'Mệnh đề quan hệ chỉ người làm chủ ngữ.'],
      ['All laptops must be returned to the IT department ___ the end of the contract.', ['upon', 'into', 'onto', 'besides'], 0, 'upon the end of: vào lúc kết thúc.'],
      ['The new product has been ___ popular with young customers.', ['extremely', 'extreme', 'extremity', 'extremes'], 0, 'Trạng từ bổ nghĩa cho tính từ "popular".'],
      ['The director insisted that the report ___ rewritten.', ['be', 'is', 'was', 'being'], 0, 'Thể giả định sau insist that: be + V3.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Westbrook Public Library – Digital Services\nLibrary members can now borrow e-books and audiobooks (1) ___ our new mobile app. To get started, download the app and log in with your library card number. (2) ___ Each member may borrow up to five titles at a time. Titles are (3) ___ returned after 21 days, so there are no late fees. For help, visit the information desk or call 555-0144 during (4) ___ hours.',
      questions: [
        [null, ['through', 'between', 'among', 'above'], 0, 'through our app: thông qua ứng dụng.'],
        [null, ['Your PIN is the last four digits of your phone number.', 'The library was built in 1952.', 'Printed books are still popular.', 'Children\'s books are on the second floor.'], 0, 'Câu nối tiếp hướng dẫn đăng nhập.'],
        [null, ['automatically', 'automatic', 'automation', 'automate'], 0, 'Trạng từ bổ nghĩa cho "returned".'],
        [null, ['business', 'busy', 'businesslike', 'busily'], 0, 'business hours: giờ làm việc.'],
      ],
    },
    passages: [
      {
        title: 'E-mail',
        text: 'From: Daniel Lee\nTo: Procurement Team\nSubject: Paper supplier\n\nHello,\nOur current paper supplier has informed us that prices will rise by 12% from January. I have received quotes from two other suppliers. EcoPaper offers recycled paper at 5% below our current price but needs ten days for delivery. Swift Office matches our current price and delivers in two days. Please review the attached quotes before Thursday\'s meeting.\nDaniel',
        questions: [
          ['Why did Daniel write the e-mail?', ['The current supplier is raising prices.', 'A delivery was late.', 'The team needs more paper.', 'A supplier went out of business.'], 0, '"prices will rise by 12% from January".'],
          ['What is an advantage of EcoPaper?', ['Lower price', 'Faster delivery', 'Larger orders', 'Free samples'], 0, '"5% below our current price".'],
          ['What is suggested about Swift Office?', ['It delivers more quickly than EcoPaper.', 'It sells only recycled paper.', 'It is the current supplier.', 'It is more expensive than EcoPaper by 12%.'], 0, 'Giao trong 2 ngày so với 10 ngày.'],
        ],
      },
      {
        title: 'Article',
        text: 'City Opens New Business Center\nThe Riverside Business Center, which opened last week, offers low-cost office space and free advice for people starting new companies. The center was paid for by the city and two local banks. Its first 20 offices were rented within three days. Director Paula Kim says the center will also hold monthly workshops on topics such as marketing and tax rules.',
        questions: [
          ['Who is the center mainly for?', ['People starting new companies', 'Bank employees', 'City officials', 'Retired workers'], 0, '"for people starting new companies".'],
          ['Who paid for the center?', ['The city and two banks', 'A single company', 'Its members', 'A university'], 0, '"paid for by the city and two local banks".'],
          ['What is suggested about the center?', ['There is strong demand for it.', 'It is losing money.', 'It is closed on weekends.', 'It only offers tax advice.'], 0, '20 văn phòng đầu được thuê hết trong 3 ngày.'],
        ],
      },
    ],
  },
  {
    id: 9,
    qr: [
      ['Which hotel are the guest speakers staying at?', ['The one next to the convention center.', 'For three nights.', 'They spoke very well.'], 0, '"Which" → khách sạn cụ thể.'],
      ['Why haven\'t we received the invoice yet?', ['The supplier changed its billing system.', 'We received a lot of mail.', 'Within thirty days.'], 0, '"Why" → lý do.'],
      ['Do you know if Ms. Cho is coming to the workshop?', ['She mentioned she might be late.', 'It\'s a writing workshop.', 'I know her well.'], 0, 'Trả lời gián tiếp: có thể đến muộn.'],
      ['Can we afford to hire two more engineers?', ['Only if we cut the marketing budget.', 'They\'re very good engineers.', 'Higher than last year.'], 0, 'Trả lời có điều kiện.'],
      ['The keynote speech has been moved to Hall C.', ['Thanks for letting me know.', 'It was a long speech.', 'I moved last year.'], 0, 'Thông báo → cảm ơn.'],
      ['How do I reserve a company car?', ['Fill out the form on the intranet.', 'It\'s a black sedan.', 'For the client visit.'], 0, '"How" → cách làm.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Ms. Ford, I\'ve finished reviewing the applications for the accounting assistant position.'],
        ['Woman', 'Great. How many candidates should we interview?'],
        ['Man', 'I think four of them have the right experience. Two of them also speak Mandarin, which would help with our Shanghai clients.'],
        ['Woman', 'Good. Please schedule interviews with all four next week, and put the Mandarin speakers first.'],
      ],
      questions: [
        ['What has the man finished doing?', ['Reviewing applications', 'Interviewing candidates', 'Writing a job ad', 'Visiting Shanghai'], 0, '"finished reviewing the applications".'],
        ['Why are two candidates of special interest?', ['They speak Mandarin.', 'They live in Shanghai.', 'They have management experience.', 'They asked for less pay.'], 0, '"also speak Mandarin, which would help".'],
        ['What does the woman ask the man to do?', ['Schedule interviews', 'Call the Shanghai clients', 'Hire one candidate', 'Post another job ad'], 0, '"schedule interviews with all four next week".'],
      ],
    },
    talk: {
      text: 'Welcome to the Maple Valley Winery tour. Over the next hour, we\'ll walk through the vineyard, visit our cellar, and finish with a tasting of four of our wines. Please stay on the marked path, as the ground can be slippery after rain. Photos are welcome everywhere except in the cellar. Our gift shop offers a ten percent discount to tour guests today.',
      questions: [
        ['How will the tour end?', ['With a wine tasting', 'With a lunch', 'With a film', 'At the gift shop'], 0, '"finish with a tasting of four of our wines".'],
        ['Where are photos not allowed?', ['In the cellar', 'In the vineyard', 'In the gift shop', 'On the path'], 0, '"except in the cellar".'],
        ['What is offered to tour guests today?', ['A discount at the gift shop', 'A free bottle of wine', 'A free lunch', 'A second tour'], 0, '"a ten percent discount to tour guests".'],
      ],
    },
    sentences: [
      ['The new shopping mall ___ next spring if everything goes as planned.', ['will be completed', 'completes', 'has completed', 'completed'], 0, 'Bị động tương lai.'],
      ['Ms. Hill was promoted ___ her excellent performance.', ['because of', 'because', 'since then', 'so'], 0, 'because of + danh từ.'],
      ['Please note that prices are subject to ___ without notice.', ['change', 'changed', 'changing', 'changeable'], 0, 'be subject to + danh từ.'],
      ['The team worked ___ to meet the deadline.', ['tirelessly', 'tireless', 'tired', 'tiring'], 0, 'Trạng từ bổ nghĩa cho "worked".'],
      ['Visitors are asked to sign in ___ entering the laboratory.', ['before', 'until', 'unless', 'whereas'], 0, 'before + V-ing.'],
      ['This is the most ___ plan we have received so far.', ['detailed', 'detail', 'detailing', 'details'], 0, 'most + tính từ: detailed.'],
      ['The CEO, along with two directors, ___ visiting the factory today.', ['is', 'are', 'were', 'be'], 0, 'Chủ ngữ chính "The CEO" (số ít); "along with" không đổi số.'],
      ['Seldom ___ such strong sales in the first month of a launch.', ['have we seen', 'we have seen', 'we saw', 'saw we'], 0, 'Đảo ngữ sau "Seldom".'],
    ],
    completion: {
      title: 'Letter',
      text: 'Dear Ms. Clarke,\nThank you for choosing Oakridge Bank for your new business account. Your account has been (1) ___ opened. (2) ___ Your debit card will be sent to your business address within seven working days. To access online banking, please visit our website and follow the (3) ___. If you have any questions, your personal account manager, Tom Reyes, will be happy to (4) ___ you.\nSincerely,\nCustomer Services',
      questions: [
        [null, ['successfully', 'successful', 'success', 'succeed'], 0, 'Trạng từ bổ nghĩa cho "opened".'],
        [null, ['Your account number is shown at the top of this letter.', 'Our bank was founded in 1920.', 'Interest rates may rise next year.', 'Many businesses are in the city.'], 0, 'Thông tin tiếp theo về tài khoản.'],
        [null, ['instructions', 'instructed', 'instructive', 'instructing'], 0, 'the + danh từ.'],
        [null, ['assist', 'assistance', 'assistant', 'assisted'], 0, 'be happy to + V nguyên mẫu.'],
      ],
    },
    passages: [
      {
        title: 'Schedule',
        text: 'Global Marketing Summit – Day 2 (Friday)\n9:00 Keynote: "Customers in the Digital Age" – Dr. Amara Singh (Main Hall)\n10:30 Panel: Social Media Trends (Room 2)\n12:00 Networking lunch (Terrace)\n1:30 Workshop: Writing Better Ads (Room 4) – limited to 30 people, sign-up required\n3:30 Closing remarks (Main Hall)',
        questions: [
          ['Where will lunch take place?', ['Main Hall', 'Room 2', 'The Terrace', 'Room 4'], 2, '"Networking lunch (Terrace)".'],
          ['What is true about the workshop?', ['Participants must sign up.', 'It is held in the Main Hall.', 'It starts in the morning.', 'It is led by Dr. Singh.'], 0, '"limited to 30 people, sign-up required".'],
          ['What is Dr. Singh going to do?', ['Give a keynote speech', 'Lead a workshop', 'Host lunch', 'Close the event'], 0, '"Keynote ... – Dr. Amara Singh".'],
        ],
      },
      {
        title: 'Online chat',
        text: 'Customer (3:14): Hi, I ordered a coffee machine last week, but it arrived with a cracked water tank.\nAgent (3:15): I\'m very sorry. Could you send a photo of the damage?\nCustomer (3:17): Sure, I just uploaded it.\nAgent (3:19): Thank you. We\'ll send a new water tank by express delivery. You don\'t need to return the broken one.\nCustomer (3:20): That\'s great. Thanks for your help.',
        questions: [
          ['What problem does the customer report?', ['A damaged part', 'A late delivery', 'A wrong color', 'A missing manual'], 0, '"arrived with a cracked water tank".'],
          ['What does the agent ask for?', ['A photo', 'An order number', 'A receipt', 'A phone number'], 0, '"Could you send a photo of the damage?"'],
          ['What will the company do?', ['Send a replacement part', 'Give a full refund', 'Send a new machine', 'Repair the tank'], 0, '"We\'ll send a new water tank".'],
        ],
      },
    ],
  },
  {
    id: 10,
    qr: [
      ['When will the renovations on the second floor be finished?', ['The contractor says by the end of the month.', 'They renovated the lobby.', 'On the second floor.'], 0, '"When" → thời hạn.'],
      ['Who should I contact about my paycheck?', ['Someone in Payroll can help.', 'It was paid yesterday.', 'Check the contract.'], 0, '"Who" → bộ phận phụ trách.'],
      ['Aren\'t you going to the training session?', ['I already attended it last month.', 'The train leaves at six.', 'It\'s a two-hour session.'], 0, 'Câu hỏi phủ định → lý do không đi.'],
      ['Why is the café so busy today?', ['There\'s a special offer on sandwiches.', 'It opens at eight.', 'Yes, very busy.'], 0, '"Why" → lý do.'],
      ['Do you think the client will accept our offer?', ['It\'s hard to say.', 'We offered them coffee.', 'I accepted it yesterday.'], 0, 'Trả lời gián tiếp: khó nói.'],
      ['I\'d like to return this jacket.', ['Do you have the receipt?', 'It\'s a nice jacket.', 'It returned yesterday.'], 0, 'Yêu cầu trả hàng → hỏi hóa đơn.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Chris, I just got an e-mail from the Brazilian distributor. They want to double their order next quarter.'],
        ['Man', 'That\'s great news, but can our factory produce that many units?'],
        ['Woman', 'Not with the current schedule. We may need to add a night shift.'],
        ['Man', 'Let\'s talk to the production manager before we confirm anything with them.'],
      ],
      questions: [
        ['What does the distributor want to do?', ['Increase its order', 'Cancel its order', 'Lower its prices', 'Visit the factory'], 0, '"double their order".'],
        ['What concern does the man have?', ['Whether the factory can make enough units', 'Whether the price is too low', 'Whether shipping is possible', 'Whether the distributor will pay'], 0, '"can our factory produce that many units?"'],
        ['What will the speakers probably do next?', ['Talk to the production manager', 'Confirm the order', 'Hire new staff immediately', 'Travel to Brazil'], 0, '"Let\'s talk to the production manager".'],
      ],
    },
    talk: {
      text: 'Good morning, everyone. I\'m happy to announce that our company has been chosen as one of the top ten places to work in the region by Business Weekly magazine. The ranking was based on an anonymous survey of our employees, so thank you to everyone who took part. To celebrate, we will close the office two hours early on Friday.',
      questions: [
        ['What is being announced?', ['The company received a ranking.', 'A new office will open.', 'A magazine is hiring.', 'A survey has started.'], 0, '"chosen as one of the top ten places to work".'],
        ['What was the ranking based on?', ['An employee survey', 'Company profits', 'Customer reviews', 'Magazine readers\' votes'], 0, '"based on an anonymous survey of our employees".'],
        ['How will the company celebrate?', ['By closing early on Friday', 'With a party on Saturday', 'By giving bonuses', 'With a team trip'], 0, '"close the office two hours early on Friday".'],
      ],
    },
    sentences: [
      ['The vacancy ___ on the company website since Monday.', ['has been posted', 'posted', 'is posting', 'was posting'], 0, 'since + mốc → hiện tại hoàn thành (bị động).'],
      ['Ms. Kaur speaks ___ about the importance of teamwork.', ['passionately', 'passionate', 'passion', 'passions'], 0, 'Trạng từ bổ nghĩa cho "speaks".'],
      ['The project was a success ___ the limited budget.', ['in spite of', 'although', 'even though', 'because'], 0, 'in spite of + danh từ.'],
      ['The candidate ___ we interviewed yesterday has accepted the offer.', ['whom', 'whose', 'which', 'what'], 0, 'Tân ngữ chỉ người → whom.'],
      ['Free parking is available to guests ___ the duration of their stay.', ['for', 'by', 'since', 'with'], 0, 'for the duration of: trong suốt thời gian.'],
      ['The company aims to ___ its carbon emissions by 30 percent.', ['reduce', 'reduction', 'reducing', 'reduced'], 0, 'aim to + V nguyên mẫu.'],
      ['The workshop will be useful for ___ who want to improve their writing.', ['those', 'these', 'them', 'they'], 0, 'those who: những ai.'],
      ['Were the price lower, more customers ___ the product.', ['would buy', 'will buy', 'bought', 'buy'], 0, 'Đảo ngữ điều kiện loại 2 → would + V.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Mr. Sato,\nI am writing to confirm your participation as a speaker at the Asia Tech Forum on November 14. Your presentation is scheduled for 2:00 p.m. in Hall B and will last 30 minutes, (1) ___ a 10-minute question session. (2) ___ Please send us your slides by November 7 so that our technical team can test them. Your hotel room has been (3) ___ for the nights of November 13 and 14. We look forward to your (4) ___ presentation.\nBest regards,\nEvent Team',
      questions: [
        [null, ['followed by', 'following to', 'follows', 'to follow'], 0, 'followed by: tiếp theo là.'],
        [null, ['A projector and microphone will be provided.', 'The forum began in 2015.', 'Hall B has a café.', 'Tickets are sold out.'], 0, 'Câu bổ sung thông tin thiết bị cho bài thuyết trình.'],
        [null, ['reserved', 'reserve', 'reservation', 'reserving'], 0, 'has been + V3 (bị động).'],
        [null, ['insightful', 'insight', 'insightfully', 'insights'], 0, 'Tính từ trước danh từ "presentation".'],
      ],
    },
    passages: [
      {
        title: 'Notice',
        text: 'Notice to All Customers\nOur customer service phone line will be unavailable on Saturday, May 18, from 8 a.m. to 2 p.m. while we move to a new phone system. During this time, you can still contact us by e-mail or through the live chat on our website. Orders placed online will be processed as usual. We apologize for any inconvenience.',
        questions: [
          ['Why will the phone line be unavailable?', ['A new phone system is being installed.', 'The staff are on holiday.', 'The office is moving.', 'There is a power cut.'], 0, '"while we move to a new phone system".'],
          ['How can customers contact the company during that time?', ['By e-mail or live chat', 'By visiting the office', 'By fax', 'By mail only'], 0, '"by e-mail or through the live chat".'],
          ['What is stated about online orders?', ['They will be processed as usual.', 'They will be delayed.', 'They cannot be placed.', 'They will be free.'], 0, '"will be processed as usual".'],
        ],
      },
      {
        title: 'E-mail',
        text: 'Hi Jordan,\nThanks for sending the draft of the annual report. Overall, it looks excellent. I have two small suggestions: first, could you add a chart comparing this year\'s sales with last year\'s? Second, the section on new markets is a bit long – maybe cut it to one page. The final version should go to the printer by March 3.\nRegards,\nNadia',
        questions: [
          ['What does Nadia think of the draft?', ['It is very good overall.', 'It needs to be rewritten.', 'It is too short.', 'It has many errors.'], 0, '"Overall, it looks excellent."'],
          ['What does Nadia ask Jordan to add?', ['A chart comparing sales', 'A new section', 'A cover photo', 'A list of clients'], 0, '"add a chart comparing this year\'s sales with last year\'s".'],
          ['What does Nadia suggest about the new markets section?', ['It should be shortened.', 'It should be moved.', 'It should include more data.', 'It should be removed.'], 0, '"cut it to one page".'],
        ],
      },
    ],
  },
]

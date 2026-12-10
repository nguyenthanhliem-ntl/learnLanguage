// TOEIC practice tests, band 750–850 (Advanced): participle clauses, subjunctive / conditionals, collocations,
// inference and implied meaning, longer business texts. Format: see ./index.js
export default [
  {
    id: 1,
    qr: [
      ['Haven\'t the quarterly figures been released yet?', ['The finance team is double-checking them.', 'They were released from the hospital.', 'Every quarter, as usual.'], 0, 'Trả lời gián tiếp: đang kiểm tra lại nên chưa công bố.'],
      ['Who\'s going to cover for Hiro while he\'s on leave?', ['We\'re splitting his tasks among the team.', 'The cover page is ready.', 'He\'s leaving at five.'], 0, 'Không nêu tên một người: chia việc cho cả nhóm.'],
      ['Why don\'t we outsource the website redesign?', ['We tried that last year and it went over budget.', 'Because the website is down.', 'The design is outside.'], 0, 'Phản đối gợi ý bằng kinh nghiệm trước.'],
      ['Is the keynote speech being recorded?', ['I\'ll check with the event organizers.', 'It was a key point.', 'Yes, I spoke to him.'], 0, 'Không chắc → sẽ hỏi ban tổ chức.'],
      ['The board seems reluctant to approve the merger.', ['They\'re probably concerned about the debt.', 'The board is made of wood.', 'It merged last year.'], 0, 'Đáp lại nhận định bằng lý do khả dĩ.'],
      ['Which supplier offered the most competitive quote?', ['They were all within a few dollars of each other.', 'I quoted the article.', 'Next Wednesday at the latest.'], 0, 'Trả lời gián tiếp: các báo giá gần như ngang nhau.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Raj, I\'ve looked at the proposal from Hartwell Logistics. Their rates are lower than our current carrier\'s, but they can\'t guarantee delivery on weekends.'],
        ['Man', 'That could be a problem. A third of our online orders come in on Friday evenings.'],
        ['Woman', 'Exactly. Unless they can offer weekend service, I don\'t think the savings are worth it.'],
        ['Man', 'Let me set up a call with their account manager. If they agree to add Saturday deliveries, we can sign a trial contract for three months.'],
      ],
      questions: [
        ['What are the speakers mainly discussing?', ['Changing a delivery company', 'Hiring weekend staff', 'Lowering product prices', 'Opening a warehouse'], 0, 'Đánh giá đề xuất của một công ty vận chuyển mới.'],
        ['Why is the woman hesitant?', ['The rates are too high.', 'Weekend deliveries are not guaranteed.', 'The company is too small.', 'The contract is too long.'], 1, '"they can\'t guarantee delivery on weekends".'],
        ['What does the man imply about Friday evenings?', ['The office is closed then.', 'Many orders are placed then.', 'Deliveries are cheaper then.', 'Staff often work late then.'], 1, '"A third of our online orders come in on Friday evenings".'],
      ],
    },
    talk: {
      text: 'Good afternoon, and thank you for joining this webinar on reducing energy costs in office buildings. Before we begin, I\'d like to point out that the slides will be e-mailed to all registered participants tomorrow, so there\'s no need to take detailed notes. Today\'s session covers three areas: lighting, heating, and staff habits. Interestingly, many of the companies we\'ve worked with saved more money by changing staff habits than by buying new equipment. We\'ll take questions at the end, so please type them into the chat box as we go.',
      questions: [
        ['Why does the speaker say there is no need to take notes?', ['The session is very short.', 'The slides will be sent later.', 'A recording will be posted.', 'Handouts are on the tables.'], 1, '"the slides will be e-mailed ... tomorrow".'],
        ['What does the speaker find interesting?', ['Equipment prices have fallen.', 'Changing habits saved more than new equipment.', 'Heating costs more than lighting.', 'Few companies try to save energy.'], 1, '"saved more money by changing staff habits than by buying new equipment".'],
        ['What are listeners asked to do?', ['Introduce themselves', 'Submit questions in writing during the session', 'Turn off their cameras', 'Complete a survey'], 1, '"type them into the chat box as we go".'],
      ],
    },
    sentences: [
      ['___ by the results of the survey, the management decided to revise its strategy.', ['Surprising', 'Surprised', 'To surprise', 'Surprise'], 1, 'Phân từ bị động rút gọn: (Being) surprised by...'],
      ['It is essential that every employee ___ the safety guidelines.', ['follows', 'follow', 'followed', 'following'], 1, 'Giả định: It is essential that S + V nguyên mẫu.'],
      ['Had we known about the delay, we ___ the shipment earlier.', ['would arrange', 'would have arranged', 'had arranged', 'will arrange'], 1, 'Đảo ngữ điều kiện loại 3: Had we known..., we would have + V3.'],
      ['The company\'s profits rose ___ the successful launch of its new app.', ['owing to', 'in order to', 'so that', 'even if'], 0, 'owing to + danh từ: nhờ vào.'],
      ['The CEO\'s speech was ___ received by investors.', ['favorable', 'favorably', 'favor', 'favorite'], 1, 'Bổ nghĩa cho động từ bị động → trạng từ.'],
      ['Only after the contract was signed ___ the full price.', ['we learned', 'did we learn', 'we did learn', 'learned we'], 1, 'Only after ... + đảo ngữ trợ động từ: did we learn.'],
      ['The new branch will be fully ___ by the end of the year.', ['operate', 'operational', 'operation', 'operationally'], 1, 'be + tính từ: operational (đi vào hoạt động).'],
      ['Participants are asked to refrain ___ using their phones during the seminar.', ['to', 'from', 'of', 'with'], 1, 'refrain from + V-ing: kiềm chế không.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Ms. Alvarez,\nI am writing to follow up on our conversation at the trade fair last week. As (1) ___, I have attached our latest catalog and a price list for bulk orders. (2) ___ Orders of more than 500 units qualify for an additional 8% discount, and delivery within Europe is free of charge. Should you have any questions, please do not (3) ___ to contact me. I look forward to the possibility of (4) ___ with your company.\nKind regards,\nJonas Weber, Sales Director',
      questions: [
        [null, ['promised', 'promising', 'promise', 'promises'], 0, 'Cụm cố định: As promised (như đã hứa).'],
        [null, ['You will notice that our prices have not changed since last year.', 'Our factory was built in 1985.', 'The trade fair had over 200 exhibitors.', 'I will be on vacation next month.'], 0, 'Câu nối tự nhiên giữa bảng giá và ưu đãi giảm giá.'],
        [null, ['hesitate', 'hesitation', 'hesitant', 'hesitating'], 0, 'Cụm cố định: do not hesitate to contact.'],
        [null, ['work', 'working', 'worked', 'to work'], 1, 'the possibility of + V-ing.'],
      ],
    },
    passages: [
      {
        title: 'Article',
        text: 'Small Firms Turn to Shared Offices\nA growing number of small businesses in Melbourne are giving up traditional leases in favor of shared office spaces, according to a report released by the City Business Council. The report found that membership in co-working centers rose by 35% over the past two years. Owners cited lower costs and flexible contracts as the main reasons. However, the report also noted that some companies return to private offices once they grow beyond 15 employees, mainly because of concerns about privacy and storage space.',
        questions: [
          ['What is the article mainly about?', ['The rising cost of office rent', 'A trend toward shared offices', 'The growth of a single company', 'New city tax rules'], 1, 'Doanh nghiệp nhỏ chuyển sang văn phòng chia sẻ.'],
          ['According to the report, why do owners choose shared offices?', ['Better locations', 'Lower costs and flexibility', 'Free equipment', 'Government support'], 1, '"lower costs and flexible contracts".'],
          ['What can be inferred about larger companies?', ['They prefer co-working centers.', 'They may need more privacy and storage.', 'They usually pay less rent.', 'They rarely move offices.'], 1, 'Công ty quá 15 người quay lại văn phòng riêng vì riêng tư và kho chứa.'],
        ],
      },
      {
        title: 'Letter',
        text: 'Dear Mr. Okoye,\nThank you for your application for the position of regional sales manager. The selection committee was impressed by your experience in the healthcare sector. Unfortunately, the position has been filled by an internal candidate. Nevertheless, we would like to keep your details on file, as we expect to open a similar role in our Nairobi office early next year. If you would prefer us not to keep your information, please reply to this letter within 30 days.\nYours sincerely,\nHelen Marsh, Head of Recruitment',
        questions: [
          ['What is the purpose of the letter?', ['To offer Mr. Okoye a job', 'To inform him that he was not selected', 'To invite him to an interview', 'To ask for references'], 1, '"the position has been filled by an internal candidate".'],
          ['What does the company plan to do?', ['Move its head office', 'Open a similar position next year', 'Close its Nairobi office', 'Hire more healthcare staff now'], 1, '"we expect to open a similar role ... early next year".'],
          ['What should Mr. Okoye do if he does not want his data kept?', ['Call Ms. Marsh', 'Reply within 30 days', 'Visit the Nairobi office', 'Apply online again'], 1, '"please reply to this letter within 30 days".'],
        ],
      },
    ],
  },
  {
    id: 2,
    qr: [
      ['Didn\'t the client ask for the revised contract by noon?', ['I sent it to her an hour ago.', 'Yes, it\'s a noon flight.', 'The contract is ten pages.'], 0, 'Câu hỏi phủ định → đã gửi rồi.'],
      ['How come the parking garage is closed?', ['They\'re repainting the floor markings.', 'Because I came late.', 'It\'s on the third level.'], 0, '"How come" = Why → lý do.'],
      ['Shall I book the conference room for Thursday or Friday?', ['Whichever day the director is free.', 'Yes, please book it.', 'There are twenty chairs.'], 0, 'Câu hỏi lựa chọn → tùy ngày giám đốc rảnh.'],
      ['What did you think of the new intern\'s report?', ['It needed less editing than I expected.', 'She started on Monday.', 'I report to Ms. Lin.'], 0, 'Hỏi nhận xét → nhận xét gián tiếp (khá tốt).'],
      ['We\'re running short of brochures for the exhibition.', ['I can have more printed by tomorrow.', 'The exhibition was short.', 'They\'re very colorful.'], 0, 'Vấn đề → giải pháp.'],
      ['Has anyone volunteered to organize the year-end party?', ['Not so far, unfortunately.', 'At a hotel downtown.', 'It ended at midnight.'], 0, 'Chưa ai cả.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Olivia, the feedback from the focus group on our new packaging came in this morning.'],
        ['Woman', 'And? Did they like the recycled cardboard design?'],
        ['Man', 'Most did, but several people said the product name was hard to read from a distance. On store shelves, that could hurt sales.'],
        ['Woman', 'Then let\'s ask the design agency for a version with a larger font before we go into production. We still have three weeks before the print deadline.'],
      ],
      questions: [
        ['What did the focus group review?', ['A television ad', 'New packaging', 'A store layout', 'A website'], 1, '"feedback ... on our new packaging".'],
        ['What concern was raised?', ['The cardboard is too expensive.', 'The name is difficult to read from far away.', 'The colors are too dark.', 'The box is too heavy.'], 1, '"the product name was hard to read from a distance".'],
        ['What does the woman suggest?', ['Canceling production', 'Requesting a design with bigger text', 'Holding another focus group', 'Changing the product name'], 1, '"a version with a larger font".'],
      ],
    },
    talk: {
      text: 'This is a message for all tenants of the Grandview Business Center. As part of our ongoing effort to improve building security, new electronic key cards will be issued next week. Your current cards will stop working at midnight on Sunday, the 14th. Each company\'s office manager should collect the new cards from the security desk on the ground floor between Wednesday and Friday, and must sign for them. Please note that replacement cards for lost ones will now cost thirty dollars each.',
      questions: [
        ['What is the message mainly about?', ['A change in rent', 'New security key cards', 'A building renovation', 'A new security guard'], 1, '"new electronic key cards will be issued".'],
        ['Who should pick up the cards?', ['Every employee', 'Office managers', 'Security guards', 'The building owner'], 1, '"Each company\'s office manager should collect the new cards".'],
        ['What is suggested about lost cards?', ['They will be replaced for free.', 'There is now a charge for replacing them.', 'They must be reported to the police.', 'They will still work until Sunday.'], 1, '"replacement cards ... will now cost thirty dollars each".'],
      ],
    },
    sentences: [
      ['___ the budget constraints, the project was completed successfully.', ['Notwithstanding', 'Whereas', 'Provided that', 'As long as'], 0, 'Notwithstanding + danh từ = despite.'],
      ['The manager insisted that the report ___ before the end of the day.', ['is submitted', 'be submitted', 'was submitting', 'submits'], 1, 'Giả định sau insist that: be + V3.'],
      ['Were the price ___, we would consider placing a larger order.', ['lower', 'lowered', 'to lower', 'lowest'], 0, 'Đảo ngữ điều kiện loại 2: Were the price lower...'],
      ['Having reviewed all the applications, ___.', ['the position was offered to Ms. Kim', 'the committee offered the position to Ms. Kim', 'it was decided quickly', 'Ms. Kim was offered the position'], 1, 'Chủ ngữ của mệnh đề chính phải là người thực hiện "reviewed": the committee.'],
      ['The new regulations are expected to have a ___ impact on small businesses.', ['consider', 'considerable', 'considerably', 'consideration'], 1, 'Trước danh từ "impact" cần tính từ.'],
      ['Mr. Lopez has been with the company ___ it was founded.', ['since', 'for', 'during', 'from'], 0, 'since + mệnh đề mốc thời gian.'],
      ['The proposal was rejected on the ___ that it was too costly.', ['grounds', 'reasons', 'causes', 'bases'], 0, 'on the grounds that: với lý do là.'],
      ['Not until the final report was released ___ the extent of the losses.', ['the public realized', 'did the public realize', 'the public did realize', 'realized the public'], 1, 'Not until ... + đảo ngữ: did the public realize.'],
    ],
    completion: {
      title: 'Notice',
      text: 'To all residents of Maple Court:\nThe annual inspection of fire alarms will take place on Tuesday, October 3. Inspectors will need to (1) ___ every apartment between 9 a.m. and 4 p.m. If you will not be at home, please leave a key with the building office, (2) ___ will be returned to you the same evening. (3) ___ The alarms may sound briefly during testing. We appreciate your (4) ___ in ensuring the safety of all residents.\nMaple Court Management',
      questions: [
        [null, ['enter', 'entrance', 'entry', 'entering'], 0, 'need to + V nguyên mẫu.'],
        [null, ['who', 'which', 'where', 'that'], 1, 'Mệnh đề quan hệ không xác định chỉ vật (a key): , which.'],
        [null, ['Please do not be alarmed by any noise.', 'The building was built in 1990.', 'Rent is due on the first of the month.', 'Pets are not allowed in the lobby.'], 0, 'Câu nối với câu sau về chuông kêu khi kiểm tra.'],
        [null, ['cooperate', 'cooperation', 'cooperative', 'cooperatively'], 1, 'Sau tính từ sở hữu "your" cần danh từ.'],
      ],
    },
    passages: [
      {
        title: 'Press release',
        text: 'FOR IMMEDIATE RELEASE\nNovaTech Announces Partnership with Kessler Medical\nSAN DIEGO – NovaTech Inc., a developer of wearable health devices, announced today that it has entered into a partnership with Kessler Medical, one of the country\'s largest hospital networks. Under the agreement, Kessler will test NovaTech\'s heart-monitoring wristband with 2,000 patients over 18 months. If the trial proves successful, the device could be offered to patients across all 40 Kessler hospitals. NovaTech\'s shares rose 6% following the announcement.',
        questions: [
          ['What does NovaTech make?', ['Hospital beds', 'Wearable health devices', 'Medical software for doctors', 'Pharmaceuticals'], 1, '"a developer of wearable health devices".'],
          ['How long will the trial last?', ['6 months', '18 months', '2 years', '40 months'], 1, '"over 18 months".'],
          ['What is suggested about the wristband?', ['It is already used in 40 hospitals.', 'Its wider use depends on the trial results.', 'It will be sold in stores next month.', 'It was designed by Kessler.'], 1, '"If the trial proves successful, the device could be offered..."'],
        ],
      },
      {
        title: 'E-mail',
        text: 'From: Marcus Reid\nTo: Project team\nSubject: Client visit – change of plan\n\nHi all,\nThe delegation from Fujimori Corp. has moved its visit up by two days, to Monday. Since the showroom is still being refurbished, we\'ll hold the product demonstration in the training center instead. Ellen, could you arrange catering for 12 people? Also, I\'d appreciate it if everyone could send me their slides by Friday noon so that I can combine them into one presentation over the weekend.\nThanks,\nMarcus',
        questions: [
          ['What has changed?', ['The client canceled the visit.', 'The visit will happen earlier.', 'The number of visitors increased.', 'The product was redesigned.'], 1, '"moved its visit up by two days".'],
          ['Why will the training center be used?', ['It is larger.', 'The showroom is not ready.', 'The client asked for it.', 'It has better equipment.'], 1, '"the showroom is still being refurbished".'],
          ['What will Marcus probably do on the weekend?', ['Meet the delegation', 'Prepare a combined presentation', 'Order catering', 'Refurbish the showroom'], 1, 'Gộp các slide thành một bài trình bày cuối tuần.'],
        ],
      },
    ],
  },
]

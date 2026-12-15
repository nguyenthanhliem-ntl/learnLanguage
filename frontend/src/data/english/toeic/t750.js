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
  {
    id: 3,
    qr: [
      ['Shouldn\'t we confirm the venue before sending the invitations?', ['The hotel already sent the contract.', 'I\'ll invite everyone.', 'It\'s a lovely venue.'], 0, 'Trả lời gián tiếp: địa điểm coi như đã chốt (đã có hợp đồng).'],
      ['How did the negotiations with the union go?', ['Both sides agreed to meet again next week.', 'They went by train.', 'The union has 300 members.'], 0, 'Trả lời gián tiếp: chưa xong, hẹn họp tiếp.'],
      ['Who approved this expense?', ['It was within the team\'s monthly limit.', 'About 400 dollars.', 'I\'ll expense it later.'], 0, 'Không nêu tên: khoản chi nằm trong hạn mức nên không cần duyệt.'],
      ['The software vendor wants to raise its fees by 20 percent.', ['Then it might be time to look at alternatives.', 'The vendor is very raised.', 'Twenty software programs.'], 0, 'Đáp lại thông tin bằng đề xuất hợp lý.'],
      ['Are you presenting the quarterly results, or is Jin?', ['We\'re splitting it between us.', 'Yes, I\'m presenting.', 'The results were good.'], 0, 'Câu hỏi lựa chọn → cả hai cùng trình bày.'],
      ['Why was the product recall announced so late?', ['The manufacturer only found the defect last week.', 'It was announced in the newspaper.', 'I don\'t recall that.'], 0, '"Why" → lý do.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Victor, the survey results from our pilot program in the Busan stores just came in.'],
        ['Man', 'And? Did customers like the self-checkout machines?'],
        ['Woman', 'Younger shoppers loved them, but a lot of older customers found them confusing and still lined up at the regular registers.'],
        ['Man', 'So rather than replacing all the cashiers, maybe we should keep a mix and station a staff member near the machines to help.'],
        ['Woman', 'That makes sense. I\'ll include that recommendation in my report to the regional director.'],
      ],
      questions: [
        ['What was being tested in the pilot program?', ['Self-checkout machines', 'A loyalty card', 'New store hours', 'Online ordering'], 0, '"the self-checkout machines".'],
        ['What did the survey show?', ['Reactions differed by age group.', 'All customers preferred cashiers.', 'The machines often broke down.', 'Sales fell sharply.'], 0, 'Khách trẻ thích, khách lớn tuổi thấy khó dùng.'],
        ['What will the woman do?', ['Add a recommendation to her report', 'Remove the machines', 'Hire more cashiers immediately', 'Run another survey'], 0, '"I\'ll include that recommendation in my report".'],
      ],
    },
    talk: {
      text: 'Thanks for coming to this briefing on our move to a hybrid work schedule. Starting in September, staff in eligible roles will work from the office on Tuesdays, Wednesdays, and Thursdays, and remotely on the other two days. Because fewer people will be in the office on any given day, we\'ll be switching to a desk booking system rather than assigned desks. Please clear your personal belongings from your current desk by August 25. Department heads will confirm which roles are eligible by the end of this week.',
      questions: [
        ['What is the briefing mainly about?', ['A new work arrangement', 'A building renovation', 'A staff reduction', 'A new client'], 0, 'Chuyển sang chế độ làm việc kết hợp (hybrid).'],
        ['Why will the company introduce a desk booking system?', ['Fewer people will be in the office each day.', 'The office is moving.', 'New staff are joining.', 'Desks are being replaced.'], 0, '"Because fewer people will be in the office on any given day".'],
        ['What will department heads do this week?', ['Confirm which roles are eligible', 'Assign new desks', 'Clean the office', 'Choose remote days'], 0, '"Department heads will confirm which roles are eligible".'],
      ],
    },
    sentences: [
      ['___ the report carefully, Ms. Lin noticed several errors in the data.', ['Having reviewed', 'Reviewed', 'To be reviewed', 'Being reviewed'], 0, 'Phân từ hoàn thành chủ động: Having reviewed (sau khi đã xem).'],
      ['The board recommended that the plan ___ until further research is done.', ['be postponed', 'is postponed', 'was postponed', 'postponing'], 0, 'Giả định sau recommend that: be + V3.'],
      ['The firm has a reputation ___ delivering projects on time.', ['for', 'of', 'to', 'with'], 0, 'a reputation for: tiếng tăm về.'],
      ['Under no circumstances ___ confidential files be removed from the office.', ['should', 'they should', 'do', 'are'], 0, 'Đảo ngữ sau Under no circumstances: should + S + V.'],
      ['The merger is expected to make the company more ___ in the global market.', ['competitive', 'competition', 'competitively', 'compete'], 0, 'more + tính từ.'],
      ['Sales figures were ___ lower than analysts had predicted.', ['marginally', 'marginal', 'margin', 'margins'], 0, 'Trạng từ bổ nghĩa cho so sánh hơn.'],
      ['The project manager, ___ experience was crucial, received special thanks.', ['whose', 'who', 'whom', 'which'], 0, 'whose + danh từ.'],
      ['Provided that the budget ___ approved, construction will start in May.', ['is', 'will be', 'would be', 'has to'], 0, 'Provided that (= if) + hiện tại đơn.'],
    ],
    completion: {
      title: 'Press release',
      text: 'FOR IMMEDIATE RELEASE\nNovaHealth, a leading maker of fitness trackers, today announced a partnership with City Hospital Group. Under the (1) ___, patients recovering from heart surgery will receive NovaHealth devices to track their activity at home. Doctors will be able to monitor the data (2) ___, reducing the need for hospital visits. (3) ___ The program will begin with 500 patients in January and may be expanded (4) ___ on the results.',
      questions: [
        [null, ['agreement', 'agree', 'agreeable', 'agreed'], 0, 'Under the + danh từ: theo thỏa thuận.'],
        [null, ['remotely', 'remote', 'remoteness', 'remoter'], 0, 'Trạng từ bổ nghĩa cho "monitor".'],
        [null, ['Early studies suggest this approach can speed up recovery.', 'NovaHealth was founded by two engineers.', 'Fitness trackers come in many colors.', 'City Hospital has a large parking lot.'], 0, 'Câu nối ý hợp lý: lợi ích của chương trình.'],
        [null, ['depending', 'depend', 'dependent', 'dependence'], 0, 'depending on: tùy thuộc vào.'],
      ],
    },
    passages: [
      {
        title: 'Article',
        text: 'Riverside Mall Bets on Experiences\nFaced with falling visitor numbers, Riverside Mall is replacing three of its largest clothing stores with an indoor climbing center, a cooking school, and a small cinema. "People can buy clothes online," said mall manager Teresa Grant. "What they can\'t get online is a reason to spend an afternoon with friends." The changes are part of a wider trend among shopping centers. Analysts note, however, that such projects are costly and take years to pay off.',
        questions: [
          ['Why is the mall making changes?', ['Fewer people are visiting.', 'Clothing stores asked to leave.', 'The building is old.', 'Rents are too high.'], 0, '"Faced with falling visitor numbers".'],
          ['What does Ms. Grant suggest?', ['People need reasons beyond shopping to visit.', 'Online shopping is declining.', 'Clothing sales are rising.', 'Cinemas are unprofitable.'], 0, '"a reason to spend an afternoon with friends".'],
          ['What concern do analysts mention?', ['The projects are expensive.', 'Customers dislike climbing.', 'The mall is too far away.', 'The changes are illegal.'], 0, '"costly and take years to pay off".'],
        ],
      },
      {
        title: 'E-mail',
        text: 'To: All Project Leads\nFrom: Olga Petrova, Operations Director\nSubject: Travel approvals\n\nEffective immediately, all international travel must be approved by me at least three weeks in advance, rather than by department heads. This change follows a review that found travel costs had risen 40% over two years, partly because of last-minute bookings. Domestic trips will continue to be approved by department heads. Please use the updated form on the intranet; requests submitted on the old form will be returned.',
        questions: [
          ['What has changed?', ['Who approves international travel', 'The travel budget for domestic trips', 'The booking website', 'The number of trips allowed'], 0, 'Chuyến đi quốc tế giờ phải do Giám đốc vận hành duyệt.'],
          ['What is one reason for the change?', ['Last-minute bookings increased costs.', 'Department heads requested it.', 'Fewer people are traveling.', 'A new airline partner was chosen.'], 0, '"partly because of last-minute bookings".'],
          ['What will happen to requests on the old form?', ['They will be sent back.', 'They will be approved automatically.', 'They will be delayed three weeks.', 'They will go to department heads.'], 0, '"requests submitted on the old form will be returned".'],
        ],
      },
    ],
  },
  {
    id: 4,
    qr: [
      ['Is it worth upgrading to the premium plan?', ['Only if we need more than ten users.', 'It\'s worth about fifty dollars.', 'The plan was upgraded.'], 0, 'Trả lời có điều kiện.'],
      ['Where did you hear about the opening?', ['A former colleague forwarded the posting.', 'It opens at nine.', 'In the opening speech.'], 0, '"Where did you hear" → nguồn thông tin.'],
      ['Why has the launch party been scaled back?', ['Ticket sales were lower than expected.', 'It was a great party.', 'On the scale in the lab.'], 0, '"Why" → lý do.'],
      ['You\'ve worked with this client before, haven\'t you?', ['Only on a small project years ago.', 'They work downtown.', 'Yes, I\'ll work late tonight.'], 0, 'Câu hỏi đuôi → trả lời có giới hạn.'],
      ['I\'m not sure the figures in this chart are accurate.', ['Let\'s compare them with the original data.', 'It\'s a colorful chart.', 'I\'m sure he figured it out.'], 0, 'Nghi ngờ → đề xuất kiểm tra.'],
      ['When does the trial period end?', ['Didn\'t you get the reminder e-mail?', 'It ended in a draw.', 'For new customers only.'], 0, 'Trả lời gián tiếp bằng câu hỏi.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Helen, I\'m reviewing the quote from Atlas Printing for our annual catalog. It\'s fifteen percent higher than last year.'],
        ['Woman', 'Did they explain why?'],
        ['Man', 'They say paper prices have gone up. But if we reduce the catalog from 120 pages to 96, the cost would actually be lower than last year.'],
        ['Woman', 'We could move the older product lines to the website instead. Let me check with the product managers before we decide.'],
      ],
      questions: [
        ['What is the man concerned about?', ['A price increase', 'A printing error', 'A late delivery', 'A missing product'], 0, '"fifteen percent higher than last year".'],
        ['How could the cost be reduced?', ['By printing fewer pages', 'By using a different printer', 'By printing in black and white', 'By ordering more copies'], 0, 'Giảm từ 120 xuống 96 trang.'],
        ['What does the woman suggest?', ['Moving some products to the website', 'Canceling the catalog', 'Raising product prices', 'Changing the cover'], 0, '"move the older product lines to the website".'],
      ],
    },
    talk: {
      text: 'Hello, this is Martin Cole from Brightline Consulting, returning your call about our leadership training program. To answer your question, yes, we can deliver the program at your offices rather than ours, but there is a minimum of twelve participants for on-site sessions. Since you mentioned you have only eight managers, you might consider joining our open course next month, which combines participants from several companies. I\'ll e-mail you the dates and prices this afternoon.',
      questions: [
        ['Why is the speaker calling?', ['To respond to an inquiry', 'To cancel a course', 'To request a payment', 'To introduce a new consultant'], 0, '"returning your call about our leadership training".'],
        ['What does the speaker imply about an on-site session?', ['The listener\'s group is too small for it.', 'It is cheaper than the open course.', 'It is fully booked.', 'It is only offered online.'], 0, 'Tối thiểu 12 người nhưng chỉ có 8 quản lý.'],
        ['What will the speaker send?', ['Dates and prices', 'A contract', 'A training video', 'A list of participants'], 0, '"I\'ll e-mail you the dates and prices".'],
      ],
    },
    sentences: [
      ['The documents ___ in the cabinet were damaged by the flood.', ['stored', 'storing', 'store', 'to store'], 0, 'Phân từ bị động rút gọn: (which were) stored.'],
      ['It is imperative that the shipment ___ before the holiday.', ['arrive', 'arrives', 'arrived', 'will arrive'], 0, 'Giả định: It is imperative that + V nguyên mẫu.'],
      ['Not until the final week ___ the scale of the problem.', ['did the team realize', 'the team realized', 'realized the team', 'the team did realize'], 0, 'Not until ... + đảo ngữ.'],
      ['The company\'s growth has been ___ by its expansion into Asia.', ['driven', 'drove', 'driving', 'drive'], 0, 'has been + V3 (bị động).'],
      ['We need to find a solution that is ___ to both parties.', ['acceptable', 'accepting', 'acceptance', 'accepted by'], 0, 'acceptable to: có thể chấp nhận được với.'],
      ['___ the contract expires, we will need to renegotiate the terms.', ['Once', 'Despite', 'Owing to', 'Whereas'], 0, 'Once + mệnh đề.'],
      ['Mr. Adams was ___ in persuading the client to stay.', ['instrumental', 'instrument', 'instrumentally', 'instruments'], 0, 'be instrumental in: đóng vai trò then chốt.'],
      ['The prices listed are ___ of tax.', ['exclusive', 'exclude', 'exclusion', 'excluding to'], 0, 'exclusive of: chưa bao gồm.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Mr. Benson,\nThank you for bringing the billing error to our attention. After reviewing your account, we (1) ___ that you were charged twice for your March subscription. A refund of $49.99 has been issued and should appear on your statement within five business days. (2) ___ As an apology for the inconvenience, we have also added one month of free service to your account. We value your business and appreciate your (3) ___. Please contact us if you notice any (4) ___ issues.\nSincerely,\nAccount Services',
      questions: [
        [null, ['have confirmed', 'confirming', 'to confirm', 'confirmation'], 0, 'Chủ ngữ "we" + động từ chia: have confirmed.'],
        [null, ['We have also corrected the error so it will not happen again.', 'Our subscription prices may rise next year.', 'March is usually a busy month.', 'You can change your password online.'], 0, 'Câu phù hợp: đã sửa lỗi để không tái diễn.'],
        [null, ['patience', 'patient', 'patiently', 'patients'], 0, 'your + danh từ: patience.'],
        [null, ['further', 'farther', 'furthest', 'far'], 0, 'further issues: vấn đề thêm nữa.'],
      ],
    },
    passages: [
      {
        title: 'Web page',
        text: 'Summit Coworking – Membership Plans\nFlex ($180/month): access to shared desks on weekdays, 8 a.m. – 8 p.m.; 4 hours of meeting room use per month.\nDedicated ($320/month): your own desk, 24/7 access, 10 hours of meeting room use, mail handling.\nPrivate Office (from $900/month): lockable office for 2–6 people, 24/7 access, unlimited meeting rooms.\nAll plans include high-speed Wi-Fi, printing (200 pages/month), and free coffee. Annual contracts receive two months free.',
        questions: [
          ['Which plan includes mail handling?', ['Flex', 'Dedicated', 'Private Office only', 'All plans'], 1, 'Chỉ có Dedicated liệt kê mail handling (Private Office không ghi).'],
          ['What is true about the Flex plan?', ['It cannot be used on weekends.', 'It includes unlimited meeting rooms.', 'It has 24/7 access.', 'It is for teams of six.'], 0, 'Chỉ ngày thường 8 a.m. – 8 p.m.'],
          ['How can members save money?', ['By signing an annual contract', 'By printing less', 'By bringing their own coffee', 'By sharing an office'], 0, '"Annual contracts receive two months free."'],
        ],
      },
      {
        title: 'Letter',
        text: 'Dear Residents,\nAs part of the city\'s effort to reduce traffic in the historic district, Maple Street between 2nd and 6th Avenues will become a pedestrian-only zone from June 1. Residents with garages on this section will receive a permit allowing access between 6 and 10 a.m. Delivery vehicles will also be limited to these hours. A public meeting to answer questions will be held at Town Hall on May 12 at 7 p.m.\nDepartment of Transportation',
        questions: [
          ['What is the purpose of the letter?', ['To announce a traffic change', 'To invite residents to a festival', 'To announce road repairs', 'To raise parking fees'], 0, 'Maple Street trở thành phố đi bộ.'],
          ['Who will receive a permit?', ['Residents with garages on that section', 'All city residents', 'Delivery companies', 'Tourists'], 0, '"Residents with garages on this section".'],
          ['What is implied about deliveries after 10 a.m.?', ['They will not be allowed on that section.', 'They will cost more.', 'They must use Town Hall.', 'They will be free.'], 0, 'Xe giao hàng chỉ được vào 6–10 giờ sáng.'],
        ],
      },
    ],
  },
  {
    id: 5,
    qr: [
      ['Do we have enough staff to cover the holiday weekend?', ['Three people have already offered to work.', 'It\'s a long weekend.', 'We covered it with a sheet.'], 0, 'Trả lời gián tiếp: đã có 3 người nhận làm.'],
      ['Why did the stock price drop this morning?', ['Investors reacted to the CEO\'s resignation.', 'Drop it off at the front desk.', 'About five percent.'], 0, '"Why" → lý do.'],
      ['Which of these slogans do you think works best?', ['The shorter one is more memorable.', 'They work very hard.', 'It\'s on page two.'], 0, 'Chọn → đưa lý do.'],
      ['Weren\'t the new laptops supposed to arrive yesterday?', ['The supplier sent them to our old address.', 'They\'re very light.', 'Yesterday was Monday.'], 0, 'Câu hỏi phủ định → giải thích vì sao chưa tới.'],
      ['Let\'s hold the strategy meeting off-site this year.', ['Do we have the budget for that?', 'It\'s a strategic location.', 'The meeting was held.'], 0, 'Đáp lại đề xuất bằng câu hỏi ngân sách.'],
      ['How soon do you need the translation?', ['Ideally before the board meets on Friday.', 'Into Spanish.', 'It was translated well.'], 0, '"How soon" → thời hạn.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Mr. Tan, I wanted to talk to you about the shift schedule at the warehouse.'],
        ['Man', 'Sure. Is there a problem?'],
        ['Woman', 'Several staff on the night shift have asked whether they could rotate to days every other month. They say working nights all year is exhausting.'],
        ['Man', 'That\'s reasonable. As long as we keep enough experienced staff on each shift, I don\'t see why not. Could you draft a rotation plan and send it to me by next Friday?'],
      ],
      questions: [
        ['Who most likely is the man?', ['A warehouse manager', 'A night-shift worker', 'A customer', 'A truck driver'], 0, 'Có quyền duyệt lịch ca ở kho.'],
        ['What have night-shift staff requested?', ['To rotate shifts', 'Higher pay', 'Longer breaks', 'Fewer workdays'], 0, '"rotate to days every other month".'],
        ['What condition does the man mention?', ['Each shift must keep enough experienced staff.', 'The plan must cost nothing.', 'Workers must sign a contract.', 'The change must start immediately.'], 0, '"As long as we keep enough experienced staff on each shift".'],
      ],
    },
    talk: {
      text: 'Good evening, and welcome to the Harbor Arts Center. Before tonight\'s performance begins, please note that the second act will be about fifteen minutes shorter than shown in your program, as one scene has been removed by the director. There will be a twenty-minute intermission, during which drinks will be served in the main lobby. Pre-ordered drinks can be collected from the bar on the second floor. Please remember that photography and recording are not permitted.',
      questions: [
        ['What has changed about the performance?', ['The second act is shorter.', 'The start time is later.', 'An actor has been replaced.', 'The intermission was removed.'], 0, '"the second act will be about fifteen minutes shorter".'],
        ['Where can pre-ordered drinks be collected?', ['From the second-floor bar', 'In the main lobby', 'At the box office', 'At their seats'], 0, '"from the bar on the second floor".'],
        ['Why was a scene removed?', ['The director decided to remove it.', 'An actor was ill.', 'There were technical problems.', 'The audience complained.'], 0, '"one scene has been removed by the director".'],
      ],
    },
    sentences: [
      ['___ in 1950, the company is one of the oldest in the region.', ['Founded', 'Founding', 'To found', 'Having founded'], 0, 'Phân từ bị động: (Being) founded = được thành lập.'],
      ['Were the deadline extended, we ___ able to include more data.', ['would be', 'will be', 'are', 'had been'], 0, 'Đảo ngữ điều kiện loại 2.'],
      ['The new CEO is ___ committed to reducing costs.', ['firmly', 'firm', 'firmness', 'firms'], 0, 'Trạng từ bổ nghĩa cho tính từ.'],
      ['Employees may work from home ___ their manager agrees.', ['provided', 'unless', 'despite', 'whether'], 0, 'provided (that): miễn là.'],
      ['The survey results were ___ with our expectations.', ['consistent', 'consist', 'consistency', 'consistently'], 0, 'be consistent with: phù hợp với.'],
      ['Little ___ that the small startup would become a global brand.', ['did anyone expect', 'anyone expected', 'expected anyone', 'anyone did expect'], 0, 'Đảo ngữ sau "Little".'],
      ['Our team is looking into ways to ___ the approval process.', ['streamline', 'streamlined', 'streamlining', 'streams'], 0, 'to + V nguyên mẫu.'],
      ['The hotel is renowned ___ its excellent service.', ['for', 'of', 'by', 'about'], 0, 'renowned for: nổi tiếng về.'],
    ],
    completion: {
      title: 'Memo',
      text: 'To: All Sales Staff\nFrom: Regional Sales Director\nStarting next quarter, commission rates will be calculated (1) ___ on profit rather than on total sales. This change is intended to encourage the sale of higher-margin products. (2) ___ A detailed explanation, (3) ___ examples, will be shared at next Monday\'s meeting. I understand that some of you may have concerns, and I welcome your (4) ___ before the new system takes effect.',
      questions: [
        [null, ['based', 'basing', 'base', 'basis'], 0, 'be calculated based on: được tính dựa trên.'],
        [null, ['For most of you, total earnings should stay about the same.', 'Our products are sold in ten countries.', 'The sales team was formed in 2012.', 'Next quarter begins on April 1.'], 0, 'Câu trấn an phù hợp ngữ cảnh thay đổi hoa hồng.'],
        [null, ['including', 'included', 'include', 'inclusion'], 0, 'including + danh từ: bao gồm.'],
        [null, ['feedback', 'feed', 'fed', 'feeding'], 0, 'your + danh từ.'],
      ],
    },
    passages: [
      {
        title: 'Article',
        text: 'Local Brewery Turns Waste into Profit\nWhen Hillside Brewing realized it was paying to dispose of tons of used grain every month, owner Dev Patel saw an opportunity. The brewery now sells the grain to two nearby farms as animal feed and to a bakery that turns it into high-fiber bread. "What used to be a cost is now about five percent of our income," Patel said. The brewery is now exploring ways to reuse its wastewater as well.',
        questions: [
          ['What is the article mainly about?', ['Turning waste into a source of income', 'Opening a new brewery', 'A bakery\'s new bread', 'Problems on local farms'], 0, 'Biến bã ngũ cốc thành nguồn thu.'],
          ['Who buys the used grain?', ['Farms and a bakery', 'Other breweries', 'Restaurants', 'A recycling plant'], 0, '"two nearby farms ... and to a bakery".'],
          ['What is the brewery considering next?', ['Reusing wastewater', 'Opening a farm', 'Selling bread', 'Lowering prices'], 0, '"exploring ways to reuse its wastewater".'],
        ],
      },
      {
        title: 'E-mail',
        text: 'Hi Sam,\nI\'ve reviewed the three proposals for the office redesign. Studio Kira\'s design is the most creative, but it would require closing the office for two weeks. Morgan & Co.\'s plan is cheaper and could be done over weekends, though the layout is less flexible. Given our busy season starts in October, I think Morgan & Co. is the safer choice. Could we discuss this before Thursday?\nRegards,\nIrene',
        questions: [
          ['What is a disadvantage of Studio Kira\'s design?', ['The office would close for two weeks.', 'It is the most expensive.', 'It is not creative.', 'It must be done on weekends.'], 0, '"would require closing the office for two weeks".'],
          ['Why does Irene prefer Morgan & Co.?', ['It would not disrupt the busy season.', 'Its layout is more flexible.', 'It is the most creative.', 'It was recommended by Sam.'], 0, 'Làm vào cuối tuần, mùa bận bắt đầu tháng 10.'],
          ['How many proposals did Irene review?', ['Two', 'Three', 'Four', 'Five'], 1, '"the three proposals".'],
        ],
      },
    ],
  },
  {
    id: 6,
    qr: [
      ['Has anyone volunteered to organize the charity run?', ['Not yet, but I\'ll ask at the next staff meeting.', 'It\'s a five-kilometer run.', 'They ran very fast.'], 0, 'Trả lời: chưa có, sẽ hỏi.'],
      ['Why are the shelves in aisle 4 empty?', ['The delivery truck broke down this morning.', 'They\'re made of steel.', 'Aisle 4 is on the left.'], 0, '"Why" → lý do.'],
      ['Can you send me the revised floor plan?', ['The architect is still making changes.', 'The floor was cleaned.', 'It\'s on the first floor.'], 0, 'Trả lời gián tiếp: chưa có bản sửa.'],
      ['I think we\'re underestimating the shipping costs.', ['Let\'s get a quote from another carrier.', 'The ship was very large.', 'I estimated it yesterday.'], 0, 'Đáp lại lo ngại bằng hành động cụ thể.'],
      ['Would you rather lead the workshop or take notes?', ['I\'m happy to do either.', 'Yes, I would.', 'The workshop was useful.'], 0, 'Câu hỏi lựa chọn → cái nào cũng được.'],
      ['Who\'s replacing Ms. Diaz as head of design?', ['The position will be advertised externally.', 'She designed our logo.', 'Next Monday.'], 0, 'Trả lời gián tiếp: sẽ tuyển bên ngoài.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Lena, I just heard from the conference organizers. Our keynote speaker, Dr. Hall, has the flu and can\'t travel.'],
        ['Woman', 'Oh no, the conference is in three days. Could she give her talk by video?'],
        ['Man', 'She offered to, but she\'s not sure she\'ll feel well enough. She suggested her colleague, Dr. Reyes, who co-wrote the research.'],
        ['Woman', 'Let\'s contact Dr. Reyes right away, and keep the video option as a backup.'],
      ],
      questions: [
        ['What problem are the speakers discussing?', ['A speaker cannot attend.', 'The conference was canceled.', 'A venue is unavailable.', 'A flight was delayed.'], 0, '"Dr. Hall has the flu and can\'t travel".'],
        ['Who is Dr. Reyes?', ['A colleague of Dr. Hall', 'The conference organizer', 'A doctor treating Dr. Hall', 'A video technician'], 0, '"her colleague, Dr. Reyes, who co-wrote the research".'],
        ['What do the speakers decide to do?', ['Contact Dr. Reyes and keep a backup plan', 'Cancel the keynote', 'Postpone the conference', 'Find a new venue'], 0, '"contact Dr. Reyes right away, and keep the video option as a backup".'],
      ],
    },
    talk: {
      text: 'This is an update on the Westgate Bridge repair project. The work, originally scheduled to finish at the end of this month, will now continue until mid-November, because engineers discovered more corrosion than expected. During this period, only one lane will remain open in each direction, and heavy trucks must use the Northern Bypass. The city has also added extra bus services on Route 12 to encourage commuters to leave their cars at home.',
      questions: [
        ['Why has the project been extended?', ['More damage was found than expected.', 'Workers went on strike.', 'Bad weather stopped the work.', 'The budget ran out.'], 0, '"engineers discovered more corrosion than expected".'],
        ['What must heavy trucks do?', ['Use the Northern Bypass', 'Travel only at night', 'Pay a toll', 'Use one lane'], 0, '"heavy trucks must use the Northern Bypass".'],
        ['Why has the city added bus services?', ['To encourage people not to drive', 'To serve a new neighborhood', 'Because of a train strike', 'For tourists'], 0, '"to encourage commuters to leave their cars at home".'],
      ],
    },
    sentences: [
      ['The proposal, ___ by three departments, was finally approved.', ['revised', 'revising', 'revise', 'to revise'], 0, 'Phân từ bị động: (which was) revised.'],
      ['We insist that all suppliers ___ our environmental standards.', ['meet', 'meets', 'met', 'meeting'], 0, 'Giả định sau insist that: V nguyên mẫu.'],
      ['So successful ___ the campaign that sales doubled within a month.', ['was', 'is it', 'had', 'did'], 0, 'Đảo ngữ So + tính từ + be + S + that.'],
      ['The company is ___ to expand into South America next year.', ['poised', 'poise', 'poising', 'poises'], 0, 'be poised to: sẵn sàng / sắp sửa.'],
      ['The data must be checked ___ before publication.', ['rigorously', 'rigorous', 'rigor', 'rigors'], 0, 'Trạng từ bổ nghĩa cho "checked".'],
      ['___ his lack of experience, Mr. Ahn was chosen to lead the team.', ['Notwithstanding', 'Although', 'Even if', 'Because'], 0, 'Notwithstanding + danh từ: bất chấp.'],
      ['Customers ___ to receive the newsletter can unsubscribe at any time.', ['no longer wishing', 'no longer wish', 'wished no longer', 'no longer to wish'], 0, 'Phân từ chủ động rút gọn: (who) no longer wish → no longer wishing.'],
      ['The contract is binding on both parties ___ signed.', ['once', 'unless', 'although', 'whereas'], 0, 'once (it is) signed: một khi được ký.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Notice to All Library Users\nFrom March 1, the Central Library will extend its weekday opening hours until 10 p.m. to better serve students during exam periods. (1) ___, the Saturday hours will be shortened to 10 a.m. – 4 p.m. These changes are the (2) ___ of a survey completed by over 3,000 users last autumn. (3) ___ We will review the new schedule after six months and welcome any (4) ___ you may have.',
      questions: [
        [null, ['However', 'Therefore', 'For example', 'Likewise'], 0, 'However: tuy nhiên (đối lập: kéo dài ngày thường – rút ngắn thứ Bảy).'],
        [null, ['result', 'resulted', 'resulting', 'results in'], 0, 'the + danh từ + of.'],
        [null, ['Most respondents said they visit on weekday evenings.', 'The library has over 200,000 books.', 'Parking is available behind the building.', 'Library cards are free for children.'], 0, 'Câu giải thích lý do thay đổi theo khảo sát.'],
        [null, ['comments', 'commented', 'commenting', 'commentate'], 0, 'any + danh từ số nhiều.'],
      ],
    },
    passages: [
      {
        title: 'Job posting',
        text: 'Senior Data Analyst – Mercer Retail Group\nWe are seeking an experienced analyst to join our pricing team. You will build models that predict customer demand and recommend price changes across 400 stores.\nRequirements: 5+ years of experience in data analysis; strong skills in SQL and Python; ability to explain complex findings to non-technical managers.\nThis is a hybrid role based in our Lyon office, with two days per week on site. Some travel to stores may be required.',
        questions: [
          ['What will the analyst mainly do?', ['Predict demand and recommend prices', 'Manage store staff', 'Design store layouts', 'Train new analysts'], 0, '"build models that predict customer demand and recommend price changes".'],
          ['Which skill is emphasized besides technical ability?', ['Explaining findings to non-experts', 'Speaking French', 'Selling to customers', 'Managing budgets'], 0, '"explain complex findings to non-technical managers".'],
          ['What is true about the position?', ['It involves working in the office part of the week.', 'It is fully remote.', 'It requires daily travel.', 'It is based in Paris.'], 0, '"hybrid role ... two days per week on site".'],
        ],
      },
      {
        title: 'Customer review',
        text: 'I booked the Grand Canyon day tour through Desert Trails based on their excellent reviews, and I wasn\'t disappointed. Our guide, Ray, was knowledgeable and kept the group entertained during the long drive. The only downside was lunch, which was a simple sandwich despite the "gourmet picnic" promised on the website. Still, I\'d recommend this company – just bring your own snacks. – Priya S.',
        questions: [
          ['How does the writer feel about the tour overall?', ['Satisfied', 'Very disappointed', 'Confused', 'Angry'], 0, '"I wasn\'t disappointed ... I\'d recommend".'],
          ['What did the writer criticize?', ['The lunch', 'The guide', 'The price', 'The bus'], 0, '"The only downside was lunch".'],
          ['What does the writer suggest to future customers?', ['Bring their own snacks', 'Choose another company', 'Book a longer tour', 'Ask for a different guide'], 0, '"just bring your own snacks".'],
        ],
      },
    ],
  },
  {
    id: 7,
    qr: [
      ['Why hasn\'t the budget report been circulated yet?', ['Finance is still reconciling a few figures.', 'It was circulated in red ink.', 'The budget is quite large.'], 0, 'Trả lời gián tiếp lý do: còn đối chiếu số liệu.'],
      ['Who signed off on these overtime hours?', ['It must have been the night supervisor.', 'About twelve hours.', 'I signed up for the course.'], 0, '"Who" → người (phỏng đoán).'],
      ['Do you want me to book the conference room, or will you?', ['I\'ve already taken care of it.', 'Yes, the room is booked.', 'The conference was long.'], 0, 'Câu hỏi lựa chọn → tôi đã làm rồi.'],
      ['The printer on the third floor keeps jamming.', ['I\'ll put in a request with IT.', 'Three pages, please.', 'The jam was delicious.'], 0, 'Đáp lại vấn đề bằng hành động.'],
      ['Weren\'t the new uniforms supposed to arrive last week?', ['The supplier pushed the date back.', 'They\'re blue and white.', 'Yes, I wore it last week.'], 0, 'Trả lời gián tiếp: nhà cung cấp lùi ngày.'],
      ['How soon can you start on the redesign?', ['As soon as the client approves the brief.', 'It was designed last year.', 'Quite soon after lunch, it ended.'], 0, '"How soon" → thời điểm có điều kiện.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Martin, the quarterly sales figures for the Asian market are much lower than we projected.'],
        ['Man', 'I noticed that too. Part of it is the currency exchange rate, which hurt our prices in Japan.'],
        ['Woman', 'That explains some of it, but our competitor also launched a cheaper model in Korea in May.'],
        ['Man', 'Then we should prepare a pricing proposal for the regional director before Friday\'s meeting.'],
      ],
      questions: [
        ['What are the speakers mainly discussing?', ['Disappointing sales results', 'A new office in Japan', 'A hiring plan', 'A product recall'], 0, '"sales figures ... much lower than we projected".'],
        ['According to the woman, what did a competitor do?', ['Released a less expensive product', 'Opened a store in Japan', 'Raised its prices', 'Hired their sales staff'], 0, '"launched a cheaper model in Korea".'],
        ['What does the man suggest?', ['Preparing a pricing proposal', 'Canceling Friday\'s meeting', 'Visiting Korea', 'Changing currency'], 0, '"prepare a pricing proposal for the regional director".'],
      ],
    },
    talk: {
      text: 'Welcome to the Halvorsen Museum of Maritime History. Before you begin your visit, please note that the lower gallery, which houses our collection of ship models, is closed today for lighting repairs. As a result, all visitors will receive a twenty percent discount at the museum café. Guided tours depart from the main hall every hour on the hour, and audio guides are available in eight languages at the information desk. Photography is permitted throughout the museum, but please do not use a flash.',
      questions: [
        ['Why is the lower gallery closed?', ['Lights are being repaired.', 'A new exhibit is being installed.', 'It is being cleaned.', 'It is reserved for a private event.'], 0, '"closed today for lighting repairs".'],
        ['What are visitors offered because of the closure?', ['A discount at the café', 'Free admission', 'A free audio guide', 'A gift from the shop'], 0, '"a twenty percent discount at the museum café".'],
        ['What are visitors asked NOT to do?', ['Use flash photography', 'Take photos', 'Join guided tours', 'Enter the main hall'], 0, '"please do not use a flash".'],
      ],
    },
    sentences: [
      ['___ the merger been announced earlier, investors would have reacted more calmly.', ['Had', 'If', 'Should', 'Were'], 0, 'Đảo ngữ câu điều kiện loại 3: Had + S + V3.'],
      ['The new software is ___ compatible with older operating systems.', ['fully', 'full', 'fuller', 'fullness'], 0, 'Trạng từ bổ nghĩa cho tính từ "compatible".'],
      ['Employees are reminded to ___ from discussing confidential matters in public areas.', ['refrain', 'prevent', 'avoid', 'stop'], 0, 'refrain from + V-ing: kiềm chế, không làm.'],
      ['The CEO, ___ term ends next year, has not named a successor.', ['whose', 'who', 'whom', 'which'], 0, 'whose + danh từ: chỉ sở hữu.'],
      ['Not until the inspection was complete ___ allowed to reopen.', ['was the factory', 'the factory was', 'did the factory', 'the factory'], 0, 'Đảo ngữ sau Not until ...: trợ động từ + S.'],
      ['Applicants must submit their forms no later ___ June 30.', ['than', 'then', 'by', 'to'], 0, 'no later than: chậm nhất là.'],
      ['The board is considering ___ the headquarters to a smaller building.', ['relocating', 'relocate', 'to relocate', 'relocated'], 0, 'consider + V-ing.'],
      ['Sales rose ___ 15 percent after the advertising campaign.', ['by', 'at', 'on', 'with'], 0, 'rise by + mức tăng.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Mr. Novak,\nThank you for your interest in renting our exhibition hall for your product launch on October 12. Unfortunately, the hall has already been reserved (1) ___ that date. (2) ___ We could, however, offer you our Garden Pavilion, which seats up to 150 guests and is (3) ___ equipped with projection and sound systems. Please let me know by Friday if you would like to view the space, as demand is (4) ___ high this season.\nRegards,\nOlga Petrov, Events Manager',
      questions: [
        [null, ['for', 'since', 'during', 'until'], 0, 'reserve for + ngày.'],
        [null, ['I apologize for any inconvenience this may cause.', 'The launch was a great success.', 'Our hall was built in 1985.', 'Please send the payment immediately.'], 0, 'Câu xin lỗi phù hợp sau khi từ chối.'],
        [null, ['fully', 'full', 'fuller', 'fill'], 0, 'Trạng từ bổ nghĩa cho "equipped".'],
        [null, ['particularly', 'particular', 'particulars', 'particularity'], 0, 'Trạng từ bổ nghĩa cho tính từ "high".'],
      ],
    },
    passages: [
      {
        title: 'Memo',
        text: 'To: All Warehouse Staff\nFrom: Operations Director\nStarting next Monday, we will introduce handheld scanners for all incoming shipments. Paper delivery logs will be phased out by the end of the month. Training sessions will be held on Tuesday and Thursday afternoons; each employee must attend one. Staff on the night shift may instead complete the online module, which takes about 40 minutes. Supervisors will collect the old logbooks on the 30th.',
        questions: [
          ['What is the purpose of the memo?', ['To announce a new tracking system', 'To introduce a new director', 'To change shift times', 'To report lost shipments'], 0, '"introduce handheld scanners for all incoming shipments".'],
          ['What option is available to night-shift workers?', ['Completing an online course', 'Skipping the training', 'Attending on Saturday', 'Using paper logs permanently'], 0, '"may instead complete the online module".'],
          ['What will happen on the 30th?', ['Old logbooks will be collected.', 'Scanners will be returned.', 'Training will begin.', 'A new warehouse will open.'], 0, '"Supervisors will collect the old logbooks on the 30th".'],
        ],
      },
      {
        title: 'Article',
        text: 'Small coffee roaster Bluebird Beans has signed a deal to supply its products to 60 Freshway supermarkets across the region. Founder Amara Osei started the business in her garage only four years ago. "We never expected to grow this fast," she said. To meet the new demand, the company will move to a larger roasting facility in March and hire 25 additional workers. Ms. Osei insists, however, that the beans will still be roasted in small batches to preserve their flavor.',
        questions: [
          ['What is the article mainly about?', ['A small company\'s major supply deal', 'A supermarket closing stores', 'A new coffee shop opening', 'A change in coffee prices'], 0, '"signed a deal to supply its products to 60 Freshway supermarkets".'],
          ['What is suggested about Bluebird Beans?', ['It has grown quickly.', 'It is over twenty years old.', 'It owns supermarkets.', 'It plans to stop roasting.'], 0, '"only four years ago ... never expected to grow this fast".'],
          ['What will NOT change, according to Ms. Osei?', ['The small-batch roasting method', 'The company\'s location', 'The number of employees', 'The size of the facility'], 0, '"the beans will still be roasted in small batches".'],
        ],
      },
    ],
  },
  {
    id: 8,
    qr: [
      ['Isn\'t the client presentation scheduled for tomorrow?', ['It\'s been moved to Thursday.', 'The client is very present.', 'Yes, I presented a gift.'], 0, 'Trả lời gián tiếp: đã dời sang thứ Năm.'],
      ['Where can I find the updated safety guidelines?', ['They\'re posted on the staff intranet.', 'They\'re very safe.', 'I found it yesterday.'], 0, '"Where" → nơi.'],
      ['Should we hire a temporary worker or ask for volunteers?', ['Let\'s see who\'s available first.', 'Yes, we should.', 'The work is temporary.'], 0, 'Câu hỏi lựa chọn → xem ai rảnh trước.'],
      ['The courier hasn\'t picked up the package yet.', ['I\'ll call the delivery company.', 'It\'s a small package.', 'He picked a red one.'], 0, 'Đáp lại vấn đề bằng hành động.'],
      ['When are the new tax rules taking effect?', ['At the start of the next fiscal year.', 'They\'re very effective.', 'About three percent.'], 0, '"When" → thời điểm.'],
      ['You\'ve worked with this supplier before, haven\'t you?', ['Only on one small project.', 'They supply paper.', 'Yes, it works well.'], 0, 'Câu hỏi đuôi → trả lời cụ thể kinh nghiệm.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hi, I ordered a standing desk from your website two weeks ago, but it arrived with a cracked leg.'],
        ['Woman', 'I\'m very sorry about that. Do you have your order number? I can arrange a replacement part.'],
        ['Man', 'It\'s 58213. Honestly, I\'d prefer a full refund – I need a desk by Monday for my new home office.'],
        ['Woman', 'I understand. I\'ll process the refund today, and you\'ll see it on your card within five business days.'],
      ],
      questions: [
        ['Why is the man calling?', ['A product arrived damaged.', 'His order is late.', 'He was charged twice.', 'He wants to order more items.'], 0, '"arrived with a cracked leg".'],
        ['Why does the man want a refund instead of a replacement?', ['He needs a desk very soon.', 'He found a cheaper desk.', 'He is moving abroad.', 'He dislikes the color.'], 0, '"I need a desk by Monday".'],
        ['What does the woman say about the refund?', ['It will appear within five business days.', 'It requires a manager\'s approval.', 'It will be paid in cash.', 'It will be partial.'], 0, '"within five business days".'],
      ],
    },
    talk: {
      text: 'Good morning, team. As you know, our call center has received a record number of complaints about long waiting times. Starting next week, we\'ll introduce a callback system: instead of waiting on hold, customers can leave their number and an agent will call them back within thirty minutes. To support this, we\'re adding a fourth shift in the evening. If you\'re interested in working evenings, please tell Helena by Wednesday. Those who volunteer will receive a ten percent pay supplement.',
      questions: [
        ['What problem is the speaker addressing?', ['Customers wait too long.', 'Agents are poorly trained.', 'Phone lines are broken.', 'Sales have dropped.'], 0, '"complaints about long waiting times".'],
        ['What will the new system allow customers to do?', ['Receive a call back', 'Chat online', 'Visit an office', 'Send a letter'], 0, '"an agent will call them back within thirty minutes".'],
        ['What will evening volunteers receive?', ['Extra pay', 'An extra day off', 'Free meals', 'A promotion'], 0, '"a ten percent pay supplement".'],
      ],
    },
    sentences: [
      ['Only after the contract was signed ___ the true cost of the project.', ['did we realize', 'we realized', 'we did realize', 'realized we'], 0, 'Đảo ngữ sau Only after ...: did + S + V.'],
      ['The manager suggested that the meeting ___ postponed.', ['be', 'is', 'was', 'being'], 0, 'Giả định sau suggest that: be + V3.'],
      ['Our profits this year are ___ higher than last year\'s.', ['considerably', 'considerable', 'consider', 'consideration'], 0, 'Trạng từ bổ nghĩa cho so sánh hơn "higher".'],
      ['The new branch will be staffed ___ local employees.', ['primarily by', 'primary by', 'primarily to', 'primarily of'], 0, 'staffed by + người; primarily là trạng từ.'],
      ['___ the delay, the shipment arrived in perfect condition.', ['Despite', 'Although', 'However', 'Even though'], 0, 'Despite + danh từ.'],
      ['Ms. Liang is responsible ___ coordinating the regional sales teams.', ['for', 'of', 'to', 'with'], 0, 'responsible for + V-ing.'],
      ['The survey results were ___ to those of the previous year.', ['comparable', 'compare', 'comparably', 'comparison'], 0, 'be comparable to: tương đương với.'],
      ['Having ___ the proposal, the committee requested several changes.', ['reviewed', 'review', 'reviewing', 'to review'], 0, 'Phân từ hoàn thành: Having + V3.'],
    ],
    completion: {
      title: 'Announcement',
      text: 'Kingsford Public Transport is pleased to announce that contactless payment will be (1) ___ on all city buses from April 1. Passengers will simply tap a bank card or mobile phone when boarding. (2) ___ Paper tickets will remain on sale for the time being, but we expect to phase them out (3) ___ the end of next year. For more information, please visit our website or speak to any of our customer service (4) ___.',
      questions: [
        [null, ['available', 'availability', 'avail', 'availably'], 0, 'be available: có sẵn.'],
        [null, ['Fares will be the same as for paper tickets.', 'The buses were painted green last year.', 'Drivers must wear uniforms.', 'Our trains run every ten minutes.'], 0, 'Câu bổ sung thông tin về thanh toán (giá vé).'],
        [null, ['by', 'until', 'since', 'during'], 0, 'by + mốc: trước / muộn nhất là.'],
        [null, ['representatives', 'represent', 'representing', 'representation'], 0, 'any of our + danh từ số nhiều chỉ người.'],
      ],
    },
    passages: [
      {
        title: 'Letter',
        text: 'Dear Dr. Tanaka,\nOn behalf of the Northfield Medical Association, I am delighted to invite you to deliver the opening address at our annual conference on June 14. Your research on sleep and heart health has been widely discussed among our members. We will, of course, cover your travel and accommodation. The address should last about 30 minutes, followed by a short question session. I would be grateful if you could confirm your availability by April 20.\nSincerely,\nGrace Holm, Conference Chair',
        questions: [
          ['Why is Ms. Holm writing to Dr. Tanaka?', ['To invite her to speak', 'To request a medical appointment', 'To offer her a job', 'To ask her to join the association'], 0, '"invite you to deliver the opening address".'],
          ['What does the letter suggest about Dr. Tanaka?', ['Her work is well known.', 'She lives in Northfield.', 'She organized last year\'s conference.', 'She is a member of the association.'], 0, '"Your research ... has been widely discussed".'],
          ['What will the association provide?', ['Travel and lodging costs', 'A speaker\'s fee', 'A research grant', 'A conference booth'], 0, '"cover your travel and accommodation".'],
        ],
      },
      {
        title: 'Web page',
        text: 'GreenRide Bike Sharing – How It Works\nDownload the GreenRide app, register with a payment card, and scan the code on any bike to unlock it. Rides cost $1 to unlock plus $0.15 per minute. Monthly members pay $20 and ride free for the first 45 minutes of every trip. Bikes must be returned to an official GreenRide station; leaving a bike elsewhere will result in a $25 fee. Electric bikes are available at selected stations for an extra $0.10 per minute.',
        questions: [
          ['What must users do before riding?', ['Register with a payment card', 'Visit a GreenRide office', 'Buy a helmet', 'Pass a safety test'], 0, '"register with a payment card".'],
          ['What benefit do monthly members receive?', ['Free time on each ride', 'Free electric bikes', 'No unlock fee only', 'A free helmet'], 0, '"ride free for the first 45 minutes of every trip".'],
          ['What will cause a $25 fee?', ['Leaving a bike outside a station', 'Riding for over an hour', 'Using an electric bike', 'Canceling a membership'], 0, '"leaving a bike elsewhere will result in a $25 fee".'],
        ],
      },
    ],
  },
  {
    id: 9,
    qr: [
      ['What did the auditors say about our expense reports?', ['They want more detailed receipts.', 'They audited it last year.', 'About ten reports.'], 0, '"What ... say" → nội dung ý kiến.'],
      ['Could you cover my shift on Saturday?', ['I\'m afraid I\'m out of town that weekend.', 'The shift key is broken.', 'It\'s covered in snow.'], 0, 'Từ chối lịch sự kèm lý do.'],
      ['Haven\'t we already paid this invoice?', ['Let me check with accounting.', 'It\'s a large invoice.', 'Yes, they paid attention.'], 0, 'Trả lời: sẽ kiểm tra.'],
      ['Which candidate impressed you the most?', ['The one with retail experience.', 'Very impressive.', 'Three candidates.'], 0, '"Which" → người cụ thể.'],
      ['The elevator is out of service again.', ['We\'ll have to take the stairs, then.', 'It services ten floors.', 'Yes, it was served.'], 0, 'Đáp lại thông báo: phải đi thang bộ.'],
      ['How about holding the training session online?', ['That would save on travel costs.', 'It was held yesterday.', 'I\'m training for a marathon.'], 0, 'Đáp lại đề xuất bằng lợi ích.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Kevin, have you seen the draft of the annual report? The design team sent it this morning.'],
        ['Man', 'Yes, it looks great, but the charts on pages 12 and 13 use last year\'s figures.'],
        ['Woman', 'That\'s a problem. The report goes to the printer on Wednesday.'],
        ['Man', 'I\'ll send the correct data to the designers now. They said changes take about a day, so we should still make it.'],
      ],
      questions: [
        ['What problem does the man mention?', ['Some charts contain old data.', 'The report is too long.', 'The design is unattractive.', 'Several pages are missing.'], 0, '"charts ... use last year\'s figures".'],
        ['What will happen on Wednesday?', ['The report will be sent for printing.', 'The design team will meet.', 'The annual meeting will be held.', 'New data will be released.'], 0, '"goes to the printer on Wednesday".'],
        ['What does the man imply?', ['The deadline can still be met.', 'The printer must be changed.', 'The report should be canceled.', 'He will redesign the charts himself.'], 0, '"we should still make it".'],
      ],
    },
    talk: {
      text: 'Thank you for calling Brightline Internet. Due to a fiber cable that was damaged during construction work on Elm Avenue, customers in the Riverside and Oakdale districts may experience slow connections or service interruptions. Our engineers are on site and expect to restore full service by 6 p.m. today. Affected customers will automatically receive a credit on their next bill. There is no need to report the problem. For any other inquiries, please stay on the line.',
      questions: [
        ['What caused the problem?', ['A cable was damaged.', 'A storm hit the area.', 'Equipment was stolen.', 'Software was updated.'], 0, '"a fiber cable that was damaged during construction work".'],
        ['When will service probably be restored?', ['By this evening', 'Tomorrow morning', 'Within a week', 'At noon'], 0, '"restore full service by 6 p.m. today".'],
        ['What are affected customers told?', ['They do not need to report the issue.', 'They must call back later.', 'They should restart their modem.', 'They need to visit a store.'], 0, '"There is no need to report the problem".'],
      ],
    },
    sentences: [
      ['___ in 1952, the hotel is one of the oldest in the city.', ['Built', 'Building', 'To build', 'Having building'], 0, 'Phân từ bị động: (It was) built in 1952.'],
      ['The director requested that every employee ___ the new code of conduct.', ['read', 'reads', 'reading', 'to read'], 0, 'Giả định sau request that: V nguyên mẫu.'],
      ['Rarely ___ such a large order from a single customer.', ['do we receive', 'we receive', 'we do receive', 'receive we'], 0, 'Đảo ngữ sau Rarely: do + S + V.'],
      ['The new policy applies to all staff, ___ of their position.', ['regardless', 'regarding', 'regard', 'regarded'], 0, 'regardless of: bất kể.'],
      ['The workshop was so popular that a second session had to be ___.', ['added', 'adding', 'add', 'addition'], 0, 'had to be + V3 (bị động).'],
      ['Mr. Ortiz has been working at the firm ___ he graduated.', ['ever since', 'for', 'during', 'while'], 0, 'ever since + mệnh đề: kể từ khi.'],
      ['The company aims to reduce its carbon emissions ___ half by 2030.', ['by', 'in', 'at', 'for'], 0, 'reduce by half: giảm một nửa.'],
      ['All requests must be submitted in writing; verbal requests will not be ___.', ['accepted', 'accepting', 'acceptance', 'acceptable'], 0, 'will not be + V3 (bị động).'],
    ],
    completion: {
      title: 'E-mail',
      text: 'To: All Department Heads\nSubject: Office move\nAs announced last month, the finance and legal departments will move to the fifth floor over the weekend of May 18. Movers will pack all equipment on Friday afternoon, so please make sure desks are (1) ___ of personal items by 2 p.m. (2) ___ Computers will be reconnected by the IT team before Monday morning, (3) ___ staff can start work as usual. If you have any special requirements, contact facilities (4) ___ than May 10.',
      questions: [
        [null, ['cleared', 'clearing', 'clear', 'clearly'], 0, 'make sure desks are cleared of: được dọn sạch.'],
        [null, ['Labels and boxes will be provided on Thursday.', 'The fifth floor has a beautiful view of the river.', 'Our legal team won an award last year.', 'Lunch will be served in the cafeteria.'], 0, 'Câu bổ sung về việc chuẩn bị đóng gói.'],
        [null, ['so that', 'even though', 'unless', 'whereas'], 0, 'so that: để (mục đích).'],
        [null, ['no later', 'not late', 'no latest', 'none later'], 0, 'no later than: chậm nhất.'],
      ],
    },
    passages: [
      {
        title: 'Notice',
        text: 'Riverside Apartments – Water Shut-off\nTo replace aging pipes, water to Buildings A and B will be shut off on Tuesday, September 9, from 9 a.m. to 3 p.m. Building C will not be affected. Residents are advised to store water for drinking and cooking in advance. Bottled water will be available free of charge in the lobby of Building A. If the work is completed early, water will be restored without further notice. We apologize for the inconvenience.',
        questions: [
          ['Why will the water be shut off?', ['To replace old pipes', 'To clean the water tanks', 'To repair the lobby', 'To test a new meter'], 0, '"To replace aging pipes".'],
          ['Who will NOT be affected?', ['Residents of Building C', 'Residents of Building A', 'Residents of Building B', 'Staff in the lobby'], 0, '"Building C will not be affected".'],
          ['What is suggested about the work?', ['It may finish before 3 p.m.', 'It will take several days.', 'It will happen at night.', 'It has been postponed.'], 0, '"If the work is completed early, water will be restored".'],
        ],
      },
      {
        title: 'Article',
        text: 'After three years of declining visitors, Harbor Town\'s summer festival enjoyed its best attendance ever this year, with over 80,000 people taking part. Organizers credit the decision to move the event from the crowded harbor area to the larger Lakeside Park, as well as a new lineup that included international food stalls. Local businesses also benefited: hotel occupancy reached 98 percent during the festival weekend. The council has already voted to keep the event at Lakeside Park next year.',
        questions: [
          ['What is the article mainly about?', ['A festival\'s successful year', 'The opening of a new park', 'A decline in tourism', 'A new hotel in Harbor Town'], 0, '"enjoyed its best attendance ever".'],
          ['What is one reason given for the festival\'s success?', ['A change of location', 'Lower ticket prices', 'Better weather', 'A famous headline singer'], 0, '"move the event ... to the larger Lakeside Park".'],
          ['What has the council decided?', ['To hold next year\'s festival in the same park', 'To build a new hotel', 'To return to the harbor', 'To extend the festival to a week'], 0, '"keep the event at Lakeside Park next year".'],
        ],
      },
    ],
  },
  {
    id: 10,
    qr: [
      ['Why don\'t we ask the vendor for a volume discount?', ['That\'s worth a try, given the size of our order.', 'They sell office supplies.', 'The volume is too loud.'], 0, 'Đáp lại đề xuất: đáng thử.'],
      ['Has the safety inspection been completed?', ['The inspector is coming back tomorrow to finish.', 'It\'s a safe place.', 'Yes, I completed the form last year.'], 0, 'Trả lời gián tiếp: chưa xong, mai làm tiếp.'],
      ['Whose turn is it to order lunch for the team?', ['I think it\'s Brian\'s.', 'Sandwiches and salad.', 'At twelve thirty.'], 0, '"Whose" → của ai.'],
      ['I can\'t open the shared folder on the server.', ['You may need to request access.', 'It\'s a blue folder.', 'The server brought our food.'], 0, 'Đáp lại vấn đề bằng gợi ý giải pháp.'],
      ['Would you like to review the contract before I send it?', ['Yes, I\'ll look at it this afternoon.', 'It was a short contract.', 'I sent it to you.'], 0, 'Đồng ý xem trước.'],
      ['How many units did we sell in the first week?', ['Nearly twice our forecast.', 'For about a week.', 'Units are sold separately.'], 0, '"How many" → số lượng (so sánh).'],
    ],
    conversation: {
      lines: [
        ['Man', 'Sofia, I\'ve finished interviewing the candidates for the marketing coordinator position.'],
        ['Woman', 'Great. Any strong ones? We need someone who can manage our social media campaigns.'],
        ['Man', 'Two stand out. Ms. Ruiz has more experience, but Mr. Chen has worked specifically with social media advertising.'],
        ['Woman', 'Let\'s invite both of them for a second interview and ask each to present a short campaign idea.'],
      ],
      questions: [
        ['What position are the speakers trying to fill?', ['Marketing coordinator', 'Sales manager', 'Graphic designer', 'Office assistant'], 0, '"the marketing coordinator position".'],
        ['What is mentioned about Mr. Chen?', ['He has relevant specialized experience.', 'He has the most experience overall.', 'He works at the company now.', 'He declined the offer.'], 0, '"has worked specifically with social media advertising".'],
        ['What does the woman decide to do?', ['Hold second interviews', 'Hire Ms. Ruiz immediately', 'Advertise the job again', 'Start a campaign herself'], 0, '"invite both of them for a second interview".'],
      ],
    },
    talk: {
      text: 'Attention, shoppers. Westfield Mall will close one hour early tonight, at 8 p.m., so that maintenance crews can repair the main escalator. All stores in the east wing will close at that time, but the cinema and the restaurants on the top floor will remain open until midnight and can be reached through the north entrance. Parking will be free after 6 p.m. tonight. We apologize for any inconvenience and thank you for shopping with us.',
      questions: [
        ['Why will the mall close early?', ['To repair an escalator', 'For a private event', 'Because of a power cut', 'For a holiday'], 0, '"so that maintenance crews can repair the main escalator".'],
        ['What will stay open until midnight?', ['The cinema and restaurants', 'The east wing stores', 'The parking office', 'The main entrance'], 0, '"the cinema and the restaurants on the top floor will remain open until midnight".'],
        ['What is offered tonight?', ['Free parking after 6 p.m.', 'Discounts in all stores', 'Free cinema tickets', 'A free meal'], 0, '"Parking will be free after 6 p.m. tonight".'],
      ],
    },
    sentences: [
      ['Under no circumstances ___ employees share their passwords.', ['should', 'they should', 'has', 'are'], 0, 'Đảo ngữ sau Under no circumstances: should + S + V.'],
      ['The proposal was rejected ___ insufficient funding.', ['owing to', 'because', 'although', 'so that'], 0, 'owing to + danh từ: do, vì.'],
      ['It is essential that the report ___ submitted on time.', ['be', 'is', 'will be', 'was'], 0, 'Giả định sau It is essential that: be + V3.'],
      ['The company\'s profits have increased ___ since the new CEO took over.', ['steadily', 'steady', 'steadiness', 'steadied'], 0, 'Trạng từ bổ nghĩa cho "increased".'],
      ['Ms. Patel, ___ joined the firm in 2015, now leads the Asia team.', ['who', 'whose', 'whom', 'which'], 0, 'who làm chủ ngữ của mệnh đề quan hệ.'],
      ['The new guidelines are ___ to reduce paper use by 40 percent.', ['expected', 'expecting', 'expect', 'expectation'], 0, 'be expected to: được dự kiến.'],
      ['___ the deadline approaching, the team worked through the weekend.', ['With', 'Since', 'Due', 'As'], 0, 'With + danh từ + V-ing: khi / vì (cấu trúc độc lập).'],
      ['We regret ___ you that the event has been canceled.', ['to inform', 'informing', 'inform', 'informed'], 0, 'regret to inform: lấy làm tiếc phải báo.'],
    ],
    completion: {
      title: 'Letter',
      text: 'Dear Valued Customer,\nWe are writing to let you know that your Platinum membership will (1) ___ on November 30. To continue enjoying priority booking and free cancellations, simply renew online before that date. (2) ___ Members who renew early will also receive a voucher for one free night at any of our hotels. We truly appreciate your (3) ___ and look forward to welcoming you again. Should you have any questions, our membership team is available 24 hours a (4) ___.\nKind regards,\nMira Hotels',
      questions: [
        [null, ['expire', 'expiring', 'expired', 'expiration'], 0, 'will + V nguyên mẫu.'],
        [null, ['The renewal fee remains unchanged at $95 per year.', 'Our first hotel opened in Lisbon.', 'Breakfast is served from 7 a.m.', 'Please return your room key.'], 0, 'Câu bổ sung thông tin về gia hạn (phí).'],
        [null, ['loyalty', 'loyal', 'loyally', 'loyalties'], 0, 'your + danh từ.'],
        [null, ['day', 'time', 'date', 'clock'], 0, '24 hours a day: suốt ngày đêm.'],
      ],
    },
    passages: [
      {
        title: 'Advertisement',
        text: 'LinguaPro Business English Courses\nImprove your workplace English with small-group classes led by experienced trainers. Our 10-week courses focus on meetings, negotiations, and presentations. Classes meet twice a week, either in the evening at our downtown center or live online. Companies that enroll five or more employees receive a 15% discount. A free level test is available on our website, and new courses begin on the first Monday of every month.',
        questions: [
          ['Who is the course mainly for?', ['Working professionals', 'Children', 'English teachers', 'Tourists'], 0, '"Improve your workplace English".'],
          ['How can companies receive a discount?', ['By enrolling at least five employees', 'By paying in advance', 'By taking the level test', 'By joining online'], 0, '"enroll five or more employees receive a 15% discount".'],
          ['What is true about the courses?', ['They can be taken online.', 'They last one year.', 'They meet every day.', 'They start only in January.'], 0, '"either in the evening at our downtown center or live online".'],
        ],
      },
      {
        title: 'E-mail',
        text: 'Hi Daniel,\nI reviewed the catering quotes for the client dinner on the 22nd. Bellini\'s is the cheapest, but they can\'t accommodate vegetarian guests, and at least six of our guests are vegetarian. Harvest Table costs about 10% more but offers a full vegetarian menu and includes service staff. I recommend we go with Harvest Table. If you agree, I\'ll confirm with them by Thursday, since they need a week\'s notice.\nBest,\nYuki',
        questions: [
          ['What is the e-mail mainly about?', ['Choosing a caterer', 'Inviting a client', 'Changing a dinner date', 'Hiring service staff'], 0, '"reviewed the catering quotes".'],
          ['Why does Yuki not recommend Bellini\'s?', ['It cannot serve vegetarian guests.', 'It is too expensive.', 'It is fully booked.', 'It has no service staff.'], 0, '"they can\'t accommodate vegetarian guests".'],
          ['Why does Yuki want to confirm by Thursday?', ['The caterer needs advance notice.', 'The client requested it.', 'The price will rise.', 'Daniel will be away.'], 0, '"they need a week\'s notice".'],
        ],
      },
    ],
  },
]

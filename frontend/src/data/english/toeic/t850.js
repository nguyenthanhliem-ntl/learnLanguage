// TOEIC practice tests, band 850–990 (Proficient): fine word choice, inversion, reduced clauses, idiomatic
// replies, multi-step inference in dense business texts. Format: see ./index.js
export default [
  {
    id: 1,
    qr: [
      ['Wasn\'t the merger supposed to be finalized by now?', ['The regulators requested additional documents.', 'It was a final offer.', 'Now is a good time.'], 0, 'Câu hỏi phủ định → lý do bị chậm (cơ quan quản lý yêu cầu thêm hồ sơ).'],
      ['Who\'ll be taking over the Asia accounts once Paul retires?', ['That hasn\'t been announced yet.', 'He\'s retiring in Spain.', 'The accounts are balanced.'], 0, 'Chưa công bố.'],
      ['I doubt we\'ll hit our sales target this quarter.', ['The holiday season usually gives us a boost.', 'The target was on the wall.', 'A quarter past nine.'], 0, 'Phản bác nhẹ: mùa lễ thường giúp tăng doanh số.'],
      ['Would it be possible to extend the deadline on the audit?', ['Not without approval from headquarters.', 'It was extended to the lobby.', 'The audit went well.'], 0, 'Có điều kiện: cần trụ sở chính duyệt.'],
      ['Why has the launch event been scaled back?', ['Sponsorship came in lower than expected.', 'At the convention center.', 'It was launched in May.'], 0, 'Lý do thu nhỏ quy mô: tài trợ thấp hơn dự kiến.'],
      ['You\'ve reviewed the vendor\'s terms, haven\'t you?', ['I\'m halfway through them.', 'The vendor is downstairs.', 'In simple terms, yes.'], 0, 'Câu hỏi đuôi → mới xem được một nửa.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Karim, I\'ve gone over the figures for the Lisbon expansion. If we lease the larger warehouse, our fixed costs rise by about eighteen percent.'],
        ['Man', 'True, but the smaller site would be at full capacity within a year, and moving again would be far more disruptive.'],
        ['Woman', 'That\'s a fair point. Could we negotiate a lease that lets us sublet part of the space until we need it?'],
        ['Man', 'It\'s worth asking. The landlord\'s agent mentioned they\'re keen to sign a long-term tenant, so we may have some leverage.'],
      ],
      questions: [
        ['What decision are the speakers discussing?', ['Which warehouse to lease', 'Whether to close the Lisbon office', 'How to reduce staff', 'When to hire an agent'], 0, 'Cân nhắc thuê kho lớn hay nhỏ.'],
        ['What is the man\'s concern about the smaller site?', ['It is too far away.', 'It would soon be too small.', 'It is more expensive.', 'It needs repairs.'], 1, '"at full capacity within a year".'],
        ['Why does the man think they may have leverage?', ['The market is weak.', 'The landlord wants a long-term tenant.', 'They have rented from him before.', 'The building is old.'], 1, '"they\'re keen to sign a long-term tenant".'],
      ],
    },
    talk: {
      text: 'Before we wrap up this quarter\'s review, I want to address the delays in our customer onboarding process. On average, new corporate clients now wait eleven days before their accounts are fully active, up from six last year. The bottleneck, frankly, isn\'t staffing — it\'s that each contract still passes through three separate approval steps, two of which duplicate the same compliance checks. Effective next month, legal and compliance will conduct a single joint review. We expect this to cut waiting times roughly in half. I\'ll circulate the revised workflow by Thursday, and I\'d ask department heads to flag any concerns before it takes effect.',
      questions: [
        ['What problem does the speaker describe?', ['A shortage of staff', 'Slow activation of new client accounts', 'A rise in client complaints about prices', 'Errors in contracts'], 1, 'Khách doanh nghiệp chờ 11 ngày mới kích hoạt tài khoản.'],
        ['According to the speaker, what causes the delay?', ['Too few employees', 'Repeated approval steps', 'Outdated software', 'Incomplete client documents'], 1, '"three separate approval steps, two of which duplicate the same compliance checks".'],
        ['What are department heads asked to do?', ['Hire more reviewers', 'Raise any objections in advance', 'Contact clients directly', 'Approve contracts faster'], 1, '"flag any concerns before it takes effect".'],
      ],
    },
    sentences: [
      ['So ___ was the demand for the new model that the factory added a night shift.', ['great', 'greatly', 'greatness', 'greater'], 0, 'Đảo ngữ So + adj + was + S + that...: So great was the demand.'],
      ['The consultant\'s recommendations, ___ implemented, could save the firm millions.', ['should they be', 'they should be', 'if they are being', 'were being'], 0, 'Đảo ngữ điều kiện: should they be implemented = if they are implemented.'],
      ['The two companies have agreed to ___ their differences through arbitration.', ['resolve', 'resolute', 'resolution', 'resolving'], 0, 'agree to + V: resolve differences (giải quyết bất đồng).'],
      ['The figures in the draft report are ___ with those released last month.', ['inconsistent', 'inconsistently', 'inconsistency', 'consist'], 0, 'be inconsistent with: không khớp với.'],
      ['Ms. Ivanova was promoted, ___ her outstanding performance in the Asian market.', ['in recognition of', 'in spite of', 'on behalf of', 'in place of'], 0, 'in recognition of: để ghi nhận.'],
      ['Under no circumstances ___ confidential data be shared with third parties.', ['should', 'it should', 'shouldn\'t', 'do'], 0, 'Under no circumstances + đảo ngữ: should + S + V.'],
      ['The merger is ___ to regulatory approval in both countries.', ['subject', 'subjected', 'subjective', 'subjecting'], 0, 'be subject to: tùy thuộc vào.'],
      ['The board\'s decision was ___ based on projected rather than actual earnings.', ['largely', 'large', 'largest', 'enlarge'], 0, 'Trạng từ bổ nghĩa cho "based": largely (phần lớn).'],
    ],
    completion: {
      title: 'Memo',
      text: 'To: Regional Managers\nRe: Travel expense policy\n\nIn light of rising costs, the following changes will apply from April 1. Economy class will be (1) ___ for all flights under six hours, regardless of seniority. Hotel bookings must be made through our corporate portal, (2) ___ an exception has been approved in advance by Finance. (3) ___ Receipts for all expenses above $25 must be submitted within 14 days of returning; late claims may not be (4) ___.\nFinance Department',
      questions: [
        [null, ['mandatory', 'mandate', 'mandated by', 'mandating'], 0, 'be mandatory: bắt buộc.'],
        [null, ['unless', 'whereas', 'so that', 'in case of'], 0, 'unless + mệnh đề: trừ khi.'],
        [null, ['This allows us to take advantage of negotiated rates.', 'Our company was founded forty years ago.', 'Many managers enjoy business travel.', 'Flights to Europe are often full.'], 0, 'Giải thích lý do đặt qua cổng công ty: tận dụng giá đã thương lượng.'],
        [null, ['reimbursed', 'reimbursing', 'reimbursement', 'reimburse'], 0, 'Bị động: may not be reimbursed (không được hoàn tiền).'],
      ],
    },
    passages: [
      {
        title: 'Report excerpt',
        text: 'Consumer Electronics: Market Outlook\nWhile global shipments of smartphones declined for the third consecutive year, the market for refurbished devices expanded by 14%. Analysts attribute this partly to longer upgrade cycles: consumers now keep a handset for an average of 40 months, compared with 28 months five years ago. Manufacturers have responded in different ways. Some, such as Veltra, have launched certified refurbishment programs of their own, whereas others continue to focus on premium models with higher margins. The report cautions, however, that refurbished sales alone are unlikely to offset falling revenues from new devices.',
        questions: [
          ['What trend is described?', ['Rising sales of new smartphones', 'Growth in the refurbished device market', 'Shorter upgrade cycles', 'Falling prices of premium models'], 1, 'Thị trường máy tân trang tăng 14%.'],
          ['What is one reason given for the trend?', ['Consumers keep their phones longer.', 'New phones have fewer features.', 'Repair costs have dropped.', 'Governments offer subsidies.'], 0, '"longer upgrade cycles".'],
          ['What does the report imply about manufacturers?', ['They all sell refurbished phones.', 'Refurbishment will not fully solve their revenue problem.', 'Premium models are losing money.', 'They plan to stop making new phones.'], 1, '"unlikely to offset falling revenues from new devices".'],
        ],
      },
      {
        title: 'E-mail exchange',
        text: 'From: Dana Whitfield\nTo: Leo Martins\nSubject: Q3 vendor review\n\nLeo,\nThanks for the draft. Before it goes to the steering committee, could you add a comparison of on-time delivery rates? Our current supplier\'s rate has slipped to 87%, which I suspect is the real driver behind the production delays, not the staff changes you mention on page 4. If the data supports that, the case for re-tendering becomes much stronger.\nDana\n\n— Reply —\nDana, I\'ll pull the delivery data from the logistics system today. Note that the 87% figure excludes partial shipments; if we count those as late, the rate falls to 81%.\nLeo',
        questions: [
          ['What does Dana ask Leo to add?', ['Staff changes', 'Delivery performance figures', 'A list of new suppliers', 'Production costs'], 1, '"a comparison of on-time delivery rates".'],
          ['What does Dana suspect?', ['Staff changes caused the delays.', 'The supplier\'s late deliveries caused the delays.', 'The committee will reject the report.', 'The data is incorrect.'], 1, '"which I suspect is the real driver behind the production delays".'],
          ['What does Leo\'s reply suggest?', ['The supplier\'s performance may be even worse.', 'The delivery data is unavailable.', 'Partial shipments are always on time.', 'Re-tendering is unnecessary.'], 0, 'Tính cả giao một phần là trễ thì tỷ lệ chỉ còn 81% → còn tệ hơn.'],
        ],
      },
    ],
  },
  {
    id: 2,
    qr: [
      ['How did the investors react to the restructuring plan?', ['Cautiously, from what I gather.', 'They invested in real estate.', 'The plan is on the server.'], 0, '"from what I gather" = theo tôi biết.'],
      ['Should we run the ad campaign in print as well as online?', ['Our audience is mostly under thirty.', 'Yes, print two copies.', 'It ran for a week.'], 0, 'Trả lời gián tiếp: khách hàng trẻ → chủ yếu online.'],
      ['The keynote speaker\'s flight has been canceled.', ['Could she join by video link?', 'The keynote was excellent.', 'Cancel my subscription.'], 0, 'Đề xuất giải pháp thay thế.'],
      ['Aren\'t the new hires supposed to shadow senior staff this week?', ['That\'s been pushed to next week.', 'They\'re sitting in the shade.', 'Senior staff only.'], 0, 'Lịch đã bị dời.'],
      ['What\'s holding up the approval of the budget?', ['Finance wants a more detailed breakdown.', 'It was held in the boardroom.', 'About two million dollars.'], 0, '"What\'s holding up" = điều gì làm chậm.'],
      ['I\'d rather not commit to a delivery date yet.', ['Then let\'s give the client a range instead.', 'The date was committed.', 'Yes, it\'s already delivered.'], 0, 'Đề xuất: đưa khoảng thời gian thay vì ngày cụ thể.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Priya, I read your draft of the sustainability report. The section on emissions is strong, but the water-usage figures stop at 2022.'],
        ['Woman', 'I know. Our Mexico plant switched metering systems last year, and they haven\'t reconciled the old and new data yet.'],
        ['Man', 'The auditors will notice the gap. Could we include a note explaining the change, and publish an addendum once the figures are verified?'],
        ['Woman', 'That\'s probably our best option. I\'ll draft the note and run it past legal before Friday.'],
      ],
      questions: [
        ['What is missing from the report?', ['Emissions data', 'Recent water-usage figures', 'The auditors\' comments', 'Information about Mexico\'s staff'], 1, '"the water-usage figures stop at 2022".'],
        ['Why is the information missing?', ['A plant changed its measuring system.', 'The plant was closed.', 'The auditors lost the data.', 'Legal blocked its release.'], 0, '"switched metering systems ... haven\'t reconciled the old and new data".'],
        ['What will the woman do?', ['Delay the report', 'Write an explanatory note', 'Visit the Mexico plant', 'Contact the auditors'], 1, '"I\'ll draft the note and run it past legal".'],
      ],
    },
    talk: {
      text: 'Welcome back to Business Today. Our guest this morning is Ingrid Solberg, whose furniture company, Nordhem, has achieved something unusual: it has grown its revenue every year for a decade without spending a single dollar on traditional advertising. Instead, Nordhem invests heavily in what Ms. Solberg calls "repair-first design" — products built so that any part can be replaced by the owner. Customers, she argues, become the company\'s most effective marketers. After the break, she\'ll explain why she believes this approach would work in industries far beyond furniture.',
      questions: [
        ['What is unusual about Nordhem?', ['It sells only online.', 'It has grown without traditional advertising.', 'It was founded ten years ago.', 'It makes furniture from recycled materials.'], 1, '"without spending a single dollar on traditional advertising".'],
        ['What does "repair-first design" mean?', ['Products are repaired for free.', 'Owners can replace any part themselves.', 'Products are tested many times.', 'Old furniture is collected and resold.'], 1, '"any part can be replaced by the owner".'],
        ['What will Ms. Solberg discuss after the break?', ['Her company\'s history', 'Applying her approach to other industries', 'Next year\'s products', 'Her advertising budget'], 1, '"why ... this approach would work in industries far beyond furniture".'],
      ],
    },
    sentences: [
      ['Little ___ that the small start-up would one day acquire its largest rival.', ['did anyone expect', 'anyone expected', 'expected anyone', 'anyone did expect'], 0, 'Little + đảo ngữ: did anyone expect.'],
      ['The new CFO is known for her ___ approach to cost control.', ['meticulous', 'meticulously', 'meticulousness', 'meticulosity'], 0, 'Trước danh từ "approach" cần tính từ.'],
      ['___ the delays, the contractor has agreed to waive the late fees.', ['Given', 'Despite of', 'Owing', 'Because'], 0, 'Given + danh từ: xét đến, vì.'],
      ['The proposal, ___ merits are widely acknowledged, still lacks funding.', ['whose', 'which', 'that', 'its'], 0, 'whose merits: những ưu điểm của nó.'],
      ['Had it not been for the timely intervention of the IT team, the data ___.', ['would have been lost', 'would be lost', 'had been lost', 'will have been lost'], 0, 'Điều kiện loại 3 đảo ngữ → would have been + V3.'],
      ['The firm\'s expansion into Asia was ___ by a shortage of qualified staff.', ['hampered', 'hampering', 'hamper', 'hampers'], 0, 'Bị động: was hampered by (bị cản trở bởi).'],
      ['Shareholders were informed of the decision ___ the annual meeting.', ['in advance of', 'in view of', 'by means of', 'in lieu of'], 0, 'in advance of: trước (sự kiện).'],
      ['The two proposals differ ___ in their approach to risk.', ['markedly', 'marked', 'marking', 'markedness'], 0, 'Trạng từ bổ nghĩa động từ "differ": markedly (rõ rệt).'],
    ],
    completion: {
      title: 'Letter',
      text: 'Dear Mr. Thornton,\nWe have reviewed your complaint regarding the installation of the climate-control system at your Leeds facility. Our records confirm that the work was completed four days later than (1) ___ in the contract. While the delay was (2) ___ attributable to a supplier shortage beyond our control, we accept that our communication with your team was inadequate. (3) ___ As a gesture of goodwill, we will extend the warranty on the system by twelve months at no additional cost. We trust this (4) ___ your concerns.\nYours sincerely,\nAlicia Moreno, Customer Relations',
      questions: [
        [null, ['stipulated', 'stipulating', 'stipulation', 'stipulate'], 0, 'than (was) stipulated: so với quy định (bị động rút gọn).'],
        [null, ['partly', 'part', 'partial', 'parting'], 0, 'Trạng từ bổ nghĩa cho "attributable": partly (một phần).'],
        [null, ['We have since introduced weekly progress updates for all clients.', 'The Leeds facility opened in 2015.', 'Our suppliers are located in several countries.', 'Climate-control systems are expensive to run.'], 0, 'Nêu biện pháp khắc phục việc liên lạc kém — hợp mạch nhất.'],
        [null, ['addresses', 'addressing', 'addressed', 'to address'], 0, 'We trust (that) this + V (hiện tại đơn, ngôi 3 số ít): addresses.'],
      ],
    },
    passages: [
      {
        title: 'Article',
        text: 'Four-Day Week Trial Yields Mixed Results\nA six-month trial of a four-day working week at 30 mid-sized firms has produced encouraging but uneven results, according to researchers at Halden University. Firms in software and design reported stable or improved output, along with sharp drops in staff turnover. By contrast, companies in logistics and customer service struggled to maintain coverage and, in several cases, had to hire additional part-time workers, which eroded the expected savings. The researchers concluded that the model "works best where output, rather than hours, is the main measure of performance."',
        questions: [
          ['What did software and design firms experience?', ['Higher costs', 'Lower staff turnover', 'More customer complaints', 'Reduced output'], 1, '"sharp drops in staff turnover".'],
          ['Why did savings fall in some sectors?', ['Extra workers had to be hired.', 'Salaries were increased.', 'Offices were open longer.', 'Productivity rose too quickly.'], 0, '"had to hire additional part-time workers, which eroded the expected savings".'],
          ['Which type of job would the researchers consider most suitable for the model?', ['A call-center agent paid by the hour', 'A designer judged on finished projects', 'A warehouse worker on fixed shifts', 'A receptionist covering opening hours'], 1, 'Hiệu quả nhất khi đánh giá theo kết quả, không theo giờ.'],
        ],
      },
      {
        title: 'Notice and e-mail',
        text: 'NOTICE – Westbridge Conference Centre\nFrom 1 March, cancellations made less than 30 days before an event will incur a fee of 50% of the room hire. Cancellations within 7 days will be charged in full.\n\n— E-mail —\nFrom: Tom Askew\nTo: Events team\nOur client has asked to cancel the product launch booked at Westbridge for 20 March. Today is 25 February. Please confirm the cancellation with the venue today, before the new terms apply, and let me know the outcome.',
        questions: [
          ['When do the new cancellation terms start?', ['20 February', '25 February', '1 March', '20 March'], 2, '"From 1 March".'],
          ['Why does Mr. Askew want the cancellation confirmed today?', ['The client is leaving tomorrow.', 'To avoid the new fees.', 'The venue closes in March.', 'The event is tomorrow.'], 1, '"before the new terms apply".'],
          ['If the cancellation were made on 2 March, what would most likely happen?', ['No fee would be charged.', 'Half the room hire would be charged.', 'The full room hire would be charged.', 'The booking would be moved.'], 1, 'Ngày 2/3 cách sự kiện 18 ngày: dưới 30 ngày nhưng trên 7 ngày → 50%.'],
        ],
      },
    ],
  },
  {
    id: 3,
    qr: [
      ['Hasn\'t the board signed off on the restructuring plan?', ['They\'re waiting on the legal team\'s assessment.', 'The board is made of oak.', 'Yes, I signed for the delivery.'], 0, 'Câu hỏi phủ định → chưa, còn chờ bộ phận pháp lý đánh giá.'],
      ['Shall I forward the complaint to customer relations, or handle it myself?', ['It\'d be best to keep them in the loop.', 'Yes, it was a long complaint.', 'They relate well to customers.'], 0, 'Câu hỏi lựa chọn → nên báo cho bộ phận đó biết.'],
      ['The new pricing model seems a bit aggressive.', ['We\'ve benchmarked it against three competitors.', 'The model arrived late.', 'He\'s usually very calm.'], 0, 'Phản hồi lo ngại: đã so sánh với đối thủ.'],
      ['How did the pilot program go in the northern region?', ['Uptake was slower than we\'d hoped.', 'The pilot landed safely.', 'It\'s north of the river.'], 0, '"How did ... go" → đánh giá kết quả.'],
      ['Do you happen to know when the quarterly figures will be released?', ['Investor relations should have a date.', 'I happen to like figures.', 'Every quarter.'], 0, 'Trả lời gián tiếp: hỏi bộ phận quan hệ nhà đầu tư.'],
      ['Why was the product demo cut short?', ['The projector kept overheating.', 'It was a short product.', 'Right after lunch.'], 0, '"Why" → lý do.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Irene, the auditors flagged that several of our subsidiaries are still using different accounting software.'],
        ['Woman', 'I know. Consolidating the accounts each quarter takes the finance team almost two extra weeks.'],
        ['Man', 'Migrating everyone to one platform would cost around four hundred thousand, though, and the Brazil office is mid-way through its fiscal year.'],
        ['Woman', 'Then let\'s phase it in: start with the European units in January and bring Brazil on board once their year closes.'],
      ],
      questions: [
        ['What issue did the auditors raise?', ['Inconsistent accounting systems', 'Missing financial records', 'Excessive travel expenses', 'Late tax payments'], 0, '"subsidiaries are still using different accounting software".'],
        ['Why is the Brazil office mentioned?', ['Its timing makes an immediate change difficult.', 'It has the highest costs.', 'It already uses the new platform.', 'It requested the change.'], 0, '"mid-way through its fiscal year".'],
        ['What does the woman propose?', ['A gradual rollout', 'Hiring more accountants', 'Delaying the audit', 'Canceling the migration'], 0, '"let\'s phase it in".'],
      ],
    },
    talk: {
      text: 'Good afternoon, and thank you for joining this investor call. Revenue for the third quarter came in at 212 million dollars, slightly below analyst expectations, largely because shipments to two key retail partners were delayed into October. Those orders have since been fulfilled, so we anticipate a correspondingly stronger fourth quarter. Our operating margin, meanwhile, improved by two points thanks to the automation of our packaging lines. We are therefore reaffirming our full-year guidance. I\'ll now hand over to our chief financial officer, who will take your questions.',
      questions: [
        ['Why was third-quarter revenue lower than expected?', ['Some shipments were postponed.', 'Prices were reduced.', 'A partner went bankrupt.', 'A factory was closed.'], 0, '"shipments ... were delayed into October".'],
        ['What improved the operating margin?', ['Automation of packaging', 'Lower raw material costs', 'Staff reductions', 'New retail partners'], 0, '"thanks to the automation of our packaging lines".'],
        ['What does the speaker imply about the full-year results?', ['They should still meet earlier forecasts.', 'They will be revised downward.', 'They will not be published.', 'They depend on a new product.'], 0, '"reaffirming our full-year guidance".'],
      ],
    },
    sentences: [
      ['Scarcely had the new CEO taken office ___ she announced a sweeping reorganization.', ['when', 'than', 'then', 'that'], 0, 'Scarcely had ... when: vừa mới ... thì.'],
      ['The firm\'s reputation for discretion is ___ to its success with high-profile clients.', ['integral', 'integrate', 'integrally', 'integration'], 0, 'be integral to: không thể thiếu đối với.'],
      ['The report ___ the importance of investing in employee training.', ['underscores', 'undergoes', 'undertakes', 'underlies'], 0, 'underscore: nhấn mạnh.'],
      ['___ the supplier fail to meet the deadline, a penalty clause will apply.', ['Should', 'If', 'Were', 'Had'], 0, 'Đảo ngữ điều kiện: Should + S + V = If S V.'],
      ['Market conditions remain volatile; ___, we are proceeding with caution.', ['accordingly', 'nevertheless', 'otherwise', 'instead'], 0, 'accordingly: vì vậy (hệ quả).'],
      ['The proposal was ___ dismissed without any serious discussion.', ['summarily', 'summary', 'summarize', 'summation'], 0, 'summarily dismissed: bị bác bỏ ngay lập tức.'],
      ['Little ___ that the startup would one day acquire its largest rival.', ['did anyone suspect', 'anyone suspected', 'anyone did suspect', 'suspected anyone'], 0, 'Đảo ngữ sau Little: did + S + V.'],
      ['All figures are provisional and ___ to revision.', ['subject', 'liable for', 'subjected', 'reliant'], 0, 'be subject to revision: có thể được điều chỉnh.'],
    ],
    completion: {
      title: 'Memo',
      text: 'To: All Staff\nRe: Flexible working pilot\n\nFollowing the positive results of the six-month trial in our Dublin office, the flexible working scheme will be (1) ___ to all locations from September. Employees may work remotely up to two days per week, (2) ___ their manager\'s agreement. (3) ___ Core hours, during which everyone must be reachable, will remain 10 a.m. to 3 p.m. We will review the scheme in a year and welcome (4) ___ feedback in the meantime.\nHuman Resources',
      questions: [
        [null, ['extended', 'extensive', 'extending', 'extent'], 0, 'will be extended to: được mở rộng ra.'],
        [null, ['subject to', 'regardless of', 'in spite of', 'on behalf of'], 0, 'subject to: tùy thuộc vào (sự đồng ý).'],
        [null, ['Requests should be submitted through the HR portal.', 'Our Dublin office opened in 2004.', 'Many employees enjoy cycling to work.', 'The cafeteria menu will change in September.'], 0, 'Câu hướng dẫn cách đăng ký, nối mạch với điều kiện phía trước.'],
        [null, ['constructive', 'construct', 'construction', 'constructively'], 0, 'Tính từ bổ nghĩa cho "feedback".'],
      ],
    },
    passages: [
      {
        title: 'Article',
        text: 'Shipping group Nordhavn has abandoned plans to build a second terminal in Rotterdam, citing weaker-than-expected freight volumes. The decision marks a reversal from last year, when chief executive Lars Bekker described the expansion as "essential to our long-term competitiveness." Analysts note that container rates have fallen nearly 40 percent since their peak, squeezing margins across the industry. Nordhavn says the funds will instead go toward converting part of its fleet to lower-emission fuels, a move that may help it comply with stricter European regulations due in 2028.',
        questions: [
          ['What has Nordhavn decided?', ['Not to build a new terminal', 'To move its headquarters', 'To buy a rival company', 'To raise container rates'], 0, '"abandoned plans to build a second terminal".'],
          ['What is implied about Lars Bekker\'s earlier view?', ['It has not been borne out by events.', 'It was shared by all analysts.', 'It concerned fuel prices.', 'It led to his resignation.'], 0, 'Năm ngoái coi mở rộng là thiết yếu, nay đảo ngược.'],
          ['What is one likely benefit of the new spending plan?', ['Meeting upcoming environmental rules', 'Lower freight rates for customers', 'Faster port operations', 'Hiring more sailors'], 0, '"may help it comply with stricter European regulations".'],
        ],
      },
      {
        title: 'E-mail',
        text: 'From: Priya Raman\nTo: Event Team\nSubject: Summit venue\n\nAll,\nThe Harbourview Centre has confirmed availability for June 3–4, but only for 350 delegates, whereas we are forecasting closer to 420. The Grand Atrium can accommodate everyone, though it is a 40-minute drive from the airport and around 15% more expensive. Before we commit, I\'d like Tom to check whether Harbourview could open its adjoining exhibition hall for overflow seating. If that isn\'t feasible, I\'m inclined to go with the Atrium and arrange shuttle buses.\nPriya',
        questions: [
          ['What is the main drawback of the Harbourview Centre?', ['Its capacity is insufficient.', 'It is far from the airport.', 'It is the most expensive option.', 'It is not available in June.'], 0, '"only for 350 delegates, whereas we are forecasting closer to 420".'],
          ['What is Tom asked to do?', ['Find out about extra space at Harbourview', 'Book shuttle buses', 'Negotiate a lower price', 'Contact the delegates'], 0, '"check whether Harbourview could open its adjoining exhibition hall".'],
          ['Why would shuttle buses be arranged?', ['To offset the Atrium\'s distance from the airport', 'Because Harbourview has no parking', 'To transport exhibition materials', 'Because delegates requested them'], 0, 'Atrium cách sân bay 40 phút → bố trí xe đưa đón.'],
        ],
      },
    ],
  },
  {
    id: 4,
    qr: [
      ['Couldn\'t we outsource the payroll processing?', ['We looked into it, but the savings were marginal.', 'The payroll is processed on Fridays.', 'Yes, it\'s out of the source.'], 0, 'Đề xuất → đã xem xét, tiết kiệm không đáng kể.'],
      ['Who authorized the change to the delivery schedule?', ['It came straight from the logistics director.', 'Every Tuesday and Thursday.', 'I\'m authorized to drive.'], 0, '"Who" → người.'],
      ['I\'m not convinced the survey sample is large enough.', ['We could extend it to the Midwest stores.', 'The sample was free.', 'It\'s a large survey office.'], 0, 'Đáp lại lo ngại: mở rộng mẫu.'],
      ['Is the keynote speaker confirmed, or are we still waiting to hear?', ['Her agent is finalizing the details.', 'Yes, she speaks well.', 'The keynote was inspiring.'], 0, 'Trả lời gián tiếp: gần chốt, người đại diện đang hoàn tất.'],
      ['When does the non-compete clause expire?', ['Twelve months after the contract ends.', 'It\'s a strict clause.', 'We don\'t compete in Asia.'], 0, '"When" → thời điểm.'],
      ['You\'ll be presenting the findings yourself, won\'t you?', ['Actually, Mei Lin will, since she led the analysis.', 'Yes, it was a nice present.', 'They found it yesterday.'], 0, 'Câu hỏi đuôi → không, người khác trình bày.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Oscar, the client wants to bring the software launch forward by three weeks to coincide with their trade show.'],
        ['Man', 'That\'s ambitious. We\'d have to drop the second round of user testing, and that\'s where we usually catch the most bugs.'],
        ['Woman', 'What if we launched a limited version at the show – just the core modules – and released the rest on the original date?'],
        ['Man', 'That could work. I\'ll check with the developers whether the core modules can be separated cleanly.'],
      ],
      questions: [
        ['Why does the client want an earlier launch?', ['To match a trade show', 'To beat a competitor', 'To reduce costs', 'To meet a legal deadline'], 0, '"to coincide with their trade show".'],
        ['What concern does the man raise?', ['Quality testing would be cut.', 'The budget would increase.', 'The client might cancel.', 'The trade show is too far away.'], 0, '"drop the second round of user testing".'],
        ['What will the man most likely do next?', ['Consult the developers', 'Call the client', 'Cancel the trade show', 'Start user testing'], 0, '"I\'ll check with the developers".'],
      ],
    },
    talk: {
      text: 'Thank you all for coming to this briefing on our supplier code of conduct. Over the past year, two of our tier-one suppliers were found to have subcontracted work to factories that we had never inspected. Neither case involved serious violations, but they exposed a gap in our oversight. From next quarter, suppliers will be required to disclose all subcontractors in advance, and any unauthorized subcontracting will be treated as a breach of contract. Our sourcing teams will receive training on the new procedures next month, and I\'ll be asking each of you to brief your key suppliers personally.',
      questions: [
        ['What problem led to the new rules?', ['Suppliers used uninspected subcontractors.', 'Suppliers raised their prices.', 'Products failed safety tests.', 'Deliveries were late.'], 0, '"subcontracted work to factories that we had never inspected".'],
        ['What does the speaker say about the two cases?', ['They were not severe.', 'They led to lawsuits.', 'They were reported in the media.', 'They involved the same factory.'], 0, '"Neither case involved serious violations".'],
        ['What are listeners asked to do?', ['Inform their main suppliers directly', 'Inspect factories next month', 'Find new suppliers', 'Write a report'], 0, '"brief your key suppliers personally".'],
      ],
    },
    sentences: [
      ['Not only ___ the deadline, but they also came in under budget.', ['did the team meet', 'the team met', 'met the team', 'the team did meet'], 0, 'Đảo ngữ sau Not only: did + S + V.'],
      ['The new regulations will have far-reaching ___ for small exporters.', ['implications', 'implicates', 'implicitly', 'implicit'], 0, 'implications for: hệ lụy đối với.'],
      ['Had it not been for the timely intervention of the auditors, the fraud ___ undetected.', ['would have gone', 'would go', 'had gone', 'will have gone'], 0, 'Điều kiện loại 3 (đảo ngữ): would have + V3.'],
      ['The CFO was ___ in her assessment of the company\'s financial position.', ['candid', 'candidly', 'candor', 'candidate'], 0, 'Tính từ sau be: candid (thẳng thắn).'],
      ['Investors were reassured, ___ the share price recovered by the end of the day.', ['and', 'yet', 'although', 'unless'], 0, 'and: nối hai mệnh đề cùng chiều (yên tâm → giá hồi phục).'],
      ['Any discrepancies should be brought to the ___ of the finance team immediately.', ['attention', 'attentive', 'attend', 'attendance'], 0, 'bring to the attention of: báo cho ... biết.'],
      ['The merger talks collapsed, ___ both sides\' assurances that a deal was close.', ['notwithstanding', 'nevertheless', 'although', 'whereas'], 0, 'notwithstanding + danh từ (đặt sau mệnh đề cũng được): bất chấp.'],
      ['The board will convene ___ to discuss the takeover bid.', ['shortly', 'short', 'shortage', 'shorten'], 0, 'Trạng từ shortly: sắp, ngay sau đây.'],
    ],
    completion: {
      title: 'Press release',
      text: 'Calderon Pharmaceuticals today announced that its new allergy treatment has received regulatory approval in the European Union. The drug, (1) ___ will be marketed under the name Clarivex, reduced symptoms in 78% of patients during clinical trials. (2) ___ Commercial production is set to begin at the company\'s Valencia plant next month, with the first shipments expected to reach pharmacies (3) ___ the summer. Calderon has also applied for approval in Canada and Japan, where decisions are (4) ___ early next year.',
      questions: [
        [null, ['which', 'what', 'who', 'that'], 0, 'Mệnh đề quan hệ không xác định (có dấu phẩy) dùng which.'],
        [null, ['Side effects were mild and reported by fewer than 5% of participants.', 'The Valencia plant has a large car park.', 'Many people suffer from colds in winter.', 'Calderon was founded by two brothers.'], 0, 'Câu bổ sung kết quả thử nghiệm (tác dụng phụ).'],
        [null, ['by', 'until', 'since', 'among'], 0, 'by the summer: trước / muộn nhất mùa hè.'],
        [null, ['expected', 'expecting', 'expectation', 'expectant'], 0, 'be expected: được dự kiến.'],
      ],
    },
    passages: [
      {
        title: 'Memo',
        text: 'To: Regional Sales Directors\nFrom: Chief Commercial Officer\nRe: Discount approvals\n\nAn internal review has found that discounts above 20% were granted on nearly a third of last year\'s contracts, often without documented justification. While some flexibility is necessary to win competitive bids, the practice has eroded our margins by an estimated 3 points. Effective immediately, any discount exceeding 15% will require my written approval, together with a short note explaining the competitive situation. Directors who believe this will hamper ongoing negotiations should contact me directly this week.',
        questions: [
          ['What did the internal review find?', ['Large discounts were often poorly justified.', 'Sales targets were too low.', 'Contracts were signed late.', 'Competitors had lowered prices.'], 0, '"often without documented justification".'],
          ['What is the new threshold requiring approval?', ['Discounts above 15%', 'Discounts above 20%', 'Contracts above 3 million', 'Any discount at all'], 0, '"any discount exceeding 15% will require my written approval".'],
          ['What does the writer acknowledge?', ['Some discounting is needed to stay competitive.', 'The review contained errors.', 'Margins have improved.', 'Directors should stop negotiating.'], 0, '"some flexibility is necessary to win competitive bids".'],
        ],
      },
      {
        title: 'Online review',
        text: 'I\'ve stayed at the Meridian Suites four times on business, and until this visit I would have rated it five stars without hesitation. The rooms are still spotless and the location is unbeatable. However, since the recent change of management, the business lounge has been closed on weekends and breakfast is no longer included in the corporate rate. When I raised this at the front desk, the staff were sympathetic but clearly had no authority to make exceptions. I\'ll probably return, but I\'ll be comparing prices more carefully next time. – J. Moreau',
        questions: [
          ['What is the writer\'s attitude toward the hotel now?', ['Less enthusiastic than before', 'Completely negative', 'Unchanged', 'Indifferent'], 0, 'Trước đây 5 sao, nay vẫn quay lại nhưng sẽ so giá → bớt hài lòng.'],
          ['What changed after new management took over?', ['Some corporate benefits were removed.', 'Rooms became less clean.', 'The hotel moved.', 'Staff became rude.'], 0, 'Phòng chờ đóng cuối tuần, bỏ bữa sáng trong giá doanh nghiệp.'],
          ['What is implied about the front desk staff?', ['They could not change the policy.', 'They ignored the complaint.', 'They offered a refund.', 'They were newly hired.'], 0, '"clearly had no authority to make exceptions".'],
        ],
      },
    ],
  },
  {
    id: 5,
    qr: [
      ['Why are we switching freight forwarders?', ['Our current one can\'t handle the new routes.', 'Forward to the next page.', 'Since early March.'], 0, '"Why" → lý do.'],
      ['Didn\'t legal raise concerns about the warranty wording?', ['They did, and it\'s been revised.', 'The warranty lasts two years.', 'I\'m not concerned about the weather.'], 0, 'Câu hỏi phủ định → có, đã sửa.'],
      ['Would you prefer to brief the client by phone or in person?', ['A video call might be the best compromise.', 'Yes, I prefer it.', 'The client is a person.'], 0, 'Câu hỏi lựa chọn → phương án thứ ba.'],
      ['These projections assume no change in interest rates.', ['Then we should model a few alternative scenarios.', 'The projector is broken.', 'I\'m very interested.'], 0, 'Đáp lại nhận xét bằng đề xuất phù hợp.'],
      ['How long will the system upgrade take?', ['It depends on how much data needs migrating.', 'It\'s a long system.', 'About ten users.'], 0, '"How long" → phụ thuộc lượng dữ liệu.'],
      ['Has anyone followed up with the unsuccessful bidders?', ['Patricia sent them feedback letters yesterday.', 'The bid was successful.', 'Follow me, please.'], 0, 'Trả lời: đã có người làm.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hannah, our customer retention rate has dropped to 71% – down from 80% a year ago.'],
        ['Woman', 'The exit surveys point to onboarding. New customers say they don\'t understand half of the features in their first month.'],
        ['Man', 'So they\'re leaving before they see the value. Could we assign a dedicated adviser to each new account for the first sixty days?'],
        ['Woman', 'That would be expensive across the board. Let\'s trial it with our enterprise clients first and measure the results.'],
      ],
      questions: [
        ['What problem are the speakers discussing?', ['Customers are not renewing.', 'Sales staff are leaving.', 'A product has defects.', 'Prices are too high.'], 0, '"customer retention rate has dropped".'],
        ['According to the woman, why are customers leaving?', ['They struggle to learn the product.', 'They found cheaper alternatives.', 'Customer service is rude.', 'The product is unreliable.'], 0, '"they don\'t understand half of the features".'],
        ['What does the woman suggest?', ['Testing the idea with a limited group', 'Hiring advisers for every account', 'Cutting prices', 'Redesigning the product'], 0, '"trial it with our enterprise clients first".'],
      ],
    },
    talk: {
      text: 'Welcome to the second day of the Logistics Innovation Forum. Before we start, a few changes to the program. This morning\'s panel on autonomous trucking has been moved to Hall C, as we\'ve had far more registrations than Hall B can hold. Dr. Amina Yusuf, who was due to speak at eleven, has been delayed by a flight cancellation; she will now give her talk remotely, at the same time. Finally, the networking reception tonight will start thirty minutes later than printed, at seven thirty, to allow time for the closing awards.',
      questions: [
        ['Why has the panel been moved?', ['Demand exceeded the room\'s capacity.', 'Hall B is being repaired.', 'A speaker requested it.', 'The equipment failed.'], 0, '"far more registrations than Hall B can hold".'],
        ['What is said about Dr. Yusuf\'s talk?', ['It will be delivered online.', 'It has been canceled.', 'It will start later.', 'It will be given by someone else.'], 0, '"she will now give her talk remotely, at the same time".'],
        ['Why will the reception start later?', ['To make room for an awards event', 'Because the caterers are late', 'Because of a flight delay', 'To allow speakers to rest'], 0, '"to allow time for the closing awards".'],
      ],
    },
    sentences: [
      ['___ the volatility of the market, the fund\'s returns have been remarkably stable.', ['Given', 'Although', 'Provided', 'Unless'], 0, 'Given + danh từ: xét đến (dù thị trường biến động).'],
      ['The new CEO is widely ___ with having turned the company around.', ['credited', 'credible', 'credit', 'crediting'], 0, 'be credited with: được ghi công.'],
      ['Were the company ___ its prices, it would lose many loyal customers.', ['to raise', 'raising', 'raise', 'raised'], 0, 'Đảo ngữ Were + S + to V (giả định tương lai).'],
      ['The agreement was reached after ___ negotiations lasting several months.', ['protracted', 'protracting', 'protract', 'protraction'], 0, 'protracted: kéo dài.'],
      ['Employees are ___ to treat all client information as confidential.', ['obliged', 'obliging', 'obligation', 'obligatory'], 0, 'be obliged to: có nghĩa vụ.'],
      ['It was the logistics team, ___ the sales team, that identified the problem.', ['rather than', 'other than', 'instead', 'more than'], 0, 'rather than: chứ không phải.'],
      ['The launch was delayed ___ unforeseen technical difficulties.', ['on account of', 'in view that', 'as a result', 'so as'], 0, 'on account of + danh từ: vì.'],
      ['Such ___ the response to the offer that it was withdrawn within hours.', ['was', 'is it', 'did', 'had'], 0, 'Đảo ngữ Such + be + S + that.'],
    ],
    completion: {
      title: 'Letter',
      text: 'Dear Ms. Albrecht,\nThank you for your application for the position of Head of Procurement. The selection panel was impressed by your (1) ___ experience in managing international supply chains. (2) ___ We would therefore like to invite you to a final interview on May 14, (3) ___ which you will be asked to present a cost-reduction strategy for one of our product lines. Please confirm your attendance at your earliest (4) ___.\nYours sincerely,\nKlaus Berger, HR Director',
      questions: [
        [null, ['extensive', 'extend', 'extension', 'extensively'], 0, 'Tính từ bổ nghĩa cho "experience".'],
        [null, ['Your track record in supplier negotiations was particularly noted.', 'Our headquarters are located in Munich.', 'Many candidates applied last year.', 'Procurement is a challenging field.'], 0, 'Câu nối ý khen kinh nghiệm → mời phỏng vấn.'],
        [null, ['during', 'while', 'meanwhile', 'throughout of'], 0, 'during which: trong buổi đó.'],
        [null, ['convenience', 'convenient', 'conveniently', 'convene'], 0, 'at your earliest convenience: sớm nhất có thể.'],
      ],
    },
    passages: [
      {
        title: 'Report excerpt',
        text: 'Remote Work Survey – Key Findings\nOf the 2,400 employees surveyed, 64% reported higher productivity when working from home at least two days a week. However, the effect was far less pronounced among staff in their first year with the company, who cited a lack of informal learning opportunities. Managers, for their part, expressed concern that collaboration across departments had declined. The authors recommend designating specific "anchor days" on which entire teams are present, rather than leaving office attendance entirely to individual choice.',
        questions: [
          ['What group benefited least from remote work?', ['Newer employees', 'Managers', 'Senior staff', 'Sales teams'], 0, '"less pronounced among staff in their first year".'],
          ['What concern did managers raise?', ['Less cooperation between departments', 'Higher office costs', 'Lower employee satisfaction', 'Security risks'], 0, '"collaboration across departments had declined".'],
          ['What do the authors recommend?', ['Coordinated office days for teams', 'Ending remote work', 'Fully individual schedules', 'Longer probation periods'], 0, '"designating specific anchor days".'],
        ],
      },
      {
        title: 'E-mail exchange',
        text: 'From: Marco Bellini\nTo: Sara Kim\nSubject: Packaging redesign\n\nSara,\nThe redesigned packaging tested well with focus groups, but the printing quote has come in 12% above budget. One option is to drop the metallic finish, which accounts for most of the extra cost. Could you ask the marketing team whether they consider it essential?\nMarco\n\n— Reply —\nMarco, marketing say the finish is central to the premium positioning. They suggest we absorb the cost this year and renegotiate with the printer once volumes increase.\nSara',
        questions: [
          ['What problem does Marco report?', ['Printing costs exceed the budget.', 'Focus groups disliked the design.', 'The printer is unavailable.', 'Sales volumes have fallen.'], 0, '"12% above budget".'],
          ['Why does marketing want to keep the metallic finish?', ['It supports the brand\'s premium image.', 'It is cheaper in the long run.', 'Customers requested it.', 'It protects the product.'], 0, '"central to the premium positioning".'],
          ['What does marketing propose?', ['Accepting the higher cost for now', 'Changing printers immediately', 'Removing the finish', 'Delaying the launch'], 0, '"absorb the cost this year and renegotiate".'],
        ],
      },
    ],
  },
  {
    id: 6,
    qr: [
      ['Isn\'t it a bit premature to announce the partnership?', ['The term sheet has already been signed.', 'It\'s a mature company.', 'The partners are in Seoul.'], 0, 'Câu hỏi phủ định → không sớm, đã ký điều khoản.'],
      ['Which of the two proposals do you favor?', ['The second one is more realistic about costs.', 'I\'d like to do you a favor.', 'Both were submitted on time.'], 0, '"Which" → chọn một và nêu lý do.'],
      ['The client seems hesitant about the long-term contract.', ['Perhaps we could offer a break clause after a year.', 'The contract is twenty pages long.', 'She hesitated at the door.'], 0, 'Đáp lại bằng giải pháp (điều khoản chấm dứt).'],
      ['Where do we stand on the hiring freeze?', ['It\'s expected to be lifted next quarter.', 'Next to the freezer.', 'We stood for an hour.'], 0, '"Where do we stand" → tình hình hiện tại.'],
      ['Would it be feasible to move the plant inspection to Friday?', ['Only if the inspectors agree to it.', 'The plant needs more water.', 'It\'s a feasible study.'], 0, 'Có điều kiện.'],
      ['Who\'s drafting the response to the shareholder letter?', ['Corporate communications is handling it.', 'It was a long letter.', 'Shareholders meet in May.'], 0, '"Who" → bộ phận phụ trách.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Victor, the energy bills at the Leeds plant are up thirty percent on last year, and production hasn\'t increased.'],
        ['Man', 'Part of that is the new tariff, but maintenance also reported that two of the compressors are running inefficiently.'],
        ['Woman', 'Replacing them would cost about ninety thousand. How quickly would that pay for itself?'],
        ['Man', 'According to the engineers\' estimate, within eighteen months. I\'ll put together a business case for the next capital spending meeting.'],
      ],
      questions: [
        ['What is the woman concerned about?', ['Rising energy costs', 'Falling production', 'A safety incident', 'Staff shortages'], 0, '"energy bills ... up thirty percent".'],
        ['What does the man say is partly responsible?', ['Inefficient equipment', 'Longer working hours', 'Higher demand', 'Poor training'], 0, '"two of the compressors are running inefficiently".'],
        ['What will the man prepare?', ['A justification for an investment', 'A new energy tariff', 'A maintenance schedule', 'A report on production'], 0, '"put together a business case".'],
      ],
    },
    talk: {
      text: 'Good morning. I\'d like to update you on the integration of Fairlane Software, which we acquired in March. Customer migration is ahead of schedule, with 85% of Fairlane clients now using our platform. However, staff turnover among Fairlane\'s engineering team has been higher than we anticipated – eleven of their forty engineers have left. Exit interviews suggest that uncertainty about future roles was the main factor. We\'re therefore finalizing a clear career framework for the combined engineering department, which we\'ll share by the end of the month.',
      questions: [
        ['What is going well, according to the speaker?', ['Moving customers to the new platform', 'Retaining engineers', 'Reducing costs', 'Opening new offices'], 0, '"Customer migration is ahead of schedule".'],
        ['What was the main reason engineers left?', ['Uncertainty about their future positions', 'Lower salaries', 'Relocation', 'Conflicts with managers'], 0, '"uncertainty about future roles was the main factor".'],
        ['What will the company do?', ['Publish a defined career structure', 'Hire forty new engineers', 'Sell Fairlane', 'Delay the migration'], 0, '"finalizing a clear career framework".'],
      ],
    },
    sentences: [
      ['No sooner had the shares been listed ___ their price doubled.', ['than', 'when', 'then', 'as'], 0, 'No sooner had ... than: vừa mới ... thì.'],
      ['The audit revealed a number of ___ in the company\'s inventory records.', ['irregularities', 'irregular', 'irregularly', 'regulate'], 0, 'a number of + danh từ số nhiều.'],
      ['The project was completed on time, ___ budget cuts and staff shortages.', ['despite', 'although', 'even', 'however'], 0, 'despite + danh từ.'],
      ['We would be ___ to accept the offer without first seeing the full terms.', ['reluctant', 'reluctance', 'reluctantly', 'reluct'], 0, 'be reluctant to: ngần ngại.'],
      ['It is imperative that the safety procedures ___ followed at all times.', ['be', 'are', 'were', 'being'], 0, 'Giả định sau It is imperative that: be + V3.'],
      ['The new branch has ___ exceeded its first-year targets.', ['comfortably', 'comfortable', 'comfort', 'comforting'], 0, 'Trạng từ bổ nghĩa cho "exceeded".'],
      ['Only when the final figures are available ___ a decision on bonuses.', ['will the board make', 'the board will make', 'the board makes', 'makes the board'], 0, 'Đảo ngữ sau Only when ...: will + S + V.'],
      ['The firm has decided to ___ its operations in Asia in response to rising demand.', ['scale up', 'scale down', 'scale back', 'scale off'], 0, 'scale up: mở rộng quy mô (vì nhu cầu tăng).'],
    ],
    completion: {
      title: 'Notice',
      text: 'Notice to Tenants of Crestview Business Park\nAs part of our commitment to sustainability, solar panels will be installed on the roofs of Buildings 2 and 4 during July. Work will be carried out mainly at weekends to minimize (1) ___ to your operations. (2) ___ Once the system is operational, tenants will benefit from reduced electricity charges, (3) ___ are expected to fall by around 15%. Any tenant (4) ___ wishes to discuss the schedule should contact the management office.',
      questions: [
        [null, ['disruption', 'disrupt', 'disruptive', 'disruptively'], 0, 'minimize + danh từ.'],
        [null, ['Some parking spaces near these buildings will be closed temporarily.', 'Building 3 was renovated two years ago.', 'Solar power was invented over a century ago.', 'Our cafeteria serves vegetarian dishes.'], 0, 'Câu bổ sung về ảnh hưởng trong thời gian thi công.'],
        [null, ['which', 'what', 'who', 'that'], 0, 'Mệnh đề không xác định (sau dấu phẩy): which.'],
        [null, ['who', 'whom', 'whose', 'which'], 0, 'Chủ ngữ chỉ người: who.'],
      ],
    },
    passages: [
      {
        title: 'Article',
        text: 'Despite a sharp fall in overall car sales, demand for electric vehicles in the region rose by 22% last year. Industry observers point to the expansion of public charging networks, which have more than doubled in two years, as the decisive factor – more so than government subsidies, which were actually reduced during the same period. Dealers, however, report that buyers remain concerned about resale values, as the technology is evolving rapidly. Several manufacturers have responded by offering guaranteed buy-back prices after three years.',
        questions: [
          ['What does the article suggest was the main driver of EV demand?', ['Better charging infrastructure', 'Higher subsidies', 'Lower fuel prices', 'New car models'], 0, '"the decisive factor – more so than government subsidies".'],
          ['What is implied about government subsidies?', ['They were not the main reason for growth.', 'They doubled in two years.', 'They will end next year.', 'They apply only to dealers.'], 0, 'Trợ cấp bị giảm mà nhu cầu vẫn tăng.'],
          ['Why have some manufacturers offered buy-back guarantees?', ['To ease worries about resale values', 'To clear old stock', 'To comply with new laws', 'To attract fleet buyers'], 0, '"buyers remain concerned about resale values".'],
        ],
      },
      {
        title: 'Job advertisement',
        text: 'Head of Risk – Asterion Bank (Singapore)\nAsterion Bank is seeking a Head of Risk to oversee credit, market, and operational risk across our Asia-Pacific operations. Reporting directly to the Chief Executive, the successful candidate will chair the regional risk committee and liaise with regulators in six jurisdictions. Candidates should have at least 12 years of experience in banking risk management, including a minimum of five in a senior leadership role. Fluency in Mandarin would be a distinct advantage but is not essential. Applications close on 31 March.',
        questions: [
          ['What is one responsibility of the role?', ['Dealing with regulators in several countries', 'Selling bank products', 'Managing the bank\'s branches', 'Training new tellers'], 0, '"liaise with regulators in six jurisdictions".'],
          ['To whom will the Head of Risk report?', ['The Chief Executive', 'The regional risk committee', 'The regulators', 'The Board of Directors'], 0, '"Reporting directly to the Chief Executive".'],
          ['What is stated about Mandarin?', ['It is desirable but not required.', 'It is required.', 'It is irrelevant.', 'It will be taught on the job.'], 0, '"a distinct advantage but is not essential".'],
        ],
      },
    ],
  },
  {
    id: 7,
    qr: [
      ['Wouldn\'t it make more sense to lease the equipment rather than buy it?', ['Not if we\'ll be using it for more than five years.', 'It makes a loud sound.', 'We bought it at a sale.'], 0, 'Phản bác có điều kiện: dùng lâu thì mua lợi hơn.'],
      ['What\'s holding up the approval of the new branch?', ['The zoning permit is still under review.', 'The branch is on Main Street.', 'Hold it with both hands.'], 0, '"What\'s holding up" → nguyên nhân bị chậm.'],
      ['I\'ve been asked to cut the marketing budget by ten percent.', ['Digital ads would be the easiest place to start.', 'The budget was cut in half by the scissors.', 'Ten people work in marketing.'], 0, 'Đáp lại bằng gợi ý cắt giảm.'],
      ['Did the client sign the renewal, or are they still negotiating?', ['They\'re pushing for a longer payment period.', 'Yes, they signed it well.', 'The renewal is printed.'], 0, 'Câu hỏi lựa chọn → vẫn đang thương lượng (đòi kéo dài thời hạn thanh toán).'],
      ['How are we going to communicate the price increase to customers?', ['Through a personal letter from the CEO.', 'By about four percent.', 'They communicate very well.'], 0, '"How" → cách thức.'],
      ['The courier says the shipment is held up in customs.', ['Let\'s make sure all the paperwork was submitted.', 'He held it carefully.', 'It\'s a custom design.'], 0, 'Đáp lại vấn đề bằng hành động kiểm tra.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Daniel, I\'ve reviewed the proposal from Orion Analytics. Their fee is higher than the other two bidders\'.'],
        ['Man', 'It is, but they\'re the only ones who\'ve worked with hospital data before. The others would need months just to understand the regulations.'],
        ['Woman', 'Fair enough. Still, I\'d like to see whether they\'d accept a performance-based element – say, part of the fee tied to meeting the delivery milestones.'],
        ['Man', 'I can raise that when I meet their account director on Tuesday.'],
      ],
      questions: [
        ['What is the woman\'s initial concern about Orion Analytics?', ['Its higher cost', 'Its lack of experience', 'Its slow delivery', 'Its location'], 0, '"Their fee is higher than the other two bidders\'".'],
        ['Why does the man favor Orion Analytics?', ['It has relevant sector experience.', 'It offered a discount.', 'It is a local company.', 'It can start immediately.'], 0, '"the only ones who\'ve worked with hospital data before".'],
        ['What will the man do on Tuesday?', ['Propose linking payment to results', 'Sign the contract', 'Interview other bidders', 'Visit a hospital'], 0, '"part of the fee tied to meeting the delivery milestones".'],
      ],
    },
    talk: {
      text: 'Thank you for attending today\'s session on our new data protection policy. As many of you know, last month an employee accidentally e-mailed a client list to an external address. Although the recipient deleted the file and no harm resulted, the incident highlighted how easily such mistakes can occur. From next week, our e-mail system will automatically flag any message containing customer data that is addressed outside the company, and the sender will have to confirm before it is sent. This is not intended to slow you down; for most of you, it will rarely appear at all.',
      questions: [
        ['What prompted the new policy?', ['An accidental data disclosure', 'A cyberattack', 'A client complaint', 'A new law'], 0, '"accidentally e-mailed a client list to an external address".'],
        ['What will the e-mail system do?', ['Ask senders to confirm certain external messages', 'Block all external e-mails', 'Delete client lists', 'Encrypt every message'], 0, '"the sender will have to confirm before it is sent".'],
        ['What does the speaker imply about the new measure?', ['It will not affect most employees often.', 'It will slow down all work.', 'It is only temporary.', 'It applies only to managers.'], 0, '"for most of you, it will rarely appear at all".'],
      ],
    },
    sentences: [
      ['Seldom ___ a product generated such enthusiasm among retailers.', ['has', 'it has', 'did', 'was'], 0, 'Đảo ngữ sau Seldom: has + S + V3.'],
      ['The decline in sales was ___ attributable to the unusually warm winter.', ['partly', 'part', 'partial', 'parted'], 0, 'Trạng từ bổ nghĩa cho tính từ "attributable".'],
      ['The firm has ___ a strict policy of not commenting on rumors.', ['adhered to', 'adhered', 'adherence', 'adhering'], 0, 'adhere to a policy: tuân thủ.'],
      ['___ to the press, the CEO declined to comment on the merger.', ['Speaking', 'Spoken', 'Having spoken to', 'To speaking'], 0, 'Phân từ chủ động: (When he was) speaking to the press.'],
      ['The contract will be terminated ___ either party breaches its obligations.', ['in the event that', 'in case of', 'as long', 'so that'], 0, 'in the event that + mệnh đề: trong trường hợp.'],
      ['The proposal has met with considerable ___ from shareholders.', ['resistance', 'resist', 'resistant', 'resisting'], 0, 'considerable + danh từ.'],
      ['Were it not for the new tax incentives, the factory ___ in Mexico.', ['would have been built', 'will be built', 'is built', 'has been built'], 0, 'Were it not for ... + would (have): điều kiện trái thực tế.'],
      ['The economist\'s forecast proved ___ accurate.', ['remarkably', 'remarkable', 'remark', 'remarking'], 0, 'Trạng từ bổ nghĩa cho tính từ "accurate".'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Mr. Haddad,\nI am writing to follow up on our meeting last Thursday regarding the renewal of your service agreement. As discussed, we are able to offer a three-year contract at the current rate, (1) ___ a 5% increase that would otherwise apply. (2) ___ In return, we would ask that the agreement include an exclusivity clause covering your Gulf operations. I have attached a draft for your (3) ___. Should you wish to propose any amendments, I would be happy to arrange a call at a time (4) ___ to you.\nBest regards,\nNadia Fawzi',
      questions: [
        [null, ['rather than', 'as well as', 'in addition to', 'along with'], 0, 'rather than: thay vì (mức tăng 5%).'],
        [null, ['This reflects the value we place on our long-standing relationship.', 'Our company was founded in Dubai.', 'Service agreements are often complex.', 'Last Thursday was a public holiday.'], 0, 'Câu giải thích lý do giữ giá.'],
        [null, ['consideration', 'considerate', 'considering', 'considerable'], 0, 'for your consideration: để ông xem xét.'],
        [null, ['convenient', 'convenience', 'conveniently', 'convene'], 0, 'a time convenient to you: thời gian thuận tiện.'],
      ],
    },
    passages: [
      {
        title: 'Article',
        text: 'Food delivery platform QuickPlate reported its first profitable quarter this week, five years after its launch. The turnaround follows a strategy shift last year: rather than competing on discounts, QuickPlate began charging restaurants lower commissions in exchange for exclusive listings. While this reduced the number of restaurants on the platform by about 15%, average order values rose sharply. Critics argue, however, that the exclusivity deals limit consumer choice and could attract the attention of competition regulators.',
        questions: [
          ['What is the main news in the article?', ['A company has become profitable.', 'A company has been sold.', 'A company has cut delivery fees.', 'A company has closed restaurants.'], 0, '"its first profitable quarter".'],
          ['What did QuickPlate offer restaurants?', ['Reduced commissions for exclusivity', 'Free delivery staff', 'Higher prices', 'Marketing campaigns'], 0, '"lower commissions in exchange for exclusive listings".'],
          ['What potential risk is mentioned?', ['Regulatory scrutiny', 'Rising food prices', 'Driver strikes', 'Technical failures'], 0, '"could attract the attention of competition regulators".'],
        ],
      },
      {
        title: 'Memo',
        text: 'To: All Project Managers\nRe: Post-project reviews\n\nAn analysis of last year\'s projects shows that while 80% were delivered on time, fewer than half produced a written review on completion. As a result, the same problems – unclear scope and late client feedback – recur from one project to the next. From now on, a short review must be filed within two weeks of every project\'s close. To keep the burden light, the template has been reduced to one page. Reviews will be shared on the intranet so that teams can learn from one another.',
        questions: [
          ['What problem does the memo identify?', ['Lessons from projects are not being recorded.', 'Most projects are late.', 'Clients are dissatisfied.', 'Managers lack training.'], 0, '"fewer than half produced a written review ... the same problems recur".'],
          ['What is suggested about the review template?', ['It has been simplified.', 'It is optional.', 'It must be submitted daily.', 'It is confidential.'], 0, '"reduced to one page".'],
          ['Why will reviews be shared?', ['So that teams can learn from each other', 'To evaluate managers', 'To inform clients', 'To satisfy auditors'], 0, '"so that teams can learn from one another".'],
        ],
      },
    ],
  },
  {
    id: 8,
    qr: [
      ['Hadn\'t we agreed to keep the launch date confidential?', ['It was leaked by a supplier, not by us.', 'The date is in June.', 'I\'m confident it will launch.'], 0, 'Câu hỏi phủ định → giải thích nguồn rò rỉ.'],
      ['Who\'s going to absorb the extra shipping costs?', ['That\'s still being negotiated with the vendor.', 'It was shipped by air.', 'This sponge absorbs water.'], 0, 'Chưa rõ, đang thương lượng.'],
      ['The board seems unconvinced by our expansion plan.', ['We may need firmer market data.', 'The board is made of wood.', 'They expanded in May.'], 0, 'Đáp lại bằng giải pháp.'],
      ['When would be a good time to raise the issue with the director?', ['After the quarterly results are out.', 'The issue was raised quickly.', 'He directed the film.'], 0, '"When" → thời điểm thích hợp.'],
      ['Are we renewing the lease or looking for new premises?', ['We\'ll decide once the rent review is in.', 'Yes, it was renewed.', 'The premises are very old.'], 0, 'Câu hỏi lựa chọn → chưa quyết định.'],
      ['Why did the share price drop this morning?', ['A major client announced it was switching suppliers.', 'It dropped on the floor.', 'Around ten o\'clock.'], 0, '"Why" → lý do.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Mariko, the translation agency missed another deadline – that\'s the third time this quarter.'],
        ['Woman', 'And each delay holds up our product manuals for the Japanese market. Have you spoken to them?'],
        ['Man', 'Yes. They say they\'re short of technical translators, but they still accepted the work.'],
        ['Woman', 'Then let\'s start looking for a second agency, so we\'re not dependent on a single supplier. Can you request quotes by next week?'],
      ],
      questions: [
        ['What problem are the speakers discussing?', ['A supplier\'s repeated delays', 'Errors in product manuals', 'High translation costs', 'Poor sales in Japan'], 0, '"missed another deadline – that\'s the third time".'],
        ['What does the man imply about the agency?', ['It took on work it could not handle.', 'It has closed.', 'It is too expensive.', 'It has excellent translators.'], 0, '"short of technical translators, but they still accepted the work".'],
        ['What does the woman want to do?', ['Find an additional supplier', 'Translate the manuals herself', 'Cancel the Japanese launch', 'Pay the agency more'], 0, '"start looking for a second agency".'],
      ],
    },
    talk: {
      text: 'Good evening, and welcome to Business Today. The national statistics office reported this morning that inflation slowed to 2.1% in May, its lowest level in three years. The decline was driven mainly by falling energy prices, while food prices continued to rise. Most economists now expect the central bank to cut interest rates at its July meeting, although some warn that wage growth remains strong. Mortgage lenders, anticipating the move, have already begun reducing their fixed-rate offers. After the break, we\'ll speak with a housing market analyst about what this means for buyers.',
      questions: [
        ['What was the main reason inflation slowed?', ['Lower energy prices', 'Lower food prices', 'Slower wage growth', 'Higher interest rates'], 0, '"driven mainly by falling energy prices".'],
        ['What do most economists expect?', ['An interest rate cut', 'Rising inflation', 'Higher food prices', 'A housing crash'], 0, '"expect the central bank to cut interest rates".'],
        ['What have mortgage lenders done?', ['Lowered some rates in advance', 'Stopped lending', 'Raised their fees', 'Waited for July'], 0, '"anticipating the move, have already begun reducing their fixed-rate offers".'],
      ],
    },
    sentences: [
      ['On no account ___ the server room be left unlocked.', ['should', 'it should', 'does', 'is'], 0, 'Đảo ngữ sau On no account: should + S + V.'],
      ['The company\'s rapid expansion has ___ its management resources.', ['strained', 'strain', 'strainer', 'straining'], 0, 'has + V3: strain (gây áp lực lên).'],
      ['The new policy is ___ aimed at reducing employee turnover.', ['primarily', 'primary', 'prime', 'primacy'], 0, 'Trạng từ bổ nghĩa cho "aimed".'],
      ['___ the risks involved, the board approved the investment unanimously.', ['Notwithstanding', 'Although', 'Nevertheless', 'Even'], 0, 'Notwithstanding + danh từ: bất chấp.'],
      ['Customers ___ orders exceed $500 qualify for free installation.', ['whose', 'who', 'which', 'whom'], 0, 'whose + danh từ: sở hữu.'],
      ['The merger is expected to ___ significant cost savings.', ['yield', 'yielding', 'yielded', 'yields'], 0, 'be expected to + V: yield (mang lại).'],
      ['Profits rose, ___ largely to strong demand in emerging markets.', ['owing', 'owning', 'owe', 'owes'], 0, 'owing to: nhờ vào.'],
      ['Had the warning signs been heeded, the losses ___.', ['could have been avoided', 'could be avoided', 'had been avoided', 'were avoided'], 0, 'Điều kiện loại 3: could have been + V3.'],
    ],
    completion: {
      title: 'Announcement',
      text: 'Halvorsen Group is pleased to announce the appointment of Dr. Leila Moreau as Chief Technology Officer, effective June 1. Dr. Moreau joins us from Vexon Systems, (1) ___ she led the development of its cloud security platform. (2) ___ In her new role, she will oversee all technology investment and lead the company\'s digital (3) ___ program. Dr. Moreau succeeds Henrik Dahl, who is retiring after twenty years with the group and will remain an (4) ___ to the board until the end of the year.',
      questions: [
        [null, ['where', 'which', 'when', 'whom'], 0, 'where: tại nơi đó (Vexon Systems).'],
        [null, ['Under her leadership, the platform grew to serve over 4,000 corporate clients.', 'Vexon Systems is located in Lyon.', 'Many technology companies are hiring.', 'June is a busy month for the group.'], 0, 'Câu nêu thành tích, nối với vai trò trước đó.'],
        [null, ['transformation', 'transform', 'transformative', 'transformed'], 0, 'digital transformation program: danh từ ghép.'],
        [null, ['adviser', 'advise', 'advisory', 'advice'], 0, 'an + danh từ chỉ người: adviser.'],
      ],
    },
    passages: [
      {
        title: 'Letter',
        text: 'Dear Ms. Okafor,\nThank you for your letter regarding the delay to your kitchen renovation. I fully understand your frustration. The delay resulted from a shortage of the imported tiles you selected, which our supplier now expects to receive on 18 October. In the meantime, we could proceed with all other work so that only the tiling remains. Alternatively, we can offer a similar locally produced tile at no extra cost, which would allow us to finish within two weeks. Please let me know which option you prefer.\nYours sincerely,\nPaul Kemp, Project Manager',
        questions: [
          ['What caused the delay?', ['A materials shortage', 'Staff illness', 'Bad weather', 'A design change'], 0, '"a shortage of the imported tiles".'],
          ['What advantage does the second option offer?', ['Earlier completion', 'A lower price', 'Better quality', 'A longer warranty'], 0, '"would allow us to finish within two weeks".'],
          ['What is Ms. Okafor asked to do?', ['Choose between two options', 'Pay a deposit', 'Contact the supplier', 'Visit the showroom'], 0, '"let me know which option you prefer".'],
        ],
      },
      {
        title: 'Report excerpt',
        text: 'Urban Office Market Review\nVacancy rates in the city\'s central business district rose to 17% this year, the highest in a decade. Older buildings have been hit hardest, while demand for modern, energy-efficient offices remains robust, with some new developments fully let before completion. Landlords of older properties face a difficult choice: invest heavily in upgrades or convert buildings to residential use. Several conversions are already under way, supported by a recent relaxation of planning rules.',
        questions: [
          ['What trend does the report describe?', ['Rising vacancy in older office buildings', 'Falling demand for all offices', 'Rising rents in older buildings', 'Fewer new developments'], 0, 'Tỷ lệ trống tăng, tòa cũ bị ảnh hưởng nặng nhất.'],
          ['What is said about modern offices?', ['They are in strong demand.', 'They are too expensive.', 'They are mostly empty.', 'They are being converted.'], 0, '"demand for modern, energy-efficient offices remains robust".'],
          ['What has made conversions easier?', ['Changes to planning regulations', 'Lower construction costs', 'Government grants', 'Higher housing prices'], 0, '"a recent relaxation of planning rules".'],
        ],
      },
    ],
  },
  {
    id: 9,
    qr: [
      ['Shouldn\'t we consult the regional managers before announcing the reorganization?', ['They were briefed confidentially last week.', 'The region is very large.', 'Yes, it was announced loudly.'], 0, 'Câu hỏi phủ định → đã được báo riêng rồi.'],
      ['Which supplier offered the most favorable terms?', ['Kessler, once you factor in delivery.', 'They offered us coffee.', 'The terms are in English.'], 0, '"Which" → nhà cung cấp cụ thể.'],
      ['I\'m worried the new software will confuse our older clients.', ['We could offer them a guided walkthrough.', 'The software is new.', 'It was installed last year.'], 0, 'Đáp lại lo ngại bằng giải pháp.'],
      ['How did the negotiations with the union conclude?', ['With a two-year wage agreement.', 'In the conference room.', 'The union has an office.'], 0, '"How ... conclude" → kết quả.'],
      ['Has the revised budget been circulated?', ['Finance is making a few final adjustments.', 'It circulated in the air.', 'Yes, the budget is in euros.'], 0, 'Trả lời gián tiếp: chưa, còn điều chỉnh.'],
      ['Would you mind taking the minutes at today\'s meeting?', ['Not at all, as long as someone covers my calls.', 'About sixty minutes.', 'The meeting minded it.'], 0, 'Đồng ý kèm điều kiện.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Andrew, I\'ve just seen the customer satisfaction scores for the new mobile app. They\'re well below the web version\'s.'],
        ['Man', 'The comments mostly mention the payment screen. Users say it logs them out if they switch to another app to check a code.'],
        ['Woman', 'That should be a simple fix. Can the developers include it in next week\'s update?'],
        ['Man', 'I\'ll confirm with them, but they\'re already testing the update, so it may have to wait for the following release.'],
      ],
      questions: [
        ['What are the speakers mainly discussing?', ['Low ratings for a mobile app', 'The launch of a website', 'A security breach', 'A pricing change'], 0, '"satisfaction scores for the new mobile app ... well below".'],
        ['What problem do users report?', ['They are logged out unexpectedly.', 'Payments are charged twice.', 'The app is too slow.', 'The screen is too small.'], 0, '"it logs them out if they switch to another app".'],
        ['Why might the fix be delayed?', ['The next update is already in testing.', 'The developers are on vacation.', 'The fix is very complex.', 'The budget has run out.'], 0, '"they\'re already testing the update".'],
      ],
    },
    talk: {
      text: 'Hello, everyone. I\'d like to share the results of our recent trial of a four-day working week in the customer support department. Over the six-month period, response times remained unchanged, customer satisfaction rose slightly, and sick leave fell by almost a third. Staff did report, however, that Thursdays were noticeably more intense. Based on these results, management has decided to extend the trial to the finance and HR departments from January, with a further review in the summer before any permanent decision is made.',
      questions: [
        ['What was one result of the trial?', ['Fewer sick days were taken.', 'Response times became slower.', 'Customer satisfaction fell.', 'Staff turnover increased.'], 0, '"sick leave fell by almost a third".'],
        ['What drawback did staff mention?', ['A heavier workload on certain days', 'Lower pay', 'Longer commutes', 'Fewer training opportunities'], 0, '"Thursdays were noticeably more intense".'],
        ['What has management decided?', ['To expand the trial to other departments', 'To make the policy permanent immediately', 'To end the trial', 'To return to five days'], 0, '"extend the trial to the finance and HR departments".'],
      ],
    },
    sentences: [
      ['Hardly ___ the meeting begun when the fire alarm went off.', ['had', 'has', 'did', 'was'], 0, 'Hardly had ... when: vừa mới ... thì.'],
      ['The company has been ___ criticized for its handling of the recall.', ['widely', 'wide', 'width', 'widen'], 0, 'Trạng từ bổ nghĩa cho "criticized".'],
      ['The CFO insisted that the figures ___ independently verified.', ['be', 'are', 'were being', 'had'], 0, 'Giả định sau insist that: be + V3.'],
      ['___ by the success of its first store, the company opened three more.', ['Encouraged', 'Encouraging', 'Encourage', 'To encourage'], 0, 'Phân từ bị động: (Being) encouraged by.'],
      ['The terms of the agreement are not open to ___.', ['negotiation', 'negotiate', 'negotiable', 'negotiating with'], 0, 'open to + danh từ: có thể (thương lượng).'],
      ['The project overran its budget, ___ was largely due to rising material costs.', ['which', 'what', 'that', 'it'], 0, 'which thay cho cả mệnh đề trước.'],
      ['Any changes to the schedule must be agreed ___ by both parties.', ['upon', 'about', 'over', 'at'], 0, 'agree upon: thống nhất về.'],
      ['Such is the pace of change ___ few companies can keep up.', ['that', 'which', 'what', 'so'], 0, 'Such is + N + that: đến mức mà.'],
    ],
    completion: {
      title: 'Memo',
      text: 'To: All Staff\nRe: Annual leave carry-over\n\nPlease be reminded that, under company policy, no more than five days of unused annual leave may be carried over into the next calendar year. Any days (1) ___ this limit will be lost on December 31. (2) ___ Managers are asked to review their teams\' leave balances and to (3) ___ staff with large balances to book time off before the end of November. Requests for exceptions will only be considered in (4) ___ circumstances, such as extended illness.\nHuman Resources',
      questions: [
        [null, ['exceeding', 'exceeded', 'excess', 'exceedingly'], 0, 'Phân từ rút gọn: days (that are) exceeding the limit.'],
        [null, ['Several employees currently have more than fifteen days remaining.', 'The office will be decorated in December.', 'Annual leave was introduced in 1990.', 'Our holiday party is very popular.'], 0, 'Câu nêu thực trạng, dẫn tới yêu cầu với quản lý.'],
        [null, ['encourage', 'encouragement', 'encouraging', 'encouraged'], 0, 'to + V nguyên mẫu (song song với "to review").'],
        [null, ['exceptional', 'exception', 'exceptionally', 'except'], 0, 'Tính từ bổ nghĩa cho "circumstances".'],
      ],
    },
    passages: [
      {
        title: 'Article',
        text: 'Textile manufacturer Lindqvist has announced plans to bring part of its production back from Asia to a new facility in Portugal. Although labor costs in Portugal are higher, the company estimates that shorter shipping times will allow it to respond more quickly to changing fashion trends and reduce unsold inventory by up to 30%. The move also reflects growing pressure from customers for more transparent supply chains. Lindqvist will keep its Asian plants for high-volume basic items, which are less sensitive to delivery times.',
        questions: [
          ['What is Lindqvist planning to do?', ['Move some production closer to its markets', 'Close all of its factories', 'Open stores in Asia', 'Raise its prices'], 0, '"bring part of its production back ... to Portugal".'],
          ['What advantage does the company expect?', ['Less unsold stock', 'Lower labor costs', 'Cheaper materials', 'Higher volumes'], 0, '"reduce unsold inventory by up to 30%".'],
          ['Why will the Asian plants be kept?', ['To produce basic items where speed matters less', 'Because they are newer', 'Because customers prefer them', 'To serve Asian customers'], 0, '"high-volume basic items, which are less sensitive to delivery times".'],
        ],
      },
      {
        title: 'E-mail exchange',
        text: 'From: Grace Liu\nTo: Ahmed Saleh\nSubject: Conference sponsorship\n\nAhmed,\nThe organizers of the FinTech Summit have offered us gold sponsorship for $40,000. Last year our silver package ($25,000) produced only a handful of qualified leads. Before committing, could you check how many leads our competitors reported from their gold packages?\nGrace\n\n— Reply —\nGrace, two competitors said gold sponsorship generated around 60 leads each, largely because it includes a speaking slot. Without the slot, they doubted it would be worth the price.\nAhmed',
        questions: [
          ['Why is Grace hesitant about the offer?', ['Last year\'s sponsorship produced few results.', 'The summit has been canceled.', 'The budget has been frozen.', 'Competitors will not attend.'], 0, '"produced only a handful of qualified leads".'],
          ['What does Grace ask Ahmed to find out?', ['Competitors\' results from gold sponsorship', 'The number of attendees', 'The cost of a speaking slot', 'The organizers\' contact details'], 0, '"check how many leads our competitors reported".'],
          ['What does Ahmed\'s reply suggest?', ['The speaking slot is key to the package\'s value.', 'Silver sponsorship is better.', 'The price will be reduced.', 'Competitors regret their choice.'], 0, '"largely because it includes a speaking slot".'],
        ],
      },
    ],
  },
  {
    id: 10,
    qr: [
      ['Isn\'t the warranty claim process unnecessarily complicated?', ['We\'re streamlining it in the next release.', 'The warranty lasts two years.', 'I claimed it was mine.'], 0, 'Câu hỏi phủ định → đang đơn giản hóa.'],
      ['Who\'ll represent us at the arbitration hearing?', ['Our external counsel, most likely.', 'It\'s next Wednesday.', 'They hear very well.'], 0, '"Who" → người.'],
      ['These sales forecasts look overly optimistic to me.', ['They do assume we win the Tanaka contract.', 'The sales were on Friday.', 'The forecast says rain.'], 0, 'Đáp lại: dự báo dựa trên giả định thắng hợp đồng.'],
      ['How should we handle the customer\'s request for compensation?', ['Offer a credit rather than a cash refund.', 'With both hands.', 'It was a polite request.'], 0, '"How should we handle" → cách xử lý.'],
      ['Are we still on track to open the Madrid office in spring?', ['Assuming the permits come through, yes.', 'The track is very long.', 'Spring is my favorite season.'], 0, 'Có điều kiện.'],
      ['The auditors want to meet with the whole finance team.', ['Then we\'d better find a date that suits everyone.', 'They meet the requirements.', 'The team won the match.'], 0, 'Đáp lại thông báo bằng hành động.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Ruth, our biggest client has asked us to cut prices by eight percent when the contract renews next month.'],
        ['Woman', 'Eight percent would wipe out most of our margin on that account. What are they comparing us with?'],
        ['Man', 'A competitor\'s quote, but it doesn\'t include on-site support, which they use almost every week.'],
        ['Woman', 'Then let\'s prepare a side-by-side comparison showing the true cost. We might offer three percent in exchange for a longer contract.'],
      ],
      questions: [
        ['What has the client requested?', ['A price reduction', 'Faster delivery', 'A new contract manager', 'Additional services'], 0, '"cut prices by eight percent".'],
        ['What does the man point out about the competitor\'s quote?', ['It excludes a service the client relies on.', 'It is more expensive.', 'It has expired.', 'It is for a shorter period.'], 0, '"doesn\'t include on-site support, which they use almost every week".'],
        ['What does the woman propose?', ['A smaller discount for a longer commitment', 'Accepting the full reduction', 'Ending the relationship', 'Reducing on-site support'], 0, '"three percent in exchange for a longer contract".'],
      ],
    },
    talk: {
      text: 'Welcome aboard this evening\'s river cruise. Before we depart, a brief note about tonight\'s route. Because of high water levels after last week\'s rain, we are unable to pass under the Old Mill Bridge, so we will not reach the cathedral as advertised. Instead, we will travel east to the harbor, where you\'ll have a fine view of the fireworks display scheduled for nine o\'clock. As a gesture of goodwill, each passenger will receive a voucher for twenty percent off a future cruise, which you can collect from the crew when we return.',
      questions: [
        ['Why has the route been changed?', ['High water prevents passing a bridge.', 'The cathedral is closed.', 'The boat is too large.', 'Fireworks are being prepared.'], 0, '"high water levels ... unable to pass under the Old Mill Bridge".'],
        ['What will passengers be able to see?', ['A fireworks display', 'The cathedral', 'The Old Mill', 'A concert'], 0, '"a fine view of the fireworks display".'],
        ['How can passengers get their vouchers?', ['From the crew after the cruise', 'Online', 'At the ticket office tomorrow', 'By e-mail'], 0, '"collect from the crew when we return".'],
      ],
    },
    sentences: [
      ['Not until the audit was complete ___ the extent of the losses.', ['did the board realize', 'the board realized', 'realized the board', 'the board did realize'], 0, 'Đảo ngữ sau Not until ...: did + S + V.'],
      ['The company\'s growth has been ___ by a shortage of skilled engineers.', ['hampered', 'hamper', 'hampering', 'hampers'], 0, 'has been + V3 (bị động): hamper (cản trở).'],
      ['The new CEO is ___ for her pragmatic approach to cost control.', ['renowned', 'renown', 'renowning', 'renowns'], 0, 'be renowned for: nổi tiếng về.'],
      ['Provided that the shipment ___ by Friday, we can meet the client\'s deadline.', ['arrives', 'will arrive', 'arrived', 'would arrive'], 0, 'Provided that + hiện tại đơn (điều kiện tương lai).'],
      ['The study\'s findings are ___ with earlier research in the field.', ['consistent', 'consistently', 'consistency', 'consist'], 0, 'be consistent with: phù hợp với.'],
      ['The decision to close the plant was taken only ___ all alternatives had been explored.', ['after', 'unless', 'despite', 'whereas'], 0, 'after + mệnh đề: sau khi.'],
      ['The board is ___ divided over the proposed merger.', ['sharply', 'sharp', 'sharpen', 'sharpness'], 0, 'Trạng từ bổ nghĩa cho "divided".'],
      ['Only by cutting costs ___ remain competitive.', ['can the firm', 'the firm can', 'can firm the', 'the firm'], 0, 'Đảo ngữ sau Only by ...: can + S + V.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Notice to Shareholders\nThe Annual General Meeting of Marston Holdings will be held on 12 May at the Grand Regent Hotel. Shareholders unable to attend in person may vote by proxy or (1) ___ via the online portal, which will open on 28 April. (2) ___ Among the resolutions to be considered is a proposal to (3) ___ two new non-executive directors to the board. The full agenda and supporting documents are available on our website and will be sent by post to shareholders who have (4) ___ paper copies.',
      questions: [
        [null, ['electronically', 'electronic', 'electronics', 'electron'], 0, 'Trạng từ bổ nghĩa cho "vote" (song song với by proxy).'],
        [null, ['Votes must be cast no later than 48 hours before the meeting.', 'The hotel has an indoor swimming pool.', 'Our profits rose last year.', 'Marston Holdings employs 2,000 people.'], 0, 'Câu bổ sung quy định bỏ phiếu trực tuyến.'],
        [null, ['appoint', 'appointment', 'appointed', 'appointing'], 0, 'a proposal to + V nguyên mẫu.'],
        [null, ['requested', 'request', 'requesting', 'requests'], 0, 'have + V3 (hiện tại hoàn thành).'],
      ],
    },
    passages: [
      {
        title: 'Web page',
        text: 'Corvane Business Travel – Corporate Accounts\nCorvane manages flights, hotels, and ground transport for companies of all sizes. Corporate clients receive a dedicated account manager, 24-hour emergency support, and monthly reports showing spending by department. Our negotiated hotel rates average 18% below public prices. Accounts with annual travel spending above $250,000 also benefit from a free policy review, in which our consultants identify ways to reduce costs without affecting traveler comfort.',
        questions: [
          ['What does Corvane provide to all corporate clients?', ['Spending reports by department', 'A free policy review', 'Free flights', 'Discounted car purchases'], 0, '"monthly reports showing spending by department".'],
          ['What is a condition for receiving a policy review?', ['Spending a certain amount per year', 'Signing a five-year contract', 'Having over 100 employees', 'Booking only hotels'], 0, '"annual travel spending above $250,000".'],
          ['What is the purpose of the policy review?', ['To find savings while keeping travelers comfortable', 'To reduce the number of trips', 'To train travel managers', 'To audit expense claims'], 0, '"reduce costs without affecting traveler comfort".'],
        ],
      },
      {
        title: 'Letter',
        text: 'Dear Mr. Varga,\nThank you for submitting your proposal for the redevelopment of the Eastside market hall. The planning committee recognizes the project\'s potential to revitalize the area. However, it has concerns about the proposed height of the residential tower, which exceeds the limit for the conservation zone by four floors. The committee would be willing to reconsider the application if the design were revised accordingly. You may also wish to provide further detail on how the historic façade will be preserved.\nYours sincerely,\nElena Rossi, Planning Officer',
        questions: [
          ['What is the main purpose of the letter?', ['To request changes to a proposal', 'To approve a project', 'To reject a project permanently', 'To invite Mr. Varga to a meeting'], 0, 'Ủy ban sẵn sàng xem lại nếu sửa thiết kế.'],
          ['What concern does the committee have?', ['The building is too tall.', 'The budget is too high.', 'The market will close.', 'The area is unsafe.'], 0, '"exceeds the limit for the conservation zone by four floors".'],
          ['What else is Mr. Varga invited to provide?', ['Details on preserving the old façade', 'A financial guarantee', 'A list of tenants', 'A new location'], 0, '"further detail on how the historic façade will be preserved".'],
        ],
      },
    ],
  },
]

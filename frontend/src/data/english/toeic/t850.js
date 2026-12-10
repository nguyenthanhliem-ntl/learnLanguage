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
]

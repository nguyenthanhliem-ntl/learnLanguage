// TOEIC practice tests, band under 300 (Foundation): very common words, present simple / be / can, short notices.
// Format: see ./index.js
export default [
  {
    id: 1,
    qr: [
      ['What is your name?', ['My name is Anna.', 'I am fine.', 'It is on the desk.'], 0, 'Hỏi tên → trả lời tên.'],
      ['Where is the bathroom?', ['At nine o\'clock.', 'Down the hall, on the left.', 'Yes, it is.'], 1, '"Where" hỏi nơi chốn → chỉ đường.'],
      ['What time is it?', ['It\'s Monday.', 'It\'s ten thirty.', 'It\'s very big.'], 1, '"What time" hỏi giờ.'],
      ['Do you like coffee?', ['Yes, I drink it every morning.', 'It\'s in the kitchen.', 'Two dollars.'], 0, 'Câu hỏi Yes/No về sở thích.'],
      ['How much is this bag?', ['It\'s red.', 'It\'s twenty dollars.', 'I have two bags.'], 1, '"How much" hỏi giá tiền.'],
      ['Thank you for your help.', ['You\'re welcome.', 'No, I don\'t.', 'At the office.'], 0, 'Đáp lại lời cảm ơn: You\'re welcome.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hi, Tom. Are you going to lunch now?'],
        ['Man', 'Yes. I want to eat at the cafe across the street.'],
        ['Woman', 'Good idea. Their sandwiches are cheap. Can I come with you?'],
        ['Man', 'Sure. Let\'s go at twelve.'],
      ],
      questions: [
        ['What are the speakers talking about?', ['Lunch', 'A meeting', 'A new job', 'The weather'], 0, 'Họ nói về việc đi ăn trưa (lunch).'],
        ['Where does the man want to eat?', ['At home', 'At a cafe', 'In the office', 'At a hotel'], 1, '"the cafe across the street".'],
        ['When will they go?', ['At ten', 'At eleven', 'At twelve', 'At one'], 2, '"Let\'s go at twelve."'],
      ],
    },
    talk: {
      text: 'Hello, this is Maria from the dentist\'s office. Your appointment is tomorrow, Tuesday, at three p.m. Please come ten minutes early. If you cannot come, please call us. Thank you.',
      questions: [
        ['Who is the speaker?', ['A teacher', 'A worker at a dentist\'s office', 'A taxi driver', 'A shop owner'], 1, '"Maria from the dentist\'s office".'],
        ['When is the appointment?', ['Today', 'Monday', 'Tuesday', 'Friday'], 2, '"tomorrow, Tuesday, at three p.m."'],
        ['What should the listener do if they cannot come?', ['Send an email', 'Call the office', 'Come early', 'Wait at home'], 1, '"If you cannot come, please call us."'],
      ],
    },
    sentences: [
      ['My sister ___ a teacher.', ['is', 'are', 'am', 'be'], 0, 'Chủ ngữ số ít (my sister) → is.'],
      ['We ___ to work by bus every day.', ['goes', 'go', 'going', 'gone'], 1, 'Hiện tại đơn, chủ ngữ "we" → go.'],
      ['The meeting starts ___ 9 a.m.', ['on', 'in', 'at', 'to'], 2, 'Giờ cụ thể dùng "at".'],
      ['Please close the ___ when you leave.', ['door', 'eat', 'happy', 'slowly'], 0, 'Cần danh từ: close the door (đóng cửa).'],
      ['I ___ speak English and French.', ['can', 'am', 'does', 'have'], 0, 'can + động từ nguyên mẫu: có thể nói.'],
      ['There ___ three computers in the room.', ['is', 'are', 'be', 'has'], 1, 'There are + danh từ số nhiều.'],
      ['This is ___ new phone. I bought it yesterday.', ['me', 'I', 'my', 'mine'], 2, 'Tính từ sở hữu đứng trước danh từ: my phone.'],
      ['The shop is closed ___ Sunday.', ['at', 'on', 'in', 'by'], 1, 'Thứ trong tuần dùng "on".'],
    ],
    completion: {
      title: 'Notice',
      text: 'The office kitchen will be (1) ___ on Friday for cleaning. Please take your food (2) ___ of the refrigerator on Thursday. You can (3) ___ the kitchen again on Monday. Thank you for your (4) ___.',
      questions: [
        [null, ['close', 'closed', 'closing', 'closes'], 1, 'will be + V3 (bị động): will be closed.'],
        [null, ['in', 'on', 'out', 'up'], 2, 'take ... out of: lấy ra khỏi.'],
        [null, ['use', 'uses', 'using', 'used'], 0, 'can + động từ nguyên mẫu: can use.'],
        [null, ['help', 'helpful', 'helping', 'helped'], 0, 'Sau tính từ sở hữu "your" cần danh từ: help.'],
      ],
    },
    passages: [
      {
        title: 'Sign at the entrance',
        text: 'CITY LIBRARY\nOpen: Monday – Saturday, 9:00 a.m. – 6:00 p.m.\nClosed on Sunday.\nNo food or drinks inside.\nPlease keep your phone on silent.',
        questions: [
          ['When is the library closed?', ['Monday', 'Wednesday', 'Saturday', 'Sunday'], 3, '"Closed on Sunday."'],
          ['What time does the library open?', ['6:00 a.m.', '9:00 a.m.', '10:00 a.m.', '6:00 p.m.'], 1, '"9:00 a.m. – 6:00 p.m."'],
          ['What is NOT allowed inside?', ['Reading books', 'Using a quiet phone', 'Eating', 'Sitting'], 2, '"No food or drinks inside" → không được ăn.'],
        ],
      },
      {
        title: 'Text message',
        text: 'Hi Ben, I\'m sorry. My train is late, so I can\'t come to the office at 8:30. I think I will arrive at 9:15. Can you start the meeting without me? – Lisa',
        questions: [
          ['Why is Lisa late?', ['She is sick.', 'Her train is late.', 'Her car is broken.', 'She woke up late.'], 1, '"My train is late".'],
          ['When will Lisa probably arrive?', ['8:00', '8:30', '9:15', '9:30'], 2, '"I will arrive at 9:15".'],
          ['What does Lisa ask Ben to do?', ['Call her', 'Wait at the station', 'Start the meeting', 'Cancel the meeting'], 2, '"Can you start the meeting without me?"'],
        ],
      },
    ],
  },
  {
    id: 2,
    qr: [
      ['How are you today?', ['I\'m fine, thanks.', 'I\'m a student.', 'It\'s Friday.'], 0, 'Hỏi thăm sức khỏe → I\'m fine.'],
      ['Who is that man?', ['He is my manager.', 'He is in Paris.', 'At six.'], 0, '"Who" hỏi người.'],
      ['When does the store open?', ['On Main Street.', 'At eight a.m.', 'Yes, it does.'], 1, '"When" hỏi thời gian.'],
      ['Can I use your pen?', ['Sure, here you are.', 'It\'s blue.', 'I\'m sorry to hear that.'], 0, 'Xin mượn → Sure, here you are.'],
      ['Is this seat free?', ['Yes, please sit down.', 'It costs five dollars.', 'I like it.'], 0, 'Hỏi ghế trống → mời ngồi.'],
      ['Where do you work?', ['At a bank.', 'Every day.', 'By car.'], 0, '"Where" → nơi làm việc.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Excuse me, how much is this blue shirt?'],
        ['Woman', 'It\'s fifteen dollars. We also have it in white.'],
        ['Man', 'I\'ll take the blue one, please. Can I pay by card?'],
        ['Woman', 'Yes, of course.'],
      ],
      questions: [
        ['Where are the speakers?', ['In a bank', 'In a clothing store', 'In a restaurant', 'At a station'], 1, 'Họ mua bán áo sơ mi → cửa hàng quần áo.'],
        ['How much is the shirt?', ['$5', '$15', '$50', '$51'], 1, '"It\'s fifteen dollars."'],
        ['How will the man pay?', ['By card', 'In cash', 'By check', 'Later'], 0, '"Can I pay by card?" – "Yes".'],
      ],
    },
    talk: {
      text: 'Attention, please. The store will close in fifteen minutes. Please bring your items to the front for payment. The store opens again tomorrow at nine a.m. Thank you for shopping with us.',
      questions: [
        ['Where is this announcement made?', ['In a store', 'On a plane', 'At a school', 'In a hospital'], 0, '"shopping with us", "the store".'],
        ['When will the store close?', ['In five minutes', 'In fifteen minutes', 'In fifty minutes', 'At nine a.m.'], 1, '"close in fifteen minutes".'],
        ['What are listeners asked to do?', ['Leave their bags', 'Go to the front to pay', 'Come back today', 'Call a manager'], 1, '"bring your items to the front for payment".'],
      ],
    },
    sentences: [
      ['They ___ students at this school.', ['is', 'am', 'are', 'be'], 2, '"They" → are.'],
      ['He ___ coffee every morning.', ['drink', 'drinks', 'drinking', 'to drink'], 1, 'Hiện tại đơn, ngôi thứ 3 số ít thêm -s.'],
      ['My office is ___ the second floor.', ['in', 'on', 'at', 'of'], 1, 'on the ... floor: ở tầng ...'],
      ['I have a meeting ___ the morning.', ['in', 'on', 'at', 'by'], 0, 'in the morning/afternoon/evening.'],
      ['___ you help me, please?', ['Do', 'Are', 'Can', 'Is'], 2, 'Nhờ giúp đỡ: Can you help me?'],
      ['The bus is ___ today. There are a lot of people.', ['busy', 'empty', 'quiet', 'cheap'], 0, 'Nhiều người → busy (đông).'],
      ['She doesn\'t ___ a car.', ['has', 'have', 'having', 'had'], 1, 'doesn\'t + động từ nguyên mẫu.'],
      ['Please write your name ___ this form.', ['at', 'on', 'to', 'for'], 1, 'write on a form: viết lên mẫu đơn.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Dear Mr. Lee,\nThank you for your order. Your new desk (1) ___ arrive on Wednesday. Our driver will (2) ___ you before he comes. Please make sure someone is at (3) ___ between 10 a.m. and 2 p.m. If you have any questions, (4) ___ call us at 555-0182.\nBest regards,\nHome Furniture Co.',
      questions: [
        [null, ['will', 'is', 'does', 'has'], 0, 'will + V nguyên mẫu: will arrive (sẽ tới).'],
        [null, ['call', 'calls', 'called', 'calling'], 0, 'will + V nguyên mẫu: will call.'],
        [null, ['house', 'home', 'room', 'place'], 1, 'Cụm cố định: at home (ở nhà).'],
        [null, ['please', 'thanks', 'sorry', 'welcome'], 0, 'Lời đề nghị lịch sự: please call us.'],
      ],
    },
    passages: [
      {
        title: 'Menu board',
        text: 'GOOD DAY CAFE\nCoffee ......... $2\nTea ............. $2\nOrange juice .... $3\nSandwich ........ $5\nBreakfast set (coffee + sandwich) ... $6\nOpen every day 7:00 a.m. – 3:00 p.m.',
        questions: [
          ['How much is a sandwich?', ['$2', '$3', '$5', '$6'], 2, '"Sandwich ... $5".'],
          ['What is in the breakfast set?', ['Tea and juice', 'Coffee and a sandwich', 'Juice and a sandwich', 'Coffee and tea'], 1, '"Breakfast set (coffee + sandwich)".'],
          ['When does the cafe close?', ['At 7:00 a.m.', 'At 12:00 p.m.', 'At 3:00 p.m.', 'At 7:00 p.m.'], 2, '"7:00 a.m. – 3:00 p.m."'],
        ],
      },
      {
        title: 'Notice',
        text: 'To all staff:\nThe elevator in Building A is not working today. Please use the stairs or the elevator in Building B. A technician will fix it tomorrow morning. We are sorry for the trouble.',
        questions: [
          ['What is the problem?', ['The stairs are closed.', 'An elevator is not working.', 'Building B is closed.', 'The lights are off.'], 1, '"The elevator in Building A is not working".'],
          ['What can staff use today?', ['The elevator in Building A', 'The elevator in Building B', 'The back door', 'The parking lot'], 1, '"use the stairs or the elevator in Building B".'],
          ['When will the elevator be fixed?', ['Today', 'Tomorrow morning', 'Next week', 'Tonight'], 1, '"will fix it tomorrow morning".'],
        ],
      },
    ],
  },
  {
    id: 3,
    qr: [
      ["Where are you from?", ["I'm from Vietnam.", "I'm twenty years old.", 'At the station.'], 0, '"Where ... from" hỏi quê quán.'],
      ['How old is your son?', ['He is five.', 'He is tall.', 'He is at school.'], 0, '"How old" hỏi tuổi.'],
      ['Which bus goes to the airport?', ['Number 12.', 'It is very fast.', 'Yes, it does.'], 0, '"Which bus" → số xe buýt.'],
      ["Let's have lunch together.", ['Good idea.', "No, it isn't.", 'In the box.'], 0, 'Lời rủ → đồng ý: Good idea.'],
      ['Is it raining outside?', ['Yes, take an umbrella.', 'It is on the table.', 'I like rice.'], 0, 'Hỏi trời mưa → khuyên mang ô.'],
      ['What do you do?', ["I'm a nurse.", "I'm doing well.", 'I do it tomorrow.'], 0, '"What do you do?" hỏi nghề nghiệp.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Good morning. I have a room for two nights. My name is Peter Brown.'],
        ['Woman', 'Welcome, Mr. Brown. Your room is 305, on the third floor.'],
        ['Man', 'Thank you. What time is breakfast?'],
        ['Woman', 'From seven to ten in the restaurant next to the lobby.'],
      ],
      questions: [
        ['Where are the speakers?', ['At a hotel', 'At a bank', 'At a school', 'At a hospital'], 0, 'Nhận phòng (room for two nights) → khách sạn.'],
        ['How long will the man stay?', ['One night', 'Two nights', 'Three nights', 'One week'], 1, '"a room for two nights".'],
        ['Where is breakfast served?', ['In the room', 'On the third floor', 'In the restaurant', 'At a cafe outside'], 2, '"in the restaurant next to the lobby".'],
      ],
    },
    talk: {
      text: 'Good afternoon, passengers. The train to Green Park will leave from platform four, not platform two. It will leave at five fifteen. Please go to platform four now. Thank you.',
      questions: [
        ['Where is the listener?', ['At a train station', 'At an airport', 'In a store', 'In an office'], 0, '"passengers", "train", "platform".'],
        ['What has changed?', ['The time', 'The platform', 'The price', 'The train name'], 1, 'Tàu chạy từ sân ga 4 thay vì sân ga 2.'],
        ['When will the train leave?', ['At 2:00', 'At 4:00', 'At 5:15', 'At 5:50'], 2, '"leave at five fifteen".'],
      ],
    },
    sentences: [
      ['I ___ a doctor. I work at a hospital.', ['am', 'is', 'are', 'be'], 0, 'Chủ ngữ "I" → am.'],
      ['Mr. Kim ___ in Seoul.', ['live', 'lives', 'living', 'to live'], 1, 'Ngôi thứ 3 số ít, hiện tại đơn → lives.'],
      ['The keys are ___ the bag.', ['in', 'at', 'to', 'of'], 0, 'Ở bên trong túi → in the bag.'],
      ['We have a party ___ July.', ['on', 'at', 'in', 'by'], 2, 'Tháng dùng "in".'],
      ['Can you ___ the window, please? It is hot.', ['open', 'opens', 'opening', 'opened'], 0, 'Can you + động từ nguyên mẫu.'],
      ['This box is very ___. I cannot carry it.', ['heavy', 'small', 'easy', 'happy'], 0, 'Không mang nổi → heavy (nặng).'],
      ['___ is your birthday?', ['What', 'When', 'Who', 'Where'], 1, 'Hỏi ngày sinh nhật → When.'],
      ['Those are ___ books, not mine.', ['her', 'she', 'hers', 'herself'], 0, 'Tính từ sở hữu trước danh từ → her books.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Swimming Pool Rules\nThe pool is open (1) ___ 6 a.m. to 8 p.m. Please take a shower (2) ___ you swim. Children under 10 must swim (3) ___ an adult. Do not (4) ___ near the pool.',
      questions: [
        [null, ['at', 'from', 'on', 'in'], 1, 'from ... to ...: từ ... đến ...'],
        [null, ['before', 'during', 'under', 'between'], 0, 'Tắm trước khi bơi → before.'],
        [null, ['with', 'by', 'for', 'about'], 0, 'with an adult: cùng với người lớn.'],
        [null, ['run', 'runs', 'running', 'ran'], 0, 'Do not + động từ nguyên mẫu.'],
      ],
    },
    passages: [
      {
        title: 'Advertisement',
        text: 'FOR SALE\nBlue bicycle, 2 years old. Very good condition.\nPrice: $80\nCall Sam: 555-0147 (after 5 p.m.)',
        questions: [
          ['What is for sale?', ['A car', 'A bicycle', 'A phone', 'A desk'], 1, '"Blue bicycle".'],
          ['How much is it?', ['$2', '$18', '$80', '$147'], 2, '"Price: $80".'],
          ['When should people call Sam?', ['Before 5 p.m.', 'After 5 p.m.', 'At lunch', 'On Sunday only'], 1, '"(after 5 p.m.)".'],
        ],
      },
      {
        title: 'E-mail',
        text: 'Hi everyone,\nOur team dinner is on Friday at 7 p.m. at Rosa\'s Pizza on King Street. Please tell me by Wednesday if you can come.\nThanks,\nDavid',
        questions: [
          ['What is the e-mail about?', ['A meeting', 'A team dinner', 'A new office', 'A holiday'], 1, '"Our team dinner".'],
          ['Where will the dinner be?', ["At David's house", 'At the office', 'At a pizza restaurant', 'On Friday Street'], 2, '"at Rosa\'s Pizza".'],
          ['What does David want people to do?', ['Bring food', 'Reply by Wednesday', 'Pay $7', 'Call the restaurant'], 1, '"tell me by Wednesday if you can come".'],
        ],
      },
    ],
  },
  {
    id: 4,
    qr: [
      ['Whose umbrella is this?', ["It's Mary's.", "It's raining.", "It's on sale."], 0, '"Whose" hỏi của ai.'],
      ['How do you go to work?', ['By train.', 'At eight.', 'With pleasure.'], 0, '"How do you go" hỏi phương tiện.'],
      ['Would you like some tea?', ['Yes, please.', "Yes, I'm tired.", 'No, he is not.'], 0, 'Mời → Yes, please.'],
      ['What day is it today?', ["It's Thursday.", "It's sunny.", "It's ten o'clock."], 0, '"What day" hỏi thứ.'],
      ["I'm sorry I'm late.", ["That's OK.", 'Yes, you are.', 'Me too, thanks.'], 0, 'Đáp lại lời xin lỗi: That\'s OK.'],
      ['Where can I buy a ticket?', ['At the window over there.', 'Ten dollars.', 'Tomorrow.'], 0, '"Where" → chỉ nơi mua vé.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hello, I want to make an appointment with Dr. Park.'],
        ['Man', 'Sure. Is Thursday morning OK? He is free at ten.'],
        ['Woman', 'I work in the morning. Is the afternoon possible?'],
        ['Man', 'Yes, he is free at three on Thursday afternoon.'],
      ],
      questions: [
        ['What does the woman want?', ['To buy medicine', 'To make an appointment', 'To find a job', 'To change her address'], 1, '"I want to make an appointment".'],
        ['Why can\'t the woman come in the morning?', ['She is sick.', 'She works.', 'She has class.', 'She travels.'], 1, '"I work in the morning".'],
        ['When will she probably see the doctor?', ['Thursday at 10', 'Thursday at 3', 'Friday at 10', 'Friday at 3'], 1, '"free at three on Thursday afternoon".'],
      ],
    },
    talk: {
      text: 'Hi, Jenny. This is Mark. I am at the supermarket now. Do we need milk or eggs? Please call me back in ten minutes. I will go home at six. Bye.',
      questions: [
        ['Where is Mark?', ['At home', 'At work', 'At a supermarket', 'At a restaurant'], 2, '"I am at the supermarket now".'],
        ['What does Mark ask about?', ['Milk and eggs', 'Bread and fruit', 'Rice and fish', 'Coffee and tea'], 0, '"Do we need milk or eggs?"'],
        ['What should Jenny do?', ['Go shopping', 'Call Mark back', 'Cook dinner', 'Come at six'], 1, '"Please call me back in ten minutes".'],
      ],
    },
    sentences: [
      ['It ___ cold today.', ['is', 'are', 'am', 'be'], 0, 'Chủ ngữ "it" → is.'],
      ['My parents ___ TV in the evening.', ['watch', 'watches', 'watching', 'to watch'], 0, 'Chủ ngữ số nhiều → watch.'],
      ['The bank is ___ the post office and the cafe.', ['between', 'on', 'at', 'from'], 0, 'between A and B: ở giữa A và B.'],
      ['I don\'t have ___ money today.', ['many', 'much', 'a', 'one'], 1, 'Money không đếm được → much (câu phủ định).'],
      ['She ___ to the gym on Mondays.', ['go', 'goes', 'going', 'gone'], 1, 'Ngôi thứ 3 số ít → goes.'],
      ['Please turn ___ the lights when you leave.', ['off', 'of', 'at', 'up'], 0, 'turn off: tắt.'],
      ['How ___ people work in your office?', ['much', 'many', 'long', 'old'], 1, 'People đếm được → How many.'],
      ['The museum is ___ the left.', ['in', 'on', 'at', 'to'], 1, 'on the left: bên trái.'],
    ],
    completion: {
      title: 'Message',
      text: 'Dear guests,\nThe hotel restaurant (1) ___ closed today for repairs. You can have dinner at our partner restaurant (2) ___ the street. Please show your room key (3) ___ get a 10% discount. We are (4) ___ for the problem.',
      questions: [
        [null, ['is', 'are', 'be', 'am'], 0, 'Chủ ngữ số ít (the restaurant) → is.'],
        [null, ['across', 'over', 'into', 'through'], 0, 'across the street: bên kia đường.'],
        [null, ['to', 'for', 'and', 'by'], 0, 'to + V: để (chỉ mục đích).'],
        [null, ['sorry', 'happy', 'ready', 'busy'], 0, 'Xin lỗi về sự cố → We are sorry.'],
      ],
    },
    passages: [
      {
        title: 'Bus schedule',
        text: 'BUS 7 – City Center to Riverside\nMonday – Friday: every 15 minutes, 6:00 a.m. – 10:00 p.m.\nSaturday – Sunday: every 30 minutes, 8:00 a.m. – 8:00 p.m.\nTicket: $1.50',
        questions: [
          ['How often does the bus come on weekdays?', ['Every 10 minutes', 'Every 15 minutes', 'Every 30 minutes', 'Every hour'], 1, 'Monday – Friday: every 15 minutes.'],
          ['When does the first bus leave on Saturday?', ['6:00 a.m.', '7:00 a.m.', '8:00 a.m.', '10:00 a.m.'], 2, 'Saturday – Sunday: 8:00 a.m. – 8:00 p.m.'],
          ['How much is a ticket?', ['$1.00', '$1.50', '$7.00', '$15.00'], 1, '"Ticket: $1.50".'],
        ],
      },
      {
        title: 'Note',
        text: 'Kevin,\nI went to the bank. I will be back at 2:00. Mr. Smith called. He wants you to send him the price list today. His number is on my desk.\nAmy',
        questions: [
          ['Where did Amy go?', ['To the bank', 'To lunch', 'To Mr. Smith\'s office', 'Home'], 0, '"I went to the bank".'],
          ['What does Mr. Smith want?', ['A meeting', 'The price list', 'A phone', 'His money'], 1, '"send him the price list today".'],
          ['Where is Mr. Smith\'s phone number?', ['In an e-mail', 'On Amy\'s desk', 'In Kevin\'s bag', 'On the wall'], 1, '"His number is on my desk".'],
        ],
      },
    ],
  },
  {
    id: 5,
    qr: [
      ['Can you speak Japanese?', ['Yes, a little.', "It's in Japan.", 'I went last year.'], 0, 'Hỏi khả năng → Yes, a little.'],
      ['When is your day off?', ['On Wednesday.', 'In the office.', 'Two hours.'], 0, '"When" → ngày nghỉ.'],
      ["Where's the nearest bank?", ['On Oak Street.', "It's open.", 'Some money.'], 0, '"Where" → địa điểm.'],
      ['How was your weekend?', ['Great, thanks.', 'On Saturday.', "It's two days."], 0, 'Hỏi cuối tuần thế nào → Great.'],
      ['Do you have this in a larger size?', ['Let me check.', "It's very nice.", "I'm a teacher."], 0, 'Khách hỏi cỡ lớn → nhân viên kiểm tra.'],
      ['Who is your English teacher?', ['Ms. White.', 'Every Monday.', 'Room 4.'], 0, '"Who" → tên người.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hi, Lisa. Is the printer working now?'],
        ['Woman', 'No, it isn\'t. There\'s no paper in it.'],
        ['Man', 'The paper is in the cabinet next to the door. I can get some.'],
        ['Woman', 'Thanks, Ken. I need to print ten pages for my meeting.'],
      ],
      questions: [
        ['What is the problem?', ['The printer has no paper.', 'The door is locked.', 'The meeting is late.', 'The computer is broken.'], 0, '"There\'s no paper in it."'],
        ['Where is the paper?', ['On the desk', 'In the cabinet', 'In the meeting room', 'At the store'], 1, '"in the cabinet next to the door".'],
        ['How many pages does the woman need to print?', ['Two', 'Five', 'Ten', 'Twenty'], 2, '"ten pages".'],
      ],
    },
    talk: {
      text: 'Welcome to Sunny Market. Today, all fruit is twenty percent off. Apples, oranges, and bananas are near the front door. Our bakery has fresh bread every morning at eight. Have a nice day.',
      questions: [
        ['What is on sale today?', ['Bread', 'Fruit', 'Milk', 'Fish'], 1, '"all fruit is twenty percent off".'],
        ['Where are the apples?', ['Near the front door', 'In the bakery', 'Next to the milk', 'Outside'], 0, '"near the front door".'],
        ['When is the fresh bread ready?', ['At 6 a.m.', 'At 8 a.m.', 'At noon', 'At 8 p.m.'], 1, '"every morning at eight".'],
      ],
    },
    sentences: [
      ['There ___ a pen on the desk.', ['is', 'are', 'am', 'be'], 0, 'There is + danh từ số ít.'],
      ['I usually ___ up at six.', ['get', 'gets', 'getting', 'got'], 0, 'Chủ ngữ "I", thói quen → get.'],
      ['He works ___ a big company.', ['for', 'to', 'by', 'of'], 0, 'work for: làm việc cho.'],
      ['Is this your bag? – No, it\'s not ___.', ['my', 'me', 'mine', 'I'], 2, 'Đại từ sở hữu đứng một mình → mine.'],
      ['We ___ English on Tuesdays and Thursdays.', ['study', 'studies', 'studying', 'to study'], 0, 'Chủ ngữ "we" → study.'],
      ['The restaurant is very ___. It has a lot of customers.', ['popular', 'empty', 'closed', 'small'], 0, 'Nhiều khách → popular (nổi tiếng, đông khách).'],
      ['Please wait ___ the door.', ['by', 'in', 'of', 'into'], 0, 'wait by the door: đợi cạnh cửa.'],
      ['___ much is the ticket?', ['How', 'What', 'Which', 'Who'], 0, 'Hỏi giá: How much.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Free English Class\nThe community center has a free English class (1) ___ Saturday mornings. The class starts (2) ___ 10 a.m. Please bring a notebook and a (3) ___. To join, write your name (4) ___ the list at the front desk.',
      questions: [
        [null, ['on', 'in', 'at', 'to'], 0, 'on + ngày: on Saturday mornings.'],
        [null, ['at', 'on', 'in', 'from'], 0, 'Giờ cụ thể → at 10 a.m.'],
        [null, ['pen', 'eat', 'slow', 'went'], 0, 'Cần danh từ (đồ dùng): a pen.'],
        [null, ['on', 'at', 'with', 'under'], 0, 'write ... on the list: ghi vào danh sách.'],
      ],
    },
    passages: [
      {
        title: 'Sign',
        text: 'PARKING LOT\nFor customers only.\nFree for 2 hours.\nAfter 2 hours: $3 per hour.\nNo parking from 11 p.m. to 6 a.m.',
        questions: [
          ['Who can park here?', ['Everyone', 'Customers', 'Staff only', 'Taxis only'], 1, '"For customers only".'],
          ['How long is parking free?', ['1 hour', '2 hours', '3 hours', '6 hours'], 1, '"Free for 2 hours".'],
          ['When is parking not allowed?', ['In the morning', 'At lunch', 'At night', 'On weekends'], 2, '"No parking from 11 p.m. to 6 a.m."'],
        ],
      },
      {
        title: 'Text message',
        text: 'Hi Mom, I\'m at Jane\'s house. We are doing our homework together. Her father will drive me home at 8. Please don\'t cook for me – I ate dinner here. Love, Tim',
        questions: [
          ['Where is Tim?', ['At school', 'At home', 'At Jane\'s house', 'At a restaurant'], 2, '"I\'m at Jane\'s house".'],
          ['How will Tim go home?', ['By bus', 'On foot', "In Jane's father's car", 'By taxi'], 2, '"Her father will drive me home".'],
          ['Why should Mom not cook for Tim?', ['He is sick.', 'He already ate.', 'He is not hungry.', 'He will eat later.'], 1, '"I ate dinner here".'],
        ],
      },
    ],
  },
  {
    id: 6,
    qr: [
      ['What color is your car?', ["It's white.", "It's new.", "It's mine."], 0, '"What color" hỏi màu.'],
      ['Are you busy now?', ['No, I have time.', 'At the office.', 'Yes, please.'], 0, 'Hỏi có bận không → No, I have time.'],
      ['How many brothers do you have?', ['Two.', 'Twenty years.', 'Every day.'], 0, '"How many" hỏi số lượng.'],
      ['Can I see the menu, please?', ['Here you are.', "I'm full.", 'At the table.'], 0, 'Xin thực đơn → Here you are (của bạn đây).'],
      ['Where is the meeting?', ['In Room B.', 'At three.', 'For an hour.'], 0, '"Where" → phòng họp.'],
      ['Nice to meet you.', ['Nice to meet you, too.', "I'm fine.", 'See you.'], 0, 'Đáp lại lời chào làm quen.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Excuse me. Is there a post office near here?'],
        ['Man', 'Yes. Go straight for two blocks. It\'s next to the bank.'],
        ['Woman', 'Is it open now?'],
        ['Man', 'Yes, it\'s open until five today.'],
      ],
      questions: [
        ['What is the woman looking for?', ['A bank', 'A post office', 'A bus stop', 'A hotel'], 1, '"Is there a post office near here?"'],
        ['Where is it?', ['Next to the bank', 'Behind the hotel', 'Across from a school', 'In a mall'], 0, '"It\'s next to the bank".'],
        ['When does it close today?', ['At 3', 'At 4', 'At 5', 'At 6'], 2, '"open until five today".'],
      ],
    },
    talk: {
      text: 'Good morning, everyone. Welcome to your first day at Blue Sky Company. This morning, you will get your ID cards. At noon, we will have lunch together in the cafeteria. In the afternoon, you will meet your managers.',
      questions: [
        ['Who are the listeners?', ['Customers', 'New employees', 'Students', 'Tourists'], 1, '"your first day at Blue Sky Company" → nhân viên mới.'],
        ['What will listeners get this morning?', ['Lunch', 'ID cards', 'Computers', 'Uniforms'], 1, '"you will get your ID cards".'],
        ['What will they do in the afternoon?', ['Meet their managers', 'Go home', 'Have lunch', 'Clean the office'], 0, '"you will meet your managers".'],
      ],
    },
    sentences: [
      ['___ you like pizza?', ['Do', 'Does', 'Are', 'Is'], 0, 'Câu hỏi với "you" ở hiện tại đơn → Do.'],
      ['My brother ___ not like fish.', ['do', 'does', 'is', 'are'], 1, 'Ngôi thứ 3 số ít phủ định → does not.'],
      ['I walk to work ___ the morning.', ['in', 'on', 'at', 'by'], 0, 'in the morning.'],
      ['The children are playing ___ the park.', ['in', 'on', 'at', 'to'], 0, 'in the park: trong công viên.'],
      ['This is a ___ book. I like it very much.', ['good', 'well', 'goodly', 'best'], 0, 'Tính từ đứng trước danh từ → good.'],
      ['We need ___ eggs for the cake.', ['some', 'much', 'a', 'any of'], 0, 'Câu khẳng định, danh từ đếm được số nhiều → some.'],
      ['He can\'t come today because he is ___.', ['sick', 'happy', 'fast', 'cheap'], 0, 'Lý do không đến → sick (ốm).'],
      ['Lunch is ready. Please ___ down.', ['sit', 'sits', 'sitting', 'sat'], 0, 'Câu mệnh lệnh dùng động từ nguyên mẫu.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Hi Anna,\nI am (1) ___ to visit you next month! My plane (2) ___ at 4 p.m. on May 3. Can you meet me (3) ___ the airport? I will bring some (4) ___ from my country for your family.\nSee you soon,\nKate',
      questions: [
        [null, ['happy', 'happily', 'happiness', 'happier'], 0, 'be + tính từ: I am happy.'],
        [null, ['arrives', 'arrive', 'arriving', 'to arrive'], 0, 'Lịch trình cố định, chủ ngữ số ít → arrives.'],
        [null, ['at', 'on', 'in', 'to'], 0, 'at the airport: ở sân bay.'],
        [null, ['gifts', 'gift', 'giving', 'gave'], 0, 'some + danh từ số nhiều: some gifts.'],
      ],
    },
    passages: [
      {
        title: 'Class schedule',
        text: 'COOKING CLASSES – June\nItalian food: Mondays, 6 – 8 p.m.\nThai food: Wednesdays, 6 – 8 p.m.\nBaking: Saturdays, 10 a.m. – 12 p.m.\nEach class: $25. Sign up at the front desk.',
        questions: [
          ['When is the Thai food class?', ['Monday', 'Wednesday', 'Friday', 'Saturday'], 1, '"Thai food: Wednesdays".'],
          ['How long is each class?', ['1 hour', '2 hours', '3 hours', '4 hours'], 1, '6 – 8 p.m. / 10 a.m. – 12 p.m. → 2 tiếng.'],
          ['How can people join a class?', ['Call the teacher', 'Sign up at the front desk', 'Send an e-mail', 'Come on Monday'], 1, '"Sign up at the front desk".'],
        ],
      },
      {
        title: 'Notice',
        text: 'To all residents:\nThe water will be turned off on Tuesday from 9 a.m. to 1 p.m. Workers will fix the pipes in the building. Please keep some water for cooking and drinking.\nBuilding Manager',
        questions: [
          ['What will happen on Tuesday?', ['The water will be off.', 'The lights will be off.', 'The building will close.', 'There will be a party.'], 0, '"The water will be turned off".'],
          ['Why?', ['To clean the building', 'To fix the pipes', 'To paint the walls', 'To check the elevator'], 1, '"Workers will fix the pipes".'],
          ['What should residents do?', ['Leave the building', 'Keep some water', 'Call the workers', 'Pay a fee'], 1, '"Please keep some water".'],
        ],
      },
    ],
  },
  {
    id: 7,
    qr: [
      ['What would you like to drink?', ['Orange juice, please.', 'A sandwich, please.', 'Yes, I would.'], 0, 'Hỏi đồ uống → nước cam.'],
      ['Is Mr. Jones in his office?', ['No, he is at lunch.', 'Yes, I am.', 'It is big.'], 0, 'Hỏi có ở văn phòng không → đang đi ăn trưa.'],
      ['How long is the movie?', ['About two hours.', 'At seven.', 'It is funny.'], 0, '"How long" hỏi thời lượng.'],
      ['Why are you tired?', ['I worked late last night.', 'Yes, very tired.', 'At home.'], 0, '"Why" hỏi lý do.'],
      ['Could you say that again?', ['Sure. Room 210.', "I'm sorry to hear that.", 'No, thank you.'], 0, 'Nhờ nói lại → nhắc lại thông tin.'],
      ['Which one is your desk?', ['The one by the window.', "It's new.", 'Every day.'], 0, '"Which one" → chỉ ra cái nào.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Hi, I\'d like two tickets for the movie at seven.'],
        ['Woman', 'Sorry, the seven o\'clock show is full. There are seats at nine.'],
        ['Man', 'Nine is OK. How much are the tickets?'],
        ['Woman', 'Eight dollars each, so sixteen dollars.'],
      ],
      questions: [
        ['Where are the speakers?', ['At a movie theater', 'At a restaurant', 'At a museum', 'At a train station'], 0, 'Mua vé xem phim → rạp phim.'],
        ['Why can\'t the man see the 7 o\'clock movie?', ['It is full.', 'It is canceled.', 'It is too expensive.', 'He is late.'], 0, '"the seven o\'clock show is full".'],
        ['How much will the man pay?', ['$7', '$8', '$9', '$16'], 3, '"Eight dollars each, so sixteen dollars."'],
      ],
    },
    talk: {
      text: 'Here is the weather for tomorrow. In the morning, it will be cloudy and cool. In the afternoon, there will be rain, so please take an umbrella. The weekend will be sunny and warm.',
      questions: [
        ['What is the talk about?', ['The weather', 'Traffic', 'Sports', 'News from a company'], 0, 'Dự báo thời tiết.'],
        ['What will happen tomorrow afternoon?', ['It will snow.', 'It will rain.', 'It will be hot.', 'It will be sunny.'], 1, '"In the afternoon, there will be rain".'],
        ['How will the weekend be?', ['Rainy', 'Cold', 'Sunny and warm', 'Windy'], 2, '"The weekend will be sunny and warm."'],
      ],
    },
    sentences: [
      ['___ your name Paul?', ['Is', 'Are', 'Do', 'Does'], 0, 'Câu hỏi với be, chủ ngữ số ít → Is.'],
      ['The store opens ___ 10 a.m. and closes at 9 p.m.', ['at', 'on', 'in', 'for'], 0, 'Giờ cụ thể → at.'],
      ['Look! The bus ___.', ['is coming', 'come', 'comes', 'came'], 0, '"Look!" → hành động đang xảy ra: hiện tại tiếp diễn.'],
      ['I have two ___ in my bag.', ['books', 'book', 'bookes', 'a book'], 0, 'two + danh từ số nhiều → books.'],
      ['She ___ to Paris last year.', ['goes', 'went', 'go', 'going'], 1, '"last year" → quá khứ: went.'],
      ['Please be ___. The baby is sleeping.', ['quiet', 'loud', 'late', 'fast'], 0, 'Em bé đang ngủ → giữ yên lặng (quiet).'],
      ['Our office is ___ the fifth floor.', ['on', 'in', 'at', 'by'], 0, 'on the fifth floor.'],
      ['We ___ dinner at seven every evening.', ['have', 'has', 'having', 'to have'], 0, 'Chủ ngữ "we" → have.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Lost and Found\nDid you (1) ___ something on the bus? Please (2) ___ our office at the bus station. We are open (3) ___ day from 8 a.m. to 6 p.m. Bring your ID card when you (4) ___.',
      questions: [
        [null, ['lose', 'loses', 'lost', 'losing'], 0, 'Did + động từ nguyên mẫu → lose.'],
        [null, ['visit', 'visits', 'visited', 'visiting'], 0, 'Please + động từ nguyên mẫu.'],
        [null, ['every', 'all', 'many', 'each of'], 0, 'every day: mỗi ngày.'],
        [null, ['come', 'comes', 'came', 'coming'], 0, 'Chủ ngữ "you" ở hiện tại đơn → come.'],
      ],
    },
    passages: [
      {
        title: 'Receipt',
        text: 'GREEN MART\nBread ........ $2.00\nMilk ......... $1.50\nApples ....... $3.00\nTOTAL ........ $6.50\nPaid by: card\nDate: March 12',
        questions: [
          ['How much were the apples?', ['$1.50', '$2.00', '$3.00', '$6.50'], 2, '"Apples ... $3.00".'],
          ['What was the total?', ['$3.50', '$5.00', '$6.50', '$12.00'], 2, '"TOTAL ... $6.50".'],
          ['How did the customer pay?', ['In cash', 'By card', 'By check', 'Online'], 1, '"Paid by: card".'],
        ],
      },
      {
        title: 'E-mail',
        text: 'Dear Mr. Garcia,\nYour computer is ready. We changed the keyboard and cleaned the screen. You can pick it up at our shop any time this week. The cost is $40.\nTech Help Shop',
        questions: [
          ['Why did the shop write to Mr. Garcia?', ['His computer is ready.', 'He needs to pay a bill.', 'The shop is closing.', 'He has a new job.'], 0, '"Your computer is ready."'],
          ['What did the shop change?', ['The screen', 'The keyboard', 'The battery', 'The mouse'], 1, '"We changed the keyboard".'],
          ['How much does Mr. Garcia need to pay?', ['$4', '$14', '$40', '$400'], 2, '"The cost is $40."'],
        ],
      },
    ],
  },
  {
    id: 8,
    qr: [
      ['What time does the class finish?', ['At half past four.', 'In Room 3.', 'Every Friday.'], 0, '"What time" → giờ.'],
      ['Do you have a pen?', ['Yes, here you are.', 'Yes, I am.', "It's in English."], 0, 'Hỏi có bút không → đưa bút.'],
      ['Who is on the phone?', ['Your mother.', 'In the kitchen.', 'Very loud.'], 0, '"Who" → người gọi.'],
      ['How about a cup of coffee?', ["That sounds good.", "It's ten dollars.", 'At the cafe.'], 0, 'Lời mời → đồng ý.'],
      ['Where did you buy that hat?', ['At the mall.', 'Last week.', "It's red."], 0, '"Where" → nơi mua.'],
      ['Are these your keys?', ['Yes, thank you.', "No, it isn't.", 'On the table.'], 0, 'Hỏi có phải chìa khóa của bạn → Yes, thank you.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Hi, Sam. Do you want to play tennis this Saturday?'],
        ['Man', 'I\'d like to, but I have to work on Saturday. How about Sunday?'],
        ['Woman', 'Sunday is fine. Let\'s meet at the park at ten.'],
        ['Man', 'Great. I\'ll bring the balls.'],
      ],
      questions: [
        ['What will the speakers do?', ['Play tennis', 'Go shopping', 'Watch a movie', 'Work together'], 0, '"play tennis".'],
        ['Why can\'t the man come on Saturday?', ['He is sick.', 'He has to work.', 'He is traveling.', 'He has a class.'], 1, '"I have to work on Saturday".'],
        ['What will the man bring?', ['Rackets', 'Balls', 'Water', 'Lunch'], 1, '"I\'ll bring the balls."'],
      ],
    },
    talk: {
      text: 'Hello, this is City Library. The book you asked for is here now. You can pick it up at the front desk. We will keep it for you for five days. Our hours are nine to six, Monday to Saturday.',
      questions: [
        ['Why is the library calling?', ['A book is ready.', 'A book is late.', 'The library is closing.', 'There is a new event.'], 0, '"The book you asked for is here now."'],
        ['Where can the listener get the book?', ['At the front desk', 'On the second floor', 'Online', 'At home'], 0, '"pick it up at the front desk".'],
        ['How long will the library keep the book?', ['Two days', 'Three days', 'Five days', 'Six days'], 2, '"keep it for you for five days".'],
      ],
    },
    sentences: [
      ['My friends ___ from Canada.', ['are', 'is', 'am', 'be'], 0, 'Chủ ngữ số nhiều → are.'],
      ['I ___ my homework yesterday.', ['finish', 'finished', 'finishes', 'finishing'], 1, '"yesterday" → quá khứ: finished.'],
      ['He usually drinks tea ___ breakfast.', ['with', 'at', 'of', 'to'], 0, 'drink tea with breakfast: uống trà cùng bữa sáng.'],
      ['It is ___ to drive in the snow.', ['dangerous', 'danger', 'dangerously', 'endanger'], 0, 'It is + tính từ → dangerous.'],
      ['___ do you live? – In Hanoi.', ['Where', 'When', 'What', 'Who'], 0, 'Trả lời nơi chốn → Where.'],
      ['Can I ___ a message for him?', ['leave', 'leaves', 'left', 'leaving'], 0, 'Can + động từ nguyên mẫu.'],
      ['The tickets are ___ the table.', ['on', 'in', 'to', 'at'], 0, 'Trên mặt bàn → on the table.'],
      ['She is ___ than her sister.', ['taller', 'tall', 'tallest', 'more tall'], 0, 'So sánh hơn của tính từ ngắn: taller than.'],
    ],
    completion: {
      title: 'Notice',
      text: 'Staff Meeting\nThere will be a staff meeting (1) ___ Monday at 9 a.m. in Room 201. We will talk about the new work (2) ___. Please come on time and bring (3) ___ questions. Coffee and cookies (4) ___ be served.',
      questions: [
        [null, ['on', 'in', 'at', 'by'], 0, 'on + thứ: on Monday.'],
        [null, ['schedule', 'schedules', 'scheduled', 'scheduling'], 0, 'the new work schedule: lịch làm việc mới (danh từ số ít).'],
        [null, ['your', 'you', 'yours', 'yourself'], 0, 'Tính từ sở hữu trước danh từ → your questions.'],
        [null, ['will', 'are', 'do', 'have'], 0, 'will be served: sẽ được phục vụ.'],
      ],
    },
    passages: [
      {
        title: 'Sign in a store',
        text: 'SUMMER SALE!\nAll T-shirts: buy 2, get 1 free\nShoes: 30% off\nSale ends Sunday, July 20.\nNo returns on sale items.',
        questions: [
          ['What is free?', ['One pair of shoes', 'One T-shirt when you buy two', 'A bag', 'Delivery'], 1, '"buy 2, get 1 free".'],
          ['How much is the discount on shoes?', ['20%', '30%', '50%', '70%'], 1, '"Shoes: 30% off".'],
          ['What is NOT possible?', ['Buying shoes', 'Returning sale items', 'Buying T-shirts', 'Shopping on Sunday'], 1, '"No returns on sale items."'],
        ],
      },
      {
        title: 'Text message',
        text: 'Hi Jack, the meeting with the customer moved from Thursday to Friday at 11 a.m. It is in the small meeting room. Please bring the new brochures. – Ella',
        questions: [
          ['What changed?', ['The day of the meeting', 'The customer', 'The room', 'The time of lunch'], 0, 'Moved from Thursday to Friday.'],
          ['Where is the meeting?', ['In the big meeting room', 'In the small meeting room', "At the customer's office", 'In a cafe'], 1, '"in the small meeting room".'],
          ['What should Jack bring?', ['A computer', 'The new brochures', 'Coffee', 'His ID card'], 1, '"Please bring the new brochures."'],
        ],
      },
    ],
  },
  {
    id: 9,
    qr: [
      ['When did you start this job?', ['Last April.', 'At the bank.', 'I like it.'], 0, '"When" → thời điểm trong quá khứ.'],
      ['Is the shop open on Sunday?', ['No, only Monday to Saturday.', "It's on Main Street.", 'Yes, I do.'], 0, 'Hỏi có mở cửa Chủ nhật → chỉ thứ 2–7.'],
      ['How do you spell your name?', ['L-I-N-H.', 'My name is long.', 'In English.'], 0, 'Đánh vần tên.'],
      ['Can you help me carry this box?', ["Of course.", "It's a big box.", "No, it isn't."], 0, 'Nhờ giúp → Of course.'],
      ['What is the weather like?', ["It's windy.", "It's Tuesday.", "It's my coat."], 0, '"What is the weather like" → mô tả thời tiết.'],
      ['Where should I put these papers?', ['On my desk, please.', 'Ten papers.', 'Yesterday.'], 0, '"Where" → chỉ chỗ đặt.'],
    ],
    conversation: {
      lines: [
        ['Man', 'Excuse me, I bought this lamp here yesterday, but it doesn\'t work.'],
        ['Woman', 'I\'m sorry. Do you have your receipt?'],
        ['Man', 'Yes, here it is.'],
        ['Woman', 'Thank you. You can choose a new lamp, or I can give you your money back.'],
      ],
      questions: [
        ['What is the problem?', ['The lamp does not work.', 'The lamp is too big.', 'The price is wrong.', 'The store is closed.'], 0, '"it doesn\'t work".'],
        ['When did the man buy the lamp?', ['Today', 'Yesterday', 'Last week', 'Last month'], 1, '"I bought this lamp here yesterday".'],
        ['What does the woman ask for?', ['His name', 'The receipt', 'His phone number', 'A new lamp'], 1, '"Do you have your receipt?"'],
      ],
    },
    talk: {
      text: 'Attention, shoppers. A small boy in a red jacket is looking for his mother. His name is Leo. He is at the information desk on the first floor. Leo\'s mother, please come to the information desk now.',
      questions: [
        ['Where is this announcement made?', ['In a shopping center', 'At a school', 'In a hospital', 'On a bus'], 0, '"Attention, shoppers".'],
        ['What is Leo wearing?', ['A blue shirt', 'A red jacket', 'A black hat', 'A green coat'], 1, '"in a red jacket".'],
        ['Where is Leo now?', ['At the entrance', 'In a toy store', 'At the information desk', 'In the parking lot'], 2, '"He is at the information desk".'],
      ],
    },
    sentences: [
      ['Where ___ your office?', ['is', 'are', 'am', 'do'], 0, 'Chủ ngữ số ít (your office) → is.'],
      ['They ___ soccer every weekend.', ['play', 'plays', 'playing', 'played'], 0, 'Chủ ngữ "they", thói quen → play.'],
      ['I was born ___ 1998.', ['in', 'on', 'at', 'by'], 0, 'Năm dùng "in".'],
      ['Can you give ___ the salt, please?', ['me', 'I', 'my', 'mine'], 0, 'Tân ngữ → me.'],
      ['The train is late ___ the snow.', ['because of', 'because', 'so', 'but'], 0, 'because of + danh từ.'],
      ['We didn\'t ___ to the party.', ['go', 'went', 'goes', 'going'], 0, 'didn\'t + động từ nguyên mẫu.'],
      ['This is the ___ restaurant in town.', ['best', 'good', 'better', 'well'], 0, 'So sánh nhất: the best.'],
      ['Please turn ___ your phone during the movie.', ['off', 'in', 'at', 'with'], 0, 'turn off: tắt.'],
    ],
    completion: {
      title: 'E-mail',
      text: 'Hello Mr. Tran,\nThank you for (1) ___ for a job at our store. We would like to meet you on Thursday (2) ___ 2 p.m. Please (3) ___ to the manager\'s office on the second floor. Call me if you (4) ___ come.\nSarah Hill',
      questions: [
        [null, ['applying', 'apply', 'applied', 'applies'], 0, 'Sau giới từ "for" dùng V-ing.'],
        [null, ['at', 'on', 'in', 'for'], 0, 'Giờ cụ thể → at 2 p.m.'],
        [null, ['come', 'comes', 'coming', 'came'], 0, 'Please + động từ nguyên mẫu.'],
        [null, ["can't", "don't", "isn't", "aren't"], 0, 'can\'t come: không thể đến.'],
      ],
    },
    passages: [
      {
        title: 'Hotel information',
        text: 'WELCOME TO SEA VIEW HOTEL\nCheck-in: after 2 p.m.\nCheck-out: before 11 a.m.\nBreakfast: 6:30 – 9:30 a.m. (2nd floor)\nFree Wi-Fi password: seaview2024',
        questions: [
          ['When can guests check in?', ['Before 11 a.m.', 'After 2 p.m.', 'At 6:30 a.m.', 'Any time'], 1, '"Check-in: after 2 p.m."'],
          ['Where is breakfast served?', ['In the lobby', 'On the 2nd floor', 'In the rooms', 'Outside'], 1, '"(2nd floor)".'],
          ['What is free?', ['Breakfast', 'Parking', 'Wi-Fi', 'Laundry'], 2, '"Free Wi-Fi".'],
        ],
      },
      {
        title: 'Note on a door',
        text: 'Dear customers,\nWe are on vacation from August 1 to August 10. The shop will open again on August 11. Thank you and see you soon!\nThe Flower Shop',
        questions: [
          ['Why is the shop closed?', ['It is moving.', 'The staff are on vacation.', 'It is being painted.', 'It has no flowers.'], 1, '"We are on vacation".'],
          ['How long is the shop closed?', ['1 day', '5 days', '10 days', '11 days'], 2, 'August 1 – August 10 → 10 ngày.'],
          ['What kind of shop is it?', ['A bakery', 'A flower shop', 'A bookstore', 'A shoe store'], 1, '"The Flower Shop".'],
        ],
      },
    ],
  },
  {
    id: 10,
    qr: [
      ['How often do you exercise?', ['Three times a week.', 'At the gym.', 'For my health.'], 0, '"How often" hỏi tần suất.'],
      ['Did you call the customer?', ['Yes, this morning.', 'No, I am not.', 'At the shop.'], 0, 'Câu hỏi Did → Yes + thời điểm.'],
      ['What is your phone number?', ["It's 555-0136.", "It's a new phone.", "It's in my bag."], 0, 'Hỏi số điện thoại.'],
      ['Shall we take a taxi?', ["No, let's walk.", "It's yellow.", 'Yes, I am.'], 0, 'Đề nghị đi taxi → đề xuất đi bộ.'],
      ['Where is the restroom?', ['Next to the elevator.', 'It is clean.', 'At five.'], 0, '"Where" → vị trí.'],
      ['Who made this cake?', ['My sister did.', "It's chocolate.", 'Yes, please.'], 0, '"Who" → người làm.'],
    ],
    conversation: {
      lines: [
        ['Woman', 'Good morning. I\'d like to send this package to London.'],
        ['Man', 'OK. Do you want to send it by air or by sea?'],
        ['Woman', 'By air, please. How long does it take?'],
        ['Man', 'About five days. That will be thirty dollars.'],
      ],
      questions: [
        ['Where are the speakers?', ['At a post office', 'At a restaurant', 'At an airport', 'At a hotel'], 0, 'Gửi bưu kiện → bưu điện.'],
        ['How will the package be sent?', ['By air', 'By sea', 'By train', 'By truck'], 0, '"By air, please."'],
        ['How much will the woman pay?', ['$5', '$13', '$30', '$50'], 2, '"thirty dollars".'],
      ],
    },
    talk: {
      text: 'Welcome to the City Zoo. The zoo is open until five p.m. today. The lions eat at two o\'clock – don\'t miss it! Please do not give food to the animals. Maps are free at the gate.',
      questions: [
        ['Where is the speaker?', ['At a zoo', 'At a farm', 'At a museum', 'At a park office'], 0, '"Welcome to the City Zoo".'],
        ['What happens at two o\'clock?', ['The zoo closes.', 'The lions eat.', 'A show starts.', 'The gate opens.'], 1, '"The lions eat at two o\'clock".'],
        ['What should visitors NOT do?', ['Take a map', 'Give food to the animals', 'Take photos', 'Stay until five'], 1, '"Please do not give food to the animals."'],
      ],
    },
    sentences: [
      ['There ___ many people at the station.', ['are', 'is', 'am', 'be'], 0, 'There are + danh từ số nhiều.'],
      ['He ___ his car every Sunday.', ['washes', 'wash', 'washing', 'to wash'], 0, 'Ngôi thứ 3 số ít, đuôi -sh → washes.'],
      ['I will see you ___ Friday.', ['on', 'in', 'at', 'to'], 0, 'on + thứ.'],
      ['How ___ is the airport from here?', ['far', 'much', 'many', 'often'], 0, 'Hỏi khoảng cách → How far.'],
      ['The soup is too ___. I can\'t eat it now.', ['hot', 'cheap', 'tall', 'late'], 0, 'Không ăn được ngay vì quá nóng → hot.'],
      ['We ___ watching a movie now.', ['are', 'is', 'am', 'be'], 0, 'Hiện tại tiếp diễn với "we" → are watching.'],
      ['Put the milk ___ the refrigerator.', ['in', 'on', 'at', 'by'], 0, 'Cho vào trong tủ lạnh → in.'],
      ['My father works ___ a bus driver.', ['as', 'like', 'for', 'to'], 0, 'work as + nghề: làm nghề ...'],
    ],
    completion: {
      title: 'Notice',
      text: 'Office Party\nWe will have an end-of-year party (1) ___ December 20. It will be in the (2) ___ on the top floor. There will be food, music, and (3) ___. Please tell Ms. Lee (4) ___ you can come.',
      questions: [
        [null, ['on', 'in', 'at', 'to'], 0, 'on + ngày tháng: on December 20.'],
        [null, ['cafeteria', 'cook', 'eat', 'hungry'], 0, 'Cần danh từ chỉ nơi chốn → cafeteria (căng tin).'],
        [null, ['games', 'play', 'playing', 'played'], 0, 'Liệt kê danh từ: food, music, and games.'],
        [null, ['if', 'so', 'but', 'or'], 0, 'tell ... if you can come: báo liệu bạn có đến không.'],
      ],
    },
    passages: [
      {
        title: 'Advertisement',
        text: 'NEED A ROOM?\nSmall room for rent near Central University.\n$300 per month. Water and Wi-Fi included.\nNo pets.\nE-mail: rooms@citymail.com',
        questions: [
          ['Where is the room?', ['Near a university', 'Near a hospital', 'Near the airport', 'Near a beach'], 0, '"near Central University".'],
          ['What is included in the price?', ['Food and water', 'Water and Wi-Fi', 'Electricity', 'Parking'], 1, '"Water and Wi-Fi included".'],
          ['How should people contact the owner?', ['By phone', 'By e-mail', 'By visiting', 'By letter'], 1, 'Chỉ có địa chỉ e-mail.'],
        ],
      },
      {
        title: 'Message',
        text: 'Hi Nina,\nThanks for the birthday gift! I love the book. Let\'s have coffee next week. Are you free on Tuesday afternoon?\nBest,\nOlivia',
        questions: [
          ['Why did Olivia write?', ['To say thank you', 'To ask for a book', 'To cancel a meeting', 'To invite Nina to a party'], 0, '"Thanks for the birthday gift!"'],
          ['What did Nina give Olivia?', ['A cake', 'A book', 'Flowers', 'Coffee'], 1, '"I love the book."'],
          ['What does Olivia suggest?', ['Having coffee', 'Going shopping', 'Watching a movie', 'Studying together'], 0, '"Let\'s have coffee next week."'],
        ],
      },
    ],
  },
]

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
]

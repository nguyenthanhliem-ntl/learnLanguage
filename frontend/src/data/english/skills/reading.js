// Reading practice (static content, written for this app): short passages by level, each with
// paragraphs (English + Vietnamese translation), key words (can be added to the user's word bank)
// and comprehension questions (answer = index in options, explain in Vietnamese).
// A glossary entry may list `forms` when the text uses another form of the word (balconies, got used to).
// More passages per level live in ./reading/<level>.js and are appended below.
import moreA1 from './reading/a1'
import moreA2 from './reading/a2'
import moreB1 from './reading/b1'
import moreB2 from './reading/b2'
import c1 from './reading/c1'

const baseLevels = [
  {
    code: 'A1',
    passages: [
      {
        slug: 'my-family',
        title: 'My Family',
        titleVi: 'Gia đình tôi',
        paragraphs: [
          {
            en: 'My name is Minh. I am twelve years old and I live in Hue with my family. There are five people in my family: my father, my mother, my older sister, my little brother and me.',
            vi: 'Tên tôi là Minh. Tôi mười hai tuổi và sống ở Huế cùng gia đình. Nhà tôi có năm người: bố, mẹ, chị gái, em trai và tôi.',
          },
          {
            en: 'My father is a teacher. He teaches maths at a high school. My mother is a nurse. She works at a hospital near our house. My sister is a university student. My brother is only five, so he goes to kindergarten.',
            vi: 'Bố tôi là giáo viên, dạy toán ở một trường cấp ba. Mẹ tôi là y tá, làm ở bệnh viện gần nhà. Chị tôi là sinh viên đại học. Em trai tôi mới năm tuổi nên đi mẫu giáo.',
          },
          {
            en: 'On Sundays, we have lunch together and then we go for a walk by the river. I love my family very much.',
            vi: 'Chủ nhật, cả nhà ăn trưa cùng nhau rồi đi dạo bên bờ sông. Tôi rất yêu gia đình mình.',
          },
        ],
        glossary: [
          { word: 'older sister', pos: 'noun', phonetic: '/ˈəʊldə ˈsɪstə(r)/', meaning: 'chị gái' },
          { word: 'teach', pos: 'verb', phonetic: '/tiːtʃ/', meaning: 'dạy' },
          { word: 'nurse', pos: 'noun', phonetic: '/nɜːs/', meaning: 'y tá' },
          { word: 'kindergarten', pos: 'noun', phonetic: '/ˈkɪndəɡɑːtn/', meaning: 'trường mẫu giáo' },
          { word: 'go for a walk', pos: 'phrase', phonetic: '/ɡəʊ fɔːr ə wɔːk/', meaning: 'đi dạo' },
        ],
        questions: [
          { q: 'How many people are there in Minh\'s family?', options: ['Three', 'Four', 'Five', 'Six'], answer: 2, explain: '"There are five people in my family".' },
          { q: 'What does Minh\'s mother do?', options: ['She is a teacher.', 'She is a nurse.', 'She is a student.', 'She is a doctor.'], answer: 1, explain: '"My mother is a nurse."' },
          { q: 'Why does Minh\'s brother go to kindergarten?', options: ['Because he is only five.', 'Because his mother works there.', 'Because it is near the river.', 'Because he likes maths.'], answer: 0, explain: '"My brother is only five, so he goes to kindergarten" – so chỉ kết quả, lý do đứng trước.' },
        ],
      },
      {
        slug: 'a-day-at-the-market',
        title: 'A Day at the Market',
        titleVi: 'Một ngày ở chợ',
        paragraphs: [
          {
            en: 'Every Saturday morning, Lan goes to the market with her grandmother. The market opens at six o\'clock and it is always busy.',
            vi: 'Sáng thứ Bảy nào Lan cũng đi chợ với bà. Chợ mở cửa lúc sáu giờ và lúc nào cũng đông.',
          },
          {
            en: 'They buy fresh vegetables, fish and fruit. Lan\'s grandmother likes to talk with the sellers. She knows many of them. Lan likes the fruit stall best because the seller always gives her a free banana.',
            vi: 'Hai bà cháu mua rau tươi, cá và trái cây. Bà của Lan thích nói chuyện với người bán hàng, bà quen nhiều người. Lan thích sạp trái cây nhất vì cô bán hàng lúc nào cũng cho em một quả chuối.',
          },
          {
            en: 'After shopping, they eat a bowl of noodle soup at a small shop. Then they go home and cook lunch together.',
            vi: 'Mua xong, hai bà cháu ăn một tô bún ở một quán nhỏ, rồi về nhà cùng nấu bữa trưa.',
          },
        ],
        glossary: [
          { word: 'market', pos: 'noun', phonetic: '/ˈmɑːkɪt/', meaning: 'chợ' },
          { word: 'busy', pos: 'adjective', phonetic: '/ˈbɪzi/', meaning: 'đông đúc, bận rộn' },
          { word: 'fresh', pos: 'adjective', phonetic: '/freʃ/', meaning: 'tươi' },
          { word: 'seller', pos: 'noun', phonetic: '/ˈselə(r)/', meaning: 'người bán hàng' },
          { word: 'stall', pos: 'noun', phonetic: '/stɔːl/', meaning: 'sạp hàng, quầy' },
          { word: 'free', pos: 'adjective', phonetic: '/friː/', meaning: 'miễn phí' },
        ],
        questions: [
          { q: 'When does Lan go to the market?', options: ['Every Sunday afternoon', 'Every Saturday morning', 'Every day at six', 'On Friday evening'], answer: 1, explain: '"Every Saturday morning, Lan goes to the market".' },
          { q: 'Why does Lan like the fruit stall?', options: ['It is near the noodle shop.', 'Her grandmother works there.', 'The seller gives her a free banana.', 'The fruit is cheap.'], answer: 2, explain: '"...because the seller always gives her a free banana."' },
          { q: 'What do they do after shopping?', options: ['They go to school.', 'They eat noodle soup.', 'They sell fruit.', 'They visit a friend.'], answer: 1, explain: '"After shopping, they eat a bowl of noodle soup".' },
        ],
      },
    ],
  },
  {
    code: 'A2',
    passages: [
      {
        slug: 'learning-to-swim',
        title: 'Learning to Swim',
        titleVi: 'Học bơi',
        paragraphs: [
          {
            en: 'When Nam was ten, he couldn\'t swim. He was afraid of the water because he once fell into a lake. Every summer, his friends went to the beach, but Nam stayed at home.',
            vi: 'Năm mười tuổi, Nam chưa biết bơi. Cậu sợ nước vì có lần bị ngã xuống hồ. Mùa hè nào bạn bè cũng đi biển, còn Nam ở nhà.',
          },
          {
            en: 'Last year, his uncle offered to teach him. At first, they practised in a shallow pool. Nam held the side of the pool and kicked his legs. After two weeks, he could float on his back.',
            vi: 'Năm ngoái, chú của Nam đề nghị dạy cậu. Lúc đầu họ tập ở bể nông. Nam bám thành bể và đạp chân. Sau hai tuần, cậu đã nổi được khi nằm ngửa.',
          },
          {
            en: 'Now Nam swims three times a week. He isn\'t afraid any more, and this summer he is going to the beach with his friends for the first time.',
            vi: 'Giờ Nam bơi ba lần một tuần. Cậu không còn sợ nữa, và hè này lần đầu tiên cậu sẽ đi biển cùng bạn bè.',
          },
        ],
        glossary: [
          { word: 'afraid', pos: 'adjective', phonetic: '/əˈfreɪd/', meaning: 'sợ' },
          { word: 'offer', pos: 'verb', phonetic: '/ˈɒfə(r)/', meaning: 'đề nghị (làm gì giúp ai)' },
          { word: 'shallow', pos: 'adjective', phonetic: '/ˈʃæləʊ/', meaning: 'nông, cạn' },
          { word: 'kick', pos: 'verb', phonetic: '/kɪk/', meaning: 'đá, đạp (chân)' },
          { word: 'float', pos: 'verb', phonetic: '/fləʊt/', meaning: 'nổi' },
        ],
        questions: [
          { q: 'Why was Nam afraid of the water?', options: ['He couldn\'t see well.', 'He once fell into a lake.', 'His friends laughed at him.', 'The beach was dangerous.'], answer: 1, explain: '"...because he once fell into a lake."' },
          { q: 'Where did Nam first practise?', options: ['In the sea', 'In a lake', 'In a shallow pool', 'In a river'], answer: 2, explain: '"At first, they practised in a shallow pool."' },
          { q: 'What is Nam going to do this summer?', options: ['Teach his uncle to swim', 'Stay at home', 'Go to the beach with his friends', 'Stop swimming'], answer: 2, explain: '"this summer he is going to the beach with his friends for the first time" – be going to chỉ kế hoạch.' },
        ],
      },
      {
        slug: 'an-email-to-a-friend',
        title: 'An Email to a Friend',
        titleVi: 'Thư gửi bạn',
        paragraphs: [
          {
            en: 'Hi Sarah, how are you? I\'m writing to tell you about my new job. I started working at a bookshop in the city centre two weeks ago.',
            vi: 'Chào Sarah, bạn khỏe không? Mình viết thư để kể về công việc mới. Mình bắt đầu làm ở một hiệu sách ở trung tâm thành phố cách đây hai tuần.',
          },
          {
            en: 'I work from Tuesday to Saturday. My job is to help customers find books and to put new books on the shelves. The best thing is that I can borrow books for free! The only problem is the bus. It is often late, so I have to leave home very early.',
            vi: 'Mình làm từ thứ Ba đến thứ Bảy. Việc của mình là giúp khách tìm sách và xếp sách mới lên kệ. Điều tuyệt nhất là được mượn sách miễn phí! Vấn đề duy nhất là xe buýt, hay bị trễ nên mình phải đi từ rất sớm.',
          },
          {
            en: 'Are you free next Sunday? Let\'s meet for coffee and I\'ll tell you more. Write back soon! Love, Mai',
            vi: 'Chủ nhật tới bạn rảnh không? Gặp nhau uống cà phê nhé, mình sẽ kể thêm. Hồi âm sớm nha! Thân, Mai',
          },
        ],
        glossary: [
          { word: 'city centre', pos: 'noun', phonetic: '/ˌsɪti ˈsentə(r)/', meaning: 'trung tâm thành phố' },
          { word: 'customer', pos: 'noun', phonetic: '/ˈkʌstəmə(r)/', meaning: 'khách hàng' },
          { word: 'shelf', pos: 'noun', phonetic: '/ʃelf/', meaning: 'cái kệ, giá (số nhiều: shelves)', forms: ['shelves'] },
          { word: 'borrow', pos: 'verb', phonetic: '/ˈbɒrəʊ/', meaning: 'mượn' },
          { word: 'write back', pos: 'phrasal verb', phonetic: '/raɪt bæk/', meaning: 'viết thư trả lời' },
        ],
        questions: [
          { q: 'When did Mai start her new job?', options: ['Two days ago', 'Two weeks ago', 'Last Sunday', 'Two months ago'], answer: 1, explain: '"I started working at a bookshop ... two weeks ago."' },
          { q: 'What does Mai like most about her job?', options: ['The bus ride', 'Working on Sundays', 'Borrowing books for free', 'Meeting Sarah'], answer: 2, explain: '"The best thing is that I can borrow books for free!"' },
          { q: 'Why does Mai leave home early?', options: ['The bookshop opens early.', 'The bus is often late.', 'She meets Sarah for coffee.', 'She walks to work.'], answer: 1, explain: '"It is often late, so I have to leave home very early."' },
        ],
      },
    ],
  },
  {
    code: 'B1',
    passages: [
      {
        slug: 'the-benefits-of-walking',
        title: 'The Benefits of Walking',
        titleVi: 'Lợi ích của việc đi bộ',
        paragraphs: [
          {
            en: 'Many people believe that they need to join a gym to stay healthy. However, one of the simplest and cheapest forms of exercise is walking. You don\'t need any special equipment, and you can do it almost anywhere.',
            vi: 'Nhiều người nghĩ phải đăng ký phòng gym mới giữ được sức khỏe. Tuy nhiên, một trong những hình thức tập đơn giản và rẻ nhất là đi bộ. Bạn không cần dụng cụ đặc biệt và có thể đi ở hầu như mọi nơi.',
          },
          {
            en: 'Doctors recommend walking for at least thirty minutes a day. Regular walking strengthens the heart, helps control weight and can even improve your mood. Studies have shown that people who walk in parks or near trees feel less stressed than those who walk along busy streets.',
            vi: 'Bác sĩ khuyên nên đi bộ ít nhất ba mươi phút mỗi ngày. Đi bộ đều đặn giúp tim khỏe, kiểm soát cân nặng và thậm chí cải thiện tâm trạng. Các nghiên cứu cho thấy người đi bộ trong công viên hoặc gần cây xanh ít căng thẳng hơn người đi dọc phố đông.',
          },
          {
            en: 'If thirty minutes sounds like too much, start small. Get off the bus one stop early, or take the stairs instead of the lift. These small changes soon become habits.',
            vi: 'Nếu ba mươi phút có vẻ quá nhiều, hãy bắt đầu từ việc nhỏ: xuống xe buýt sớm một trạm, hoặc đi thang bộ thay vì thang máy. Những thay đổi nhỏ này sẽ sớm thành thói quen.',
          },
        ],
        glossary: [
          { word: 'equipment', pos: 'noun', phonetic: '/ɪˈkwɪpmənt/', meaning: 'dụng cụ, thiết bị' },
          { word: 'recommend', pos: 'verb', phonetic: '/ˌrekəˈmend/', meaning: 'khuyên, đề xuất' },
          { word: 'strengthen', pos: 'verb', phonetic: '/ˈstreŋθn/', meaning: 'làm khỏe, củng cố' },
          { word: 'mood', pos: 'noun', phonetic: '/muːd/', meaning: 'tâm trạng' },
          { word: 'stressed', pos: 'adjective', phonetic: '/strest/', meaning: 'căng thẳng' },
          { word: 'habit', pos: 'noun', phonetic: '/ˈhæbɪt/', meaning: 'thói quen' },
        ],
        questions: [
          { q: 'What is the main idea of the text?', options: ['Gyms are too expensive.', 'Walking is a simple and useful form of exercise.', 'People should walk along busy streets.', 'Doctors walk thirty minutes a day.'], answer: 1, explain: 'Cả bài nói về lợi ích của đi bộ: đơn giản, rẻ, tốt cho sức khỏe.' },
          { q: 'According to studies, where is walking most relaxing?', options: ['Along busy streets', 'In a gym', 'In parks or near trees', 'On the stairs'], answer: 2, explain: '"people who walk in parks or near trees feel less stressed".' },
          { q: 'What does the writer suggest if thirty minutes is too much?', options: ['Join a gym', 'Stop walking', 'Make small changes, like taking the stairs', 'Walk only at weekends'], answer: 2, explain: '"start small ... take the stairs instead of the lift".' },
        ],
      },
      {
        slug: 'a-change-of-career',
        title: 'A Change of Career',
        titleVi: 'Đổi nghề',
        paragraphs: [
          {
            en: 'For eight years, Hoa worked as an accountant in a large company. The salary was good, but she felt bored. Every day was the same: numbers, reports and meetings.',
            vi: 'Suốt tám năm, Hoa làm kế toán ở một công ty lớn. Lương tốt nhưng cô thấy chán. Ngày nào cũng như ngày nào: con số, báo cáo và họp hành.',
          },
          {
            en: 'In her free time, Hoa loved baking cakes for her friends. One day, a friend asked her to make a cake for a wedding. Soon, more and more people were ordering cakes from her. She realised that baking made her much happier than her office job.',
            vi: 'Lúc rảnh, Hoa thích làm bánh tặng bạn bè. Một hôm, một người bạn nhờ cô làm bánh cưới. Chẳng bao lâu, ngày càng nhiều người đặt bánh của cô. Cô nhận ra làm bánh khiến mình vui hơn nhiều so với công việc văn phòng.',
          },
          {
            en: 'Two years ago, she decided to quit her job and open a small bakery. The first months were difficult, and she earned less money than before. But now her business is growing, and she says she has never regretted her decision.',
            vi: 'Hai năm trước, cô quyết định nghỉ việc và mở một tiệm bánh nhỏ. Mấy tháng đầu rất khó khăn và cô kiếm ít tiền hơn trước. Nhưng giờ việc kinh doanh đang phát triển, và cô nói chưa bao giờ hối hận về quyết định đó.',
          },
        ],
        glossary: [
          { word: 'accountant', pos: 'noun', phonetic: '/əˈkaʊntənt/', meaning: 'kế toán viên' },
          { word: 'salary', pos: 'noun', phonetic: '/ˈsæləri/', meaning: 'tiền lương' },
          { word: 'realise', pos: 'verb', phonetic: '/ˈriːəlaɪz/', meaning: 'nhận ra' },
          { word: 'quit', pos: 'verb', phonetic: '/kwɪt/', meaning: 'nghỉ (việc), bỏ' },
          { word: 'bakery', pos: 'noun', phonetic: '/ˈbeɪkəri/', meaning: 'tiệm bánh' },
          { word: 'regret', pos: 'verb', phonetic: '/rɪˈɡret/', meaning: 'hối hận', forms: ['regretted'] },
        ],
        questions: [
          { q: 'Why did Hoa feel bored in her old job?', options: ['The salary was low.', 'Every day was the same.', 'Her colleagues were unfriendly.', 'She had too many holidays.'], answer: 1, explain: '"Every day was the same: numbers, reports and meetings."' },
          { q: 'How did Hoa\'s baking business start?', options: ['She took a baking course.', 'Her company asked her to bake.', 'A friend asked her to make a wedding cake.', 'She bought an old bakery.'], answer: 2, explain: '"One day, a friend asked her to make a cake for a wedding. Soon, more and more people were ordering..."' },
          { q: 'Which sentence is TRUE?', options: ['Hoa earned more money in her first months as a baker.', 'Hoa regrets leaving her office job.', 'Hoa\'s business is growing now.', 'Hoa worked as an accountant for two years.'], answer: 2, explain: '"now her business is growing" – các câu còn lại trái với bài.' },
        ],
      },
    ],
  },
  {
    code: 'B2',
    passages: [
      {
        slug: 'the-four-day-week',
        title: 'Is the Four-Day Week the Future?',
        titleVi: 'Tuần làm bốn ngày có phải là tương lai?',
        paragraphs: [
          {
            en: 'In recent years, a growing number of companies have experimented with a four-day working week, in which employees work fewer hours for the same pay. Supporters argue that the traditional five-day week was designed for factories, not for modern office work.',
            vi: 'Những năm gần đây, ngày càng nhiều công ty thử nghiệm tuần làm bốn ngày, nhân viên làm ít giờ hơn mà vẫn hưởng nguyên lương. Người ủng hộ cho rằng tuần năm ngày truyền thống được thiết kế cho nhà máy chứ không phải cho công việc văn phòng hiện đại.',
          },
          {
            en: 'The results of several trials have been encouraging. Many participating firms reported that productivity remained stable or even improved, while staff took fewer sick days and were less likely to quit. Employees said that the extra day off allowed them to rest properly, spend time with family and deal with personal errands.',
            vi: 'Kết quả của nhiều đợt thử nghiệm khá khả quan. Nhiều công ty tham gia cho biết năng suất giữ ổn định hoặc còn tăng, trong khi nhân viên nghỉ ốm ít hơn và ít muốn nghỉ việc hơn. Nhân viên nói ngày nghỉ thêm giúp họ nghỉ ngơi đúng nghĩa, dành thời gian cho gia đình và lo việc riêng.',
          },
          {
            en: 'Critics, however, point out that the model does not suit every industry. Hospitals, shops and customer service centres need to be open every day, so reducing hours may simply mean hiring more staff. Others worry that squeezing the same workload into four days could increase stress rather than reduce it.',
            vi: 'Tuy nhiên, người phản đối chỉ ra rằng mô hình này không hợp với mọi ngành. Bệnh viện, cửa hàng và trung tâm chăm sóc khách hàng phải mở cửa hằng ngày, nên giảm giờ có thể chỉ đơn giản là phải thuê thêm người. Số khác lo rằng dồn cùng khối lượng việc vào bốn ngày có thể làm tăng chứ không giảm căng thẳng.',
          },
        ],
        glossary: [
          { word: 'experiment with', pos: 'verb', phonetic: '/ɪkˈsperɪment wɪð/', meaning: 'thử nghiệm (cái gì)', forms: ['experimented with'] },
          { word: 'trial', pos: 'noun', phonetic: '/ˈtraɪəl/', meaning: 'đợt thử nghiệm' },
          { word: 'productivity', pos: 'noun', phonetic: '/ˌprɒdʌkˈtɪvəti/', meaning: 'năng suất' },
          { word: 'errand', pos: 'noun', phonetic: '/ˈerənd/', meaning: 'việc vặt phải đi làm' },
          { word: 'critic', pos: 'noun', phonetic: '/ˈkrɪtɪk/', meaning: 'người phê bình, phản đối' },
          { word: 'workload', pos: 'noun', phonetic: '/ˈwɜːkləʊd/', meaning: 'khối lượng công việc' },
        ],
        questions: [
          { q: 'According to supporters, why is the five-day week outdated?', options: ['It was designed for factory work.', 'Workers are paid too little.', 'Offices are open every day.', 'It causes more sick days.'], answer: 0, explain: '"the traditional five-day week was designed for factories, not for modern office work."' },
          { q: 'What did firms in the trials report?', options: ['Productivity fell sharply.', 'Productivity stayed stable or improved.', 'More staff quit their jobs.', 'Staff took more sick days.'], answer: 1, explain: '"productivity remained stable or even improved".' },
          { q: 'Why might the model not work for hospitals?', options: ['Doctors prefer long weeks.', 'They need to be open every day.', 'They cannot pay full salaries.', 'Patients dislike change.'], answer: 1, explain: '"Hospitals, shops and customer service centres need to be open every day".' },
          { q: 'What does "squeezing the same workload into four days" suggest?', options: ['Doing less work overall', 'Doing the same amount of work in less time', 'Working on weekends', 'Hiring more staff'], answer: 1, explain: '"squeeze into" = nhồi, dồn vào – cùng khối lượng việc nhưng ít ngày hơn.' },
        ],
      },
      {
        slug: 'learning-a-language-as-an-adult',
        title: 'Learning a Language as an Adult',
        titleVi: 'Học ngoại ngữ khi đã trưởng thành',
        paragraphs: [
          {
            en: 'It is often said that children learn languages more easily than adults. While young children do tend to develop a more native-like accent, research suggests that adults have several advantages of their own.',
            vi: 'Người ta hay nói trẻ em học ngoại ngữ dễ hơn người lớn. Dù trẻ nhỏ thường có giọng gần với người bản xứ hơn, nghiên cứu cho thấy người lớn cũng có những lợi thế riêng.',
          },
          {
            en: 'Adults already understand how grammar works in their first language, so they can grasp new structures quickly when they are explained clearly. They are also better at using strategies, such as organising vocabulary by topic or reviewing it at regular intervals.',
            vi: 'Người lớn đã hiểu ngữ pháp vận hành thế nào trong tiếng mẹ đẻ, nên nắm cấu trúc mới nhanh khi được giải thích rõ. Họ cũng giỏi dùng chiến lược hơn, như sắp xếp từ vựng theo chủ đề hay ôn lại theo những khoảng thời gian đều đặn.',
          },
          {
            en: 'The biggest obstacle for adult learners is usually not their brain but their timetable. Work and family leave little time for practice, and progress can feel slow. Experts therefore advise short but frequent study sessions: fifteen minutes every day is more effective than two hours once a week.',
            vi: 'Trở ngại lớn nhất của người lớn thường không phải bộ não mà là thời gian biểu. Công việc và gia đình chừa lại rất ít thời gian luyện tập, và tiến bộ có vẻ chậm. Vì vậy, chuyên gia khuyên nên học ngắn mà thường xuyên: mười lăm phút mỗi ngày hiệu quả hơn hai tiếng mỗi tuần một lần.',
          },
        ],
        glossary: [
          { word: 'native-like', pos: 'adjective', phonetic: '/ˈneɪtɪv laɪk/', meaning: 'giống người bản xứ' },
          { word: 'grasp', pos: 'verb', phonetic: '/ɡrɑːsp/', meaning: 'nắm bắt, hiểu' },
          { word: 'strategy', pos: 'noun', phonetic: '/ˈstrætədʒi/', meaning: 'chiến lược, cách làm', forms: ['strategies'] },
          { word: 'interval', pos: 'noun', phonetic: '/ˈɪntəvl/', meaning: 'khoảng thời gian (giữa hai lần)' },
          { word: 'obstacle', pos: 'noun', phonetic: '/ˈɒbstəkl/', meaning: 'trở ngại' },
          { word: 'frequent', pos: 'adjective', phonetic: '/ˈfriːkwənt/', meaning: 'thường xuyên' },
        ],
        questions: [
          { q: 'What advantage do young children have?', options: ['They understand grammar better.', 'They tend to develop a more native-like accent.', 'They use better strategies.', 'They have more free time.'], answer: 1, explain: '"young children do tend to develop a more native-like accent".' },
          { q: 'Why can adults learn new grammar quickly?', options: ['They already understand grammar in their first language.', 'They study two hours a week.', 'They have better memories.', 'They live abroad.'], answer: 0, explain: '"Adults already understand how grammar works in their first language".' },
          { q: 'What is the main problem for adult learners?', options: ['Their brain', 'Their accent', 'Lack of time', 'Lack of money'], answer: 2, explain: '"The biggest obstacle ... is usually not their brain but their timetable."' },
          { q: 'What do experts advise?', options: ['Long study sessions once a week', 'Short study sessions every day', 'Studying only grammar', 'Learning as a child'], answer: 1, explain: '"short but frequent study sessions: fifteen minutes every day..."' },
        ],
      },
    ],
  },
]

const more = { A1: moreA1, A2: moreA2, B1: moreB1, B2: moreB2 }

export const readingLevels = [
  ...baseLevels.map((l) => ({ ...l, passages: [...l.passages, ...(more[l.code] ?? [])] })),
  { code: 'C1', passages: c1 },
]

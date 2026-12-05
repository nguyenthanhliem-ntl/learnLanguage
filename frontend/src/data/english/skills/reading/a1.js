// More A1 reading passages (static content, written for this app). Same shape as in ../reading.js.
export default [
  {
    slug: 'my-room',
    title: 'My Room',
    titleVi: 'Căn phòng của tôi',
    paragraphs: [
      {
        en: 'This is my room. It is small, but I like it very much. The walls are white and the door is blue. There is a big window next to my bed.',
        vi: 'Đây là phòng của tôi. Nó nhỏ nhưng tôi rất thích. Tường màu trắng và cửa màu xanh dương. Có một cửa sổ lớn cạnh giường tôi.',
      },
      {
        en: 'There is a desk under the window. I do my homework there. On the desk, there is a lamp, some books and a photo of my family. My clothes are in a cupboard near the door.',
        vi: 'Có một cái bàn dưới cửa sổ. Tôi làm bài tập ở đó. Trên bàn có một cái đèn, vài quyển sách và một tấm ảnh gia đình. Quần áo của tôi để trong tủ gần cửa ra vào.',
      },
      {
        en: 'My favourite thing is the shelf on the wall. I put my toys and small plants on it. In the evening, I sit on my bed and read a book.',
        vi: 'Thứ tôi thích nhất là cái kệ trên tường. Tôi đặt đồ chơi và mấy chậu cây nhỏ lên đó. Buổi tối, tôi ngồi trên giường đọc sách.',
      },
    ],
    glossary: [
      { word: 'wall', pos: 'noun', phonetic: '/wɔːl/', meaning: 'bức tường' },
      { word: 'window', pos: 'noun', phonetic: '/ˈwɪndəʊ/', meaning: 'cửa sổ' },
      { word: 'desk', pos: 'noun', phonetic: '/desk/', meaning: 'bàn học, bàn làm việc' },
      { word: 'lamp', pos: 'noun', phonetic: '/læmp/', meaning: 'cái đèn (bàn)' },
      { word: 'cupboard', pos: 'noun', phonetic: '/ˈkʌbəd/', meaning: 'tủ (đựng đồ, quần áo)' },
      { word: 'plant', pos: 'noun', phonetic: '/plɑːnt/', meaning: 'cây (trồng trong chậu)' },
    ],
    questions: [
      { q: 'What colour is the door?', options: ['White', 'Blue', 'Green', 'Brown'], answer: 1, explain: '"the door is blue".' },
      { q: 'Where does the writer do homework?', options: ['On the bed', 'At the desk', 'In the kitchen', 'Near the door'], answer: 1, explain: '"There is a desk under the window. I do my homework there."' },
      { q: 'What is the writer\'s favourite thing in the room?', options: ['The lamp', 'The cupboard', 'The shelf', 'The window'], answer: 2, explain: '"My favourite thing is the shelf on the wall."' },
    ],
  },
  {
    slug: 'the-weather-in-vietnam',
    title: 'The Weather in Vietnam',
    titleVi: 'Thời tiết ở Việt Nam',
    paragraphs: [
      {
        en: 'The weather in Vietnam is different in the north and the south. In Hanoi, there are four seasons: spring, summer, autumn and winter. Winter is cold and grey.',
        vi: 'Thời tiết ở Việt Nam khác nhau giữa miền Bắc và miền Nam. Ở Hà Nội có bốn mùa: xuân, hạ, thu, đông. Mùa đông lạnh và u ám.',
      },
      {
        en: 'In Ho Chi Minh City, it is hot all year. There are only two seasons: the dry season and the rainy season. In the rainy season, it rains almost every afternoon, but the rain usually stops after an hour.',
        vi: 'Ở TP. Hồ Chí Minh, trời nóng quanh năm. Chỉ có hai mùa: mùa khô và mùa mưa. Mùa mưa, chiều nào cũng gần như có mưa, nhưng mưa thường tạnh sau khoảng một tiếng.',
      },
      {
        en: 'Many people think autumn is the best time to visit Hanoi. The sky is blue, the air is cool and the streets smell of flowers.',
        vi: 'Nhiều người cho rằng mùa thu là lúc đẹp nhất để đến Hà Nội. Trời xanh, không khí mát mẻ và phố phường thơm mùi hoa.',
      },
    ],
    glossary: [
      { word: 'season', pos: 'noun', phonetic: '/ˈsiːzn/', meaning: 'mùa' },
      { word: 'autumn', pos: 'noun', phonetic: '/ˈɔːtəm/', meaning: 'mùa thu' },
      { word: 'dry', pos: 'adjective', phonetic: '/draɪ/', meaning: 'khô' },
      { word: 'rainy', pos: 'adjective', phonetic: '/ˈreɪni/', meaning: 'có mưa, nhiều mưa' },
      { word: 'cool', pos: 'adjective', phonetic: '/kuːl/', meaning: 'mát mẻ' },
      { word: 'smell', pos: 'verb', phonetic: '/smel/', meaning: 'có mùi' },
    ],
    questions: [
      { q: 'How many seasons are there in Hanoi?', options: ['Two', 'Three', 'Four', 'Five'], answer: 2, explain: '"In Hanoi, there are four seasons".' },
      { q: 'What is the weather like in Ho Chi Minh City?', options: ['Cold in winter', 'Hot all year', 'Cool all year', 'Snowy in December'], answer: 1, explain: '"In Ho Chi Minh City, it is hot all year."' },
      { q: 'When does it rain in the rainy season?', options: ['Every morning', 'Almost every afternoon', 'Only at night', 'All day long'], answer: 1, explain: '"it rains almost every afternoon".' },
    ],
  },
  {
    slug: 'my-dog-lucky',
    title: 'My Dog, Lucky',
    titleVi: 'Chú chó Lucky của tôi',
    paragraphs: [
      {
        en: 'I have a dog. His name is Lucky. He is three years old. He is brown and white, and he has very long ears.',
        vi: 'Tôi có một con chó tên là Lucky. Nó ba tuổi, lông màu nâu trắng và có đôi tai rất dài.',
      },
      {
        en: 'Lucky is very friendly. He likes people and other dogs. Every morning, I take him for a walk in the park before school. He loves to run and catch a ball.',
        vi: 'Lucky rất thân thiện. Nó thích người và cả những con chó khác. Sáng nào tôi cũng dắt nó đi dạo trong công viên trước giờ học. Nó rất thích chạy và bắt bóng.',
      },
      {
        en: 'Lucky eats twice a day. He doesn\'t like vegetables, but he loves chicken. At night, he sleeps in a small bed next to my room. He is my best friend.',
        vi: 'Lucky ăn hai lần một ngày. Nó không thích rau nhưng rất mê thịt gà. Ban đêm, nó ngủ trong một cái ổ nhỏ cạnh phòng tôi. Nó là bạn thân nhất của tôi.',
      },
    ],
    glossary: [
      { word: 'ear', pos: 'noun', phonetic: '/ɪə(r)/', meaning: 'cái tai' },
      { word: 'friendly', pos: 'adjective', phonetic: '/ˈfrendli/', meaning: 'thân thiện' },
      { word: 'park', pos: 'noun', phonetic: '/pɑːk/', meaning: 'công viên' },
      { word: 'catch', pos: 'verb', phonetic: '/kætʃ/', meaning: 'bắt, chụp' },
      { word: 'twice', pos: 'adverb', phonetic: '/twaɪs/', meaning: 'hai lần' },
    ],
    questions: [
      { q: 'How old is Lucky?', options: ['Two', 'Three', 'Four', 'Five'], answer: 1, explain: '"He is three years old."' },
      { q: 'When does the writer walk Lucky?', options: ['After dinner', 'Every morning before school', 'On Sundays only', 'At night'], answer: 1, explain: '"Every morning, I take him for a walk in the park before school."' },
      { q: 'What food does Lucky love?', options: ['Vegetables', 'Fish', 'Chicken', 'Rice'], answer: 2, explain: '"He doesn\'t like vegetables, but he loves chicken."' },
    ],
  },
  {
    slug: 'a-school-day',
    title: 'A School Day',
    titleVi: 'Một ngày đi học',
    paragraphs: [
      {
        en: 'I get up at six o\'clock. I wash my face, brush my teeth and have breakfast with my parents. Then my father takes me to school on his motorbike.',
        vi: 'Tôi dậy lúc sáu giờ, rửa mặt, đánh răng rồi ăn sáng với bố mẹ. Sau đó bố chở tôi đến trường bằng xe máy.',
      },
      {
        en: 'School starts at seven. In the morning, we have four lessons. My favourite subject is English because the teacher is funny and we play games. I don\'t like maths very much because it is difficult.',
        vi: 'Trường vào học lúc bảy giờ. Buổi sáng có bốn tiết. Môn tôi thích nhất là tiếng Anh vì cô giáo vui tính và cả lớp được chơi trò chơi. Tôi không thích toán lắm vì nó khó.',
      },
      {
        en: 'At eleven thirty, I go home for lunch. In the afternoon, I do my homework and then play badminton with my friends.',
        vi: 'Mười một giờ rưỡi tôi về nhà ăn trưa. Buổi chiều tôi làm bài tập rồi chơi cầu lông với bạn bè.',
      },
    ],
    glossary: [
      { word: 'brush', pos: 'verb', phonetic: '/brʌʃ/', meaning: 'chải, đánh (răng)' },
      { word: 'lesson', pos: 'noun', phonetic: '/ˈlesn/', meaning: 'tiết học, bài học' },
      { word: 'subject', pos: 'noun', phonetic: '/ˈsʌbdʒɪkt/', meaning: 'môn học' },
      { word: 'funny', pos: 'adjective', phonetic: '/ˈfʌni/', meaning: 'vui tính, buồn cười' },
      { word: 'difficult', pos: 'adjective', phonetic: '/ˈdɪfɪkəlt/', meaning: 'khó' },
      { word: 'badminton', pos: 'noun', phonetic: '/ˈbædmɪntən/', meaning: 'cầu lông' },
    ],
    questions: [
      { q: 'How does the writer go to school?', options: ['By bus', 'On foot', 'On father\'s motorbike', 'By bike'], answer: 2, explain: '"my father takes me to school on his motorbike".' },
      { q: 'Why does the writer like English?', options: ['It is easy.', 'The teacher is funny and they play games.', 'There is no homework.', 'It is in the afternoon.'], answer: 1, explain: '"because the teacher is funny and we play games".' },
      { q: 'What does the writer do in the afternoon?', options: ['Goes back to school', 'Sleeps', 'Does homework and plays badminton', 'Watches TV all afternoon'], answer: 2, explain: '"In the afternoon, I do my homework and then play badminton".' },
    ],
  },
]

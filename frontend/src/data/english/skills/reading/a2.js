// More A2 reading passages (static content, written for this app). Same shape as in ../reading.js.
export default [
  {
    slug: 'a-weekend-in-hoi-an',
    title: 'A Weekend in Hoi An',
    titleVi: 'Cuối tuần ở Hội An',
    paragraphs: [
      {
        en: 'Last month, my friends and I spent a weekend in Hoi An. We travelled from Da Nang by bus, and the journey took less than an hour.',
        vi: 'Tháng trước, tôi và các bạn đã có một cuối tuần ở Hội An. Chúng tôi đi xe buýt từ Đà Nẵng, chuyến đi mất chưa đến một tiếng.',
      },
      {
        en: 'On Saturday, we walked around the old town. The houses were yellow and many streets were full of colourful lanterns. We also visited the famous Japanese bridge and took lots of photos. In the evening, we ate cao lau, a local noodle dish.',
        vi: 'Thứ Bảy, chúng tôi đi dạo quanh phố cổ. Nhà cửa sơn vàng và nhiều con phố treo đầy đèn lồng rực rỡ. Chúng tôi cũng đến thăm chùa Cầu nổi tiếng và chụp rất nhiều ảnh. Buổi tối, chúng tôi ăn cao lầu, một món mì địa phương.',
      },
      {
        en: 'On Sunday morning, we rented bicycles and rode to An Bang beach. The water was clear and warm. It was a short trip, but it was one of the best weekends of the year.',
        vi: 'Sáng Chủ nhật, chúng tôi thuê xe đạp đạp ra biển An Bàng. Nước biển trong và ấm. Chuyến đi ngắn nhưng là một trong những cuối tuần tuyệt nhất năm.',
      },
    ],
    glossary: [
      { word: 'journey', pos: 'noun', phonetic: '/ˈdʒɜːni/', meaning: 'chuyến đi, hành trình' },
      { word: 'old town', pos: 'noun', phonetic: '/əʊld taʊn/', meaning: 'phố cổ' },
      { word: 'lantern', pos: 'noun', phonetic: '/ˈlæntən/', meaning: 'đèn lồng' },
      { word: 'local', pos: 'adjective', phonetic: '/ˈləʊkl/', meaning: 'thuộc địa phương' },
      { word: 'rent', pos: 'verb', phonetic: '/rent/', meaning: 'thuê' },
      { word: 'clear', pos: 'adjective', phonetic: '/klɪə(r)/', meaning: 'trong, trong suốt' },
    ],
    questions: [
      { q: 'How did they travel to Hoi An?', options: ['By plane', 'By bus', 'By train', 'By bicycle'], answer: 1, explain: '"We travelled from Da Nang by bus".' },
      { q: 'What is cao lau?', options: ['A bridge', 'A beach', 'A noodle dish', 'A lantern'], answer: 2, explain: '"cao lau, a local noodle dish".' },
      { q: 'What did they do on Sunday morning?', options: ['Visited the bridge', 'Rode bicycles to the beach', 'Went back to Da Nang', 'Bought lanterns'], answer: 1, explain: '"we rented bicycles and rode to An Bang beach".' },
    ],
  },
  {
    slug: 'shopping-online',
    title: 'Shopping Online',
    titleVi: 'Mua sắm trực tuyến',
    paragraphs: [
      {
        en: 'Today, many people prefer shopping online. You can buy almost anything from your phone: clothes, food, books and even furniture. It is quick, and you don\'t need to leave your home.',
        vi: 'Ngày nay nhiều người thích mua sắm trực tuyến hơn. Bạn có thể mua gần như mọi thứ bằng điện thoại: quần áo, đồ ăn, sách, thậm chí cả đồ nội thất. Nhanh, lại không cần ra khỏi nhà.',
      },
      {
        en: 'Online shops often have lower prices than normal shops, and you can easily compare different products. However, there are some problems. Sometimes the colour or size is not the same as in the picture, and you have to send the item back.',
        vi: 'Cửa hàng trực tuyến thường rẻ hơn cửa hàng bình thường, và bạn dễ dàng so sánh các sản phẩm. Tuy nhiên cũng có vài vấn đề: đôi khi màu sắc hoặc kích cỡ không giống trong ảnh và bạn phải gửi trả lại hàng.',
      },
      {
        en: 'Before you buy, read the reviews from other customers and check the return policy. This can save you time and money.',
        vi: 'Trước khi mua, hãy đọc đánh giá của những khách hàng khác và xem chính sách đổi trả. Việc này giúp bạn tiết kiệm thời gian và tiền bạc.',
      },
    ],
    glossary: [
      { word: 'prefer', pos: 'verb', phonetic: '/prɪˈfɜː(r)/', meaning: 'thích hơn' },
      { word: 'furniture', pos: 'noun', phonetic: '/ˈfɜːnɪtʃə(r)/', meaning: 'đồ nội thất' },
      { word: 'compare', pos: 'verb', phonetic: '/kəmˈpeə(r)/', meaning: 'so sánh' },
      { word: 'item', pos: 'noun', phonetic: '/ˈaɪtəm/', meaning: 'món hàng, món đồ' },
      { word: 'review', pos: 'noun', phonetic: '/rɪˈvjuː/', meaning: 'bài đánh giá, nhận xét' },
      { word: 'return policy', pos: 'noun', phonetic: '/rɪˈtɜːn ˈpɒləsi/', meaning: 'chính sách đổi trả' },
    ],
    questions: [
      { q: 'Why do many people like shopping online?', options: ['It is quick and they can stay at home.', 'The products are always perfect.', 'They can talk to the sellers.', 'There are no prices.'], answer: 0, explain: '"It is quick, and you don\'t need to leave your home."' },
      { q: 'What problem can happen with online shopping?', options: ['Prices are always higher.', 'The colour or size may be different from the picture.', 'You cannot pay by phone.', 'Shops are closed at night.'], answer: 1, explain: '"Sometimes the colour or size is not the same as in the picture".' },
      { q: 'What does the writer advise?', options: ['Never buy furniture online', 'Read reviews and check the return policy', 'Only buy from normal shops', 'Buy the cheapest product'], answer: 1, explain: '"read the reviews from other customers and check the return policy".' },
    ],
  },
  {
    slug: 'my-best-friend',
    title: 'My Best Friend',
    titleVi: 'Bạn thân nhất của tôi',
    paragraphs: [
      {
        en: 'My best friend is called Quan. We met in primary school when we were seven, and we have been friends since then. He is tall and thin, and he always wears glasses.',
        vi: 'Bạn thân nhất của tôi tên là Quân. Chúng tôi gặp nhau hồi tiểu học năm bảy tuổi và làm bạn từ đó đến giờ. Cậu ấy cao, gầy và lúc nào cũng đeo kính.',
      },
      {
        en: 'Quan is very clever, especially at science, and he often helps me when I don\'t understand something. He is also quite shy. At parties, he usually stands in a corner and talks to only one or two people.',
        vi: 'Quân rất thông minh, nhất là môn khoa học, và hay giúp tôi khi tôi không hiểu bài. Cậu ấy cũng khá nhút nhát. Ở các bữa tiệc, cậu thường đứng ở một góc và chỉ nói chuyện với một hai người.',
      },
      {
        en: 'We have different hobbies. I love sport, but Quan prefers drawing and playing chess. Still, we never get bored when we are together, and I know I can always trust him.',
        vi: 'Hai đứa có sở thích khác nhau: tôi mê thể thao còn Quân thích vẽ và chơi cờ vua. Vậy mà ở cạnh nhau chưa bao giờ thấy chán, và tôi biết mình luôn tin tưởng được cậu ấy.',
      },
    ],
    glossary: [
      { word: 'primary school', pos: 'noun', phonetic: '/ˈpraɪməri skuːl/', meaning: 'trường tiểu học' },
      { word: 'thin', pos: 'adjective', phonetic: '/θɪn/', meaning: 'gầy, mỏng' },
      { word: 'clever', pos: 'adjective', phonetic: '/ˈklevə(r)/', meaning: 'thông minh, lanh lợi' },
      { word: 'shy', pos: 'adjective', phonetic: '/ʃaɪ/', meaning: 'nhút nhát' },
      { word: 'chess', pos: 'noun', phonetic: '/tʃes/', meaning: 'cờ vua' },
      { word: 'trust', pos: 'verb', phonetic: '/trʌst/', meaning: 'tin tưởng' },
    ],
    questions: [
      { q: 'When did the writer meet Quan?', options: ['At university', 'In primary school', 'At a party', 'Last year'], answer: 1, explain: '"We met in primary school when we were seven".' },
      { q: 'What is Quan good at?', options: ['Sport', 'Science', 'Singing', 'Cooking'], answer: 1, explain: '"He is very clever, especially at science".' },
      { q: 'Which sentence is TRUE?', options: ['They have the same hobbies.', 'Quan loves talking to many people at parties.', 'Quan likes drawing and chess.', 'They often get bored together.'], answer: 2, explain: '"Quan prefers drawing and playing chess."' },
    ],
  },
  {
    slug: 'a-healthy-breakfast',
    title: 'A Healthy Breakfast',
    titleVi: 'Bữa sáng lành mạnh',
    paragraphs: [
      {
        en: 'Breakfast is often called the most important meal of the day. After a long night, your body needs energy to start the morning. Students who eat breakfast usually find it easier to concentrate in class.',
        vi: 'Bữa sáng thường được gọi là bữa quan trọng nhất trong ngày. Sau một đêm dài, cơ thể cần năng lượng để bắt đầu buổi sáng. Học sinh ăn sáng thường dễ tập trung trong lớp hơn.',
      },
      {
        en: 'A healthy breakfast includes different kinds of food. For example, you can have eggs or yoghurt for protein, bread or rice for energy, and some fruit for vitamins. It is better to avoid sweet cakes and fizzy drinks.',
        vi: 'Một bữa sáng lành mạnh gồm nhiều loại thực phẩm. Ví dụ, ăn trứng hoặc sữa chua để có chất đạm, bánh mì hoặc cơm để có năng lượng, và một ít trái cây để có vitamin. Nên tránh bánh ngọt và nước có ga.',
      },
      {
        en: 'If you are always in a hurry in the morning, prepare your breakfast the night before. Even a banana and a glass of milk are better than nothing.',
        vi: 'Nếu sáng nào bạn cũng vội, hãy chuẩn bị bữa sáng từ tối hôm trước. Ngay cả một quả chuối và một cốc sữa cũng tốt hơn là không ăn gì.',
      },
    ],
    glossary: [
      { word: 'energy', pos: 'noun', phonetic: '/ˈenədʒi/', meaning: 'năng lượng' },
      { word: 'concentrate', pos: 'verb', phonetic: '/ˈkɒnsntreɪt/', meaning: 'tập trung' },
      { word: 'protein', pos: 'noun', phonetic: '/ˈprəʊtiːn/', meaning: 'chất đạm' },
      { word: 'avoid', pos: 'verb', phonetic: '/əˈvɔɪd/', meaning: 'tránh' },
      { word: 'fizzy', pos: 'adjective', phonetic: '/ˈfɪzi/', meaning: 'có ga' },
      { word: 'in a hurry', pos: 'phrase', phonetic: '/ɪn ə ˈhʌri/', meaning: 'vội vàng' },
    ],
    questions: [
      { q: 'Why do students who eat breakfast do better in class?', options: ['They sleep more.', 'They find it easier to concentrate.', 'They arrive earlier.', 'They drink fizzy drinks.'], answer: 1, explain: '"Students who eat breakfast usually find it easier to concentrate in class."' },
      { q: 'What food gives you vitamins, according to the text?', options: ['Eggs', 'Bread', 'Fruit', 'Rice'], answer: 2, explain: '"some fruit for vitamins".' },
      { q: 'What should busy people do?', options: ['Skip breakfast', 'Eat sweet cakes', 'Prepare breakfast the night before', 'Eat at school'], answer: 2, explain: '"prepare your breakfast the night before".' },
    ],
  },
]

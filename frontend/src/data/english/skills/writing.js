// Writing practice (static content, written for this app). Per level:
// - reorder: tap the shuffled words to build the sentence (vi = meaning shown as the hint).
// - translate: write the English sentence for the Vietnamese one; any of `answers` is accepted
//   (case, punctuation and extra spaces are ignored). The first answer is shown as the model answer.

export const writingLevels = [
  {
    code: 'A1',
    reorder: [
      { vi: 'Tôi thích chơi bóng đá.', sentence: 'I like playing football.' },
      { vi: 'Cô ấy có một con chó nhỏ.', sentence: 'She has a small dog.' },
      { vi: 'Họ sống ở Hà Nội.', sentence: 'They live in Hanoi.' },
      { vi: 'Bạn bao nhiêu tuổi?', sentence: 'How old are you?' },
      { vi: 'Anh ấy không uống cà phê.', sentence: 'He doesn\'t drink coffee.' },
      { vi: 'Hôm nay là thứ Hai.', sentence: 'Today is Monday.' },
    ],
    translate: [
      { vi: 'Tôi là học sinh.', answers: ['I am a student.', 'I\'m a student.'] },
      { vi: 'Đây là mẹ tôi.', answers: ['This is my mother.', 'This is my mum.', 'This is my mom.'] },
      { vi: 'Tôi có hai con mèo.', answers: ['I have two cats.', 'I\'ve got two cats.', 'I have got two cats.'] },
      { vi: 'Cô ấy đi làm bằng xe máy.', answers: ['She goes to work by motorbike.', 'She goes to work by motorcycle.', 'She rides a motorbike to work.'] },
      { vi: 'Trời đang mưa.', answers: ['It is raining.', 'It\'s raining.'] },
      { vi: 'Bạn có thích trà không?', answers: ['Do you like tea?'] },
    ],
  },
  {
    code: 'A2',
    reorder: [
      { vi: 'Hôm qua tôi đã đến thăm bà.', sentence: 'I visited my grandmother yesterday.' },
      { vi: 'Bạn đang làm gì vậy?', sentence: 'What are you doing?' },
      { vi: 'Tháng sau chúng tôi sẽ chuyển nhà.', sentence: 'We are going to move house next month.' },
      { vi: 'Cuốn sách này thú vị hơn cuốn kia.', sentence: 'This book is more interesting than that one.' },
      { vi: 'Lúc đó anh ấy đang nấu bữa tối.', sentence: 'He was cooking dinner at that time.' },
      { vi: 'Bạn đã từng đến Đà Lạt chưa?', sentence: 'Have you ever been to Da Lat?' },
    ],
    translate: [
      { vi: 'Tối qua tôi xem một bộ phim.', answers: ['I watched a film last night.', 'I watched a movie last night.', 'Last night I watched a film.', 'Last night I watched a movie.'] },
      { vi: 'Cô ấy cao hơn chị gái.', answers: ['She is taller than her sister.', 'She\'s taller than her sister.'] },
      { vi: 'Tôi sẽ gọi cho bạn sau.', answers: ['I will call you later.', 'I\'ll call you later.'] },
      { vi: 'Chúng tôi đã không đi biển vì trời lạnh.', answers: ['We didn\'t go to the beach because it was cold.', 'We did not go to the beach because it was cold.'] },
      { vi: 'Nhà ga ở đâu?', answers: ['Where is the station?', 'Where\'s the station?', 'Where is the train station?', 'Where\'s the train station?'] },
      { vi: 'Tôi thường dậy lúc sáu giờ.', answers: ['I usually get up at six o\'clock.', 'I usually get up at six.', 'I usually wake up at six o\'clock.', 'I usually wake up at six.'] },
    ],
  },
  {
    code: 'B1',
    reorder: [
      { vi: 'Tôi đã sống ở đây được năm năm.', sentence: 'I have lived here for five years.' },
      { vi: 'Nếu trời mưa, chúng ta sẽ ở nhà.', sentence: 'If it rains, we will stay at home.' },
      { vi: 'Ngôi nhà này được xây năm 1990.', sentence: 'This house was built in 1990.' },
      { vi: 'Hồi nhỏ tôi từng sống ở nông thôn.', sentence: 'I used to live in the countryside.' },
      { vi: 'Cô ấy hỏi tôi có thích nhạc jazz không.', sentence: 'She asked me if I liked jazz.' },
      { vi: 'Người đàn ông sống cạnh nhà tôi là bác sĩ.', sentence: 'The man who lives next door is a doctor.' },
    ],
    translate: [
      { vi: 'Tôi đã học tiếng Anh được ba năm.', answers: ['I have studied English for three years.', 'I\'ve studied English for three years.', 'I have been learning English for three years.', 'I\'ve been learning English for three years.', 'I have learned English for three years.', 'I have been studying English for three years.', 'I\'ve been studying English for three years.'] },
      { vi: 'Bạn nên ngủ sớm hơn.', answers: ['You should go to bed earlier.', 'You should sleep earlier.'] },
      { vi: 'Nếu tôi là bạn, tôi sẽ nhận công việc đó.', answers: ['If I were you, I would take that job.', 'If I were you, I\'d take that job.', 'If I were you, I would accept that job.', 'If I were you, I\'d accept that job.'] },
      { vi: 'Bức thư được gửi hôm qua.', answers: ['The letter was sent yesterday.'] },
      { vi: 'Mặc dù mệt, cô ấy vẫn đi làm.', answers: ['Although she was tired, she still went to work.', 'Although she was tired, she went to work.', 'Even though she was tired, she still went to work.', 'Even though she was tired, she went to work.'] },
      { vi: 'Tôi mong sớm nhận được hồi âm của bạn.', answers: ['I look forward to hearing from you.', 'I am looking forward to hearing from you.', 'I\'m looking forward to hearing from you.'] },
    ],
  },
  {
    code: 'B2',
    reorder: [
      { vi: 'Nếu tôi biết, tôi đã nói với bạn rồi.', sentence: 'If I had known, I would have told you.' },
      { vi: 'Lẽ ra bạn nên hỏi tôi trước.', sentence: 'You should have asked me first.' },
      { vi: 'Khi tôi đến thì cô ấy đã về rồi.', sentence: 'By the time I arrived, she had already left.' },
      { vi: 'Chiếc xe đang được sửa.', sentence: 'The car is being repaired.' },
      { vi: 'Tôi ước mình đã học chăm hơn.', sentence: 'I wish I had studied harder.' },
      { vi: 'Anh ấy không chỉ hát hay mà còn biết nhảy.', sentence: 'Not only does he sing well, but he also dances.' },
    ],
    translate: [
      { vi: 'Lẽ ra tôi nên đi sớm hơn.', answers: ['I should have left earlier.', 'I should have gone earlier.'] },
      { vi: 'Dự án phải được hoàn thành trước thứ Sáu.', answers: ['The project must be finished by Friday.', 'The project must be completed by Friday.', 'The project has to be finished by Friday.', 'The project has to be completed by Friday.', 'The project must be finished before Friday.', 'The project must be completed before Friday.'] },
      { vi: 'Tôi ước mình nói được tiếng Nhật.', answers: ['I wish I could speak Japanese.', 'I wish I spoke Japanese.'] },
      { vi: 'Anh ấy phủ nhận đã lấy tiền.', answers: ['He denied taking the money.', 'He denied having taken the money.', 'He denied that he had taken the money.', 'He denied that he took the money.'] },
      { vi: 'Càng luyện tập nhiều, bạn càng giỏi.', answers: ['The more you practise, the better you get.', 'The more you practice, the better you get.', 'The more you practise, the better you become.', 'The more you practice, the better you become.', 'The more you practise, the better you will be.', 'The more you practice, the better you will be.'] },
      { vi: 'Đáng lẽ chúng ta không nên tin anh ta.', answers: ['We shouldn\'t have trusted him.', 'We should not have trusted him.', 'We shouldn\'t have believed him.', 'We should not have believed him.'] },
    ],
  },
]

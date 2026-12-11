import http from './http'

// The server accepts at most this many ids in exclude / ids (they travel in the URL)
export const MAX_ID_LIST = 200

export const studyApi = {
  // Without limit: what is left of today's goal. With limit: "Learn more".
  // POST because the server may copy words of the selected level into the bank
  getNew: (limit, lang = 'en') =>
    http.post('/study/new', null, { params: { lang, limit: limit || undefined } }).then((res) => res.data),

  // "Learned today" page: one question for every word first learned today (answers there are not saved)
  getToday: (lang = 'en') => http.get('/study/today', { params: { lang } }).then((res) => res.data),

  remember: (wordId) => http.post(`/study/new/${wordId}/remember`).then((res) => res.data),

  // One review round of 20–30 words. exclude: words reviewed this session; ids: review exactly these words.
  // Send lists as "1,2,3" so Spring can read them as List<Long>.
  // fresh: how many words learned today to mix in (they come back every round)
  getReview: ({ ids = [], exclude = [], lang = 'en', fresh = 0 } = {}) =>
    http.get('/study/review', {
      params: {
        lang,
        fresh: fresh || undefined,
        ids: ids.length ? ids.slice(0, MAX_ID_LIST).join(',') : undefined,
        // Only the most recent words: the oldest ones of a long cycle may come back a little earlier
        exclude: exclude.length ? exclude.slice(-MAX_ID_LIST).join(',') : undefined,
      },
    }).then((res) => res.data),

  // "Already known": counted as correct and hidden from review for the rest of today. answer: 'CHOICE' | 'TYPE'
  known: (wordId, { answer }) =>
    http.post(`/study/review/${wordId}/known`, { answer, correct: true }).then((res) => res.data),

  // answer: 'CHOICE' | 'TYPE'; grade: 'AGAIN' (wrong) | 'HARD' | 'GOOD' | 'EASY' (self-rated after a correct answer)
  answer: (wordId, { answer, grade }) =>
    http.post(`/study/review/${wordId}/answer`, { answer, grade }).then((res) => res.data),
}

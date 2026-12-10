import http from './http'

export const skillsApi = {
  // Results of every exercise set of a skill (LISTENING | SPEAKING | READING | WRITING | CERT):
  // [{ skill, exercise, level, attempts, bestCorrect, bestTotal, lastCorrect, lastTotal, lastAt }]
  results: (skill, lang = 'en') =>
    http.get('/skills/results', { params: { skill, lang }, silent: true }).then((res) => res.data),

  // A finished attempt of a set: { skill, level, exercise, correct, total }. Returns the updated results of that set.
  save: (payload, lang = 'en') =>
    http.post('/skills/results', { language: lang, ...payload }, { silent: true }).then((res) => res.data),
}

import http from './http'

export const statsApi = {
  // Figures of one language (the daily goal is per language)
  dashboard: (lang = 'en') => http.get('/stats/dashboard', { params: { lang } }).then((res) => res.data),
  // days: 7 or 30. lang: one language, omitted = all languages
  activity: (days = 7, lang) => http.get('/stats/activity', { params: { days, lang } }).then((res) => res.data),
  // month: 'yyyy-MM' within the last 12 months. lang: one language, omitted = all languages (overview page)
  monthly: (month, lang) => http.get('/stats/monthly', { params: { month, lang } }).then((res) => res.data),
}

import t from '@/locales/vi'

// Pages of each language section, shown as cards on the language home page (SectionCards) and used by the
// breadcrumb under the header. Text: t.nav (titles) and t.sections.desc (one-line descriptions).
// Adding a page: one entry here (route name + icon).
const item = (name, icon, navKey) => ({ name, icon, label: t.nav[navKey].label, desc: t.sections.desc[name] })

export const sectionMenus = {
  en: [
    item('practice', 'book', 'practice'),
    item('todayWords', 'clock', 'today'),
    item('words', 'stack', 'words'),
    item('addWord', 'plus', 'addWord'),
    item('grammar', 'document', 'grammar'),
    item('irregularVerbs', 'menu', 'irregular'),
    item('commonPhrases', 'sparkles', 'phrases'),
    item('listening', 'speaker', 'listening'),
    item('speaking', 'microphone', 'speaking'),
    item('reading', 'newspaper', 'reading'),
    item('writing', 'pencil', 'writing'),
    item('toeic', 'checkCircle', 'certificate'),
  ],
  ko: [
    item('koreanHangul', 'language', 'koreanHangul'),
    item('koreanPractice', 'book', 'practice'),
    item('koreanToday', 'clock', 'today'),
    item('koreanWords', 'stack', 'words'),
    item('koreanGrammar', 'document', 'grammar'),
    item('koreanTopik', 'checkCircle', 'certificate'),
  ],
}

/** Home page of each section. */
export const sectionHomes = {
  en: { name: 'englishHome', label: t.nav.english.label },
  ko: { name: 'koreanHome', label: t.nav.korean.label },
}

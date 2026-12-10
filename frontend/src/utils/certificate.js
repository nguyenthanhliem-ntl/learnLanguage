import toeic from '@/data/english/toeic'
import topik from '@/data/korean/topik'

/**
 * Certificate practice tests (TOEIC score bands, TOPIK levels; CLAUDE.md §5.10).
 * Each language has one exam config: its parts (listening then reading) and levels, each level holding up to
 * MAX_TESTS tests. A test is stored compactly by part (see data/english/toeic/index.js) and expanded by buildExam().
 */

/** A test is passed with at least this share of correct answers. */
export const PASS_PERCENT = 80
/** Most tests per level / score band. */
export const MAX_TESTS = 10

export const certificates = { en: toeic, ko: topik }

/** Route names of the list page and the exam page of each language. */
export const certificateRoutes = {
  en: { list: 'toeic', exam: 'toeicExam' },
  ko: { list: 'koreanTopik', exam: 'koreanTopikExam' },
}

export function isPassed(correct, total) {
  return total > 0 && correct * 100 >= total * PASS_PERCENT
}

/** Fewest correct answers needed to pass a test of `total` questions. */
export function passMark(total) {
  return Math.ceil((total * PASS_PERCENT) / 100)
}

/** SKILL_RESULT.EXERCISE_KEY of a test, e.g. "toeic-t600-1". */
export function exerciseKey(config, levelCode, testId) {
  return `${config.key}-${levelCode.toLowerCase()}-${testId}`
}

export function findLevel(config, code) {
  const wanted = String(code ?? '').toUpperCase()
  return config.levels.find((l) => l.code === wanted) ?? null
}

export function findTest(level, id) {
  return level?.tests.find((t) => String(t.id) === String(id)) ?? null
}

// A question tuple [question, options, answerIndex, explanation] → object
const toQuestion = ([q, options, answer, explain]) => ({ q, options, answer, explain })

/** Small deterministic PRNG (mulberry32) seeded from a string, so a test always shows the same order. */
function seeded(text) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return () => {
    h = (h + 0x6d2b79f5) | 0
    let x = Math.imul(h ^ (h >>> 15), 1 | h)
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Shuffles the options of a question (the data usually lists the right answer first or in a natural order),
 * always the same way for the same test and question number; the answer index follows its option.
 */
export function shuffleOptions(question, seed) {
  const random = seeded(seed)
  const order = question.options.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return { ...question, options: order.map((i) => question.options[i]), answer: order.indexOf(question.answer) }
}

/**
 * Expands a test into numbered sections → groups → questions:
 * - section: { kind: 'listening' | 'reading', title, instruction, groups }
 * - group:   { audio?: string | [speaker, text][], passage?: { title, text }, questions }
 * - question { n, q, options, answer, explain }
 * Parts missing from the test are skipped.
 */
export function buildExam(config, test) {
  let n = 0
  const number = (q) => {
    n += 1
    // Seeded by the content too: test ids repeat in every level
    return { ...shuffleOptions(q, `${config.key}-${test.id}-${n}-${q.options.join('|')}`), n }
  }
  const sections = []
  for (const part of config.parts) {
    const data = test[part.key]
    if (!data) continue
    let groups
    switch (part.key) {
      // Question–response: the question is only heard, the replies are shown
      case 'qr':
        groups = data.map(([audio, options, answer, explain]) => ({
          audio,
          questions: [number({ q: null, options, answer, explain })],
        }))
        break
      case 'conversation':
        groups = [].concat(data).map((g) => ({ audio: g.lines, questions: g.questions.map((x) => number(toQuestion(x))) }))
        break
      case 'talk':
        groups = [].concat(data).map((g) => ({ audio: g.text, questions: g.questions.map((x) => number(toQuestion(x))) }))
        break
      case 'sentences':
        groups = [{ questions: data.map((x) => number(toQuestion(x))) }]
        break
      // Text completion and reading comprehension: a passage with several questions
      default:
        groups = [].concat(data).map((g) => ({
          passage: { title: g.title, text: g.text },
          questions: g.questions.map((x) => number(toQuestion(x))),
        }))
    }
    sections.push({ key: part.key, kind: part.kind, title: part.title, instruction: part.instruction, groups })
  }
  return { sections, total: n }
}

/** Text read aloud for a group's audio: a talk, or the lines of a conversation one after another. */
export function audioText(audio) {
  return Array.isArray(audio) ? audio.map(([, text]) => text).join(' ') : audio
}

/** Questions of the exam in order. */
export function examQuestions(exam) {
  return exam.sections.flatMap((s) => s.groups.flatMap((g) => g.questions.map((q) => ({ ...q, kind: s.kind }))))
}

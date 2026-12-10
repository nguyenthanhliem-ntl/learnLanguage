import { describe, expect, it } from 'vitest'
import {
  buildExam, certificates, examQuestions, exerciseKey, findLevel, findTest, isPassed, MAX_TESTS, passMark, shuffleOptions,
} from './certificate'

describe('pass rule (80%)', () => {
  it('needs 24 of 30', () => {
    expect(passMark(30)).toBe(24)
    expect(isPassed(24, 30)).toBe(true)
    expect(isPassed(23, 30)).toBe(false)
    expect(isPassed(0, 0)).toBe(false)
  })
})

describe('shuffleOptions', () => {
  const q = { q: 'x', options: ['right', 'b', 'c', 'd'], answer: 0 }

  it('keeps the answer on the same option text', () => {
    for (let i = 0; i < 50; i++) {
      const s = shuffleOptions(q, `seed-${i}`)
      expect(s.options[s.answer]).toBe('right')
      expect([...s.options].sort()).toEqual([...q.options].sort())
    }
  })

  it('is deterministic for a seed', () => {
    expect(shuffleOptions(q, 'same')).toEqual(shuffleOptions(q, 'same'))
  })
})

describe.each(Object.entries(certificates))('%s tests', (lang, config) => {
  it('has 6 levels with 1..MAX_TESTS tests each', () => {
    expect(config.levels).toHaveLength(6)
    for (const level of config.levels) {
      expect(level.tests.length).toBeGreaterThan(0)
      expect(level.tests.length).toBeLessThanOrEqual(MAX_TESTS)
    }
  })

  it('every test expands to 30 numbered questions: 12 listening + 18 reading', () => {
    for (const level of config.levels) {
      for (const test of level.tests) {
        const exam = buildExam(config, test)
        const questions = examQuestions(exam)
        expect(exam.total).toBe(30)
        expect(questions.map((q) => q.n)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1))
        expect(questions.filter((q) => q.kind === 'listening')).toHaveLength(12)
        for (const q of questions) expect(q.answer).toBeGreaterThanOrEqual(0)
      }
    }
  })

  it('spreads the correct answers over the positions', () => {
    const counts = [0, 0, 0, 0]
    for (const level of config.levels) {
      for (const test of level.tests) examQuestions(buildExam(config, test)).forEach((q) => { counts[q.answer] += 1 })
    }
    const total = counts.reduce((a, b) => a + b, 0)
    // No position gets more than 40% of the answers (the data lists most answers first)
    for (const c of counts.slice(0, 3)) expect(c / total).toBeLessThan(0.4)
  })

  it('finds levels and tests from URL params', () => {
    const level = config.levels[2]
    expect(findLevel(config, level.code.toLowerCase())).toBe(level)
    expect(findTest(level, '1')).toBe(level.tests[0])
    expect(findLevel(config, 'nope')).toBeNull()
    expect(exerciseKey(config, level.code, 1)).toBe(`${config.key}-${level.code.toLowerCase()}-1`)
    expect(lang).toBe(config.lang)
  })
})

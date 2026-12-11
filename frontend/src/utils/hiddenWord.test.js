import { describe, expect, it } from 'vitest'
import { hideWord } from './hiddenWord'

const choice = (id, word, ...others) => ({
  word: { id, word },
  answer: 'CHOICE',
  options: [{ id, word }, ...others.map((w, i) => ({ id: 100 + id * 10 + i, word: w }))],
})
const type = (id, word) => ({ word: { id, word }, answer: 'TYPE', options: [] })
const words = (q) => q.options.map((o) => o.word)

describe('hideWord', () => {
  const queue = [
    choice(1, 'exam', 'cat', 'dog', 'sun'), // current question
    choice(2, 'book', 'exam', 'cat', 'dog'),
    type(3, 'Exam'), // same spelling, other entry
    choice(4, 'apple', 'tree', 'sky', 'sea'),
    type(5, 'river'),
  ]

  it('drops questions about the hidden spelling and replaces it among the options', () => {
    const result = hideWord(queue, 1, new Set(['exam']))
    expect(result.map((q) => q.word.word)).toEqual(['exam', 'book', 'apple', 'river'])
    const book = result[1]
    expect(words(book)).not.toContain('exam')
    expect(words(book)).toContain('book')
    expect(new Set(words(book)).size).toBe(4)
    expect(result[2]).toBe(queue[3]) // untouched questions are kept as they are
  })

  it('keeps the questions already shown', () => {
    const result = hideWord(queue, 1, new Set(['exam']))
    expect(result[0]).toBe(queue[0])
  })

  it('never uses another hidden spelling as the replacement', () => {
    const result = hideWord(queue, 1, new Set(['exam', 'apple', 'tree', 'sky', 'sea', 'river', 'sun']))
    // Only book, cat, dog are left: not enough for 4 options, so the question waits for a later round
    expect(result.map((q) => q.word.word)).toEqual(['exam'])
  })
})

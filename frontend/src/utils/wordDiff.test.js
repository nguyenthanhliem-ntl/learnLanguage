import { describe, expect, it } from 'vitest'
import { compareWords, wordKey, wordKeys } from './wordDiff'

describe('wordKey', () => {
  it('ignores case and punctuation, keeps contractions', () => {
    expect(wordKey('Hello,')).toBe('hello')
    expect(wordKey('"don’t"')).toBe("don't")
    expect(wordKey('o\'clock.')).toBe("o'clock")
  })

  it('reads small numbers as words (speech recognition writes digits)', () => {
    expect(wordKey('8')).toBe('eight')
    expect(wordKey('20')).toBe('twenty')
    expect(wordKey('1990')).toBe('1990')
  })

  it('drops zero-width characters', () => {
    expect(wordKey('wo​rd')).toBe('word')
  })
})

describe('wordKeys', () => {
  it('splits on any whitespace and drops empty pieces', () => {
    expect(wordKeys('  I   like\tapples - ok ')).toEqual(['i', 'like', 'apples', 'ok'])
  })
})

describe('compareWords', () => {
  it('scores 100 for the same sentence regardless of case and punctuation', () => {
    const r = compareWords("I like apples but I don't like bananas.", 'i like apples but i don’t like bananas')
    expect(r.score).toBe(100)
    expect(r.words.every((w) => w.ok)).toBe(true)
  })

  it('marks missing words without shifting the following ones', () => {
    const r = compareWords('My name is Anna and I am a student.', 'my name is anna i am student')
    expect(r.words.filter((w) => !w.ok).map((w) => w.text)).toEqual(['and', 'a'])
    expect(r.correct).toBe(7)
    expect(r.total).toBe(9)
    expect(r.score).toBe(78)
  })

  it('lowers the score for extra words', () => {
    const r = compareWords('I am a student.', 'I am a student and a teacher too')
    expect(r.correct).toBe(4)
    expect(r.extra).toBe(4)
    expect(r.score).toBe(50)
  })

  it('matches digits from speech recognition', () => {
    expect(compareWords("Let's meet at eight.", "let's meet at 8").score).toBe(100)
  })

  it('handles an empty answer', () => {
    const r = compareWords('Hello world', '')
    expect(r.score).toBe(0)
    expect(r.words.map((w) => w.ok)).toEqual([false, false])
  })
})

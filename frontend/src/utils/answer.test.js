import { describe, expect, it } from 'vitest'
import { matchesAnswer, normalizeAnswer } from './answer'

describe('normalizeAnswer', () => {
  it('trims, collapses spaces and ignores case', () => {
    expect(normalizeAnswer('  Ice \t  Cream  ')).toBe('ice cream')
  })

  it('turns curly apostrophes into straight ones', () => {
    expect(normalizeAnswer('doesn’t')).toBe("doesn't")
  })

  it('removes hidden characters and normalizes Unicode (NFC)', () => {
    expect(normalizeAnswer('﻿book​')).toBe('book')
    // "é" written as e + combining accent equals the precomposed letter
    expect(normalizeAnswer('café')).toBe(normalizeAnswer('café'))
  })

  it('treats null / undefined as empty', () => {
    expect(normalizeAnswer(null)).toBe('')
    expect(normalizeAnswer(undefined)).toBe('')
  })
})

describe('matchesAnswer', () => {
  it('accepts any of the accepted answers', () => {
    expect(matchesAnswer("doesn’t go", ["doesn't go", 'does not go'])).toBe(true)
    expect(matchesAnswer('DOES NOT GO', ["doesn't go", 'does not go'])).toBe(true)
  })

  it('rejects wrong and empty answers', () => {
    expect(matchesAnswer('go', ["doesn't go"])).toBe(false)
    expect(matchesAnswer('   ', [''])).toBe(false)
  })
})

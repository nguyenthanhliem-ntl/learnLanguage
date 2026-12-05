import { afterEach, describe, expect, it, vi } from 'vitest'
import { NEW_WORD_WITHIN, REPEAT_GAP, arrangeWithGap, placeWithin } from './spacing'

const q = (id) => ({ word: { id } })
const ids = (questions) => questions.map((x) => x.word.id)

/** Smallest distance between two appearances of the same word (Infinity when no word repeats). */
function minGap(list) {
  let min = Infinity
  const last = new Map()
  list.forEach((id, i) => {
    if (last.has(id)) min = Math.min(min, i - last.get(id))
    last.set(id, i)
  })
  return min
}

describe('arrangeWithGap', () => {
  it('keeps every question', () => {
    const input = [1, 2, 3, 1, 2, 3, 4, 5, 6, 7].map(q)
    expect(ids(arrangeWithGap(input)).sort()).toEqual(ids(input).sort())
  })

  it('never repeats a word within the gap when the bank is large enough', () => {
    const input = [1, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8, 9].map(q)
    expect(minGap(ids(arrangeWithGap(input)))).toBeGreaterThan(REPEAT_GAP)
  })

  it('also keeps the gap with the questions of the previous round', () => {
    const out = ids(arrangeWithGap([1, 2, 3, 4, 5, 6, 7].map(q), [1, 2]))
    expect(out.indexOf(1)).toBeGreaterThanOrEqual(REPEAT_GAP - 1)
    expect(out.indexOf(2)).toBeGreaterThanOrEqual(REPEAT_GAP - 2)
  })

  it('does its best with a tiny bank instead of looping', () => {
    expect(ids(arrangeWithGap([1, 1, 1].map(q)))).toEqual([1, 1, 1])
  })
})

describe('placeWithin', () => {
  afterEach(() => vi.restoreAllMocks())

  it('moves the new word into the first questions', () => {
    const input = Array.from({ length: 25 }, (_, i) => q(i + 1))
    for (let run = 0; run < 50; run++) {
      const out = ids(placeWithin(input, [25]))
      expect(out.indexOf(25)).toBeLessThan(NEW_WORD_WITHIN)
      expect(out).toHaveLength(25)
    }
  })

  it('keeps the other questions in order', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    expect(ids(placeWithin([1, 2, 3, 4].map(q), [4]))).toEqual([4, 1, 2, 3])
  })

  it('ignores words that are not in the round', () => {
    expect(ids(placeWithin([1, 2, 3].map(q), [99]))).toEqual([1, 2, 3])
  })
})

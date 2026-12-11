import { normalizeAnswer } from './answer'

/**
 * Removes a word marked "Already known" from the questions still to come in a round: questions whose answer is that
 * spelling are dropped, and it is no longer offered as a distractor. A choice question that showed it gets another
 * distractor taken from the other words of the round (never a hidden spelling, never the answer, never a duplicate).
 * When no replacement is left the question is dropped; it comes back in a later round.
 *
 * @param queue   questions of the round ({ word: { id, word }, answer, options: [{ id, word }] })
 * @param from    index of the first question that may change (the ones before it were already shown)
 * @param hidden  spellings hidden so far in this round (already normalized), including the new one
 * @returns a new queue; the questions before `from` are kept as they are
 */
export function hideWord(queue, from, hidden) {
  const isHidden = (word) => hidden.has(normalizeAnswer(word))
  // Every spelling of the round that may still be used as a distractor
  const pool = new Map()
  for (const q of queue) {
    for (const o of [{ id: q.word.id, word: q.word.word }, ...(q.options ?? [])]) {
      const key = normalizeAnswer(o.word)
      if (!isHidden(o.word) && !pool.has(key)) pool.set(key, o)
    }
  }

  const result = queue.slice(0, from)
  for (const q of queue.slice(from)) {
    if (isHidden(q.word.word)) continue
    if (!q.options?.some((o) => isHidden(o.word))) {
      result.push(q)
      continue
    }
    const used = new Set(q.options.filter((o) => !isHidden(o.word)).map((o) => normalizeAnswer(o.word)))
    used.add(normalizeAnswer(q.word.word))
    let ok = true
    const options = q.options.map((o) => {
      if (!isHidden(o.word)) return o
      const spare = [...pool].find(([key]) => !used.has(key))
      if (!spare) {
        ok = false
        return o
      }
      used.add(spare[0])
      return spare[1]
    })
    if (ok) result.push({ ...q, options })
  }
  return result
}

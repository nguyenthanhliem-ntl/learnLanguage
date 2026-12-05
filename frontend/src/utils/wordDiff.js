// Word-by-word comparison of a target sentence with what the user typed (dictation) or said (speaking).
// Punctuation and case are ignored; contractions keep their apostrophe (don't, it's).

// Speech recognition writes small numbers as digits ("at 8"): read them as words so they match "eight"
const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven',
  'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']

/** Normalized form of one word, used for matching ("Hello," -> "hello", "don’t" -> "don't", "8" -> "eight"). */
export function wordKey(word) {
  const key = normalizeWord(word)
  return /^\d+$/.test(key) && Number(key) < NUMBER_WORDS.length ? NUMBER_WORDS[Number(key)] : key
}

function normalizeWord(word) {
  return (word ?? '')
    .normalize('NFC')
    .replace(/[\u200B-\u200D\u2060\uFEFF]/g, '')
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}']+/gu, '')
    .replace(/^'+|'+$/g, '')
}

/** Splits a sentence into words for matching (empty pieces such as a lone "-" are dropped). */
export function wordKeys(text) {
  return (text ?? '').split(/\s+/).map(wordKey).filter(Boolean)
}

/**
 * Compares the target sentence with an answer using the longest common subsequence of words, so one missing or extra
 * word does not shift every following word.
 *
 * @returns {{ words: {text: string, ok: boolean}[], correct: number, total: number, extra: number, score: number }}
 *   words: the target's words as written (with punctuation), each marked found / missing;
 *   extra: answer words that are not in the target; score: 0–100.
 */
export function compareWords(target, answer) {
  const shown = (target ?? '').split(/\s+/).filter((w) => wordKey(w))
  const a = shown.map(wordKey)
  const b = wordKeys(answer)
  // LCS table
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }
  const ok = new Array(a.length).fill(false)
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      ok[i] = true
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i++
    } else {
      j++
    }
  }
  const correct = ok.filter(Boolean).length
  const extra = b.length - correct
  // Extra words lower the score too, so saying / typing everything you can think of does not get 100
  const score = a.length ? Math.round((correct / Math.max(a.length, correct + extra)) * 100) : 0
  return { words: shown.map((text, k) => ({ text, ok: ok[k] })), correct, total: a.length, extra, score }
}

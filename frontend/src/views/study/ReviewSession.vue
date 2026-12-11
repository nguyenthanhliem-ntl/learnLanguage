<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { studyApi } from '@/api/study'
import { useKeyboardShortcuts } from '@/composables/useKeyboardShortcuts'
import { useSpeech } from '@/composables/useSpeech'
import { arrangeWithGap, placeWithin, REPEAT_GAP } from '@/utils/spacing'
import { normalizeAnswer } from '@/utils/answer'
import { hideWord } from '@/utils/hiddenWord'
import AlertBox from '@/components/ui/AlertBox.vue'
import ChoiceQuestion from '@/components/study/ChoiceQuestion.vue'
import GradeButtons from '@/components/study/GradeButtons.vue'
import TypeQuestion from '@/components/study/TypeQuestion.vue'
import t from '@/locales/vi'

/*
 * One review round: one question at a time, only the first answer of each question counts.
 * The "Continue →" button pinned on the right: before answering it skips (no score, no schedule change;
 * a skipped word is asked again once at least 5 questions later if the round is long enough), after answering it goes to the next question.
 * Correct answer: highlighted green, the word is read aloud, its details are shown, and the user rates it
 * Hard / Good / Easy (GradeButtons, keys 1–3); without a choice it counts as Good after 1.5 seconds (Enter / Continue
 * = Good right away). The answer is saved with its grade once rated. A wrong first answer is saved as AGAIN at once.
 * Wrong answer: only highlighted red (the answer is not revealed), waits for Continue / Enter. Choice questions can be picked again;
 * a later correct pick also moves on automatically, but the score still uses the first pick.
 * At the end, emits 'finished' with a list of { word, correct, skipped }.
 * Each first answer emits 'answered' { correct }, each skipped question emits 'skipped'.
 * stopAfterCurrent: end the round right after the current question.
 * practiceOnly ("Learned today" page): nothing is sent to the server (no SM-2, log or stats), no grade buttons and no
 * "Already known"; a correct answer moves on automatically, a wrong one waits for Continue.
 */
const AUTO_NEXT_DELAY = 1000
const props = defineProps({
  questions: { type: Array, required: true },
  recentIds: { type: Array, default: () => [] }, // words asked in the previous round, to avoid repeats within 5 questions
  stopAfterCurrent: { type: Boolean, default: false },
  priorityIds: { type: Array, default: () => [] }, // bonus word just learned: must be asked within the first 10 questions
  practiceOnly: { type: Boolean, default: false },
})
const emit = defineEmits(['finished', 'shown', 'answered', 'skipped'])

const queue = ref(placeWithin(arrangeWithGap(props.questions, props.recentIds), props.priorityIds))
const requeued = new Set()
const hiddenSpellings = new Set() // words marked "Already known" in this round
const index = ref(0)
const results = ref([])
const feedback = ref(null) // { correct, answer } after answering the current question
const saving = ref(false)
const saveError = ref(false)
const nextRequested = ref(false) // Continue pressed while the result is still being saved
const { speak } = useSpeech()
const autoNext = ref(false) // counting down to move on automatically
let autoTimer = null

function cancelAutoNext() {
  clearTimeout(autoTimer)
  autoNext.value = false
}

const current = computed(() => queue.value[index.value])
const isLast = computed(() => index.value === queue.value.length - 1)

emit('shown', current.value.word.id)

// Correct first answer waiting for its grade (Hard / Good / Easy), not saved yet
const grading = ref(false)
const saveAnswer = (q, grade) =>
  props.practiceOnly ? Promise.resolve() : studyApi.answer(q.word.id, { answer: q.answer, grade })

onBeforeUnmount(() => {
  cancelAutoNext()
  // Leaving ("End" or the menu) before rating: keep the answer as Good
  if (grading.value) saveAnswer(current.value, 'GOOD').catch(() => {})
})

async function onAnswered({ correct, answer }) {
  const q = current.value
  const answeredAt = Date.now()
  feedback.value = { correct, answer }
  results.value.push({ word: q.word, correct, skipped: false })
  emit('answered', { correct })
  if (!correct) {
    await saveThenMoveOn(q, answeredAt, () => saveAnswer(q, 'AGAIN'))
    return
  }
  speak(q.word.word)
  autoNext.value = true
  if (props.practiceOnly) {
    autoTimer = setTimeout(next, AUTO_NEXT_DELAY)
    return
  }
  grading.value = true
  autoTimer = setTimeout(() => rate('GOOD'), AUTO_NEXT_DELAY)
}

/** Grade chosen (or Good by default): save it, then go to the next question as soon as it is saved. */
async function rate(grade) {
  if (!grading.value) return
  grading.value = false
  cancelAutoNext()
  const q = current.value
  nextRequested.value = true
  await saveThenMoveOn(q, Date.now(), () => saveAnswer(q, grade))
}

/** Saves the answer, then moves on: right away if "Continue" was pressed meanwhile, else 1.5 s after answering when auto-next is on. */
async function saveThenMoveOn(q, answeredAt, save) {
  saving.value = true
  saveError.value = false
  try {
    await save()
  } catch {
    saveError.value = true
  } finally {
    saving.value = false
  }
  // A save error stops here so the user sees the message (Continue / Enter then moves on)
  if (nextRequested.value && current.value === q && !saveError.value) {
    advance()
    return
  }
  nextRequested.value = false
  // 1.5 seconds counted from the answer; if saving fails, stop so the user sees the message
  if (autoNext.value && !saveError.value && current.value === q) {
    autoTimer = setTimeout(next, Math.max(AUTO_NEXT_DELAY - (Date.now() - answeredAt), 0))
  } else {
    autoNext.value = false
  }
}

/** Choice question: wrong at first but a later correct pick (score unchanged) -> read the word, then move on automatically. */
function onSolved() {
  speak(current.value.word.word)
  cancelAutoNext()
  autoNext.value = true
  autoTimer = setTimeout(next, AUTO_NEXT_DELAY)
}

function advance() {
  cancelAutoNext()
  if (isLast.value || props.stopAfterCurrent) {
    emit('finished', results.value)
    return
  }
  feedback.value = null
  saveError.value = false
  nextRequested.value = false
  index.value++
  emit('shown', current.value.word.id)
}

function next() {
  if (!feedback.value) return
  if (grading.value) {
    rate('GOOD') // Continue / Enter before rating = Good
    return
  }
  if (saving.value) {
    nextRequested.value = true // go to the next question as soon as saving finishes
    return
  }
  advance()
}

/** "Continue →" button: skips when not answered yet, goes to the next question when answered. */
function onNext() {
  if (feedback.value) next()
  else skip()
}

/**
 * "Already known": counted as a correct first answer (SM-2, streak, 70% rule), the backend hides the word for the
 * rest of today. In the rest of this round it is neither asked again nor shown as a distractor (hideWord). The question shows the answer (typed into the
 * input / correct option in green) and moves on after 1.5 s, like a correct answer.
 */
async function onKnown() {
  if (feedback.value) return
  const q = current.value
  const answeredAt = Date.now()
  feedback.value = { correct: true, answer: q.word.word }
  results.value.push({ word: q.word, correct: true, skipped: false })
  emit('answered', { correct: true })
  hiddenSpellings.add(normalizeAnswer(q.word.word))
  queue.value = hideWord(queue.value, index.value + 1, hiddenSpellings)
  autoNext.value = true
  speak(q.word.word)
  await saveThenMoveOn(q, answeredAt, () => studyApi.known(q.word.id, { answer: q.answer }))
}

async function skip() {
  if (feedback.value) return
  const q = current.value
  results.value.push({ word: q.word, correct: false, skipped: true })
  emit('skipped')
  await nextTick() // so stopAfterCurrent (set by 'skipped') is updated before moving on
  // Ask again once at least 5 questions later, if the round is long enough
  let insertAt = index.value + 1 + REPEAT_GAP
  // Do not insert re-asked questions ahead of an unasked new word, so it stays within the first 10 questions
  const pendingNew = queue.value.findLastIndex((x, i) => i > index.value && props.priorityIds.includes(x.word.id))
  if (pendingNew >= 0 && insertAt <= pendingNew) insertAt = pendingNew + 1
  if (!requeued.has(q.word.id) && insertAt <= queue.value.length) {
    requeued.add(q.word.id)
    queue.value.splice(insertAt, 0, { ...q })
  }
  advance()
}

useKeyboardShortcuts({ Enter: next })
</script>

<template>
  <div class="space-y-5">
    <Transition
      mode="out-in"
      enter-active-class="transition duration-200"
      enter-from-class="translate-x-4 opacity-0"
      leave-active-class="transition duration-150"
      leave-to-class="-translate-x-4 opacity-0"
    >
      <ChoiceQuestion
        v-if="current.answer === 'CHOICE'"
        :key="`c-${index}`"
        :question="current"
        :allow-known="!practiceOnly"
        @answered="onAnswered"
        @solved="onSolved"
        @next="onNext"
        @known="onKnown"
      />
      <TypeQuestion
        v-else
        :key="`t-${index}`"
        :question="current"
        :allow-known="!practiceOnly"
        @answered="onAnswered"
        @next="onNext"
        @known="onKnown"
      />
    </Transition>

    <GradeButtons
      v-if="grading"
      :delay="AUTO_NEXT_DELAY"
      @rate="rate"
    />

    <AlertBox
      v-if="saveError"
      :message="t.review.saveFailed"
    />
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { minimalPairs, speakingLevels } from '@/data/english/skills/speaking'
import { compareWords, wordKey } from '@/utils/wordDiff'
import { useSpeechRecognition } from '@/composables/useSpeechRecognition'
import { SPEAKING_PASS, useSkillResults } from '@/composables/useSkillResults'
import AlertBox from '@/components/ui/AlertBox.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SpeakButton from '@/components/ui/SpeakButton.vue'
import LevelTabs from '@/components/skills/LevelTabs.vue'
import SkillHeader from '@/components/skills/SkillHeader.vue'
import SkillResult from '@/components/skills/SkillResult.vue'
import WordCheck from '@/components/skills/WordCheck.vue'
import t from '@/locales/vi'

// Speaking (CLAUDE.md §5.9): read sample sentences aloud, the browser's speech recognition checks them word by word;
// plus minimal pairs (ship / sheep...). Static content; the score of each finished set (the sentences of a level,
// all the minimal pairs) is saved (useSkillResults). A sentence counts as correct from SPEAKING_PASS % of its words.
const ts = t.skills.speaking
const codes = speakingLevels.map((l) => l.code)
const level = ref(codes[0])
const data = computed(() => speakingLevels.find((l) => l.code === level.value))

const { supported, listening, interim, error, listen, stop } = useSpeechRecognition({ lang: 'en-US' })

// Results by key: 's-<level>-<i>' for sentences, 'p-<pair>-<word>' for minimal pairs -> { heard, result | ok }
const results = reactive({})
const active = ref(null) // key being recorded
watch(level, () => stop())

const errorText = computed(() => {
  if (!error.value) return ''
  if (error.value === 'not-allowed' || error.value === 'service-not-allowed') return ts.blocked
  if (error.value === 'no-speech') return ts.noSpeech
  return ts.otherError
})

async function record(key, onResult) {
  if (listening.value) {
    stop()
    return
  }
  active.value = key
  const heard = await listen()
  active.value = null
  if (heard.length) onResult(heard)
}

function recordSentence(i) {
  const target = data.value.sentences[i].text
  record(`s-${level.value}-${i}`, (heard) => {
    // Several guesses of the recognizer: keep the one closest to the sentence
    const best = heard
      .map((h) => ({ heard: h, result: compareWords(target, h) }))
      .sort((a, b) => b.result.score - a.result.score)[0]
    results[`s-${level.value}-${i}`] = best
  })
}

function recordPairWord(pi, wi) {
  const target = wordKey(minimalPairs[pi].pair[wi].word)
  record(`p-${pi}-${wi}`, (heard) => {
    const words = heard.flatMap((h) => h.split(/\s+/).map(wordKey))
    results[`p-${pi}-${wi}`] = { heard: heard[0], ok: words.includes(target) }
  })
}

const isActive = (key) => listening.value && active.value === key

// ---- Saved results
const { byExercise, saveError, track } = useSkillResults('SPEAKING')
const sentencesKey = computed(() => `sentences-${level.value.toLowerCase()}`)
const PAIRS_KEY = 'pairs'
const sentenceKeys = computed(() => data.value.sentences.map((_, i) => `s-${level.value}-${i}`))
const pairKeys = minimalPairs.flatMap((p, pi) => p.pair.map((_, wi) => `p-${pi}-${wi}`))
const sentencesComplete = computed(() => sentenceKeys.value.every((k) => results[k]))
const pairsComplete = computed(() => pairKeys.every((k) => results[k]))
const sentencesAttempt = track({
  exercise: () => sentencesKey.value,
  level: () => level.value,
  complete: () => sentencesComplete.value,
  keepOnSwitch: true, // results are kept per level
  score: () => ({
    correct: sentenceKeys.value.filter((k) => results[k].result.score >= SPEAKING_PASS).length,
    total: sentenceKeys.value.length,
  }),
})
const pairsAttempt = track({
  exercise: () => PAIRS_KEY,
  level: () => null,
  complete: () => pairsComplete.value,
  score: () => ({ correct: pairKeys.filter((k) => results[k].ok).length, total: pairKeys.length }),
})
function clearResults(keys, attempt) {
  keys.forEach((k) => delete results[k])
  attempt.reset()
}
</script>

<template>
  <div class="space-y-6">
    <SkillHeader
      :label="ts.label"
      :title="ts.title"
      :desc="ts.desc"
    />
    <AlertBox
      v-if="!supported"
      :message="ts.unsupported"
    />
    <AlertBox
      v-else-if="errorText"
      :message="errorText"
    />
    <AlertBox
      v-if="saveError"
      :message="t.skills.result.saveFailed(saveError)"
    />

    <LevelTabs
      v-model="level"
      :levels="codes"
    />

    <!-- Sample sentences -->
    <section class="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
      <h2 class="text-lg font-bold">
        {{ ts.sentencesTitle }}
      </h2>
      <SkillResult
        class="mt-2"
        :summary="byExercise[sentencesKey]"
        :show-retry="sentencesComplete"
        @retry="clearResults(sentenceKeys, sentencesAttempt)"
      />
      <p class="mt-2 flex items-start gap-2 rounded-xl bg-primary-50 px-3 py-2 text-sm text-primary-600">
        <AppIcon
          name="lightbulb"
          class="mt-0.5 h-4 w-4 shrink-0"
        />
        <span><span class="font-semibold">{{ ts.tip }}:</span> {{ data.tip }}</span>
      </p>
      <ol class="mt-4 space-y-3">
        <li
          v-for="(item, i) in data.sentences"
          :key="`${level}-${i}`"
          class="rounded-2xl border border-border p-3 sm:p-4"
        >
          <div class="flex items-start gap-3">
            <SpeakButton :text="item.text" />
            <div class="min-w-0 flex-1">
              <p class="break-words text-lg font-medium">
                {{ item.text }}
              </p>
              <p class="text-sm text-ink-500">
                {{ item.vi }}
              </p>
            </div>
            <button
              type="button"
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40 disabled:cursor-not-allowed disabled:opacity-40"
              :class="isActive(`s-${level}-${i}`) ? 'animate-pulse bg-danger text-white' : 'bg-primary-600 text-white hover:bg-primary-700'"
              :disabled="!supported || (listening && !isActive(`s-${level}-${i}`))"
              :title="isActive(`s-${level}-${i}`) ? ts.listening : ts.speak"
              :aria-label="isActive(`s-${level}-${i}`) ? ts.listening : ts.speak"
              @click="recordSentence(i)"
            >
              <AppIcon
                :name="isActive(`s-${level}-${i}`) ? 'stop' : 'microphone'"
                class="h-5 w-5"
              />
            </button>
          </div>
          <p
            v-if="isActive(`s-${level}-${i}`) && interim"
            class="mt-2 text-sm italic text-ink-500"
          >
            {{ interim }}
          </p>
          <div
            v-else-if="results[`s-${level}-${i}`]"
            class="mt-3 space-y-1"
          >
            <WordCheck :result="results[`s-${level}-${i}`].result" />
            <p class="text-sm text-ink-500">
              {{ ts.heard }}: "{{ results[`s-${level}-${i}`].heard }}"
            </p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Minimal pairs -->
    <section class="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
      <h2 class="text-lg font-bold">
        {{ ts.pairsTitle }}
      </h2>
      <SkillResult
        class="mt-2"
        :summary="byExercise[PAIRS_KEY]"
        :show-retry="pairsComplete"
        @retry="clearResults(pairKeys, pairsAttempt)"
      />
      <p class="mt-1 text-sm text-ink-500">
        {{ ts.pairsDesc }}
      </p>
      <div class="mt-4 grid gap-3 md:grid-cols-2">
        <article
          v-for="(p, pi) in minimalPairs"
          :key="pi"
          class="rounded-2xl border border-border p-3"
        >
          <p class="text-sm">
            <span class="font-mono font-semibold text-primary-600">{{ p.sound }}</span>
            <span class="text-ink-500"> · {{ p.note }}</span>
          </p>
          <div class="mt-2 grid grid-cols-2 gap-2">
            <div
              v-for="(w, wi) in p.pair"
              :key="w.word"
              class="rounded-xl bg-canvas p-2.5"
            >
              <div class="flex items-center justify-between gap-1">
                <span class="text-lg font-bold">{{ w.word }}</span>
                <span class="flex gap-1">
                  <SpeakButton
                    :text="w.word"
                    size="sm"
                  />
                  <button
                    type="button"
                    class="flex h-8 w-8 items-center justify-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40 disabled:cursor-not-allowed disabled:opacity-40"
                    :class="isActive(`p-${pi}-${wi}`) ? 'animate-pulse bg-danger text-white' : 'bg-primary-600 text-white hover:bg-primary-700'"
                    :disabled="!supported || (listening && !isActive(`p-${pi}-${wi}`))"
                    :title="ts.speak"
                    :aria-label="ts.speak"
                    @click="recordPairWord(pi, wi)"
                  >
                    <AppIcon
                      :name="isActive(`p-${pi}-${wi}`) ? 'stop' : 'microphone'"
                      class="h-4 w-4"
                    />
                  </button>
                </span>
              </div>
              <p class="font-mono text-sm text-ink-500">
                {{ w.ipa }} · {{ w.vi }}
              </p>
              <p
                v-if="results[`p-${pi}-${wi}`]"
                class="mt-1 flex items-center gap-1 text-sm font-medium"
                :class="results[`p-${pi}-${wi}`].ok ? 'text-success' : 'text-danger'"
              >
                <AppIcon
                  :name="results[`p-${pi}-${wi}`].ok ? 'checkCircle' : 'xCircle'"
                  class="h-4 w-4 shrink-0"
                />
                <span class="min-w-0 break-words">{{ results[`p-${pi}-${wi}`].ok ? ts.pairOk : ts.pairWrong(results[`p-${pi}-${wi}`].heard) }}</span>
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

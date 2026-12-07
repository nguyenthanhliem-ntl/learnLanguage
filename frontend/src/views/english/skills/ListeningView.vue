<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { listeningLevels } from '@/data/english/skills/listening'
import { compareWords } from '@/utils/wordDiff'
import { useSpeech } from '@/composables/useSpeech'
import { useSkillResults } from '@/composables/useSkillResults'
import AlertBox from '@/components/ui/AlertBox.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import SpeakButton from '@/components/ui/SpeakButton.vue'
import ChoiceQuiz from '@/components/skills/ChoiceQuiz.vue'
import LevelTabs from '@/components/skills/LevelTabs.vue'
import SkillHeader from '@/components/skills/SkillHeader.vue'
import SkillResult from '@/components/skills/SkillResult.vue'
import WordCheck from '@/components/skills/WordCheck.vue'
import t from '@/locales/vi'

// Listening (CLAUDE.md §5.9): dictation (listen, type the sentence, checked word by word) and short dialogues
// with comprehension questions. Static content graded in the browser; the score of each finished set (the
// dictation of a level, each dialogue) is saved (useSkillResults).
const tl = t.skills.listening
const codes = listeningLevels.map((l) => l.code)
const level = ref(codes[0])
const data = computed(() => listeningLevels.find((l) => l.code === level.value))

const { byExercise, saveError, save, track } = useSkillResults('LISTENING')
const dictationKey = computed(() => `dictation-${level.value.toLowerCase()}`)
const dialogueKey = (i) => `dialogue-${level.value.toLowerCase()}-${i + 1}`

// Dictation state of the current level: { value, result }
const dictation = reactive([])
function resetDictation() {
  dictation.splice(0, dictation.length, ...data.value.dictation.map(() => ({ value: '', result: null })))
}
resetDictation()

const scriptOpen = ref({}) // dialogue index -> transcript shown
watch(level, () => {
  resetDictation()
  scriptOpen.value = {}
  stop()
})

function check(i) {
  const s = dictation[i]
  if (!s.value.trim()) return
  s.result = compareWords(data.value.dictation[i].text, s.value)
}
function retry(i) {
  dictation[i].value = ''
  dictation[i].result = null
}
const done = computed(() => dictation.filter((s) => s.result).length)

// A sentence is correct when every word matches (case and punctuation ignored)
const dictationComplete = computed(() => dictation.length > 0 && done.value === dictation.length)
const dictationAttempt = track({
  exercise: () => dictationKey.value,
  level: () => level.value,
  complete: () => dictationComplete.value,
  score: () => ({ correct: dictation.filter((s) => s.result?.score === 100).length, total: dictation.length }),
})
function retryDictation() {
  resetDictation()
  dictationAttempt.reset()
}

const dialogueQuiz = ref([])
const dialogueComplete = (i) => dialogueQuiz.value[i]?.answered === data.value.dialogues[i].questions.length
function onDialogueComplete(i, score) {
  save({ level: level.value, exercise: dialogueKey(i), ...score })
}

// Dialogues are read as one text, line after line
const { supported, speaking, speak, stop } = useSpeech()
const playing = ref(null) // index of the dialogue being read
function playDialogue(i) {
  if (playing.value === i && speaking.value) {
    stop()
    playing.value = null
    return
  }
  playing.value = i
  speak(data.value.dialogues[i].lines.map((l) => l.text).join(' '))
}
</script>

<template>
  <div class="space-y-6">
    <SkillHeader
      :label="tl.label"
      :title="tl.title"
      :desc="tl.desc"
    />
    <LevelTabs
      v-model="level"
      :levels="codes"
    />
    <AlertBox
      v-if="saveError"
      :message="t.skills.result.saveFailed(saveError)"
    />

    <!-- Dictation -->
    <section class="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <h2 class="text-lg font-bold">
          {{ tl.dictationTitle }}
        </h2>
        <span class="text-sm text-ink-500">{{ t.skills.progress(done, dictation.length) }}</span>
      </div>
      <SkillResult
        class="mt-2"
        :summary="byExercise[dictationKey]"
        :show-retry="dictationComplete"
        @retry="retryDictation"
      />
      <p class="mt-1 text-sm text-ink-500">
        {{ tl.dictationDesc }}
      </p>
      <ol class="mt-4 space-y-4">
        <li
          v-for="(item, i) in data.dictation"
          :key="`${level}-${i}`"
          class="rounded-2xl border border-border p-3 sm:p-4"
        >
          <form
            class="flex items-center gap-2 sm:gap-3"
            @submit.prevent="check(i)"
          >
            <span class="hidden w-5 shrink-0 text-sm font-semibold text-ink-500 sm:inline">{{ i + 1 }}</span>
            <SpeakButton :text="item.text" />
            <input
              v-model="dictation[i].value"
              type="text"
              :placeholder="tl.placeholder"
              :aria-label="tl.placeholder"
              :disabled="!!dictation[i].result"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              class="min-w-0 flex-1 rounded-xl border border-border bg-surface px-3 py-2 text-ink-900 placeholder:text-ink-400 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/40 disabled:opacity-70"
            >
            <BaseButton
              v-if="!dictation[i].result"
              type="submit"
              :disabled="!dictation[i].value.trim()"
              :aria-label="t.skills.check"
            >
              <AppIcon
                name="check"
                class="h-4 w-4 sm:hidden"
              />
              <span class="hidden sm:inline">{{ t.skills.check }}</span>
            </BaseButton>
            <BaseButton
              v-else
              variant="outline"
              :aria-label="t.skills.retry"
              @click="retry(i)"
            >
              <AppIcon
                name="refresh"
                class="h-4 w-4"
              />
              <span class="hidden sm:inline">{{ t.skills.retry }}</span>
            </BaseButton>
          </form>
          <div
            v-if="dictation[i].result"
            class="mt-3 space-y-2"
          >
            <WordCheck :result="dictation[i].result" />
            <p class="text-sm text-ink-500">
              {{ item.vi }}
            </p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Dialogues -->
    <section class="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
      <h2 class="text-lg font-bold">
        {{ tl.dialoguesTitle }}
      </h2>
      <p class="mt-1 text-sm text-ink-500">
        {{ tl.dialoguesDesc }}
      </p>
      <div class="mt-4 space-y-6">
        <article
          v-for="(d, i) in data.dialogues"
          :key="`${level}-d${i}`"
          class="rounded-2xl border border-border p-4"
        >
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="font-semibold">
              {{ i + 1 }}. {{ d.title }}
            </h3>
            <div class="flex flex-wrap gap-2">
              <BaseButton
                :disabled="!supported"
                @click="playDialogue(i)"
              >
                <AppIcon
                  :name="playing === i && speaking ? 'stop' : 'play'"
                  class="h-4 w-4"
                />
                {{ playing === i && speaking ? tl.stop : tl.playDialogue }}
              </BaseButton>
              <BaseButton
                variant="outline"
                @click="scriptOpen[i] = !scriptOpen[i]"
              >
                {{ scriptOpen[i] ? tl.hideScript : tl.showScript }}
              </BaseButton>
            </div>
          </div>
          <div
            v-if="scriptOpen[i]"
            class="mt-3 space-y-1.5 rounded-xl bg-canvas p-3 text-sm"
          >
            <p
              v-for="(line, k) in d.lines"
              :key="k"
              class="flex items-start gap-2"
            >
              <span class="w-5 shrink-0 font-semibold text-primary-600">{{ line.speaker }}</span>
              <span class="min-w-0 flex-1">{{ line.text }}</span>
              <SpeakButton
                :text="line.text"
                size="sm"
              />
            </p>
            <p class="border-t border-border pt-2 text-ink-500">
              {{ d.vi }}
            </p>
          </div>
          <SkillResult
            class="mt-3"
            :summary="byExercise[dialogueKey(i)]"
            :show-retry="dialogueComplete(i)"
            @retry="dialogueQuiz[i].reset()"
          />
          <ChoiceQuiz
            :ref="(el) => { dialogueQuiz[i] = el }"
            class="mt-4"
            :questions="d.questions"
            @complete="onDialogueComplete(i, $event)"
          />
        </article>
      </div>
    </section>
  </div>
</template>

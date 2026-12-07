<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { writingLevels } from '@/data/english/skills/writing'
import { compareWords, wordKeys } from '@/utils/wordDiff'
import { useSkillResults } from '@/composables/useSkillResults'
import AlertBox from '@/components/ui/AlertBox.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import SpeakButton from '@/components/ui/SpeakButton.vue'
import LevelTabs from '@/components/skills/LevelTabs.vue'
import SkillHeader from '@/components/skills/SkillHeader.vue'
import SkillResult from '@/components/skills/SkillResult.vue'
import WordCheck from '@/components/skills/WordCheck.vue'
import t from '@/locales/vi'

// Writing (CLAUDE.md §5.9): build sentences from shuffled words, and translate Vietnamese sentences into English
// (several accepted answers; case, punctuation and extra spaces are ignored). Static content graded in the browser;
// the score of each finished set (reorder / translate of a level) is saved (useSkillResults).
const tw = t.skills.writing
const codes = writingLevels.map((l) => l.code)
const level = ref(codes[0])
const data = computed(() => writingLevels.find((l) => l.code === level.value))

const sameWords = (a, b) => wordKeys(a).join(' ') === wordKeys(b).join(' ')

// ---- Reorder: tiles are the sentence's words (without the final . ? !), shuffled
function shuffle(list) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  // Never start already in the right order
  return a.length > 1 && a.every((x, i) => x === list[i]) ? shuffle(list) : a
}
function tilesOf(sentence) {
  return sentence.replace(/[.?!]+$/, '').split(/\s+/)
}
const reorder = reactive([])
const translate = reactive([])
function resetReorder() {
  reorder.splice(0, reorder.length, ...data.value.reorder.map((item) => ({
    tiles: shuffle(tilesOf(item.sentence).map((text, id) => ({ id, text }))),
    chosen: [],
    result: null,
  })))
}
function resetTranslate() {
  translate.splice(0, translate.length, ...data.value.translate.map(() => ({ value: '', result: null, diff: null })))
}
resetReorder()
resetTranslate()
watch(level, () => {
  resetReorder()
  resetTranslate()
})

function pickTile(s, tile) {
  if (s.result !== null || s.chosen.includes(tile.id)) return
  s.chosen.push(tile.id)
}
function unpickTile(s, id) {
  if (s.result !== null) return
  s.chosen.splice(s.chosen.indexOf(id), 1)
}
const builtText = (s) => s.chosen.map((id) => s.tiles.find((x) => x.id === id).text).join(' ')
function checkReorder(i) {
  const s = reorder[i]
  s.result = sameWords(builtText(s), data.value.reorder[i].sentence)
}
function retryReorder(i) {
  const s = reorder[i]
  s.chosen = []
  s.result = null
  s.tiles = shuffle(s.tiles)
}

// ---- Translate
function checkTranslate(i) {
  const s = translate[i]
  if (!s.value.trim()) return
  const answers = data.value.translate[i].answers
  s.result = answers.some((a) => sameWords(s.value, a))
  // Wrong: compare with the closest accepted answer so the user sees which words differ
  s.diff = s.result ? null : answers.map((a) => compareWords(a, s.value)).sort((a, b) => b.score - a.score)[0]
}
function retryTranslate(i) {
  translate[i].value = ''
  translate[i].result = null
  translate[i].diff = null
}

const doneReorder = computed(() => reorder.filter((s) => s.result !== null).length)
const doneTranslate = computed(() => translate.filter((s) => s.result !== null).length)

// ---- Saved results: each set is saved once it is finished
const { byExercise, saveError, track } = useSkillResults('WRITING')
const reorderKey = computed(() => `reorder-${level.value.toLowerCase()}`)
const translateKey = computed(() => `translate-${level.value.toLowerCase()}`)
const reorderComplete = computed(() => reorder.length > 0 && doneReorder.value === reorder.length)
const translateComplete = computed(() => translate.length > 0 && doneTranslate.value === translate.length)
const scoreOf = (list) => () => ({ correct: list.filter((s) => s.result === true).length, total: list.length })
const reorderAttempt = track({
  exercise: () => reorderKey.value,
  level: () => level.value,
  complete: () => reorderComplete.value,
  score: scoreOf(reorder),
})
const translateAttempt = track({
  exercise: () => translateKey.value,
  level: () => level.value,
  complete: () => translateComplete.value,
  score: scoreOf(translate),
})
function retryAllReorder() {
  resetReorder()
  reorderAttempt.reset()
}
function retryAllTranslate() {
  resetTranslate()
  translateAttempt.reset()
}
</script>

<template>
  <div class="space-y-6">
    <SkillHeader
      :label="tw.label"
      :title="tw.title"
      :desc="tw.desc"
    />
    <LevelTabs
      v-model="level"
      :levels="codes"
    />
    <AlertBox
      v-if="saveError"
      :message="t.skills.result.saveFailed(saveError)"
    />

    <!-- Reorder -->
    <section class="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <h2 class="text-lg font-bold">
          {{ tw.reorderTitle }}
        </h2>
        <span class="text-sm text-ink-500">{{ t.skills.progress(doneReorder, reorder.length) }}</span>
      </div>
      <SkillResult
        class="mt-2"
        :summary="byExercise[reorderKey]"
        :show-retry="reorderComplete"
        @retry="retryAllReorder"
      />
      <p class="mt-1 text-sm text-ink-500">
        {{ tw.reorderDesc }}
      </p>
      <ol class="mt-4 space-y-4">
        <li
          v-for="(item, i) in data.reorder"
          :key="`${level}-r${i}`"
          class="rounded-2xl border border-border p-3 sm:p-4"
        >
          <p class="font-medium">
            <span class="text-ink-500">{{ i + 1 }}.</span> {{ item.vi }}
          </p>
          <!-- Built sentence -->
          <div
            class="mt-2 flex min-h-12 flex-wrap items-center gap-1.5 rounded-xl border-2 border-dashed p-2"
            :class="reorder[i].result === true ? 'border-success bg-success/10' : reorder[i].result === false ? 'border-danger bg-danger/10' : 'border-border'"
          >
            <span
              v-if="!reorder[i].chosen.length"
              class="px-1 text-sm text-ink-400"
            >{{ tw.reorderEmpty }}</span>
            <button
              v-for="id in reorder[i].chosen"
              :key="id"
              type="button"
              class="rounded-lg bg-primary-600 px-2.5 py-1 font-medium text-white transition hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40 disabled:cursor-default disabled:hover:bg-primary-600"
              :disabled="reorder[i].result !== null"
              @click="unpickTile(reorder[i], id)"
            >
              {{ reorder[i].tiles.find((x) => x.id === id).text }}
            </button>
          </div>
          <!-- Tiles left -->
          <div class="mt-2 flex flex-wrap gap-1.5">
            <button
              v-for="tile in reorder[i].tiles"
              :key="tile.id"
              type="button"
              class="rounded-lg border border-border bg-surface px-2.5 py-1 font-medium transition hover:border-primary-300 hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
              :class="reorder[i].chosen.includes(tile.id) ? 'invisible' : ''"
              :disabled="reorder[i].result !== null"
              @click="pickTile(reorder[i], tile)"
            >
              {{ tile.text }}
            </button>
          </div>
          <div class="mt-3 flex flex-wrap items-center gap-2">
            <template v-if="reorder[i].result === null">
              <BaseButton
                :disabled="reorder[i].chosen.length !== reorder[i].tiles.length"
                @click="checkReorder(i)"
              >
                {{ t.skills.check }}
              </BaseButton>
              <BaseButton
                variant="outline"
                :disabled="!reorder[i].chosen.length"
                @click="reorder[i].chosen = []"
              >
                {{ tw.clear }}
              </BaseButton>
            </template>
            <template v-else>
              <span
                class="inline-flex items-center gap-1 font-semibold"
                :class="reorder[i].result ? 'text-success' : 'text-danger'"
              >
                <AppIcon
                  :name="reorder[i].result ? 'checkCircle' : 'xCircle'"
                  class="h-5 w-5"
                />
                {{ reorder[i].result ? t.skills.correct : t.skills.wrong }}
              </span>
              <BaseButton
                variant="outline"
                @click="retryReorder(i)"
              >
                <AppIcon
                  name="refresh"
                  class="h-4 w-4"
                />
                {{ t.skills.retry }}
              </BaseButton>
            </template>
          </div>
          <p
            v-if="reorder[i].result !== null"
            class="mt-2 flex items-center gap-2 text-sm"
          >
            <SpeakButton
              :text="item.sentence"
              size="sm"
            />
            <span><span class="text-ink-500">{{ t.skills.modelAnswer }}:</span> <span class="font-medium">{{ item.sentence }}</span></span>
          </p>
        </li>
      </ol>
    </section>

    <!-- Translate -->
    <section class="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <h2 class="text-lg font-bold">
          {{ tw.translateTitle }}
        </h2>
        <span class="text-sm text-ink-500">{{ t.skills.progress(doneTranslate, translate.length) }}</span>
      </div>
      <SkillResult
        class="mt-2"
        :summary="byExercise[translateKey]"
        :show-retry="translateComplete"
        @retry="retryAllTranslate"
      />
      <p class="mt-1 text-sm text-ink-500">
        {{ tw.translateDesc }}
      </p>
      <ol class="mt-4 space-y-4">
        <li
          v-for="(item, i) in data.translate"
          :key="`${level}-t${i}`"
          class="rounded-2xl border border-border p-3 sm:p-4"
        >
          <p class="font-medium">
            <span class="text-ink-500">{{ i + 1 }}.</span> {{ item.vi }}
          </p>
          <form
            class="mt-2 flex items-center gap-2"
            @submit.prevent="checkTranslate(i)"
          >
            <input
              v-model="translate[i].value"
              type="text"
              :placeholder="tw.placeholder"
              :aria-label="tw.placeholder"
              :disabled="translate[i].result !== null"
              autocomplete="off"
              autocapitalize="sentences"
              spellcheck="false"
              class="min-w-0 flex-1 rounded-xl border-2 bg-surface px-3 py-2 text-ink-900 placeholder:text-ink-400 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/40"
              :class="translate[i].result === true ? 'border-success bg-success/10' : translate[i].result === false ? 'border-danger bg-danger/10' : 'border-border'"
            >
            <BaseButton
              v-if="translate[i].result === null"
              type="submit"
              :disabled="!translate[i].value.trim()"
            >
              {{ t.skills.check }}
            </BaseButton>
            <BaseButton
              v-else
              variant="outline"
              @click="retryTranslate(i)"
            >
              <AppIcon
                name="refresh"
                class="h-4 w-4"
              />
              <span class="hidden sm:inline">{{ t.skills.retry }}</span>
            </BaseButton>
          </form>
          <div
            v-if="translate[i].result !== null"
            class="mt-3 space-y-2"
          >
            <p
              class="inline-flex items-center gap-1 font-semibold"
              :class="translate[i].result ? 'text-success' : 'text-danger'"
            >
              <AppIcon
                :name="translate[i].result ? 'checkCircle' : 'xCircle'"
                class="h-5 w-5"
              />
              {{ translate[i].result ? t.skills.correct : t.skills.wrong }}
            </p>
            <WordCheck
              v-if="translate[i].diff"
              :result="translate[i].diff"
            />
            <p class="flex items-center gap-2 text-sm">
              <SpeakButton
                :text="item.answers[0]"
                size="sm"
              />
              <span><span class="text-ink-500">{{ t.skills.modelAnswer }}:</span> <span class="font-medium">{{ item.answers[0] }}</span></span>
            </p>
          </div>
        </li>
      </ol>
    </section>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { readingLevels } from '@/data/english/skills/reading'
import { irregularVerbs } from '@/data/grammar/irregularVerbs'
import { libraryApi } from '@/api/library'
import { wordsApi } from '@/api/words'
import { useSpeech } from '@/composables/useSpeech'
import { useSkillResults } from '@/composables/useSkillResults'
import { levelLabel } from '@/composables/useStudyLanguage'
import AlertBox from '@/components/ui/AlertBox.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import SpeakButton from '@/components/ui/SpeakButton.vue'
import ChoiceQuiz from '@/components/skills/ChoiceQuiz.vue'
import SkillResult from '@/components/skills/SkillResult.vue'
import t from '@/locales/vi'

// One reading passage: every word can be tapped (pronounce + a popup with its meanings from the level bank and
// "Add to my review bank"); the key words are highlighted and listed beside the text; translation per paragraph,
// then comprehension questions. Added words go to "My vocabulary bank" (self-added words) like the Add word page.
const tr = t.skills.reading
const route = useRoute()

const found = computed(() => {
  for (const l of readingLevels) {
    const p = l.passages.find((x) => x.slug === route.params.slug)
    if (p) return { level: l.code, passage: p }
  }
  return null
})
const passage = computed(() => found.value?.passage)

// Saved results: the comprehension questions of a passage are one set (key = passage slug)
const { byExercise, saveError, save } = useSkillResults('READING')
function onQuizComplete(score) {
  save({ level: found.value.level, exercise: passage.value.slug, ...score })
}

const showVi = ref(false)
const selected = ref(null) // key word tapped in the text (highlighted in the list)
const quiz = ref(null)

// Key words inside the text (longest first so "older sister" wins over "sister"); simple endings are matched too,
// other forms come from the entry's `forms` (balconies, got used to)
const entryByTerm = computed(() => {
  const map = new Map()
  for (const g of passage.value?.glossary ?? []) {
    for (const term of [g.word, ...(g.forms ?? [])]) map.set(term.toLowerCase(), g)
  }
  return map
})
const termRegex = computed(() => {
  const terms = [...entryByTerm.value.keys()].sort((a, b) => b.length - a.length)
  if (!terms.length) return null
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\b(${terms.map(esc).join('|')})(?:s|es|d|ed|ing)?\\b`, 'gi')
})

// Any other word of the text is a tappable token too
const WORD_RE = /[A-Za-z]+(?:['’-][A-Za-z]+)*/g
function pushWords(text, out) {
  let last = 0
  for (const m of text.matchAll(WORD_RE)) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) })
    out.push({ text: m[0], word: true })
    last = m.index + m[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
}
function segments(text) {
  const out = []
  let last = 0
  if (termRegex.value) {
    for (const m of text.matchAll(termRegex.value)) {
      if (m.index > last) pushWords(text.slice(last, m.index), out)
      out.push({ text: m[0], word: true, entry: entryByTerm.value.get(m[1].toLowerCase()) })
      last = m.index + m[0].length
    }
  }
  if (last < text.length) pushWords(text.slice(last), out)
  return out
}
// Computed once per passage (not on every re-render while tapping words)
const paragraphSegments = computed(() => (passage.value?.paragraphs ?? []).map((p) => segments(p.en)))

const { supported, speaking, speak, stop } = useSpeech()
function listenAll() {
  if (speaking.value) {
    stop()
    return
  }
  speak(passage.value.paragraphs.map((p) => p.en).join(' '))
}

// Past forms of irregular verbs → base form (went → go), so their meanings can be found too
const irregularBase = new Map()
for (const v of irregularVerbs) {
  for (const form of `${v.v2}/${v.v3}`.split('/')) {
    if (form !== v.v1 && !irregularBase.has(form)) irregularBase.set(form, v.v1)
  }
}

// --- Word popup -------------------------------------------------------------------------------------------------
const entryKey = (e) => `${e.word}|${e.partOfSpeech}|${e.meaning}`.toLowerCase()
const fromGlossary = (g) => ({ word: g.word, partOfSpeech: g.pos, phonetic: g.phonetic, meaning: g.meaning, inPassage: true })

// { key, text, base, glossary, status: 'loading' | 'done' | 'error', entries }
const popup = ref(null)
const lookupCache = new Map()
function fetchEntries(word) {
  if (!lookupCache.has(word)) {
    lookupCache.set(word, libraryApi.lookup(word).catch((e) => {
      lookupCache.delete(word)
      throw e
    }))
  }
  return lookupCache.get(word)
}

async function openWord(seg, key) {
  speak(seg.entry?.word ?? seg.text)
  selected.value = seg.entry?.word ?? null
  const lower = seg.text.toLowerCase().replace(/’/g, "'")
  const base = irregularBase.get(lower) ?? null
  const state = reactive({
    key,
    text: seg.text,
    base,
    glossary: seg.entry ? fromGlossary(seg.entry) : null,
    status: 'loading',
    entries: [],
  })
  popup.value = state
  try {
    const lists = await Promise.all([base ? fetchEntries(base) : [], fetchEntries(lower)])
    // Skip the entries already shown (the passage meaning, the same entry from both lookups)
    const seen = new Set(state.glossary ? [entryKey(state.glossary)] : [])
    state.entries = lists.flat().filter((e) => {
      const k = entryKey(e)
      if (seen.has(k)) return false
      seen.add(k)
      return true
    })
    state.status = 'done'
  } catch {
    state.status = 'error'
  }
}
const popupEntries = computed(() => (popup.value ? [...(popup.value.glossary ? [popup.value.glossary] : []), ...popup.value.entries] : []))
function closePopup() {
  popup.value = null
}
function onKeydown(e) {
  if (e.key === 'Escape' && popup.value) closePopup()
}
onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))

// Add a word to the review bank (same API as "Add word", so it is in "My vocabulary bank"):
// 'saving' | 'added' | 'exists' | 'error', by entry
const addState = reactive({})
async function addToBank(e) {
  const k = entryKey(e)
  addState[k] = 'saving'
  try {
    await wordsApi.create({ word: e.word, partOfSpeech: e.partOfSpeech, phonetic: e.phonetic, meaning: e.meaning })
    addState[k] = 'added'
  } catch (err) {
    addState[k] = err?.response?.status === 409 ? 'exists' : 'error'
  }
}
const isDone = (e) => ['added', 'exists'].includes(addState[entryKey(e)])
function addLabel(e) {
  const s = addState[entryKey(e)]
  return s === 'added' ? tr.added : s === 'exists' ? tr.exists : s === 'error' ? tr.addFailed : tr.addToBank
}

watch(() => route.params.slug, () => {
  selected.value = null
  popup.value = null
  showVi.value = false
  stop()
})
</script>

<template>
  <div
    v-if="passage"
    class="space-y-6"
  >
    <header class="rounded-3xl bg-gradient-to-br from-hero-start to-hero-end p-6 text-white sm:p-8">
      <span class="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{{ found.level }} · {{ tr.label }}</span>
      <h1 class="mt-3 text-2xl font-bold sm:text-3xl">
        {{ passage.title }}
      </h1>
      <p class="mt-1 text-white/80">
        {{ passage.titleVi }}
      </p>
      <div class="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 disabled:opacity-40"
          :disabled="!supported"
          @click="listenAll"
        >
          <AppIcon
            :name="speaking ? 'stop' : 'play'"
            class="h-4 w-4"
          />
          {{ speaking ? t.skills.listening.stop : tr.listenAll }}
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          :aria-pressed="showVi"
          @click="showVi = !showVi"
        >
          <AppIcon
            name="language"
            class="h-4 w-4"
          />
          {{ showVi ? t.skills.hideTranslation : t.skills.showTranslation }}
        </button>
      </div>
    </header>

    <div class="grid gap-6 lg:grid-cols-3">
      <!-- Text -->
      <article class="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6 lg:col-span-2">
        <p class="flex items-center gap-2 text-sm text-ink-500">
          <AppIcon
            name="lightbulb"
            class="h-4 w-4 shrink-0 text-primary-600"
          />
          {{ tr.tapHint }}
        </p>
        <div
          v-for="(para, i) in passage.paragraphs"
          :key="i"
        >
          <p
            class="text-lg leading-relaxed"
            lang="en"
          >
            <template
              v-for="(seg, k) in paragraphSegments[i]"
              :key="k"
            >
              <!-- v-text: no whitespace around the text, so punctuation sticks to the word -->
              <button
                v-if="seg.word"
                type="button"
                class="rounded transition hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
                :class="[
                  seg.entry ? 'font-medium text-primary-600 underline decoration-primary-600/40 decoration-2 underline-offset-4' : '',
                  popup?.key === `${i}-${k}` || (seg.entry && selected === seg.entry.word) ? 'bg-primary-50' : '',
                ]"
                @click="openWord(seg, `${i}-${k}`)"
                v-text="seg.text"
              />
              <span
                v-else
                v-text="seg.text"
              />
            </template>
          </p>
          <p
            v-if="showVi"
            class="mt-1.5 border-l-2 border-primary-600/40 pl-3 text-ink-500"
          >
            {{ para.vi }}
          </p>
        </div>
      </article>

      <!-- Key words -->
      <aside class="h-fit rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <h2 class="font-bold">
          {{ tr.words }}
        </h2>
        <ul class="mt-3 divide-y divide-border">
          <li
            v-for="g in passage.glossary"
            :key="g.word"
            class="-mx-2 rounded-xl px-2 py-2.5 transition"
            :class="selected === g.word ? 'bg-primary-50' : ''"
          >
            <div class="flex items-center gap-2">
              <SpeakButton
                :text="g.word"
                size="sm"
              />
              <div class="min-w-0 flex-1">
                <p class="font-semibold">
                  {{ g.word }} <span class="text-xs font-normal italic text-ink-500">({{ g.pos }})</span>
                </p>
                <p class="font-mono text-xs text-ink-500">
                  {{ g.phonetic }}
                </p>
              </div>
            </div>
            <p class="mt-1 text-sm">
              {{ g.meaning }}
            </p>
            <button
              type="button"
              class="mt-1.5 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40 disabled:cursor-default"
              :class="isDone(fromGlossary(g))
                ? 'border-success/60 text-success'
                : addState[entryKey(fromGlossary(g))] === 'error' ? 'border-danger/60 text-danger' : 'border-primary-600/60 text-primary-600 hover:bg-primary-50'"
              :disabled="addState[entryKey(fromGlossary(g))] === 'saving' || isDone(fromGlossary(g))"
              @click="addToBank(fromGlossary(g))"
            >
              <AppIcon
                :name="isDone(fromGlossary(g)) ? 'check' : 'plus'"
                class="h-3.5 w-3.5"
              />
              {{ addLabel(fromGlossary(g)) }}
            </button>
          </li>
        </ul>
      </aside>
    </div>

    <!-- Questions -->
    <section class="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg font-bold">
          {{ tr.questions }}
        </h2>
        <BaseButton
          v-if="quiz?.answered"
          variant="outline"
          @click="quiz.reset()"
        >
          <AppIcon
            name="refresh"
            class="h-4 w-4"
          />
          {{ t.skills.retry }}
        </BaseButton>
      </div>
      <SkillResult
        class="mt-2"
        :summary="byExercise[passage.slug]"
      />
      <AlertBox
        v-if="saveError"
        class="mt-3"
        :message="t.skills.result.saveFailed(saveError)"
      />
      <ChoiceQuiz
        ref="quiz"
        class="mt-4"
        :questions="passage.questions"
        @complete="onQuizComplete"
      />
      <p
        v-if="quiz && quiz.answered === passage.questions.length"
        class="mt-5 rounded-xl bg-primary-50 px-4 py-3 font-semibold text-primary-600"
      >
        {{ tr.done(quiz.correct, passage.questions.length) }}
      </p>
    </section>

    <!-- Popup of the tapped word: above the bottom navigation on mobile, bottom of the screen on desktop -->
    <div
      v-if="popup"
      class="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-md rounded-2xl border border-border bg-surface p-4 shadow-xl md:bottom-6"
      role="dialog"
      :aria-label="popup.text"
    >
      <div class="flex items-center gap-2">
        <SpeakButton
          :text="popup.text"
          size="sm"
        />
        <p
          class="min-w-0 flex-1 truncate text-xl font-bold"
          lang="en"
        >
          {{ popup.text }}
        </p>
        <button
          type="button"
          class="flex h-9 w-9 items-center justify-center rounded-full text-ink-500 transition hover:bg-canvas hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
          :aria-label="tr.closeLookup"
          :title="tr.closeLookup"
          @click="closePopup"
        >
          <AppIcon
            name="close"
            class="h-5 w-5"
          />
        </button>
      </div>
      <p
        v-if="popup.base"
        class="mt-1 text-xs text-ink-500"
      >
        {{ tr.formOf(popup.base) }}
      </p>

      <ul class="mt-2 max-h-[45vh] divide-y divide-border overflow-y-auto">
        <li
          v-for="e in popupEntries"
          :key="entryKey(e)"
          class="py-2.5"
        >
          <p class="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span
              class="font-semibold"
              lang="en"
            >{{ e.word }}</span>
            <span class="text-xs italic text-ink-500">({{ e.partOfSpeech }})</span>
            <span
              v-if="e.phonetic"
              class="font-mono text-xs text-ink-500"
            >{{ e.phonetic }}</span>
            <span
              v-if="e.inPassage"
              class="rounded-full bg-primary-50 px-2 py-0.5 text-[11px] font-semibold text-primary-600"
            >{{ tr.inPassage }}</span>
            <span
              v-else-if="e.level"
              class="rounded-full bg-canvas px-2 py-0.5 text-[11px] font-semibold text-ink-500"
            >{{ levelLabel(e.level) }}</span>
          </p>
          <p class="mt-1 text-sm">
            {{ e.meaning }}
          </p>
          <p
            v-if="e.note"
            class="mt-0.5 text-xs text-ink-500"
          >
            {{ e.note }}
          </p>
          <button
            v-if="e.phonetic"
            type="button"
            class="mt-1.5 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40 disabled:cursor-default"
            :class="isDone(e)
              ? 'border-success/60 text-success'
              : addState[entryKey(e)] === 'error' ? 'border-danger/60 text-danger' : 'border-primary-600/60 text-primary-600 hover:bg-primary-50'"
            :disabled="addState[entryKey(e)] === 'saving' || isDone(e)"
            @click="addToBank(e)"
          >
            <AppIcon
              :name="isDone(e) ? 'check' : 'plus'"
              class="h-3.5 w-3.5"
            />
            {{ addLabel(e) }}
          </button>
        </li>
      </ul>

      <p
        v-if="popup.status === 'loading'"
        class="mt-2 text-sm text-ink-500"
        aria-live="polite"
      >
        {{ tr.lookupLoading }}
      </p>
      <p
        v-else-if="popup.status === 'error'"
        class="mt-2 text-sm text-danger"
      >
        {{ tr.lookupFailed }}
      </p>
      <p
        v-else-if="!popupEntries.length"
        class="mt-2 text-sm text-ink-500"
      >
        {{ tr.lookupEmpty }}
      </p>
    </div>
  </div>

  <EmptyState
    v-else
    :title="tr.title"
    :description="tr.back"
  />
</template>

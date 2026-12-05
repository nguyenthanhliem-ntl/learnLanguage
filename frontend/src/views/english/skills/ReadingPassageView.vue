<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { readingLevels } from '@/data/english/skills/reading'
import { wordsApi } from '@/api/words'
import { useSpeech } from '@/composables/useSpeech'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import SpeakButton from '@/components/ui/SpeakButton.vue'
import ChoiceQuiz from '@/components/skills/ChoiceQuiz.vue'
import t from '@/locales/vi'

// One reading passage: text with the key words highlighted (tap = pronounce + show it in the word list),
// translation per paragraph, key words that can be added to the word bank, then comprehension questions.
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

const showVi = ref(false)
const selected = ref(null) // key word tapped in the text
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
  if (!passage.value) return null
  const terms = [...entryByTerm.value.keys()].sort((a, b) => b.length - a.length)
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\b(${terms.map(esc).join('|')})(?:s|es|d|ed|ing)?\\b`, 'gi')
})
function segments(text) {
  const re = termRegex.value
  const out = []
  let last = 0
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) })
    const entry = entryByTerm.value.get(m[1].toLowerCase())
    out.push({ text: m[0], entry })
    last = m.index + m[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out
}

const { supported, speaking, speak, stop } = useSpeech()
function tapTerm(entry) {
  selected.value = entry.word
  speak(entry.word)
}
function listenAll() {
  if (speaking.value) {
    stop()
    return
  }
  speak(passage.value.paragraphs.map((p) => p.en).join(' '))
}

// Add a key word to the word bank (same API as "Add word"): 'saving' | 'added' | 'exists' | 'error'
const addState = reactive({})
async function addToBank(g) {
  addState[g.word] = 'saving'
  try {
    await wordsApi.create({ word: g.word, partOfSpeech: g.pos, phonetic: g.phonetic, meaning: g.meaning })
    addState[g.word] = 'added'
  } catch (e) {
    addState[g.word] = e?.response?.status === 409 ? 'exists' : 'error'
  }
}

watch(() => route.params.slug, () => {
  selected.value = null
  showVi.value = false
  stop()
})
</script>

<template>
  <div
    v-if="passage"
    class="space-y-6"
  >
    <RouterLink
      :to="{ name: 'reading' }"
      class="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
    >
      <AppIcon
        name="chevronLeft"
        class="h-4 w-4"
      />
      {{ tr.back }}
    </RouterLink>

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
        <div
          v-for="(para, i) in passage.paragraphs"
          :key="i"
        >
          <p class="text-lg leading-relaxed">
            <template
              v-for="(seg, k) in segments(para.en)"
              :key="k"
            >
              <button
                v-if="seg.entry"
                type="button"
                class="rounded font-medium text-primary-600 underline decoration-primary-600/40 decoration-2 underline-offset-4 transition hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
                :class="selected === seg.entry.word ? 'bg-primary-50' : ''"
                :title="seg.entry.meaning"
                @click="tapTerm(seg.entry)"
                v-text="seg.text"
              />
              <!-- v-text: no whitespace around the text, so punctuation sticks to the word -->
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
              :class="addState[g.word] === 'added' || addState[g.word] === 'exists'
                ? 'border-success/60 text-success'
                : addState[g.word] === 'error' ? 'border-danger/60 text-danger' : 'border-primary-600/60 text-primary-600 hover:bg-primary-50'"
              :disabled="addState[g.word] === 'saving' || addState[g.word] === 'added' || addState[g.word] === 'exists'"
              @click="addToBank(g)"
            >
              <AppIcon
                :name="addState[g.word] === 'added' || addState[g.word] === 'exists' ? 'check' : 'plus'"
                class="h-3.5 w-3.5"
              />
              {{ addState[g.word] === 'added' ? tr.added : addState[g.word] === 'exists' ? tr.exists : addState[g.word] === 'error' ? tr.addFailed : tr.addToBank }}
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
      <ChoiceQuiz
        ref="quiz"
        class="mt-4"
        :questions="passage.questions"
      />
      <p
        v-if="quiz && quiz.answered === passage.questions.length"
        class="mt-5 rounded-xl bg-primary-50 px-4 py-3 font-semibold text-primary-600"
      >
        {{ tr.done(quiz.correct, passage.questions.length) }}
      </p>
    </section>
  </div>

  <EmptyState
    v-else
    :title="tr.title"
    :description="tr.back"
  />
</template>

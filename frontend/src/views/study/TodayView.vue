<script setup>
import { computed, onMounted, ref } from 'vue'
import { studyApi } from '@/api/study'
import { getErrorMessage } from '@/api/errors'
import { useStudyLanguage } from '@/composables/useStudyLanguage'
import AlertBox from '@/components/ui/AlertBox.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import PartOfSpeech from '@/components/ui/PartOfSpeech.vue'
import SpeakButton from '@/components/ui/SpeakButton.vue'
import ReviewSession from './ReviewSession.vue'
import t from '@/locales/vi'

/*
 * "Learned today": one question for every word first learned today (GET /study/today), in the same 5 question types
 * as Practice. Practice only: answers are not sent to the server (no SM-2, log or stats), there is no grading and
 * no "Already known". At the end: score of the answered questions, the words answered wrong, and "Review again"
 * (a new round with newly picked question types). A new day starts with an empty list.
 */
const lang = useStudyLanguage()

const mode = ref('loading') // loading | error | empty | quiz | done
const loadError = ref('')
const questions = ref([])
const round = ref(0)
const results = ref([])
const showList = ref(false)

// Words of today in learning order (the questions come shuffled)
const words = computed(() => [...questions.value.map((q) => q.word)].sort((a, b) => a.id - b.id))

async function load() {
  mode.value = 'loading'
  loadError.value = ''
  try {
    const res = await studyApi.getToday(lang.code)
    questions.value = res.questions
    round.value++
    mode.value = res.questions.length ? 'quiz' : 'empty'
  } catch (e) {
    loadError.value = getErrorMessage(e)
    mode.value = 'error'
  }
}

function onFinished(list) {
  results.value = list
  mode.value = 'done'
}

const answered = computed(() => results.value.filter((r) => !r.skipped))
const correctCount = computed(() => answered.value.filter((r) => r.correct).length)
const skippedCount = computed(() => results.value.length - answered.value.length)
// Words answered wrong at least once, each listed once
const wrongWords = computed(() => {
  const seen = new Map()
  for (const r of answered.value) if (!r.correct) seen.set(r.word.id, r.word)
  return [...seen.values()]
})

onMounted(load)
</script>

<template>
  <div class="mx-auto max-w-2xl space-y-5">
    <!-- Title + number of words of today -->
    <div class="flex items-center justify-between gap-3">
      <div class="flex min-w-0 flex-wrap items-center gap-3">
        <h1 class="text-2xl font-bold sm:text-3xl">
          {{ t.today.title }}
        </h1>
        <span
          v-if="words.length"
          class="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-sm font-medium text-primary-600"
        >
          <AppIcon
            name="clock"
            class="h-4 w-4"
          />
          {{ t.today.count(words.length) }}
        </span>
      </div>
      <BaseButton
        variant="ghost"
        class="shrink-0 whitespace-nowrap"
        :to="{ name: lang.routes.home }"
      >
        {{ t.practice.stop }}
      </BaseButton>
    </div>

    <!-- Loading -->
    <div
      v-if="mode === 'loading'"
      class="space-y-5"
      aria-busy="true"
      :aria-label="t.common.loading"
    >
      <div class="h-48 animate-pulse rounded-3xl bg-surface shadow-sm" />
      <div class="space-y-3">
        <div
          v-for="i in 4"
          :key="i"
          class="h-14 animate-pulse rounded-2xl bg-surface shadow-sm"
        />
      </div>
    </div>

    <div
      v-else-if="mode === 'error'"
      class="space-y-4"
    >
      <AlertBox :message="loadError" />
      <BaseButton
        variant="outline"
        @click="load"
      >
        {{ t.common.retry }}
      </BaseButton>
    </div>

    <!-- Nothing learned today -->
    <div
      v-else-if="mode === 'empty'"
      class="rounded-3xl border border-border bg-surface shadow-sm"
    >
      <EmptyState
        :title="t.today.emptyTitle"
        :description="t.today.emptyDesc"
      >
        <BaseButton :to="{ name: lang.routes.practice }">
          {{ t.today.goPractice }}
        </BaseButton>
      </EmptyState>
    </div>

    <template v-else>
      <!-- What this page does + the words of today -->
      <div class="rounded-2xl border border-border bg-surface p-4 shadow-sm">
        <p class="text-sm text-ink-500">
          {{ t.today.note }}
        </p>
        <button
          type="button"
          class="mt-2 inline-flex items-center gap-1 rounded-full text-sm font-medium text-primary-600 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
          :aria-expanded="showList"
          @click="showList = !showList"
        >
          {{ showList ? t.today.hideList : t.today.showList }}
          <AppIcon
            name="chevronDown"
            class="h-4 w-4 transition"
            :class="showList ? 'rotate-180' : ''"
          />
        </button>
        <ul
          v-if="showList"
          class="mt-3 divide-y divide-border"
          data-today-list
        >
          <li
            v-for="w in words"
            :key="w.id"
            class="flex items-start gap-3 py-2"
          >
            <SpeakButton
              :text="w.word"
              size="sm"
            />
            <div class="min-w-0">
              <p class="font-semibold">
                {{ w.word }}
                <PartOfSpeech
                  :value="w.partOfSpeech"
                  class="ml-1"
                />
                <span
                  v-if="w.phonetic"
                  class="ml-1 font-mono text-sm font-normal text-ink-500"
                >{{ w.phonetic }}</span>
              </p>
              <p class="text-sm text-ink-500">
                {{ w.meaning }}
              </p>
            </div>
          </li>
        </ul>
      </div>

      <ReviewSession
        v-if="mode === 'quiz'"
        :key="round"
        :questions="questions"
        practice-only
        @finished="onFinished"
      />

      <!-- Round finished -->
      <div
        v-else
        class="space-y-4 rounded-3xl bg-gradient-to-br from-hero-start to-hero-end p-6 text-white shadow-sm"
        data-today-done
      >
        <div>
          <h2 class="text-xl font-bold">
            {{ t.today.doneTitle }}
          </h2>
          <p class="mt-1 text-white/80">
            {{ t.today.score(correctCount, answered.length) }}<template v-if="skippedCount">
              · {{ t.today.skipped(skippedCount) }}
            </template>
          </p>
        </div>
        <div v-if="wrongWords.length">
          <p class="text-sm font-medium text-white/80">
            {{ t.today.wrongTitle }}
          </p>
          <ul class="mt-2 flex flex-wrap gap-2">
            <li
              v-for="w in wrongWords"
              :key="w.id"
              class="rounded-full bg-white/15 px-3 py-1 text-sm"
              :title="w.meaning"
            >
              {{ w.word }}
            </li>
          </ul>
        </div>
        <BaseButton
          variant="outline"
          data-today-again
          @click="load"
        >
          <AppIcon
            name="refresh"
            class="h-4 w-4"
          />
          {{ t.today.again }}
        </BaseButton>
      </div>
    </template>
  </div>
</template>

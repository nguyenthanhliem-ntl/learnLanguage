<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import SkillHeader from '@/components/skills/SkillHeader.vue'
import { useSkillResults } from '@/composables/useSkillResults'
import {
  buildExam, certificateRoutes, certificates, exerciseKey, findLevel, isPassed, MAX_TESTS, PASS_PERCENT, passMark,
} from '@/utils/certificate'
import t from '@/locales/vi'

// List of certificate practice tests (TOEIC bands / TOPIK levels): pick a level, then a test (CLAUDE.md §5.10)
const props = defineProps({
  lang: { type: String, required: true }, // en | ko
})

const tc = t.certificate
const route = useRoute()
const router = useRouter()
const config = computed(() => certificates[props.lang])
const text = computed(() => tc[props.lang])
const routes = computed(() => certificateRoutes[props.lang])

const { byExercise } = useSkillResults('CERT', props.lang)

// Selected level in the query (?level=t600) so it survives the round trip to a test
const level = computed(() => findLevel(config.value, route.query.level) ?? config.value.levels[0])
function selectLevel(code) {
  router.replace({ query: { ...route.query, level: code.toLowerCase() } })
}

function summaryOf(lvl, test) {
  return byExercise[exerciseKey(config.value, lvl.code, test.id)] ?? null
}

/** notDone | passed | failed, from the best attempt */
function statusOf(lvl, test) {
  const s = summaryOf(lvl, test)
  if (!s) return 'notDone'
  return isPassed(s.bestCorrect, s.bestTotal) ? 'passed' : 'failed'
}

const passedIn = (lvl) => lvl.tests.filter((test) => statusOf(lvl, test) === 'passed').length

const tests = computed(() => level.value.tests.map((test) => {
  const total = buildExam(config.value, test).total
  return { test, total, status: statusOf(level.value, test), summary: summaryOf(level.value, test) }
}))

// Every test has the same number of questions (30)
const questionCount = computed(() => tests.value[0]?.total ?? 30)

const statusClass = {
  notDone: 'bg-canvas text-ink-500',
  passed: 'bg-success/10 text-success',
  failed: 'bg-danger/10 text-danger',
}
</script>

<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <SkillHeader
      :label="tc.label"
      :title="text.title"
      :desc="text.desc"
    />

    <!-- Levels / score bands -->
    <div
      class="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      role="tablist"
      :aria-label="text.levelsLabel"
    >
      <button
        v-for="lvl in config.levels"
        :key="lvl.code"
        type="button"
        role="tab"
        :aria-selected="lvl.code === level.code"
        class="relative rounded-2xl border-2 px-3 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
        :class="lvl.code === level.code ? 'border-primary-600 bg-primary-50' : 'border-border bg-surface hover:border-primary-300'"
        @click="selectLevel(lvl.code)"
      >
        <AppIcon
          v-if="lvl.tests.length && passedIn(lvl) === lvl.tests.length"
          name="checkCircle"
          class="absolute right-2 top-2 h-4 w-4 text-success"
        />
        <span
          class="block font-bold"
          :class="lvl.code === level.code ? 'text-primary-600' : 'text-ink-900'"
        >{{ lvl.range }}</span>
        <span class="block truncate text-xs text-ink-500">{{ lvl.title }}</span>
      </button>
    </div>

    <!-- Selected level -->
    <section class="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="min-w-0">
          <h2 class="text-xl font-bold">
            {{ config.name }} {{ level.range }} · {{ level.title }}
          </h2>
          <p class="mt-1 text-sm text-ink-500">
            {{ level.desc }}
          </p>
        </div>
        <span
          v-if="level.tests.length"
          class="shrink-0 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600"
        >
          {{ tc.passedCount(passedIn(level), level.tests.length) }}
        </span>
      </div>
      <p class="mt-3 text-sm text-ink-500">
        {{ tc.passRule(PASS_PERCENT, passMark(questionCount), questionCount) }}
      </p>

      <div class="mt-5 grid gap-3 sm:grid-cols-2">
        <article
          v-for="item in tests"
          :key="item.test.id"
          class="flex flex-col gap-3 rounded-2xl border border-border p-4"
        >
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="font-semibold">
                {{ tc.testTitle(item.test.id) }}
              </h3>
              <p class="text-sm text-ink-500">
                {{ tc.testMeta(item.total, config.minutes) }}
              </p>
            </div>
            <span
              class="shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold"
              :class="statusClass[item.status]"
            >
              {{ tc.status[item.status] }}
            </span>
          </div>
          <p
            v-if="item.summary"
            class="text-sm text-ink-500"
          >
            {{ tc.best(item.summary.bestCorrect, item.summary.bestTotal, item.summary.attempts) }}
          </p>
          <BaseButton
            class="mt-auto self-start"
            :variant="item.summary ? 'outline' : 'primary'"
            size="sm"
            :to="{ name: routes.exam, params: { level: level.code.toLowerCase(), test: item.test.id } }"
          >
            {{ item.summary ? tc.retake : tc.start }}
          </BaseButton>
        </article>
      </div>

      <p class="mt-4 text-xs text-ink-500">
        {{ tc.testsAvailable(level.tests.length, MAX_TESTS) }}
      </p>
    </section>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import AlertBox from '@/components/ui/AlertBox.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import SkillHeader from '@/components/skills/SkillHeader.vue'
import ExamGroup from '@/components/certificate/ExamGroup.vue'
import { useSkillResults } from '@/composables/useSkillResults'
import { useSpeech } from '@/composables/useSpeech'
import {
  audioText, buildExam, certificateRoutes, certificates, examQuestions, exerciseKey, findLevel, findTest, isPassed,
  passMark, PASS_PERCENT,
} from '@/utils/certificate'
import t from '@/locales/vi'

// One certificate practice test (CLAUDE.md §5.10): answer freely, submit, see the score (pass ≥ 80%) and the
// explanations; the attempt is saved in SKILL_RESULT (skill CERT). Retaking is always allowed.
const props = defineProps({
  lang: { type: String, required: true },
  level: { type: String, required: true },
  test: { type: String, required: true },
})

const tc = t.certificate
const config = computed(() => certificates[props.lang])
const routes = computed(() => certificateRoutes[props.lang])
const lvl = computed(() => findLevel(config.value, props.level))
const testData = computed(() => findTest(lvl.value, props.test))
const exam = computed(() => (testData.value ? buildExam(config.value, testData.value) : null))
const questions = computed(() => (exam.value ? examQuestions(exam.value) : []))

const { saveError, save } = useSkillResults('CERT', props.lang)
const { supported, speaking, speak, stop } = useSpeech()

const answers = reactive({})
const submitted = ref(false)
const confirmOpen = ref(false)

const answeredCount = computed(() => questions.value.filter((q) => answers[q.n] !== undefined).length)
const unanswered = computed(() => questions.value.length - answeredCount.value)

function score(kind) {
  const list = kind ? questions.value.filter((q) => q.kind === kind) : questions.value
  return { correct: list.filter((q) => answers[q.n] === q.answer).length, total: list.length }
}
const result = computed(() => (submitted.value ? score() : null))
const passed = computed(() => result.value && isPassed(result.value.correct, result.value.total))

const nextTest = computed(() => {
  if (!lvl.value || !testData.value) return null
  const i = lvl.value.tests.indexOf(testData.value)
  return lvl.value.tests[i + 1] ?? null
})

function pick(n, option) {
  if (!submitted.value) answers[n] = option
}

// ---- Audio: one group plays at a time ----
const playing = ref(null) // "section-group" key
function play(key, audio) {
  if (playing.value === key && speaking.value) {
    stop()
    playing.value = null
    return
  }
  playing.value = key
  speak(audioText(audio))
}
watch(speaking, (on) => { if (!on) playing.value = null })

// ---- Submit / retake ----
function requestSubmit() {
  if (unanswered.value > 0) confirmOpen.value = true
  else submit()
}

function submit() {
  confirmOpen.value = false
  stop()
  submitted.value = true
  const { correct, total } = score()
  save({ level: lvl.value.code, exercise: exerciseKey(config.value, lvl.value.code, testData.value.id), correct, total })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function retake() {
  Object.keys(answers).forEach((k) => delete answers[k])
  submitted.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Another test (Next test link): start fresh
watch(() => [props.level, props.test], retake)

// ---- Leaving with an unsubmitted attempt ----
const dirty = computed(() => !submitted.value && answeredCount.value > 0)
onBeforeRouteLeave(() => (dirty.value ? window.confirm(tc.leaveConfirm) : true))
function onBeforeUnload(e) {
  if (dirty.value) e.preventDefault()
}
onMounted(() => window.addEventListener('beforeunload', onBeforeUnload))
onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', onBeforeUnload)
  stop()
})

const listRoute = computed(() => ({ name: routes.value.list, query: { level: props.level.toLowerCase() } }))
</script>

<template>
  <div class="mx-auto max-w-3xl space-y-6">
    <div
      v-if="!exam"
      class="rounded-2xl border border-border bg-surface shadow-sm"
    >
      <EmptyState
        :title="tc.notFoundTitle"
        :description="tc.notFoundDesc"
      >
        <BaseButton :to="{ name: routes.list }">
          {{ tc.backToList }}
        </BaseButton>
      </EmptyState>
    </div>

    <template v-else>
      <SkillHeader
        :label="`${config.name} · ${lvl.range}`"
        :title="`${tc.testTitle(testData.id)} · ${lvl.title}`"
        :desc="`${tc.testMeta(exam.total, config.minutes)}. ${tc.passRule(PASS_PERCENT, passMark(exam.total), exam.total)}`"
      />

      <AlertBox
        v-if="!supported"
        :message="tc.speechUnsupported"
      />

      <!-- Result -->
      <section
        v-if="result"
        class="rounded-3xl bg-gradient-to-br from-hero-start to-hero-end p-6 text-white shadow-xl shadow-primary-600/10"
        data-exam-result
      >
        <p class="text-sm text-white/80">
          {{ tc.resultTitle }}
        </p>
        <div class="mt-1 flex flex-wrap items-center gap-3">
          <p class="text-3xl font-bold">
            {{ tc.score(result.correct, result.total) }}
          </p>
          <span
            class="inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold"
            :class="passed ? 'bg-success text-white' : 'bg-danger text-white'"
          >
            <AppIcon
              :name="passed ? 'checkCircle' : 'xCircle'"
              class="h-4 w-4"
            />
            {{ passed ? tc.status.passed : tc.status.failed }}
          </span>
        </div>
        <p class="mt-2 text-sm text-white/80">
          {{ tc.partScore(tc.listening, score('listening').correct, score('listening').total) }}
          ·
          {{ tc.partScore(tc.reading, score('reading').correct, score('reading').total) }}
        </p>
        <p class="mt-3 text-sm">
          {{ passed ? tc.passedMsg : tc.failedMsg(passMark(result.total)) }}
        </p>
        <div class="mt-4 flex flex-wrap gap-2">
          <BaseButton
            variant="outline"
            size="sm"
            @click="retake"
          >
            {{ tc.retake }}
          </BaseButton>
          <BaseButton
            v-if="passed && nextTest"
            variant="outline"
            size="sm"
            :to="{ name: routes.exam, params: { level: props.level, test: nextTest.id } }"
          >
            {{ tc.nextTest }}
          </BaseButton>
          <BaseButton
            variant="ghost"
            size="sm"
            class="text-white hover:bg-white/10 hover:text-white"
            :to="listRoute"
          >
            {{ tc.backToList }}
          </BaseButton>
        </div>
      </section>
      <AlertBox
        v-if="saveError"
        :message="t.skills.result.saveFailed(saveError)"
      />

      <!-- Parts -->
      <section
        v-for="(section, si) in exam.sections"
        :key="section.key"
        class="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
      >
        <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">
          {{ tc.partLabel(si + 1, section.kind === 'listening' ? tc.listening : tc.reading) }}
        </p>
        <h2 class="mt-1 text-lg font-semibold">
          {{ section.title }}
        </h2>
        <p class="mt-1 text-sm text-ink-500">
          {{ section.instruction }}
        </p>
        <div class="mt-5 space-y-8">
          <ExamGroup
            v-for="(group, gi) in section.groups"
            :key="gi"
            :group="group"
            :answers="answers"
            :submitted="submitted"
            :playing="playing === `${si}-${gi}` && speaking"
            :speech-supported="supported"
            @pick="pick"
            @play="play(`${si}-${gi}`, group.audio)"
          />
        </div>
      </section>

      <!-- Progress + submit, kept in view above the mobile bottom navigation -->
      <div
        v-if="!submitted"
        class="sticky bottom-20 z-20 flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/95 px-4 py-3 shadow-xl backdrop-blur md:bottom-4"
      >
        <span class="text-sm font-medium text-ink-500">{{ tc.progress(answeredCount, exam.total) }}</span>
        <BaseButton @click="requestSubmit">
          {{ tc.submit }}
        </BaseButton>
      </div>
    </template>

    <BaseModal
      :open="confirmOpen"
      :title="tc.confirmTitle"
      @close="confirmOpen = false"
    >
      <p class="text-sm text-ink-500">
        {{ tc.confirmUnanswered(unanswered) }}
      </p>
      <div class="mt-5 flex justify-end gap-3">
        <BaseButton
          variant="ghost"
          @click="confirmOpen = false"
        >
          {{ tc.keepGoing }}
        </BaseButton>
        <BaseButton @click="submit">
          {{ tc.confirmSubmit }}
        </BaseButton>
      </div>
    </BaseModal>
  </div>
</template>

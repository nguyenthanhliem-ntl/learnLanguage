<script setup>
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import t from '@/locales/vi'

// One group of an exam: optional audio (read aloud, transcript after submitting) or passage, then its questions.
// Before submitting the picks can be changed; after submitting the correct option is green, a wrong pick red,
// with the explanation.
const props = defineProps({
  group: { type: Object, required: true }, // { audio?, passage?, questions: [{ n, q, options, answer, explain }] }
  answers: { type: Object, required: true }, // question number → option index
  submitted: { type: Boolean, default: false },
  playing: { type: Boolean, default: false },
  speechSupported: { type: Boolean, default: true },
})
const emit = defineEmits(['pick', 'play'])

const tc = t.certificate
const showTranscript = ref(false)
// Without speech synthesis the transcript replaces the audio
const transcriptVisible = computed(() => !props.speechSupported || (props.submitted && showTranscript.value))
const lines = computed(() => (Array.isArray(props.group.audio) ? props.group.audio : null))

function optionClass(q, i) {
  const picked = props.answers[q.n]
  if (!props.submitted) {
    return picked === i
      ? 'border-primary-600 bg-primary-50 text-primary-600'
      : 'border-border bg-surface hover:border-primary-300'
  }
  if (i === q.answer) return 'border-success bg-success/10 text-success'
  if (i === picked) return 'border-danger bg-danger/10 text-danger'
  return 'border-border bg-surface opacity-60'
}

const isCorrect = (q) => props.answers[q.n] === q.answer
</script>

<template>
  <div class="space-y-4">
    <!-- Audio -->
    <div
      v-if="group.audio"
      class="flex flex-wrap items-center gap-2"
    >
      <button
        v-if="speechSupported"
        type="button"
        class="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
        :class="playing ? 'bg-primary-600 text-white' : 'bg-primary-50 text-primary-600 hover:bg-primary-600 hover:text-white'"
        @click="emit('play')"
      >
        <AppIcon
          :name="playing ? 'stop' : 'speaker'"
          class="h-4 w-4"
        />
        {{ playing ? tc.stop : tc.play }}
      </button>
      <button
        v-if="submitted && speechSupported"
        type="button"
        class="rounded-full px-3 py-2 text-sm font-medium text-ink-500 transition hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
        @click="showTranscript = !showTranscript"
      >
        {{ showTranscript ? tc.hideTranscript : tc.showTranscript }}
      </button>
    </div>
    <div
      v-if="group.audio && transcriptVisible"
      class="rounded-xl bg-canvas px-4 py-3 text-sm"
    >
      <template v-if="lines">
        <p
          v-for="(line, i) in lines"
          :key="i"
        >
          <span class="font-semibold">{{ line[0] }}:</span> {{ line[1] }}
        </p>
      </template>
      <p v-else>
        {{ group.audio }}
      </p>
    </div>

    <!-- Passage -->
    <div
      v-if="group.passage"
      class="rounded-xl border border-border bg-canvas px-4 py-3"
    >
      <p
        v-if="group.passage.title"
        class="font-semibold"
      >
        {{ group.passage.title }}
      </p>
      <p class="mt-1 whitespace-pre-line text-sm leading-relaxed">
        {{ group.passage.text }}
      </p>
    </div>

    <!-- Questions -->
    <div
      v-for="(q, qi) in group.questions"
      :key="q.n"
      :data-question="q.n"
    >
      <p class="font-medium">
        <span class="text-ink-500">{{ q.n }}.</span>
        {{ q.q ?? (group.passage ? tc.blank(qi + 1) : '') }}
      </p>
      <div
        class="mt-2 grid gap-2"
        :class="q.options.length > 3 ? 'sm:grid-cols-2' : ''"
      >
        <button
          v-for="(opt, oi) in q.options"
          :key="oi"
          type="button"
          class="flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40 disabled:cursor-default sm:text-base"
          :class="optionClass(q, oi)"
          :disabled="submitted"
          :aria-pressed="answers[q.n] === oi"
          @click="emit('pick', q.n, oi)"
        >
          <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-canvas text-xs font-semibold text-ink-500">
            {{ 'ABCD'[oi] }}
          </span>
          <span class="min-w-0 break-words">{{ opt }}</span>
        </button>
      </div>
      <p
        v-if="submitted"
        class="mt-2 flex items-start gap-2 text-sm"
        :class="isCorrect(q) ? 'text-success' : 'text-danger'"
      >
        <AppIcon
          :name="isCorrect(q) ? 'checkCircle' : 'xCircle'"
          class="mt-0.5 h-4 w-4 shrink-0"
        />
        <span>
          <span class="font-semibold">
            {{ isCorrect(q) ? t.skills.correct : (answers[q.n] === undefined ? tc.unanswered : t.skills.wrong) }}
          </span>
          <span v-if="!isCorrect(q)"> {{ tc.correctAnswer('ABCD'[q.answer]) }}.</span>
          <span
            v-if="q.explain"
            class="text-ink-500"
          > {{ q.explain }}</span>
        </span>
      </p>
    </div>
  </div>
</template>

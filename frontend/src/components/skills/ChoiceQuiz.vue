<script setup>
import { computed, reactive, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import t from '@/locales/vi'

// Multiple-choice questions (reading / listening comprehension). Only the first pick of each question counts;
// after picking, the correct option is green, a wrong pick is red, and the explanation (if any) is shown.
// Emits "complete" { correct, total } when the last question is answered.
const props = defineProps({
  questions: { type: Array, required: true }, // [{ q, options, answer, explain? }]
})

const picked = reactive([])
function reset() {
  picked.splice(0, picked.length, ...props.questions.map(() => null))
}
reset()
watch(() => props.questions, reset)

const answered = computed(() => picked.filter((p) => p !== null).length)
const correct = computed(() => picked.filter((p, i) => p === props.questions[i]?.answer).length)

// Every question answered (again after reset): the score of this attempt, saved by the page
const emit = defineEmits(['complete'])
watch(answered, (n, old) => {
  if (n > old && n === props.questions.length) emit('complete', { correct: correct.value, total: n })
})

function optionClass(qi, oi) {
  const p = picked[qi]
  if (p === null) return 'border-border bg-surface hover:border-primary-300 hover:bg-primary-50/50'
  if (oi === props.questions[qi].answer) return 'border-success bg-success/10 text-success'
  if (oi === p) return 'border-danger bg-danger/10 text-danger'
  return 'border-border bg-surface opacity-60'
}

defineExpose({ answered, correct, reset })
</script>

<template>
  <ol class="space-y-5">
    <li
      v-for="(item, qi) in questions"
      :key="qi"
    >
      <p class="font-medium">
        <span class="text-ink-500">{{ qi + 1 }}.</span> {{ item.q }}
      </p>
      <div class="mt-2 grid gap-2 sm:grid-cols-2">
        <button
          v-for="(opt, oi) in item.options"
          :key="oi"
          type="button"
          class="flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40 disabled:cursor-default sm:text-base"
          :class="optionClass(qi, oi)"
          :disabled="picked[qi] !== null"
          @click="picked[qi] = oi"
        >
          <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-canvas text-xs font-semibold text-ink-500">
            {{ 'ABCD'[oi] }}
          </span>
          <span class="min-w-0 break-words">{{ opt }}</span>
        </button>
      </div>
      <p
        v-if="picked[qi] !== null"
        class="mt-2 flex items-start gap-2 text-sm"
        :class="picked[qi] === item.answer ? 'text-success' : 'text-danger'"
      >
        <AppIcon
          :name="picked[qi] === item.answer ? 'checkCircle' : 'xCircle'"
          class="mt-0.5 h-4 w-4 shrink-0"
        />
        <span>
          <span class="font-semibold">{{ picked[qi] === item.answer ? t.skills.correct : t.skills.wrong }}</span>
          <span
            v-if="item.explain"
            class="text-ink-500"
          > {{ item.explain }}</span>
        </span>
      </p>
    </li>
  </ol>
</template>

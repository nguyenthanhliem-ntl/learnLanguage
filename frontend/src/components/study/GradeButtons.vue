<script setup>
import { useKeyboardShortcuts } from '@/composables/useKeyboardShortcuts'
import t from '@/locales/vi'

// Self-rating after a correct review answer: Hard / Good / Easy (a wrong answer is always "Forgot").
// Shown while ReviewSession waits; without a choice it counts as Good after `delay` ms (bar below "Good").
// Keys 1–3 pick a grade (Enter = Good is handled by ReviewSession).
defineProps({
  delay: { type: Number, required: true },
})
const emit = defineEmits(['rate'])

const grades = [
  { grade: 'HARD', key: '1', label: t.review.grades.HARD, cls: 'border-border text-ink-900 hover:border-ink-400' },
  { grade: 'GOOD', key: '2', label: t.review.grades.GOOD, cls: 'border-primary-600 bg-primary-50 text-primary-600' },
  { grade: 'EASY', key: '3', label: t.review.grades.EASY, cls: 'border-success/60 text-success hover:bg-success/10' },
]

useKeyboardShortcuts(Object.fromEntries(grades.map((g) => [g.key, () => emit('rate', g.grade)])))
</script>

<template>
  <div
    class="rounded-2xl border border-border bg-surface p-3 sm:p-4"
    role="group"
    :aria-label="t.review.gradeLabel"
  >
    <p class="text-center text-sm text-ink-500">
      {{ t.review.gradeLabel }}
    </p>
    <div class="mt-2 grid grid-cols-3 gap-2">
      <button
        v-for="g in grades"
        :key="g.grade"
        type="button"
        class="relative overflow-hidden rounded-full border-2 px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40 sm:text-base"
        :class="g.cls"
        :title="t.review.gradeHints[g.grade]"
        @click="emit('rate', g.grade)"
      >
        <span class="mr-1 text-xs font-normal opacity-60">{{ g.key }}</span>{{ g.label }}
        <!-- Countdown to the default grade -->
        <span
          v-if="g.grade === 'GOOD'"
          class="grade-countdown absolute inset-x-0 bottom-0 h-1 origin-left bg-primary-600/50 motion-reduce:hidden"
          :style="{ animationDuration: `${delay}ms` }"
          aria-hidden="true"
        />
      </button>
    </div>
  </div>
</template>

<style scoped>
.grade-countdown {
  animation-name: grade-countdown;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

@keyframes grade-countdown {
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
}
</style>

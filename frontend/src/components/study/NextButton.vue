<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import t from '@/locales/vi'

// Buttons pinned to the right of the question's button row:
// - "Already known" (only before answering): counted as correct, the word is not asked again today.
// - "Continue →": not answered yet = skip this question; answered = go to the next question.
defineProps({
  answered: { type: Boolean, default: false },
  allowKnown: { type: Boolean, default: true }, // false on pages that save nothing ("Learned today")
})
defineEmits(['next', 'known'])
</script>

<template>
  <span class="ml-auto inline-flex shrink-0 items-center gap-2">
    <button
      v-if="!answered && allowKnown"
      type="button"
      class="inline-flex items-center gap-1 rounded-full border border-success/60 px-3 py-1.5 text-sm font-medium text-success transition hover:bg-success/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
      :title="t.review.knownHint"
      @click="$emit('known')"
    >
      <AppIcon
        name="check"
        class="h-4 w-4"
      />
      {{ t.review.known }}
    </button>
    <button
      type="button"
      class="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm font-medium transition hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
      :class="answered ? 'border-primary-600/60 text-primary-600 hover:text-primary-700' : 'border-border text-ink-500 hover:border-ink-400 hover:text-ink-900'"
      :title="answered ? undefined : t.review.skipHint"
      @click="$emit('next')"
    >
      {{ t.review.next }}
      <AppIcon
        name="arrowRight"
        class="h-4 w-4"
      />
    </button>
  </span>
</template>

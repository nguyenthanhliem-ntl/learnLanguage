<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import t from '@/locales/vi'

// Saved result of an exercise set: "Not done yet" or "Done · best 7/8", plus "Redo the whole set" once finished.
defineProps({
  summary: { type: Object, default: null }, // { attempts, bestCorrect, bestTotal } from useSkillResults
  showRetry: { type: Boolean, default: false },
})
defineEmits(['retry'])
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <span
      class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold"
      :class="summary ? 'bg-success/10 text-success' : 'bg-canvas text-ink-500'"
    >
      <AppIcon
        v-if="summary"
        name="checkCircle"
        class="h-3.5 w-3.5"
      />
      {{ summary ? t.skills.result.done(summary.attempts, summary.bestCorrect, summary.bestTotal) : t.skills.result.notDone }}
    </span>
    <button
      v-if="showRetry"
      type="button"
      class="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs font-medium text-ink-900 transition hover:border-primary-600/50 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
      @click="$emit('retry')"
    >
      <AppIcon
        name="refresh"
        class="h-3.5 w-3.5"
      />
      {{ t.skills.result.retryAll }}
    </button>
  </div>
</template>

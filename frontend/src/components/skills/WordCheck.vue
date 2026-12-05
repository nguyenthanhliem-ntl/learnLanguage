<script setup>
import t from '@/locales/vi'

// Result of a word-by-word check (utils/wordDiff compareWords): the target sentence with found words in green,
// missing / wrong words in red, and the score.
defineProps({
  result: { type: Object, required: true }, // { words: [{ text, ok }], score }
})
</script>

<template>
  <div class="rounded-2xl border border-border bg-canvas p-3 sm:p-4">
    <div class="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-lg">
      <span
        v-for="(w, i) in result.words"
        :key="i"
        class="rounded px-1 font-medium"
        :class="w.ok ? 'text-success' : 'bg-danger/10 text-danger underline decoration-dotted underline-offset-4'"
      >{{ w.text }}</span>
    </div>
    <p class="mt-2 text-sm">
      <span
        class="font-semibold"
        :class="result.score === 100 ? 'text-success' : result.score >= 70 ? 'text-primary-600' : 'text-danger'"
      >{{ t.skills.score(result.score) }}</span>
      <span
        v-if="result.score < 100"
        class="text-ink-500"
      > · {{ t.skills.missingWords }}</span>
    </p>
  </div>
</template>

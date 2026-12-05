<script setup>
import t from '@/locales/vi'

// Level tabs (A1 · A2 · B1 · B2) of a skill page; v-model is the selected level code.
defineProps({
  levels: { type: Array, required: true }, // level codes
})
const model = defineModel({ type: String, required: true })
</script>

<template>
  <div
    class="flex gap-2 overflow-x-auto pb-1"
    role="tablist"
    :aria-label="t.skills.levelsLabel"
  >
    <button
      v-for="code in levels"
      :key="code"
      type="button"
      role="tab"
      class="flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
      :class="model === code ? 'border-primary-600 bg-primary-50 text-primary-600' : 'border-border bg-surface text-ink-500 hover:text-ink-900'"
      :aria-selected="model === code"
      @click="model = code"
    >
      <span class="font-bold">{{ code }}</span>
      <span class="hidden sm:inline">{{ t.skills.levelNames[code] }}</span>
    </button>
  </div>
</template>

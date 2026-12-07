<script setup>
import { computed, ref } from 'vue'
import { readingLevels } from '@/data/english/skills/reading'
import { useSkillResults } from '@/composables/useSkillResults'
import AppIcon from '@/components/ui/AppIcon.vue'
import LevelTabs from '@/components/skills/LevelTabs.vue'
import SkillHeader from '@/components/skills/SkillHeader.vue'
import t from '@/locales/vi'

// Reading (CLAUDE.md §5.9): passages by level; each opens on its own page (readingPassage).
const tr = t.skills.reading
const codes = readingLevels.map((l) => l.code)
const level = ref(codes[0])
const passages = computed(() => readingLevels.find((l) => l.code === level.value).passages)
const wordCount = (p) => p.paragraphs.reduce((n, para) => n + para.en.split(/\s+/).length, 0)

// Passages already done are marked with their best score
const { byExercise } = useSkillResults('READING')
const doneCount = computed(() => passages.value.filter((p) => byExercise[p.slug]).length)
</script>

<template>
  <div class="space-y-6">
    <SkillHeader
      :label="tr.label"
      :title="tr.title"
      :desc="tr.desc"
    />
    <LevelTabs
      v-model="level"
      :levels="codes"
    />
    <p class="text-sm text-ink-500">
      {{ t.skills.progress(doneCount, passages.length) }}
    </p>
    <div class="grid gap-4 md:grid-cols-2">
      <RouterLink
        v-for="p in passages"
        :key="p.slug"
        :to="{ name: 'readingPassage', params: { slug: p.slug } }"
        class="group rounded-2xl border border-border bg-surface p-5 shadow-sm transition hover:border-primary-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <span class="inline-flex rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-600">{{ level }}</span>
            <span
              v-if="byExercise[p.slug]"
              class="ml-1.5 inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-semibold text-success"
            >
              <AppIcon
                name="checkCircle"
                class="h-3.5 w-3.5"
              />
              {{ t.skills.result.doneShort(byExercise[p.slug].bestCorrect, byExercise[p.slug].bestTotal) }}
            </span>
            <h2 class="mt-2 text-lg font-bold group-hover:text-primary-600">
              {{ p.title }}
            </h2>
            <p class="text-sm text-ink-500">
              {{ p.titleVi }}
            </p>
          </div>
          <AppIcon
            name="newspaper"
            class="h-8 w-8 shrink-0 text-primary-600"
          />
        </div>
        <p class="mt-3 line-clamp-2 text-sm text-ink-500">
          {{ p.paragraphs[0].en }}
        </p>
        <p class="mt-3 text-xs font-medium text-ink-500">
          ~{{ wordCount(p) }} words · {{ tr.paragraphs(p.paragraphs.length) }} · {{ tr.questionCount(p.questions.length) }}
        </p>
      </RouterLink>
    </div>
  </div>
</template>

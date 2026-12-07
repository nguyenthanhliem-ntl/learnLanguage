<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { sectionMenus } from '@/router/sectionMenus'
import AppIcon from '@/components/ui/AppIcon.vue'
import t from '@/locales/vi'

// Pages of a language section as cards (same look as the language cards on the Dashboard).
// Shown on the language home page instead of a sub-menu under the header.
const props = defineProps({
  section: { type: String, required: true },
})

const items = computed(() => sectionMenus[props.section] ?? [])
</script>

<template>
  <section>
    <h2 class="text-lg font-semibold sm:text-xl">
      {{ t.sections.title }}
    </h2>
    <ul class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li
        v-for="item in items"
        :key="item.name"
      >
        <RouterLink
          :to="{ name: item.name }"
          class="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm transition hover:border-primary-600/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
        >
          <span class="flex items-center gap-3">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
              <AppIcon
                :name="item.icon"
                class="h-5 w-5"
              />
            </span>
            <span class="text-lg font-bold text-ink-900">{{ item.label }}</span>
          </span>
          <span class="mt-3 flex-1 text-sm text-ink-500">{{ item.desc }}</span>
          <span class="mt-4 inline-flex items-center gap-1 self-start rounded-full border border-border px-3.5 py-1.5 text-sm font-medium text-ink-900 transition group-hover:border-primary-600/50 group-hover:text-primary-600">
            {{ t.sections.open }} {{ item.label }}
            <AppIcon
              name="arrowRight"
              class="h-4 w-4"
            />
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

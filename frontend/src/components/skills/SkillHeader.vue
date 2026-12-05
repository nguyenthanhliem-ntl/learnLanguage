<script setup>
// Page header of a skill page: pill label, title and description.
defineProps({
  label: { type: String, required: true },
  title: { type: String, required: true },
  desc: { type: String, default: '' },
})
</script>

<template>
  <header>
    <span class="inline-flex rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600">
      {{ label }}
    </span>
    <h1 class="mt-3 text-2xl font-bold sm:text-3xl">
      {{ title }}
    </h1>
    <p
      v-if="desc"
      class="mt-2 max-w-2xl text-ink-500"
    >
      {{ desc }}
    </p>
  </header>
</template>

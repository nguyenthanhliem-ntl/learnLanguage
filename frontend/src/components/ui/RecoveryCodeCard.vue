<script setup>
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'
import BaseButton from './BaseButton.vue'
import t from '@/locales/vi'

// A recovery code shown once: copy / download buttons and an "I saved it" checkbox (v-model:confirmed)
const props = defineProps({
  code: { type: String, required: true },
  username: { type: String, default: '' },
})
const confirmed = defineModel('confirmed', { type: Boolean, default: false })

const copied = ref(false)
const codeEl = ref(null)
let copiedTimer = null

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
  } catch {
    // Clipboard API blocked (http, old browser): select the code so the user can copy it by hand
    const range = document.createRange()
    range.selectNodeContents(codeEl.value)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    return
  }
  copied.value = true
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => { copied.value = false }, 2000)
}

function download() {
  const date = new Date().toLocaleString('vi-VN')
  const blob = new Blob([t.recovery.fileText(props.username, props.code, date)], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = t.recovery.fileName(props.username || 'tai-khoan')
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <div class="rounded-2xl border-2 border-primary-600/30 bg-primary-50 p-4 sm:p-5">
    <p class="font-semibold text-ink-900">
      {{ t.recovery.title }}
    </p>
    <p class="mt-1 text-sm text-ink-500">
      {{ t.recovery.intro }}
    </p>

    <p
      ref="codeEl"
      class="mt-4 select-all whitespace-nowrap rounded-xl border border-border bg-surface px-3 py-3 text-center font-mono text-base font-bold tracking-wider text-ink-900 min-[400px]:text-lg sm:text-2xl"
      data-recovery-code
    >
      {{ code }}
    </p>

    <div class="mt-3 flex flex-wrap justify-center gap-2">
      <BaseButton
        variant="outline"
        size="sm"
        @click="copy"
      >
        <AppIcon
          :name="copied ? 'check' : 'document'"
          class="h-4 w-4"
        />
        {{ copied ? t.recovery.copied : t.recovery.copy }}
      </BaseButton>
      <BaseButton
        variant="outline"
        size="sm"
        @click="download"
      >
        <AppIcon
          name="download"
          class="h-4 w-4"
        />
        {{ t.recovery.download }}
      </BaseButton>
    </div>

    <p class="mt-3 text-xs text-ink-500">
      {{ t.recovery.oneUse }}
    </p>

    <label class="mt-4 flex cursor-pointer items-start gap-3 text-sm font-medium">
      <input
        v-model="confirmed"
        type="checkbox"
        class="mt-0.5 h-4 w-4 shrink-0 rounded border-border text-primary-600 focus:ring-2 focus:ring-primary-600/40"
      >
      {{ t.recovery.confirm }}
    </label>
  </div>
</template>

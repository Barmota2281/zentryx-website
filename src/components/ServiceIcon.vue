<script setup>
defineProps({ id: { type: String, required: true } })
</script>

<template>
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
    <template v-if="id === 'web'"><rect x="2" y="4" width="22" height="18" rx="3" /><path d="M2 9h22M9 9v13" /></template>
    <template v-else-if="id === 'soft'"><rect x="2" y="3" width="22" height="15" rx="2" /><path d="M8 23h10M13 18v5M6 8h8M6 12h12" /></template>
    <template v-else-if="id === '3d'"><path d="M13 2l10 6v10l-10 6-10-6V8z" /><path d="M3 8l10 6 10-6M13 14v10" /></template>
    <template v-else><rect x="4" y="8" width="18" height="14" rx="4" /><path d="M13 3v5M9 14h.01M17 14h.01M10 18h6" /></template>
  </svg>
</template>

<script setup>
// awake — иконка «просыпается» (короткая анимация); включается, когда на строку услуги наводят курсор.
defineProps({ id: { type: String, required: true }, awake: Boolean })
</script>

<template>
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :class="{ 'is-awake': awake }" aria-hidden="true">
    <template v-if="id === 'web'">
      <rect x="2" y="4" width="22" height="18" rx="3" />
      <path class="ic-draw" pathLength="1" d="M2 9h22" />
      <path class="ic-draw" style="--d: 0.15s" pathLength="1" d="M9 9v13" />
    </template>
    <template v-else-if="id === 'soft'">
      <rect x="2" y="3" width="22" height="15" rx="2" />
      <path d="M8 23h10M13 18v5" />
      <path class="ic-draw" pathLength="1" d="M6 8h8" />
      <path class="ic-draw" style="--d: 0.3s" pathLength="1" d="M6 12h12" />
    </template>
    <g v-else-if="id === '3d'" class="ic-spin"><path d="M13 2l10 6v10l-10 6-10-6V8z" /><path d="M3 8l10 6 10-6M13 14v10" /></g>
    <template v-else>
      <rect x="4" y="8" width="18" height="14" rx="4" />
      <path class="ic-ant" d="M13 3v5" />
      <path class="ic-eye" d="M9 13v2" /><path class="ic-eye" d="M17 13v2" />
      <path class="ic-mouth" d="M10 18h6" />
    </template>
  </svg>
</template>

<style scoped>
.ic-draw { stroke-dasharray: 1; }
.ic-eye, .ic-spin, .ic-mouth { transform-box: fill-box; transform-origin: center; }
.ic-ant { transform-origin: 13px 8px; }

.is-awake .ic-draw { animation: ic-draw 0.5s ease both; animation-delay: var(--d, 0s); }
.is-awake .ic-spin { animation: ic-spin 0.9s cubic-bezier(0.6, 0, 0.2, 1); }
.is-awake .ic-eye { animation: ic-blink 0.9s ease 0.1s; }
.is-awake .ic-ant { animation: ic-wag 0.8s ease; }
.is-awake .ic-mouth { animation: ic-smile 0.8s ease; }

@keyframes ic-draw { from { stroke-dashoffset: 1; } }
@keyframes ic-spin { to { transform: rotate(360deg); } }
@keyframes ic-blink { 25%, 65% { transform: scaleY(0.1); } }
@keyframes ic-wag { 30% { transform: rotate(-16deg); } 65% { transform: rotate(10deg); } }
@keyframes ic-smile { 40% { transform: scaleX(1.5); } }
</style>

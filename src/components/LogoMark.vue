<script setup>
defineProps({
  size: { type: Number, default: 30 },
  bg: { type: String, default: '#fff' },
  fg: { type: String, default: '#4B1FA0' },
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="8" :fill="bg" />
    <path d="M9 9h14v4L14 20h9v3H9v-4l9-7H9z" :fill="fg" />
  </svg>
</template>

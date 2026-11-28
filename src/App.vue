<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
  <div class="zentryx-app">
    <div class="ambient-glow ambient-glow--top" aria-hidden="true"></div>
    <div class="ambient-glow ambient-glow--bottom" aria-hidden="true"></div>

    <RouterView />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router';
import SiteFooter from './components/SiteFooter.vue';
import SiteHeader from './components/SiteHeader.vue';
</script>

<template>
  <div class="zentryx-app">
    <div class="ambient-glow ambient-glow--top" aria-hidden="true"></div>
    <div class="ambient-glow ambient-glow--bottom" aria-hidden="true"></div>

    <SiteHeader />
    <RouterView />
    <SiteFooter />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import IntroPreloader from './components/IntroPreloader.vue'
import SiteHeader from './components/SiteHeader.vue'
import NavDrawer from './components/NavDrawer.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useLocale } from './i18n'

const { t } = useLocale()
const menuOpen = ref(false)
const headerHidden = ref(false)
</script>

<template>
  <IntroPreloader />
  <a class="skip btn btn-am" href="#main">{{ t.skip }}</a>
  <SiteHeader
    @open-menu="menuOpen = true"
    @hidden-change="headerHidden = $event"
  />
  <NavDrawer v-model:open="menuOpen" :show-trigger="headerHidden" />
  <RouterView />
  <SiteFooter />
</template>

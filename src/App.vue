<script setup>
import IntroPreloader from './components/IntroPreloader.vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useLocale } from './i18n'

const { t } = useLocale()
</script>

<template>
  <IntroPreloader />
  <a class="skip btn btn-am" href="#main">{{ t.skip }}</a>
  <SiteHeader />
  <RouterView />
  <SiteFooter />
</template>

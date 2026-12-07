<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import IntroPreloader from './components/IntroPreloader.vue'
import SiteHeader from './components/SiteHeader.vue'
import NavDrawer from './components/NavDrawer.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useLocale } from './i18n'

const { t } = useLocale()
const route = useRoute()
const menuOpen = ref(false)
const headerHidden = ref(false)

let lenis = null
let rafId = null

function scrollToHash(hash) {
  if (!lenis || !hash) return
  const target = document.querySelector(hash)
  if (!target) return
  const header = document.querySelector('.top')
  const offset = -((header?.offsetHeight ?? 72) + 12)
  lenis.scrollTo(target, { offset })
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
  })

  const raf = (time) => {
    lenis.raf(time)
    rafId = window.requestAnimationFrame(raf)
  }
  rafId = window.requestAnimationFrame(raf)
})

watch(menuOpen, (isOpen) => {
  if (!lenis) return
  if (isOpen) lenis.stop()
  else lenis.start()
})

watch(
  () => route.fullPath,
  async (newPath, oldPath) => {
    if (!lenis) return
    await nextTick()
    if (route.hash) {
      scrollToHash(route.hash)
    } else if (newPath.split('#')[0] !== oldPath?.split('#')[0]) {
      lenis.scrollTo(0, { immediate: true })
    }
  },
)

onBeforeUnmount(() => {
  if (rafId !== null) window.cancelAnimationFrame(rafId)
  lenis?.destroy()
  lenis = null
})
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

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import IntroPreloader from './components/IntroPreloader.vue'
import SiteHeader from './components/SiteHeader.vue'
import NavDrawer from './components/NavDrawer.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useLocale } from './i18n'
import LangCurtain from './components/LangCurtain.vue'

const { t } = useLocale()
const route = useRoute()
const router = useRouter()
const menuOpen = ref(false)
const headerHidden = ref(false)

let lenis = null
let rafId = null

function clearHash() {
  if (route.hash) {
    router.replace({ path: route.path, query: route.query, hash: '' })
  } else if (window.location.hash) {
    window.history.replaceState(
      window.history.state,
      '',
      window.location.pathname + window.location.search,
    )
  }
}

function scrollToHash(hash) {
  if (!hash) return
  const target = document.querySelector(hash)
  if (!target) return
  const header = document.querySelector('.top')
  const offset = -((header?.offsetHeight ?? 72) + 12)
  if (lenis) {
    lenis.scrollTo(target, { offset })
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: 'auto' })
  }
  clearHash()
}

function onHashChange() {
  if (window.location.hash) {
    scrollToHash(window.location.hash)
  }
}

onMounted(() => {
  window.addEventListener('hashchange', onHashChange)

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    })

    const raf = (time) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)
  }

  if (route.hash) {
    nextTick(() => scrollToHash(route.hash))
  }
})

watch(menuOpen, (isOpen) => {
  if (!lenis) return
  if (isOpen) lenis.stop()
  else lenis.start()
})

watch(
  () => route.fullPath,
  async (newPath, oldPath) => {
    await nextTick()
    const clean = (p) => p?.split('#')[0].split('?')[0]
    const prev = clean(oldPath)
    const next = clean(newPath)
    const isLocaleOnlyChange = (prev === '/' || prev === '/kz') && (next === '/' || next === '/kz')
    if (route.hash) {
      scrollToHash(route.hash)
    } else if (lenis && next !== prev && !isLocaleOnlyChange) {
      lenis.scrollTo(0, { immediate: true })
    }
  },
)

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', onHashChange)
  if (rafId !== null) window.cancelAnimationFrame(rafId)
  lenis?.destroy()
  lenis = null
})
</script>

<template>
  <IntroPreloader />
  <a class="skip btn btn-am" href="#projects">{{ t.skip }}</a>
  <SiteHeader
    @open-menu="menuOpen = true"
    @hidden-change="headerHidden = $event"
  />
  <NavDrawer v-model:open="menuOpen" :show-trigger="headerHidden" />
  <RouterView />
  <SiteFooter />
  <LangCurtain />
</template>

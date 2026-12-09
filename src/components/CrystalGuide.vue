<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { crystal } from '../composables/useCrystal'

// Грани кристалла из первого экрана. s — на каком шаге заявки грань «зажигается».
const FACETS = [
  { p: '60,0 18,38 60,48', c: '#C4B1FF', s: 1 },
  { p: '60,0 102,38 60,48', c: '#9B7BFF', s: 1 },
  { p: '18,38 60,48 34,96', c: '#7C53F2', s: 2 },
  { p: '102,38 60,48 86,96', c: '#5A2FD0', s: 2 },
  { p: '60,48 34,96 60,130 86,96', c: '#3D1A9E', s: 3 },
  { p: '18,38 34,96 60,130', c: '#6A3FE6', s: 3 },
  { p: '102,38 86,96 60,130', c: '#2E1478', s: 3 },
  { p: '60,0 74,30 60,48 46,30', c: '#FFC23D', s: 4 },
]
const SECTIONS = ['contact', 'services', 'projects']
const HUES = { projects: 100, services: -70, contact: 150 } // оттенок кристалла в каждой секции

const active = ref(null)
const spin = ref(0)
const level = computed(() => (active.value === 'contact' ? crystal.build : 4))

let observer = null
let frame = null

function onScroll() {
  if (frame !== null) return
  frame = window.requestAnimationFrame(() => {
    frame = null
    spin.value = window.scrollY * 0.18
  })
}

onMounted(() => {
  const seen = new Map()
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => seen.set(e.target.id, e.isIntersecting))
      active.value = SECTIONS.find((id) => seen.get(id)) ?? null
    },
    { rootMargin: '-45% 0px -45% 0px' },
  )
  SECTIONS.forEach((id) => {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  })
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', onScroll, { passive: true })
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', onScroll)
  if (frame !== null) window.cancelAnimationFrame(frame)
})
</script>

<template>
  <div
    class="guide"
    :class="{ 'guide--on': active, 'guide--done': active === 'contact' && level >= 4 }"
    :style="{ '--hue': `${HUES[active] ?? 0}deg`, '--spin': `${spin}deg` }"
    aria-hidden="true"
  >
    <div class="guide__bob">
      <svg class="guide__gem" viewBox="0 0 120 130">
        <polygon
          v-for="f in FACETS"
          :key="f.p"
          class="guide__facet"
          :class="{ 'guide__facet--off': f.s > level }"
          :points="f.p"
          :fill="f.c"
        />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.guide {
  position: fixed; left: clamp(12px, 2vw, 28px); bottom: clamp(12px, 3vh, 28px); z-index: 5;
  width: clamp(40px, 5vw, 64px); pointer-events: none;
  opacity: 0; transform: translateY(16px); transition: opacity 0.4s ease, transform 0.4s ease;
}
.guide--on { opacity: 1; transform: none; }
.guide__bob { perspective: 400px; animation: guide-bob 6s ease-in-out infinite; }
.guide__gem {
  display: block; width: 100%; height: auto; transform: rotateY(var(--spin));
  filter: hue-rotate(var(--hue)) drop-shadow(0 8px 12px rgb(10 4 30 / 0.35));
  transition: filter 0.8s ease;
}
.guide--done .guide__gem { filter: hue-rotate(var(--hue)) drop-shadow(0 0 14px rgb(255 194 61 / 0.9)); }
.guide__facet { transition: opacity 0.5s ease; }
.guide__facet--off { opacity: 0.12; }
@keyframes guide-bob { 50% { transform: translateY(-6px); } }
</style>

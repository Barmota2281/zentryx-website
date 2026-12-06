<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import HeroSection from '../components/HeroSection.vue'
import ServicesSection from '../components/ServicesSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import ReviewsSection from '../components/ReviewsSection.vue'
import ContactSection from '../components/ContactSection.vue'

const mainRef = ref(null)
const curveScale = ref(1)
let rafId = null

function updateCurve() {
  rafId = null
  const el = mainRef.value
  if (!el) return
  const vh = window.innerHeight
  const bottom = el.getBoundingClientRect().bottom
  const progress = Math.min(1, Math.max(0, (vh - bottom) / vh))
  curveScale.value = 1 - progress
}

function onScroll() {
  if (rafId === null) rafId = window.requestAnimationFrame(updateCurve)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    curveScale.value = 0
    return
  }
  updateCurve()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (rafId !== null) window.cancelAnimationFrame(rafId)
})
</script>

<template>
  <main id="main" ref="mainRef" class="page-main" tabindex="-1">
    <HeroSection />
    <ServicesSection />
    <ProjectsSection />
    <ReviewsSection />
    <ContactSection />

    <div
        class="main-curve"
        :style="{ transform: `scaleY(${curveScale})` }"
        aria-hidden="true"
    >
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0,0 L1440,0 Q720,120 0,0 Z" />
      </svg>
    </div>
  </main>
</template>

<style scoped>
.page-main {
  position: relative;
  z-index: 2;
  background: var(--bg);
}

.main-curve {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: clamp(64px, 10vw, 120px);
  transform-origin: top center;
  pointer-events: none;
  will-change: transform;
}

.main-curve svg {
  display: block;
  width: 100%;
  height: 100%;
  fill: var(--bg);
}

@media (max-width: 860px) {
  .main-curve {
    display: none;
  }
}
</style>
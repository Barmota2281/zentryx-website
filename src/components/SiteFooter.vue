<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useLocale } from '../i18n'

const { t } = useLocale()
const footerRef = ref(null)
const progress = ref(1)

let rafId = null

function updateParallax() {
  rafId = null
  const footer = footerRef.value
  const mainEl = footer?.previousElementSibling
  if (!footer || !mainEl) return

  const vh = window.innerHeight
  const bottom = mainEl.getBoundingClientRect().bottom
  progress.value = Math.min(1, Math.max(0, (vh - bottom) / vh))
}

function onScroll() {
  if (rafId === null) {
    rafId = window.requestAnimationFrame(updateParallax)
  }
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    progress.value = 1
    return
  }
  updateParallax()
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
  <footer ref="footerRef" class="footer">
    <div
        class="footer__inner wrap"
        :style="{
        transform: `translate3d(0, ${(1 - progress) * -64}px, 0)`,
        opacity: 0.35 + progress * 0.65,
      }"
    >
      <div class="footer__top">
        <h2 class="footer__title">
          <span class="footer__badge" aria-hidden="true">Z</span>
          <span>Давайте<br />работать вместе</span>
        </h2>
      </div>

      <div class="footer__divider">
        <a class="footer__circle" href="#contact">
          Обсудить<br />проект
        </a>
      </div>

      <div class="footer__pills">
        <a class="pill" href="mailto:hello@zentryx.kz">hello@zentryx.kz</a>
        <a class="pill" href="https://t.me/zentryx" target="_blank" rel="noopener">
          Telegram
        </a>
      </div>

      <div class="footer__bottom">
        <div class="footer__meta">
          <span class="meta-label">Локация</span>
          <span>Алматы, Казахстан · © {{ new Date().getFullYear() }} Zentryx</span>
        </div>
        <div class="footer__socials">
          <span class="meta-label">Ссылки</span>
          <div class="social-links">
            <a href="https://github.com/Barmota2281" target="_blank" rel="noopener">GitHub</a>
            <a href="https://t.me/zentryx" target="_blank" rel="noopener">Telegram</a>
            <a href="#projects">{{ t?.hero?.primary ?? 'Работы' }}</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: sticky;
  bottom: 0;
  z-index: 1;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: #141122;
  color: #fff;
  padding: clamp(64px, 10vw, 120px) 0 32px;
  overflow: hidden;
}

.footer__inner {
  will-change: transform, opacity;
}

.footer__title {
  display: flex;
  align-items: flex-start;
  gap: clamp(16px, 2.5vw, 28px);
  margin: 0;
  font-family: var(--display);
  font-size: clamp(36px, 6.5vw, 84px);
  font-weight: 500;
  line-height: 1.02;
  letter-spacing: -0.02em;
}

.footer__badge {
  display: grid;
  place-items: center;
  width: clamp(48px, 6vw, 76px);
  height: clamp(48px, 6vw, 76px);
  border-radius: 50%;
  background: var(--vi);
  color: var(--am);
  font-size: clamp(22px, 3vw, 36px);
  flex: none;
  margin-top: 0.08em;
}

.footer__divider {
  position: relative;
  height: 1px;
  background: rgb(255 255 255 / 0.18);
  margin: clamp(56px, 8vw, 96px) 0 clamp(40px, 6vw, 64px);
}

.footer__circle {
  position: absolute;
  right: clamp(24px, 8vw, 120px);
  top: 50%;
  transform: translateY(-50%);
  width: clamp(132px, 14vw, 176px);
  height: clamp(132px, 14vw, 176px);
  border-radius: 50%;
  background: var(--vi);
  color: #fff;
  display: grid;
  place-items: center;
  text-align: center;
  font-weight: 500;
  font-size: 16px;
  line-height: 1.25;
  text-decoration: none;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s ease, color 0.25s ease;
}

.footer__circle:hover {
  background: var(--am);
  color: #141122;
  transform: translateY(-50%) scale(1.06);
}

.footer__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: clamp(56px, 8vw, 96px);
}

.pill {
  display: inline-flex;
  align-items: center;
  padding: 18px 30px;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.22);
  color: #fff;
  text-decoration: none;
  font-size: 16px;
  transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

.pill:hover {
  background: var(--vi);
  border-color: var(--vi);
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 24px;
  padding-top: 24px;
  border-top: 1px solid rgb(255 255 255 / 0.1);
  font-size: 14px;
  color: rgb(255 255 255 / 0.78);
}

.meta-label {
  display: block;
  margin-bottom: 8px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgb(255 255 255 / 0.45);
}

.social-links {
  display: flex;
  gap: 20px;
}

.social-links a {
  color: #fff;
  text-decoration: none;
}

.social-links a:hover {
  color: var(--am);
}

@media (max-width: 860px) {
  .footer {
    position: static;
  }
  .footer__inner {
    transform: none !important;
    opacity: 1 !important;
  }
  .footer__circle {
    right: 16px;
    width: 116px;
    height: 116px;
    font-size: 14px;
  }
}
</style>
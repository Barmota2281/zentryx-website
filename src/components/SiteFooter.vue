<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import CircleButton from './CircleButton.vue'
import SectionLink from './SectionLink.vue'
import { useLocale } from '../i18n'
import { getChannels } from '../config/contacts.js'

const { t, to } = useLocale()
const channels = getChannels()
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
      class="footer__curtain-shadow"
      :style="{ opacity: 1 - progress }"
      aria-hidden="true"
    />
    <div
        class="footer__inner wrap"
        :style="{
        transform: `translate3d(0, ${(1 - progress) * -64}px, 0)`,
        opacity: 0.35 + progress * 0.65,
      }"
    >
      <div class="footer__top">
        <h2 class="footer__title">
          <span>{{ t.footer.title }}</span>
        </h2>
      </div>

      <div class="footer__divider">
        <div class="footer__circle-wrap">
          <CircleButton :to="to('contact')" variant="accent" size="xl">
            <span class="footer__cta">{{ t.footer.cta }}</span>
          </CircleButton>
        </div>
      </div>

      <div class="footer__pills">
        <a
          v-for="c in channels"
          :key="c.key"
          class="pill"
          :href="c.href"
          :target="c.key === 'em' ? undefined : '_blank'"
          :rel="c.key === 'em' ? undefined : 'noopener'"
        >
          <span>{{ c.name }}</span>
        </a>
      </div>

      <div class="footer__bottom">
        <div class="footer__meta">
          <span class="meta-label">{{ t.footer.locationLabel }}</span>
          <span>{{ t.footer.locationValue }} · © {{ new Date().getFullYear() }} Zentryx</span>
        </div>
        <div class="footer__socials">
          <span class="meta-label">{{ t.footer.linksLabel }}</span>
          <div class="social-links">
            <SectionLink
              v-for="item in t.nav.items"
              :key="item.id"
              :to="to(item.id)"
            >
              {{ item.label }}
            </SectionLink>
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
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: var(--bg);
  color: #fff;
  padding: clamp(72px, 10vw, 120px) max(5vw, 16px) 32px;
  overflow: hidden;
}

.footer__curtain-shadow {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    rgb(0 0 0 / 0.85) 0%,
    rgb(0 0 0 / 0.55) 45%,
    rgb(0 0 0 / 0.25) 100%
  );
  will-change: opacity;
}

.footer__inner {
  position: relative;
  z-index: 2;
  width: 100%;
  will-change: transform, opacity;
}

.footer__title {
  margin: 0;
  font-family: var(--display), sans-serif;
  font-size: clamp(28px, 6.5vw, 84px);
  font-weight: 500;
  line-height: 1.04;
  letter-spacing: -0.02em;
  white-space: pre-line;
}

.footer__cta {
  white-space: pre-line;
}

.footer__divider {
  position: relative;
  height: 1px;
  background: rgb(255 255 255 / 0.18);
  margin: clamp(64px, 9vw, 96px) 0 clamp(56px, 8vw, 72px);
}

.footer__circle-wrap {
  position: absolute;
  right: clamp(16px, 6vw, 96px);
  top: 50%;
  transform: translateY(-50%);
}

.footer__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: clamp(48px, 8vw, 96px);
}

.pill {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 16px 28px;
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
  align-items: flex-end;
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
  flex-wrap: wrap;
  gap: 12px 20px;
}

.social-links a {
  color: #fff;
  text-decoration: none;
}

.social-links a:hover {
  color: var(--am);
}

@media (max-width: 720px) {
  .footer {
    padding-bottom: 20px;
  }

  .footer__title {
    font-size: clamp(26px, 7.5vw, 40px);
  }

  .footer__divider {
    margin: 68px 0 64px;
  }

  .footer__circle-wrap {
    right: 0;
  }

  .footer__pills {
    gap: 10px;
    margin-bottom: 28px;
  }

  .pill {
    padding: 12px 20px;
    min-height: 44px;
    font-size: 15px;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
    padding-top: 20px;
  }
}

@media (max-width: 420px) {
  .footer__pills {
    display: grid;
    grid-template-columns: 1fr;
  }

  .pill {
    justify-content: center;
    width: 100%;
  }
}
</style>
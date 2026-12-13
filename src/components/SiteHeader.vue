<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import LogoMark from './LogoMark.vue'
import SectionLink from './SectionLink.vue'
import { useLocale, LOCALE_PATH } from '../i18n'
import { useLangCurtain } from '../composables/useLangCurtain'

const { switchWithCurtain } = useLangCurtain()
const emit = defineEmits(['open-menu', 'hidden-change'])

const { t, lang, setLang, to } = useLocale()
const langs = [
  { code: 'ru', label: 'RU', hreflang: 'ru' },
  { code: 'kk', label: 'KZ', hreflang: 'kk' },
]

const headerRef = ref(null)
let observer = null

onMounted(() => {
  const el = headerRef.value
  if (!el || typeof IntersectionObserver === 'undefined') return

  observer = new IntersectionObserver(
    ([entry]) => {
      emit('hidden-change', !entry.isIntersecting)
    },
    { threshold: 0.1 },
  )
  observer.observe(el)
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>

<template>
  <header ref="headerRef" class="top">
    <div class="wrap">
      <SectionLink class="logo" :to="to('main')" :aria-label="t.logoLabel">
        <LogoMark />Zentryx
      </SectionLink>

      <div class="actions">
        <div
            class="lang"
            role="group"
            :aria-label="t.langLabel"
            :style="{ '--active-idx': Math.max(0, langs.findIndex((l) => l.code === lang)) }"
        >
          <span class="lang__thumb" aria-hidden="true" />
          <a
              v-for="l in langs"
              :key="l.code"
              :href="LOCALE_PATH[l.code]"
              :hreflang="l.hreflang"
              :aria-current="lang === l.code ? 'true' : undefined"
              :class="{ on: lang === l.code }"
              @click.prevent="switchWithCurtain(l.code, lang, setLang); close()"
          >{{ l.label }}</a>
        </div>

        <SectionLink class="btn btn-am cta" :to="to('contact')">{{ t.cta }}</SectionLink>
      </div>

      <button
        type="button"
        class="menu-trigger"
        :aria-label="t.nav.openMenu"
        @click="$emit('open-menu')"
      >
        <span class="menu-trigger__dot" aria-hidden="true" />
        <span>{{ t.nav.menu }}</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  padding: 18px max(5vw, 16px);
  background: transparent;
  color: #fff;
}

.top .wrap {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  font: 600 17px var(--display);
  letter-spacing: 0.02em;
}

.actions {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-left: auto;
}

.lang {
  --active-idx: 0;
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(42px, 1fr));
  border: 1px solid rgb(255 255 255 / 0.3);
  border-radius: 10px;
  padding: 3px;
}

.lang__thumb {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 3px;
  width: calc((100% - 6px) / 2);
  border-radius: 7px;
  background: #fff;
  transform: translateX(calc(var(--active-idx, 0) * 100%));
  transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
  pointer-events: none;
}

.lang a {
  position: relative;
  z-index: 1;
  min-height: 36px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  font-family: inherit;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  color: #e4daff;
  cursor: pointer;
  transition: color 0.25s ease, transform 0.15s ease;
}

.lang a:active {
  transform: scale(0.92);
}

.lang a.on {
  color: var(--vi);
}

@media (prefers-reduced-motion: reduce) {
  .lang__thumb,
  .lang a {
    transition: none;
  }
}

.cta {
  min-height: 42px;
  padding: 0 18px;
  font-size: 15px;
}

.menu-trigger {
  display: none;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  padding: 8px 4px;
  background: transparent;
  border: none;
  color: #fff;
  font: 600 16px/1 var(--font);
  cursor: pointer;
}

.menu-trigger__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--am);
}

@media (max-width: 720px) {
  .actions {
    display: none;
  }

  .menu-trigger {
    display: inline-flex;
  }
}
</style>

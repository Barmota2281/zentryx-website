<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import LogoMark from './LogoMark.vue'
import SectionLink from './SectionLink.vue'
import { useLocale } from '../i18n'

const emit = defineEmits(['open-menu', 'hidden-change'])

const { t, lang, setLang, to } = useLocale()
const langs = [
  { code: 'ru', label: 'RU' },
  { code: 'kk', label: 'KZ' },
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
        <div class="lang" role="group" :aria-label="t.langLabel">
          <button
            v-for="l in langs"
            :key="l.code"
            type="button"
            :aria-pressed="lang === l.code"
            :class="{ on: lang === l.code }"
            @click="setLang(l.code)"
          >{{ l.label }}</button>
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
  display: flex;
  border: 1px solid rgb(255 255 255 / 0.3);
  border-radius: 10px;
  padding: 3px;
}

.lang button {
  min-width: 40px;
  min-height: 36px;
  display: grid;
  place-items: center;
  border: 0;
  background: transparent;
  border-radius: 7px;
  font-family: inherit;
  font-weight: 600;
  font-size: 14px;
  color: #e4daff;
  cursor: pointer;
}

.lang button.on {
  background: #fff;
  color: var(--vi);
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

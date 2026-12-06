<script setup>
import { useRoute } from 'vue-router'
import LogoMark from './LogoMark.vue'
import SectionLink from './SectionLink.vue'
import { useLocale, LOCALE_PATH } from '../i18n'

const route = useRoute()
const { t, lang, to } = useLocale()
const langs = [
  { code: 'ru', label: 'RU', hreflang: 'ru' },
  { code: 'kk', label: 'KZ', hreflang: 'kk' },
]
</script>

<template>
  <header class="top">
    <div class="wrap">
      <SectionLink class="logo" :to="to('main')" :aria-label="t.logoLabel">
        <LogoMark />Zentryx
      </SectionLink>

      <nav class="nav" :aria-label="t.nav.label">
        <SectionLink v-for="item in t.nav.items" :key="item.id" :to="to(item.id)">{{ item.label }}</SectionLink>
      </nav>

      <div class="lang" role="group" :aria-label="t.langLabel">
        <RouterLink
          v-for="l in langs"
          :key="l.code"
          :to="{ path: LOCALE_PATH[l.code], hash: route.hash }"
          :hreflang="l.hreflang"
          :class="{ on: lang === l.code }"
        >{{ l.label }}</RouterLink>
      </div>

      <SectionLink class="btn btn-am cta" :to="to('contact')">{{ t.cta }}</SectionLink>
    </div>
  </header>
</template>

<style scoped>
.top { position: sticky; top: 0; z-index: 20; background: var(--vi); color: #fff; border-bottom: 1px solid rgb(255 255 255 / 0.12); }
.top .wrap { display: flex; align-items: center; gap: 20px; padding: 12px max(5vw, 16px); flex-wrap: wrap; }
.logo { display: flex; align-items: center; gap: 10px; text-decoration: none; font: 600 17px var(--display); letter-spacing: 0.02em; }
.nav { display: flex; gap: 4px; margin-left: auto; overflow-x: auto; scrollbar-width: none; }
.nav a { flex: none; text-decoration: none; padding: 10px 12px; border-radius: 10px; font-size: 15px; color: #e4daff; }
.nav a:hover { background: rgb(255 255 255 / 0.1); color: #fff; }
.lang { display: flex; border: 1px solid rgb(255 255 255 / 0.3); border-radius: 10px; padding: 3px; }
.lang a { min-width: 40px; min-height: 36px; display: grid; place-items: center; border-radius: 7px; font-weight: 600; font-size: 14px; color: #e4daff; text-decoration: none; }
.lang a.on { background: #fff; color: var(--vi); }
.cta { min-height: 42px; padding: 0 16px; font-size: 15px; }
@media (max-width: 900px) {
  .nav { order: 5; width: 100%; margin: 0; }
  .cta { margin-left: auto; }
}
@media (max-width: 420px) {
  .cta { display: none; }
  .lang { margin-left: auto; }
}
</style>

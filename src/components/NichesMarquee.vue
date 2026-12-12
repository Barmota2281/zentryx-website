<script setup>
import { useLocale } from '../i18n'

// Бегущая строка «для таких, как вы». Отключается удалением <NichesMarquee /> из HomePage.vue.
const { t } = useLocale()
</script>

<template>
  <section class="marquee" :aria-label="t.marquee.label">
    <div class="marquee__track">
      <ul v-for="n in 2" :key="n" class="marquee__group" :aria-hidden="n === 2 ? 'true' : undefined">
        <li v-for="item in t.marquee.items" :key="item" class="marquee__item">{{ item }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.marquee { overflow: hidden; padding: 18px 0; border-block: 1.5px solid var(--ink); background: var(--bg); }
.marquee__track { display: flex; width: max-content; animation: marquee 50s linear infinite; }
.marquee__group { display: flex; flex: none; margin: 0; padding: 0; list-style: none; }
.marquee__item {
  display: flex; align-items: center; gap: 32px; padding-right: 32px; white-space: nowrap;
  font: 600 clamp(20px, 3vw, 34px) / 1.2 var(--display);
}
.marquee__item::after { content: ''; width: 12px; height: 12px; background: var(--am); transform: rotate(45deg); }
@keyframes marquee { to { transform: translateX(-50%); } }

@media (hover: hover) { .marquee:hover .marquee__track { animation-play-state: paused; } }
@media (prefers-reduced-motion: reduce) {
  .marquee__track { width: auto; flex-wrap: wrap; }
  .marquee__group[aria-hidden] { display: none; }
}
</style>

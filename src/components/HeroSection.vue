<script setup>
import HeroArt from './HeroArt.vue'
import { useLocale } from '../i18n'

const { t } = useLocale()
</script>

<template>
  <section class="band hero" aria-labelledby="h1">
    <div class="wrap">
      <h1 id="h1">{{ t.hero.title }}</h1>
      <div>
        <p class="lead">{{ t.hero.lead }}</p>
        <div class="acts">
          <a class="btn btn-am" href="#projects">{{ t.hero.primary }}</a>
          <a class="btn btn-ghost" href="#contact">{{ t.hero.secondary }}</a>
        </div>
        <ul class="facts">
          <li v-for="fact in t.hero.facts" :key="fact">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="10" cy="10" r="10" fill="#FFC23D" />
              <path d="M5.5 10.5l3 3 6-7" stroke="#1B1400" stroke-width="2" fill="none" />
            </svg>
            <span>{{ fact }}</span>
          </li>
        </ul>
      </div>
      <HeroArt :label="t.hero.artLabel" />
    </div>
  </section>
  <div class="hero-tail" aria-hidden="true"></div>
</template>

<style scoped>
.hero { background: var(--vi); color: #fff; padding-bottom: 0; }
.hero .wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 24px 48px; align-items: end; }
h1 { grid-column: 1 / -1; font-size: clamp(24px, 7vw, 54px); max-width: 20ch; line-height: 1.06; }
.lead { color: #dcd0ff; margin: 0 0 26px; }
.acts { display: flex; flex-wrap: wrap; gap: 12px; }
.facts { list-style: none; padding: 0; margin: 34px 0 clamp(40px, 6vw, 72px); display: grid; gap: 10px; }
.facts li { display: flex; gap: 12px; align-items: flex-start; color: #f1ecff; font-size: 16px; }
.facts svg { flex: none; margin-top: 3px; }
.hero-tail { height: 56px; background: var(--bg); }
@media (max-width: 860px) {
  .hero .wrap { grid-template-columns: 1fr; }
  .facts { margin-bottom: 28px; }
  .hero-tail { height: 40px; }
}
</style>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import HeroArt from './HeroArt.vue'
import { useLocale } from '../i18n'
import { heroPhrases } from '../i18n/ru'

const { t } = useLocale()

const phrases = computed(() => t.value?.hero?.phrases ?? t.hero?.phrases ?? heroPhrases)
const prefix = computed(() => t.value?.hero?.titlePrefix ?? t.hero?.titlePrefix ?? 'Мы делаем')

const activeIndex = ref(0)
const currentPhrase = computed(() => phrases.value[activeIndex.value % phrases.value.length])

let timerId = null

onMounted(() => {
  timerId = window.setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % phrases.value.length
  }, 3500)
})

onUnmounted(() => {
  if (timerId !== null) {
    window.clearInterval(timerId)
  }
})
</script>

<template>
  <section class="band hero" aria-labelledby="h1">
    <div class="wrap">
      <h1 id="h1">
        <span class="prefix">{{ prefix }}</span>
        <Transition name="hero-phrase" mode="out-in">
          <span :key="currentPhrase" class="phrase">{{ currentPhrase }}</span>
        </Transition>
      </h1>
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

h1 {
  grid-column: 1 / -1;
  font-size: clamp(24px, 4.4vw, 48px);
  max-width: 100%;
  line-height: 1.12;
}

.prefix {
  display: block;
}

.phrase {
  display: block;
  min-height: 2.3em;
  color: #FFC23D;
  white-space: pre-line;
}

.hero-phrase-enter-active,
.hero-phrase-leave-active {
  transition: opacity 0.4s, transform 0.4s;
}

.hero-phrase-enter-from {
  opacity: 0;
  transform: translateY(16px);
}

.hero-phrase-leave-to {
  opacity: 0;
  transform: translateY(-16px);
}

@media (prefers-reduced-motion: reduce) {
  .hero-phrase-enter-active,
  .hero-phrase-leave-active {
    transition: none;
  }
}

.lead { color: #dcd0ff; margin: 0 0 26px; }
.acts { display: flex; flex-wrap: wrap; gap: 12px; }
.facts { list-style: none; padding: 0; margin: 34px 0 clamp(40px, 6vw, 72px); display: grid; gap: 10px; }
.facts li { display: flex; gap: 12px; align-items: flex-start; color: #f1ecff; font-size: 16px; }
.facts svg { flex: none; margin-top: 3px; }
.hero-tail { height: 56px; background: var(--bg); }

@media (max-width: 860px) {
  .hero .wrap { grid-template-columns: 1fr; }
  h1 { font-size: clamp(20px, 5.8vw, 34px); }
  .facts { margin-bottom: 28px; }
  .hero-tail { height: 40px; }
}
</style>
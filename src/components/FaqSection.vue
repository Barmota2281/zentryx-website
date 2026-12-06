<script setup>
import { useLocale } from '../i18n'

const { t } = useLocale()
</script>

<template>
  <section class="band" id="faq" aria-labelledby="h-fq">
    <div class="wrap faq">
      <div>
        <h2 id="h-fq">{{ t.faq.title }}</h2>
        <p class="lead">{{ t.faq.lead }}</p>
        <a class="btn btn-ghost" href="#contact">{{ t.faq.button }}</a>
      </div>
      <div class="qa">
        <details v-for="(item, i) in t.faq.items" :key="i" :open="i === 0">
          <summary>{{ item.q }}</summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 32px 64px; align-items: start; }
.btn { margin-top: 24px; color: var(--vi2); }
details { border-bottom: 1px solid var(--line); }
summary { cursor: pointer; list-style: none; display: flex; gap: 16px; justify-content: space-between; align-items: center; min-height: 64px; padding: 12px 0; font-weight: 600; font-size: 18px; }
summary::-webkit-details-marker { display: none; }
summary::after { content: '+'; flex: none; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: var(--lil); color: var(--vi2); font-size: 22px; font-weight: 500; }
details[open] summary::after { content: '−'; }
.qa p { color: var(--mut); padding: 0 50px 20px 0; }
@media (max-width: 860px) {
  .faq { grid-template-columns: 1fr; }
  .qa p { padding-right: 0; }
}
</style>

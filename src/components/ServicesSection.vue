<script setup>
import { ref } from 'vue'
import ServiceIcon from './ServiceIcon.vue'
import { useLocale } from '../i18n'
import RevealTitle from './RevealTitle.vue'
import { pickDirection } from '../composables/useBrief'

const { t } = useLocale()
const awake = ref(null)
const num = (i) => String(i + 1).padStart(2, '0')
</script>

<template>
  <section class="band" id="services" aria-labelledby="h-sv">
    <div class="wrap layout">
      <header class="intro">
        <RevealTitle id="h-sv">{{ t.services.title }}</RevealTitle>
        <p class="lead">{{ t.services.lead }}</p>
      </header>

      <div class="list">
        <article
          v-for="(s, i) in t.services.items"
          :key="s.id"
          class="row"
          @pointerenter="awake = s.id"
          @pointerleave="awake = null"
          @focusin="awake = s.id"
          @focusout="awake = null"
        >
          <div class="main">
            <div class="head">
              <span class="idx" aria-hidden="true">{{ num(i) }}</span>
              <span class="ico"><ServiceIcon :id="s.id" :awake="awake === s.id" /></span>
            </div>
            <h3>{{ s.title }}</h3>
            <p class="text">{{ s.text }}</p>
            <ul class="tags"><li v-for="tag in s.tags" :key="tag">{{ tag }}</li></ul>
          </div>

          <div class="aside">
            <dl class="facts">
              <div>
                <dt>{{ t.services.budget }}</dt>
                <dd class="price">{{ s.price }}</dd>
              </div>
              <div>
                <dt>{{ t.services.term }}</dt>
                <dd>{{ s.term }}</dd>
              </div>
            </dl>
            <button
                class="btn btn-ghost cta"
                type="button"
                :aria-label="`${t.services.discuss}: ${s.title}`"
                @click="pickDirection(s.id)"
            >
              {{ t.services.discuss }}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg>
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 32px clamp(32px, 5vw, 72px); align-items: start; }
.intro { position: sticky; top: 108px; }

.list { border-top: 1.5px solid var(--ink); }
.row {
  position: relative; isolation: isolate;
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(176px, 210px); gap: 20px 36px;
  padding: 30px 20px; border-bottom: 1px solid var(--line);
}
.row::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--lil); opacity: 0; transition: opacity 0.25s ease; }

.head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
.idx { font: 600 14px/1 var(--display); letter-spacing: 0.06em; color: var(--vi2); }
.ico { width: 48px; height: 48px; border-radius: 12px; background: var(--lil); display: grid; place-items: center; color: var(--vi2); transition: background 0.25s ease, color 0.25s ease; }

h3 { font-size: clamp(20px, 2vw, 24px); }
.text { color: var(--mut); margin-top: 10px; max-width: 56ch; }

.tags { margin-top: 16px; gap: 4px 0; }
.tags li { padding: 0; border-radius: 0; background: none; color: var(--mut); font-size: 14px; }
.tags li:not(:last-child)::after { content: '/'; margin: 0 9px; opacity: 0.45; }

.aside { display: flex; flex-direction: column; justify-content: space-between; gap: 24px; padding-top: 2px; }
.facts { margin: 0; display: grid; gap: 14px; }
.facts dt { font-size: 13px; color: var(--mut); }
.facts dd { margin: 2px 0 0; font-weight: 600; font-size: 17px; }
.facts .price { font: 600 19px/1.25 var(--display); white-space: nowrap; }

.cta { min-height: 44px; padding: 0 18px; color: var(--vi2); align-self: flex-start; transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease; }
.cta svg { transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1); }
.cta:hover { background: var(--am); border-color: var(--am); color: var(--amk); }
.cta:hover svg { transform: translateX(3px); }

@media (hover: hover) and (min-width: 681px) {
  .row:hover::before { opacity: 1; }
  .row:hover .ico { background: var(--vi); color: #fff; }
}

@media (max-width: 960px) {
  .layout { grid-template-columns: minmax(0, 1fr); }
  .intro { position: static; }
}
@media (max-width: 680px) {
  .row { grid-template-columns: minmax(0, 1fr); padding: 26px 0; }
  .aside { flex-direction: row; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 18px; }
  .facts { grid-auto-flow: column; gap: 28px; }
  .facts .price { font-size: 17px; }
}
@media (max-width: 359px) {
  .facts { grid-auto-flow: row; }
  .facts .price { white-space: normal; }
  .cta { width: 100%; align-self: stretch; }
}
</style>
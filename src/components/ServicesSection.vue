<script setup>
import ServiceIcon from './ServiceIcon.vue'
import { useLocale } from '../i18n'
import { pickDirection } from '../composables/useBrief'

const { t } = useLocale()
</script>

<template>
  <section class="band" id="services" aria-labelledby="h-sv">
    <div class="wrap">
      <h2 id="h-sv">{{ t.services.title }}</h2>
      <p class="lead">{{ t.services.lead }}</p>
      <div class="list">
        <article v-for="s in t.services.items" :key="s.id" class="row">
          <span class="ico"><ServiceIcon :id="s.id" /></span>
          <div class="body">
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
            <ul class="tags"><li v-for="tag in s.tags" :key="tag">{{ tag }}</li></ul>
          </div>
          <div class="num n1"><small>{{ t.services.term }}</small><b>{{ s.term }}</b></div>
          <div class="num n2"><small>{{ t.services.budget }}</small><b>{{ s.price }}</b></div>
          <button class="btn btn-ghost" type="button" @click="pickDirection(s.id)">{{ t.services.discuss }}</button>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.list { margin-top: 36px; border-top: 1.5px solid var(--ink); }
.row { display: grid; grid-template-columns: 52px minmax(0, 1fr) 130px 170px auto; gap: 12px 24px; align-items: start; padding: 26px 0; border-bottom: 1px solid var(--line); }
.ico { width: 52px; height: 52px; border-radius: 14px; background: var(--lil); display: grid; place-items: center; color: var(--vi2); }
.body p { color: var(--mut); margin-top: 6px; max-width: 58ch; }
.num small { display: block; font-size: 13px; color: var(--mut); }
.num b { font-weight: 600; font-size: 18px; white-space: nowrap; }
.btn { min-height: 44px; color: var(--vi2); }
@media (max-width: 860px) {
  .row { grid-template-columns: 52px minmax(0, 1fr) minmax(0, 1fr); }
  .body { grid-column: 2 / -1; }
  .n1 { grid-column: 2; }
  .n2 { grid-column: 3; }
  .btn { grid-column: 2 / -1; justify-self: start; }
}
@media (max-width: 480px) {
  .row { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .ico { display: none; }
  .body, .btn { grid-column: 1 / -1; }
  .n1 { grid-column: 1; }
  .n2 { grid-column: 2; }
  .num b { white-space: normal; font-size: 17px; }
}
</style>

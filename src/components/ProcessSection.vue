<script setup>
import { useLocale } from '../i18n'

const { t } = useLocale()
</script>

<template>
  <section class="band" id="process" aria-labelledby="h-ps">
    <div class="wrap">
      <h2 id="h-ps">{{ t.process.title }}</h2>
      <ol class="steps">
        <li v-for="step in t.process.steps" :key="step.title">
          <span class="dur">{{ step.dur }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
      <p class="note">{{ t.process.note }}</p>
    </div>
  </section>
</template>

<style scoped>
.steps { list-style: none; padding: 0; margin: 40px 0 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; counter-reset: s; position: relative; }
.steps::before { content: ''; position: absolute; left: 24px; right: 24px; top: 24px; height: 2px; background: var(--line); }
li { position: relative; counter-increment: s; }
li::before {
  content: counter(s); display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%;
  background: var(--vi); color: #fff; font: 600 18px var(--display); position: relative; margin-bottom: 18px;
  box-shadow: 0 0 0 6px var(--bg);
}
.dur { display: inline-block; font-size: 14px; font-weight: 600; color: var(--vi2); margin-bottom: 6px; }
li p { color: var(--mut); margin-top: 8px; font-size: 16px; }
.note { color: var(--mut); font-size: 15px; margin-top: 18px; }
@media (max-width: 860px) {
  .steps { grid-template-columns: 1fr; gap: 26px; }
  .steps::before { left: 23px; right: auto; top: 24px; bottom: 24px; width: 2px; height: auto; }
  li { padding-left: 72px; }
  li::before { position: absolute; left: 0; top: 0; margin: 0; }
}
</style>

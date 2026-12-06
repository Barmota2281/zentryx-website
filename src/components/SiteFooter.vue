<script setup>
import { onMounted, ref } from 'vue'
import LogoMark from './LogoMark.vue'
import SectionLink from './SectionLink.vue'
import { useLocale } from '../i18n'
import { getChannels } from '../config/contacts'

const { t, to } = useLocale()
const channels = getChannels()
const year = ref(2026)
onMounted(() => { year.value = new Date().getFullYear() })
</script>

<template>
  <footer class="foot">
    <div class="wrap">
      <div>
        <SectionLink class="logo" :to="to('main')"><LogoMark :size="26" bg="#FFC23D" fg="#0F0B1D" />Zentryx</SectionLink>
        <p>{{ t.footer.tagline }}</p>
      </div>
      <nav :aria-label="t.nav.footerLabel">
        <ul>
          <li v-for="item in t.nav.items.slice(0, 5)" :key="item.id"><SectionLink :to="to(item.id)">{{ item.label }}</SectionLink></li>
        </ul>
      </nav>
      <ul v-if="channels.length">
        <li v-for="c in channels" :key="c.key">
          <a :href="c.href" :target="c.key === 'em' ? undefined : '_blank'" :rel="c.key === 'em' ? undefined : 'noopener'">{{ c.name }} · {{ c.value }}</a>
        </li>
      </ul>
      <div class="copy">
        <span>© {{ year }} Zentryx</span>
        <SectionLink :to="to('main')">{{ t.footer.up }}</SectionLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.foot { background: #0f0b1d; color: #c9c1e0; padding: 40px max(5vw, 16px); }
.wrap { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr); gap: 28px; }
.logo { display: flex; align-items: center; gap: 10px; color: #fff; font: 600 17px var(--display); margin-bottom: 12px; text-decoration: none; }
p { font-size: 15px; max-width: 42ch; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 4px; align-content: start; }
a { text-decoration: none; display: inline-block; padding: 6px 0; color: #e4daff; }
a:hover { color: #fff; }
.copy { grid-column: 1 / -1; border-top: 1px solid #2c2449; padding-top: 18px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; font-size: 14px; }
@media (max-width: 700px) { .wrap { grid-template-columns: 1fr; } }
</style>

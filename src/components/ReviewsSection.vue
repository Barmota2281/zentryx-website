<script setup>
import { useLocale } from '../i18n'

const { t } = useLocale()
</script>

<template>
  <section class="band" id="reviews" aria-labelledby="h-rv">
    <div class="wrap">
      <h2 id="h-rv">{{ t.reviews.title }}</h2>
      <div class="grid">
        <figure v-for="r in t.reviews.items" :key="r.name">
          <blockquote>«{{ r.quote }}»</blockquote>
          <figcaption>
            <b>{{ r.name }}</b>{{ r.role }}<br />
            <a :href="`#case-${r.project}`">{{ t.reviews.caseLink }}</a>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
#reviews { background: var(--panel); border-block: 1px solid var(--line); }
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; margin-top: 40px; }
figure { margin: 0; display: flex; flex-direction: column; gap: 18px; padding-top: 22px; border-top: 3px solid var(--vi2); }
blockquote { margin: 0; font-size: 17px; }
figcaption { margin-top: auto; font-size: 15px; color: var(--mut); }
figcaption b { display: block; color: var(--ink); font-size: 16px; }
figcaption a { color: var(--vi2); display: inline-block; margin-top: 6px; min-height: 32px; padding-top: 4px; }
@media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
</style>

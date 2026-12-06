<script setup>
import ProjectCover from './ProjectCover.vue'
import { useLocale } from '../i18n'

const { t } = useLocale()
</script>

<template>
  <section class="band" id="projects" aria-labelledby="h-pr">
    <div class="wrap">
      <h2 id="h-pr">{{ t.projects.title }}</h2>
      <p class="lead">{{ t.projects.lead }}</p>
      <div>
        <article v-for="p in t.projects.items" :id="`case-${p.id}`" :key="p.id" class="case">
          <div class="cover" role="img" :aria-label="p.coverLabel">
            <ProjectCover :id="p.id" />
          </div>
          <div>
            <p class="meta">{{ p.meta }}</p>
            <h3>{{ p.title }}</h3>
            <p class="text">{{ p.text }}</p>
            <ul class="tags"><li v-for="tag in p.tags" :key="tag">{{ tag }}</li></ul>
            <details class="how">
              <summary>{{ t.projects.how }}</summary>
              <dl>
                <div><dt>{{ t.projects.task }}</dt><dd>{{ p.task }}</dd></div>
                <div><dt>{{ t.projects.solution }}</dt><dd>{{ p.solution }}</dd></div>
                <div><dt>{{ t.projects.result }}</dt><dd>{{ p.result }}</dd></div>
              </dl>
            </details>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
#projects { background: var(--lil); }
.case { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 28px 48px; align-items: center; margin-top: 48px; }
.case:nth-child(even) .cover { order: 2; }
.cover { border-radius: 18px; overflow: hidden; background: var(--panel); border: 1px solid var(--line); }
.meta { color: var(--mut); font-size: 15px; margin-bottom: 8px; }
h3 { font-size: clamp(21px, 2.2vw, 26px); }
.text { margin-top: 10px; }
.how { margin-top: 18px; border-top: 1px solid var(--line); }
.how summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; min-height: 52px; font-weight: 600; color: var(--vi2); }
.how summary::-webkit-details-marker { display: none; }
.how summary::after { content: '+'; font: 500 24px/1 var(--font); }
.how[open] summary::after { content: '−'; }
dl { margin: 0 0 6px; display: grid; gap: 14px; }
dt { font-weight: 600; }
dd { margin: 2px 0 0; color: var(--mut); }
@media (max-width: 860px) {
  .case { grid-template-columns: 1fr; }
  .case:nth-child(even) .cover { order: 0; }
}
</style>

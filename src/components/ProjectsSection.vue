<script setup>
import { reactive } from 'vue'
import ProjectCover from './ProjectCover.vue'
import { useLocale } from '../i18n'
import RevealTitle from './RevealTitle.vue'

const { t } = useLocale()
const openCases = reactive({})

function toggleCase(id) {
  openCases[id] = !openCases[id]
}
</script>

<template>
  <section class="band" id="projects" aria-labelledby="h-pr">
    <div class="wrap">
      <RevealTitle id="h-pr">{{ t.projects.title }}</RevealTitle>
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
            <div class="how" :class="{ 'is-open': openCases[p.id] }">
              <button
                type="button"
                class="how__trigger"
                :aria-expanded="Boolean(openCases[p.id])"
                :aria-controls="`how-${p.id}`"
                @click="toggleCase(p.id)"
              >
                <span>{{ t.projects.how }}</span>
                <span class="how__icon" aria-hidden="true" />
              </button>
              <div
                :id="`how-${p.id}`"
                class="how__panel"
                :aria-hidden="!openCases[p.id]"
                :inert="!openCases[p.id]"
              >
                <div class="how__inner">
                  <dl>
                    <div><dt>{{ t.projects.task }}</dt><dd>{{ p.task }}</dd></div>
                    <div><dt>{{ t.projects.solution }}</dt><dd>{{ p.solution }}</dd></div>
                    <div><dt>{{ t.projects.result }}</dt><dd>{{ p.result }}</dd></div>
                  </dl>
                </div>
              </div>
            </div>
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
.how__trigger {
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  min-height: 52px;
  font: 600 17px/1.3 var(--font);
  color: var(--vi2);
  text-align: left;
}
.how__icon {
  position: relative;
  width: 14px;
  height: 14px;
  flex: none;
}
.how__icon::before,
.how__icon::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
  transform: translateY(-50%);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
}
.how__icon::after {
  transform: translateY(-50%) rotate(90deg);
}
.how.is-open .how__icon::after {
  transform: translateY(-50%) rotate(0deg);
  opacity: 0;
}
.how__panel {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.38s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.28s ease;
}
.how.is-open .how__panel {
  grid-template-rows: 1fr;
  opacity: 1;
}
.how__inner {
  overflow: hidden;
}
dl { margin: 0 0 8px; display: grid; gap: 14px; }
dt { font-weight: 600; }
dd { margin: 2px 0 0; color: var(--mut); }
@media (max-width: 860px) {
  .case { grid-template-columns: 1fr; }
  .case:nth-child(even) .cover { order: 0; }
}
</style>

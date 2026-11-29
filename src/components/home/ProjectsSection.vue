<script setup>
import { computed } from 'vue';
import { projects } from '../../data/projects';
import { useLanguage } from '../../i18n';

const { locale, content } = useLanguage();
const localizedProjects = computed(() =>
  projects.map((project) => locale.value === 'kk' ? { ...project, ...project.kk } : project)
);
const handleImgError = (e) => {
  e.target.style.display = 'none';
};
</script>

<template>
  <section id="projects" class="section">
    <div class="container">
      <div class="section-head">
        <span class="mono-label">02 / {{ content().sectionLabels.portfolio }}</span>
        <h2 class="section-title">{{ content().projects.heading }}</h2>
      </div>

      <div class="projects-grid">
        <RouterLink
          v-for="project in localizedProjects"
          :key="project.slug"
          :to="`/projects/${project.slug}`"
          class="project-card"
        >
          <div class="project-card__media">
            <img
              :src="project.cover"
              :alt="project.title"
              loading="lazy"
              @error="handleImgError"
            />
            <span class="project-card__fallback">{{ project.title }}</span>
          </div>

          <div class="project-card__body">
            <div class="project-card__meta">
              <span>{{ project.category }}</span>
              <span>{{ project.year }}</span>
            </div>

            <h3 class="project-card__title">{{ project.title }}</h3>
            <p class="project-card__summary">{{ project.summary }}</p>

            <div class="project-card__bottom">
              <div class="tags">
                <span v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</span>
              </div>
              <span class="project-card__link">{{ content().projects.open }}</span>
            </div>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 24px;
}

.section {
  padding: 80px 0;
  border-bottom: 1px solid var(--border);
  scroll-margin-top: 72px;
}

.section-head {
  margin-bottom: 40px;
}

.mono-label {
  display: block;
  font-family: var(--mono), serif;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: var(--accent-light);
  margin-bottom: 14px;
}

.section-title {
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(330px, 1fr));
  gap: 24px;
}

.project-card {
  display: flex;
  flex-direction: column;
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s ease;
}

.project-card:hover {
  border-color: var(--accent);
}

.project-card__media {
  position: relative;
  height: 200px;
  background: linear-gradient(135deg, #141022 0%, #1D1633 100%);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.project-card__media img {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-card:hover .project-card__media img {
  transform: scale(1.03);
}

.project-card__fallback {
  position: absolute;
  z-index: 1;
  font-family: var(--mono), serif;
  font-size: 0.85rem;
  color: var(--text-dim);
  padding: 0 16px;
  text-align: center;
}

.project-card__body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.project-card__meta {
  display: flex;
  justify-content: space-between;
  font-family: var(--mono), serif;
  font-size: 0.75rem;
  color: var(--text-dim);
  margin-bottom: 12px;
}

.project-card__title {
  font-size: 1.22rem;
  font-weight: 600;
  margin: 0 0 10px;
}

.project-card__summary {
  font-size: 0.92rem;
  color: var(--text-dim);
  margin: 0 0 22px;
  flex-grow: 1;
}

.project-card__bottom {
  padding-top: 16px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.project-card__link {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--accent-light);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  font-family: var(--mono), serif;
  font-size: 0.74rem;
  padding: 3px 8px;
  background-color: var(--surface-elevated);
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--text-dim);
}
</style>

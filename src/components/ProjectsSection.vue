<script setup>
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { filters, projects } from '../data/projects.js';

const activeFilter = ref('all');

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') return projects;
  return projects.filter((project) => project.categories.includes(activeFilter.value));
});
</script>

<template>
  <section id="projects" class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="section-kicker">Портфолио</span>
          <h2 class="section-title">Реализованные проекты</h2>
        </div>

        <div class="filter-tabs" aria-label="Фильтр проектов">
          <button
            v-for="filter in filters"
            :key="filter.id"
            type="button"
            :class="['filter-btn', { 'filter-btn--active': activeFilter === filter.id }]"
            :aria-pressed="activeFilter === filter.id"
            @click="activeFilter = filter.id"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <div class="projects-grid">
        <RouterLink
          v-for="project in filteredProjects"
          :key="project.id"
          :to="`/projects/${project.id}`"
          class="card project-card"
        >
          <div class="project-card__top">
            <span
              :class="[
                'status-badge',
                project.badgeType === 'commercial' ? 'status-badge--cyan' : 'status-badge--violet'
              ]"
            >
              {{ project.badge }}
            </span>
            <span class="project-card__arrow" aria-hidden="true">↗</span>
          </div>

          <h3 class="project-card__title">{{ project.title }}</h3>
          <p class="project-card__desc">{{ project.shortDesc }}</p>

          <div class="project-card__footer">
            <div class="tags-list">
              <span v-for="tech in project.stack" :key="tech" class="tech-tag">
                {{ tech }}
              </span>
            </div>
            <span class="project-card__more">Разбор кейса →</span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

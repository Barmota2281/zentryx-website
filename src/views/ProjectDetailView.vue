<script setup>
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { projects } from '../data/projects.js';

const route = useRoute();
const project = computed(() => projects.find((item) => item.id === route.params.id));
</script>

<template>
  <main class="project-detail-page">
    <section v-if="project" class="section">
      <div class="container">
        <RouterLink to="/#projects" class="project-detail__back">← Все проекты</RouterLink>

        <article class="modal-card project-detail">
          <span
            :class="[
              'status-badge',
              project.badgeType === 'commercial' ? 'status-badge--cyan' : 'status-badge--violet'
            ]"
          >
            {{ project.badge }}
          </span>

          <h1 class="project-detail__title">{{ project.title }}</h1>

          <div class="modal-blocks">
            <section class="modal-block">
              <h2>Задача</h2>
              <p>{{ project.task }}</p>
            </section>
            <section class="modal-block">
              <h2>Решение</h2>
              <p>{{ project.solution }}</p>
            </section>
            <section class="modal-block">
              <h2>Результат</h2>
              <p>{{ project.result }}</p>
            </section>
          </div>

          <div class="modal-footer">
            <div class="tags-list">
              <span v-for="tech in project.stack" :key="tech" class="tech-tag">{{ tech }}</span>
            </div>
            <RouterLink to="/#contact" class="btn btn--primary btn--sm">
              Хочу похожий проект
            </RouterLink>
          </div>
        </article>
      </div>
    </section>

    <section v-else class="section">
      <div class="container project-not-found">
        <h1 class="section-title">Проект не найден</h1>
        <RouterLink to="/#projects" class="btn btn--primary btn--sm">Вернуться к проектам</RouterLink>
      </div>
    </section>
  </main>
</template>

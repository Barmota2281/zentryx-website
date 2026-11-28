<script setup>
const services = [
  {
    title: 'Веб-разработка и SPA',
    description: 'Лендинги с высокой конверсией, корпоративные порталы и одностраничные веб-приложения с плавным интерфейсом.',
    tags: ['Vue.js', 'JavaScript / TS', 'HTML5 / CSS3', 'REST API']
  },
  {
    title: 'Корпоративный софт',
    description: 'Внутренние CRM/ERP-системы, десктоп-клиенты для автоматизации бизнеса, учета товаров, клиентов и финансов.',
    tags: ['C#', '.NET', 'PostgreSQL / SQL', 'Архитектура БД']
  },
  {
    title: 'Боты и интеграции',
    description: 'Telegram-боты для приёма заявок и уведомлений, парсинг данных, связка сайтов с внешними сервисами и API.',
    tags: ['Telegram Bot API', 'Python / C#', 'Webhooks', 'Heroku / Linux']
  },
  {
    title: '3D Моделирование',
    description: 'Создание детализированных 3D-моделей объектов и окружения для визуализации, презентаций и цифровых проектов.',
    tags: ['Blender', 'Анимации', 'Текстурирование', '3D-моделирование']
  }
];
</script>

<template>
  <section id="services" class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="section-kicker">Компетенции</span>
          <h2 class="section-title">Чем мы можем помочь</h2>
        </div>
      </div>

      <div class="services-grid">
        <article v-for="service in services" :key="service.title" class="card service-card">
          <h3 class="service-card__title">{{ service.title }}</h3>
          <p class="service-card__desc">{{ service.description }}</p>
          <div class="tags-list">
            <span v-for="tag in service.tags" :key="tag" class="tech-tag">{{ tag }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const team = [
  {
    name: 'Олег',
    initials: 'ОЛ',
    role: 'Frontend & UI/UX разработчик',
    bio: 'Отвечает за архитектуру клиентской части на Vue.js, отзывчивую верстку, анимации и удобство пользовательских сценариев.',
    skills: ['Vue.js', 'UI/UX', 'JavaScript', 'CSS']
  },
  {
    name: 'Миша',
    initials: 'МИ',
    role: 'Backend & Архитектор систем',
    bio: 'Проектирует серверную логику, транзакции, бизнес-процессы корпоративных приложений и взаимодействие с заказчиками.',
    skills: ['C#', '.NET', 'Backend API', 'Бизнес-логика']
  },
  {
    name: 'Александр',
    initials: 'АЛ',
    role: 'Backend, БД & QA-инженер',
    bio: 'Занимается проектированием баз данных, парсингом, интеграциями, тестированием стабильности и контролем качества релизов.',
    skills: ['SQL / PostgreSQL', 'C# / Python', 'QA Testing', 'Интеграции']
  },
  {
    name: 'Арлан',
    initials: 'АР',
    role: 'Fullstack & Инфраструктура',
    bio: 'Связывает фронтенд с сервером, оптимизирует производительность, настраивает деплой на Heroku и серверное окружение.',
    skills: ['Vue.js', 'Деплой / Heroku', 'Оптимизация', 'Git']
  }
];
</script>

<template>
  <section id="team" class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="section-kicker">Команда Zentryx</span>
          <h2 class="section-title">4 специалиста — единый механизм</h2>
          <p class="section-subtitle">
            Мы давно работаем вместе, поэтому не тратим недели на притирку: каждый отвечает за свой
            участок и страхует остальных.
          </p>
        </div>
      </div>

      <div class="team-grid">
        <article v-for="member in team" :key="member.name" class="card team-card">
          <div class="team-card__avatar">{{ member.initials }}</div>
          <h3 class="team-card__name">{{ member.name }}</h3>
          <p class="team-card__role">{{ member.role }}</p>
          <p class="team-card__bio">{{ member.bio }}</p>
          <div class="tags-list">
            <span v-for="skill in member.skills" :key="skill" class="tech-tag">{{ skill }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

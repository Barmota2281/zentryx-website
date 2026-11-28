<script setup>
const steps = [
  {
    num: '01',
    title: 'Брифинг и оценка',
    desc: 'Фиксируем задачу, определяем стек, разбиваем работу на этапы и называем точные сроки без скрытых доплат.'
  },
  {
    num: '02',
    title: 'Прототип и логика',
    desc: 'Проектируем структуру экранов и архитектуру базы данных, чтобы интерфейс был понятен с первого клика.'
  },
  {
    num: '03',
    title: 'Итеративная разработка',
    desc: 'Пишем чистый код и каждые 5–7 дней показываем промежуточное демо, чтобы вы видели реальный прогресс.'
  },
  {
    num: '04',
    title: 'Тестирование и релиз',
    desc: 'Проверяем сценарии работы, деплоим проект на хостинг, передаем исходники и остаемся на связи для поддержки.'
  }
];
</script>

<template>
  <section id="process" class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="section-kicker">Процесс</span>
          <h2 class="section-title">Как строится работа</h2>
        </div>
      </div>

      <div class="steps-grid">
        <article v-for="step in steps" :key="step.num" class="card step-card">
          <span class="step-card__num">{{ step.num }}</span>
          <h3 class="step-card__title">{{ step.title }}</h3>
          <p class="step-card__desc">{{ step.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

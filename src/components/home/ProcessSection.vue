<script setup>
import { useLanguage } from '../../i18n';

const { content } = useLanguage();
const steps = ['01', '02', '03', '04'];
const steps = [
  {
    num: '01',
    duration: '1–2 дня',
    title: 'Брифинг и оценка',
    desc: 'Разбираем задачу, определяем архитектуру и стек, фиксируем этапы и точные сроки без скрытых доплат.'
  },
  {
    num: '02',
    duration: '2–4 дня',
    title: 'Прототип и схема БД',
    desc: 'Проектируем структуру экранов, логику ролей и базу данных, чтобы интерфейс был понятен с первого клика.'
  },
  {
    num: '03',
    duration: 'Цикл 5–7 дней',
    title: 'Итеративная сборка',
    desc: 'Пишем код, верстаем и каждые 5–7 дней показываем рабочее демо, чтобы вы сразу видели прогресс.'
  },
  {
    num: '04',
    duration: 'Релиз',
    title: 'Тесты, деплой и код',
    desc: 'Проверяем сценарии работы, разворачиваем проект на сервере, передаём репозиторий и остаёмся на связи.'
  }
];
</script>

<template>
  <section id="process" class="section">
    <div class="container">
      <div class="section-head">
        <span class="mono-label">03 / {{ content().sectionLabels.process }}</span>
        <h2 class="section-title">{{ content().process.heading }}</h2>
      </div>

      <ol class="timeline">
        <li v-for="(step, index) in content().process.steps" :key="steps[index]" class="timeline-step">
          <div class="timeline-step__axis" aria-hidden="true">
            <span class="timeline-step__node">{{ steps[index] }}</span>
          </div>

          <div class="timeline-step__card">
            <span class="timeline-step__duration">{{ step.duration }}</span>
            <h3 class="timeline-step__title">{{ step.title }}</h3>
            <p class="timeline-step__desc">{{ step.desc }}</p>
          </div>
        </li>
      </ol>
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
  margin-bottom: 44px;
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

.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  position: relative;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 20px;
  right: 20px;
  height: 1px;
  background-color: var(--border-strong);
  z-index: 0;
}

.timeline-step {
  display: flex;
  flex-direction: column;
  gap: 18px;
  position: relative;
  z-index: 1;
}

.timeline-step__axis {
  display: flex;
  align-items: center;
}

.timeline-step__node {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  background-color: var(--surface-elevated);
  border: 1px solid var(--accent);
  color: var(--accent-light);
  font-family: var(--mono), serif;
  font-size: 0.84rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.timeline-step:hover .timeline-step__node {
  background-color: var(--accent);
  color: #FFFFFF;
}

.timeline-step__card {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 22px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s ease;
}

.timeline-step:hover .timeline-step__card {
  border-color: var(--border-strong);
}

.timeline-step__duration {
  font-family: var(--mono), serif;
  font-size: 0.72rem;
  color: var(--accent-light);
  letter-spacing: 0.04em;
  margin-bottom: 10px;
}

.timeline-step__title {
  font-size: 1.05rem;
  font-weight: 600;
  margin: 0 0 8px;
}

.timeline-step__desc {
  font-size: 0.88rem;
  color: var(--text-dim);
  margin: 0;
  line-height: 1.6;
}

@media (max-width: 900px) {
  .timeline {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .timeline::before {
    top: 20px;
    bottom: 20px;
    left: 19px;
    right: auto;
    width: 1px;
    height: auto;
  }

  .timeline-step {
    flex-direction: row;
    align-items: flex-start;
    gap: 16px;
  }

  .timeline-step__card {
    width: 100%;
  }
}
</style>

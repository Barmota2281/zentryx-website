<script setup>
import { useLanguage } from '../../i18n';

const { content } = useLanguage();

const competencies = [
  {
    code: '01',
    icon: 'web',
    title: 'Веб-разработка',
    desc: 'SPA-приложения, корпоративные сайты, порталы и посадочные страницы с чистой архитектурой и адаптивной вёрсткой.',
    timeline: 'от 5 дней',
    price: 'от 120 000 ₸',
    stack: ['Vue 3', 'Vue Router', 'JavaScript / TS', 'REST API']
  },
  {
    code: '02',
    icon: 'software',
    title: 'Корпоративный софт',
    desc: 'Десктоп-приложения и внутренние системы автоматизации: учёт клиентов, транзакций, складских и рабочих процессов.',
    timeline: 'от 14 дней',
    price: 'от 250 000 ₸',
    stack: ['C#', '.NET', 'WPF', 'PostgreSQL']
  },
  {
    code: '03',
    icon: '3d',
    title: '3D-моделирование',
    desc: 'Создание 3D-моделей, предметная визуализация, ассеты для веб-интерфейсов, игр и презентационных материалов.',
    timeline: 'от 3 дней',
    price: 'от 60 000 ₸',
    stack: ['Blender', 'Low / High Poly', 'Текстурирование', 'Рендеринг']
  },
  {
    code: '04',
    icon: 'bots',
    title: 'Боты и интеграции',
    desc: 'Автоматизация уведомлений, парсинг данных, Telegram-боты и связка внутренних сервисов с внешними API.',
    timeline: 'от 3 дней',
    price: 'от 70 000 ₸',
    stack: ['Python', 'C#', 'Telegram API', 'Linux / Docker']
  }
];
</script>

<template>
  <section id="competencies" class="section">
    <div class="container">
      <div class="section-head">
        <span class="mono-label">01 / {{ content().sectionLabels.competencies }}</span>
        <h2 class="section-title">{{ content().competencies.heading }}</h2>
      </div>

      <div class="comp-grid">
        <div v-for="(item, index) in competencies" :key="item.code" class="comp-cell">
          <div class="comp-cell__head">
            <span class="comp-cell__icon" aria-hidden="true">
              <!-- Web -->
              <svg v-if="item.icon === 'web'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 20V9" />
              </svg>
              <!-- Corporate software -->
              <svg v-else-if="item.icon === 'software'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <ellipse cx="12" cy="5" rx="8" ry="3" />
                <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
                <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
              </svg>
              <!-- 3D modeling -->
              <svg v-else-if="item.icon === '3d'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z" />
                <path d="M12 22V11" />
                <path d="M20 6.5L12 11 4 6.5" />
              </svg>
              <!-- Bots & integrations -->
              <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
            </span>

            <div class="comp-cell__estimates">
              <span>{{ content().competencies.items[index].timeline }}</span>
              <span class="comp-cell__price">{{ content().competencies.items[index].price }} {{ item.price.replace(/^от\s*/, '') }}</span>
            </div>
          </div>

          <h3 class="comp-cell__title">{{ content().competencies.items[index].title }}</h3>
          <p class="comp-cell__desc">{{ content().competencies.items[index].desc }}</p>
          <div class="tags">
            <span v-for="tag in item.stack" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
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

.comp-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  border-top: 1px solid var(--border);
  border-left: 1px solid var(--border);
}

.comp-cell {
  padding: 28px;
  background-color: var(--surface);
  border-right: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-direction: column;
}

.comp-cell__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.comp-cell__icon {
  width: 38px;
  height: 38px;
  border-radius: 6px;
  background-color: var(--surface-elevated);
  border: 1px solid var(--border-strong);
  color: var(--accent-light);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.comp-cell__estimates {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--mono), sans-serif;
  font-size: 0.78rem;
  color: var(--text-dim);
  flex-wrap: wrap;
  justify-content: flex-end;
}

.comp-cell__price {
  color: var(--text);
  background: var(--surface-elevated);
  border: 1px solid var(--border-strong);
  padding: 2px 8px;
  border-radius: 4px;
}

.comp-cell__title {
  font-size: 1.18rem;
  margin: 0 0 10px;
}

.comp-cell__desc {
  font-size: 0.92rem;
  color: var(--text-dim);
  margin: 0 0 20px;
  flex-grow: 1;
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

@media (max-width: 768px) {
  .comp-grid {
    grid-template-columns: 1fr;
  }
}
</style>

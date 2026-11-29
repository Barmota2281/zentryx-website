<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../i18n';

const { locale, content } = useLanguage();
const testimonials = [
  {
    id: 'bosstangym',
    index: '01',
    quote:
      'Раньше администраторы вели абонементы в нескольких таблицах и регулярно путались с продлениями. Команда быстро вникла в наши процессы, собрала десктоп-приложение на C# и обучила персонал. Оформление клиента теперь занимает несколько секунд.',
    author: 'Дмитрий К.',
    role: 'Владелец фитнес-клуба',
    projectTitle: 'Система автоматизации фитнес-клуба',
    tag: 'Desktop & Backend'
  },
  {
    id: 'ozonekz',
    index: '02',
    quote:
      'Нужен был понятный сайт, который закрывает вопросы клиентов по безопасности процедуры и сразу переводит в заявку. Понравилось работать напрямую с разработчиками: каждые несколько дней видели готовые экраны и запускали правки без бюрократии.',
    author: 'Руслан М.',
    role: 'Основатель сервиса Ozonekz',
    projectTitle: 'Ozonekz',
    tag: 'Web'
  },
  {
    id: 'hexlykz',
    index: '03',
    quote:
      'Нужно было собрать учебные разделы и справочные материалы в одном быстром интерфейсе. Ребята продумали структуру навигации, и теперь студенты без проблем открывают нужные страницы с любого устройства.',
    author: 'Алина С.',
    role: 'Куратор образовательного проекта',
    projectTitle: 'HexlyKz',
    tag: 'Web-платформа'
  }
];

const localizedTestimonials = computed(() =>
  testimonials.map((item, index) => ({
    ...item,
    ...content().testimonials.items[index],
    tag: locale.value === 'kk'
      ? ['Desktop және Backend', 'Web', 'Web-платформа'][index]
      : item.tag,
    projectTitle: locale.value === 'kk'
      ? ['Фитнес-клубты автоматтандыру жүйесі', 'Ozonekz', 'HexlyKz'][index]
      : item.projectTitle
  }))
);
</script>

<template>
  <section id="testimonials" class="section">
    <div class="container">
      <div class="section-head">
        <span class="mono-label">04 / {{ content().sectionLabels.testimonials }}</span>
        <h2 class="section-title">{{ content().testimonials.heading }}</h2>
      </div>

      <div class="reviews-grid">
        <article v-for="item in localizedTestimonials" :key="item.id" class="review-card">
          <div class="review-card__top">
            <span class="review-card__num">{{ item.index }} // {{ item.tag }}</span>
            <span class="review-card__mark" aria-hidden="true">“</span>
          </div>

          <blockquote class="review-card__quote">
            {{ item.quote }}
          </blockquote>

          <footer class="review-card__footer">
            <div class="review-card__author">
              <strong class="review-card__name">{{ item.author }}</strong>
              <span class="review-card__role">{{ item.role }}</span>
            </div>

            <RouterLink :to="`/projects/${item.id}`" class="review-card__link">
              {{ content().testimonials.project }}: {{ item.projectTitle }}
            </RouterLink>
          </footer>
        </article>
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

.reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.review-card {
  display: flex;
  flex-direction: column;
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 24px;
  transition: border-color 0.2s ease;
}

.review-card:hover {
  border-color: var(--border-strong);
}

.review-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.review-card__num {
  font-family: var(--mono), serif;
  font-size: 0.74rem;
  color: var(--text-dim);
  letter-spacing: 0.04em;
}

.review-card__mark {
  font-family: var(--mono), serif;
  font-size: 1.4rem;
  line-height: 1;
  color: var(--accent-light);
}

.review-card__quote {
  margin: 0 0 24px;
  font-size: 0.92rem;
  color: var(--text);
  line-height: 1.65;
  flex-grow: 1;
}

.review-card__footer {
  padding-top: 16px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.review-card__author {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.review-card__name {
  font-size: 0.95rem;
  color: var(--text);
}

.review-card__role {
  font-size: 0.82rem;
  color: var(--text-dim);
}

.review-card__link {
  font-family: var(--mono), serif;
  font-size: 0.78rem;
  color: var(--accent-light);
  text-decoration: none;
  transition: color 0.15s;
}

.review-card__link:hover {
  color: var(--text);
}

@media (max-width: 960px) {
  .reviews-grid {
    grid-template-columns: 1fr;
  }
}
</style>

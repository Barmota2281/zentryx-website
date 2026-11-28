<script setup>
import { computed, ref } from 'vue';
import FaqSection from '../components/home/FaqSection.vue';
import ProcessSection from '../components/home/ProcessSection.vue';
import TestimonialsSection from '../components/home/TestimonialsSection.vue';
import { projects } from '../data/projects';

const isMobileMenuOpen = ref(false);
const activeHeroTab = ref('fitness-automation');

const heroCases = {
  'fitness-automation': {
    slug: 'fitness-automation',
    tabLabel: '01 CRM / C#',
    windowTitle: 'case://fitness-automation',
    category: 'Desktop & Backend · C# / .NET',
    title: 'Система автоматизации фитнес-клуба',
    metrics: [
      { label: 'Оформление клиента', value: 'секунды' },
      { label: 'Ошибки в кассе', value: 'исключены' }
    ],
    modules: [
      { name: 'База клиентов и поиск', status: 'WPF / SQL' },
      { name: 'Контроль абонементов', status: 'Роли доступа' },
      { name: 'Учёт продаж и аналитика', status: 'REST API' }
    ]
  },
  ozonekz: {
    slug: 'ozonekz',
    tabLabel: '02 WEB / VUE',
    windowTitle: 'case://ozonekz.kz',
    category: 'Коммерческий сайт · Vue 3',
    title: 'Ozonekz — сервис озонирования',
    metrics: [
      { label: 'Мобильный трафик', value: 'адаптивно' },
      { label: 'Обработка заявок', value: 'в 1 клик' }
    ],
    modules: [
      { name: 'Калькулятор стоимости', status: 'Интерактив' },
      { name: 'Блок снятия возражений', status: 'UX-структура' },
      { name: 'Точки входа в мессенджеры', status: 'TG / WA' }
    ]
  }
};

const activeHeroCase = computed(() => heroCases[activeHeroTab.value]);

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

const handleImgError = (e) => {
  e.target.style.display = 'none';
};

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};
</script>

<template>
  <div class="page">
    <!-- Навигация -->
    <header class="header">
      <div class="container header__inner">
        <RouterLink to="/" class="brand">
          <span class="brand__square"></span>
          <span class="brand__name">ZENTRYX</span>
        </RouterLink>

        <nav class="nav" aria-label="Основная навигация">
          <a href="#competencies">Компетенции</a>
          <a href="#projects">Проекты</a>
          <a href="#process">Этапы</a>
          <a href="#testimonials">Отзывы</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Контакты</a>
        </nav>

        <button
          type="button"
          class="menu-toggle"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Открыть меню навигации"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <span>{{ isMobileMenuOpen ? '✕' : '☰' }}</span>
        </button>
      </div>

      <nav v-if="isMobileMenuOpen" class="mobile-nav" aria-label="Мобильная навигация">
        <a href="#competencies" @click="closeMobileMenu">Компетенции</a>
        <a href="#projects" @click="closeMobileMenu">Проекты</a>
        <a href="#process" @click="closeMobileMenu">Этапы</a>
        <a href="#testimonials" @click="closeMobileMenu">Отзывы</a>
        <a href="#faq" @click="closeMobileMenu">FAQ</a>
        <a href="#contact" @click="closeMobileMenu">Контакты</a>
      </nav>
    </header>

    <main>
      <!-- Hero: левая колонка (оффер) + правая колонка (интерактивное превью проекта) -->
      <section class="hero">
        <div class="container hero__grid">
          <div class="hero__main">
            <p class="mono-label">// РАЗРАБОТКА ПО · WEB · 3D</p>
            <h1 class="hero__title">
              Проектируем веб-сервисы, корпоративный софт и 3D-графику под задачи бизнеса.
            </h1>
            <p class="hero__lead">
              Инженерная команда Zentryx. Берём на себя полный цикл: от архитектуры базы данных и
              бэкенда на C# до клиентских интерфейсов на Vue и 3D-ассетов.
            </p>
            <div class="hero__actions">
              <a href="#projects" class="btn btn--primary">Смотреть работы</a>
              <a href="#contact" class="btn btn--ghost">Написать нам</a>
            </div>
          </div>

          <aside class="hero-panel" aria-label="Ключевые проекты">
            <div class="hero-panel__bar">
              <span class="hero-panel__path">{{ activeHeroCase.windowTitle }}</span>
              <div class="hero-panel__tabs" role="tablist" aria-label="Выбор проекта для превью">
                <button
                  v-for="item in Object.values(heroCases)"
                  :key="item.slug"
                  type="button"
                  role="tab"
                  :aria-selected="activeHeroTab === item.slug"
                  :class="[
                    'hero-panel__tab',
                    { 'hero-panel__tab--active': activeHeroTab === item.slug }
                  ]"
                  @click="activeHeroTab = item.slug"
                >
                  {{ item.tabLabel }}
                </button>
              </div>
            </div>

            <div class="hero-panel__body">
              <span class="hero-panel__cat">{{ activeHeroCase.category }}</span>
              <h2 class="hero-panel__title">{{ activeHeroCase.title }}</h2>

              <div class="hero-panel__metrics">
                <div
                  v-for="metric in activeHeroCase.metrics"
                  :key="metric.label"
                  class="hero-metric"
                >
                  <span class="hero-metric__label">{{ metric.label }}</span>
                  <strong class="hero-metric__value">{{ metric.value }}</strong>
                </div>
              </div>

              <div class="hero-panel__modules">
                <div
                  v-for="mod in activeHeroCase.modules"
                  :key="mod.name"
                  class="hero-module"
                >
                  <span class="hero-module__name">
                    <span class="hero-module__dot" aria-hidden="true"></span>
                    {{ mod.name }}
                  </span>
                  <span class="hero-module__status">{{ mod.status }}</span>
                </div>
              </div>

              <div class="hero-panel__footer">
                <RouterLink :to="`/projects/${activeHeroCase.slug}`" class="hero-panel__link">
                  Открыть проект и скриншоты →
                </RouterLink>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <!-- Компетенции (с понятными иконками) -->
      <section id="competencies" class="section">
        <div class="container">
          <div class="section-head">
            <span class="mono-label">01 / КОМПЕТЕНЦИИ</span>
            <h2 class="section-title">Направления, сроки и бюджет</h2>
          </div>

          <div class="comp-grid">
            <div v-for="item in competencies" :key="item.code" class="comp-cell">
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
                <div class="comp-cell__top">
                  <div class="comp-cell__estimates">
                    <span>{{ item.timeline }}</span>
                    <span class="comp-cell__price">{{ item.price }}</span>
                  </div>
                </div>
              </div>

              <h3 class="comp-cell__title">{{ item.title }}</h3>
              <p class="comp-cell__desc">{{ item.desc }}</p>
              <div class="tags">
                <span v-for="tag in item.stack" :key="tag" class="tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Портфолио -->
      <section id="projects" class="section">
        <div class="container">
          <div class="section-head">
            <span class="mono-label">02 / ПОРТФОЛИО</span>
            <h2 class="section-title">Выполненные проекты</h2>
          </div>

          <div class="projects-grid">
            <RouterLink
              v-for="project in projects"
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
                  <span class="project-card__link">Открыть проект и скриншоты →</span>
                </div>
              </div>
            </RouterLink>
          </div>
        </div>
      </section>

      <!-- Этапы работы (горизонтальный таймлайн) -->
      <ProcessSection />

      <!-- Отзывы клиентов -->
      <TestimonialsSection />

      <!-- Частые вопросы (аккордеон) -->
      <FaqSection />

      <!-- Контакты: только мессенджеры, без формы -->
      <section id="contact" class="section">
        <div class="container">
          <div class="contact-panel">
            <div>
              <span class="mono-label">06 / СВЯЗЬ</span>
              <h2 class="section-title">Обсудить задачу</h2>
              <p class="contact-panel__text">
                Напишите напрямую в Telegram или WhatsApp — обсудим требования, стек и сроки без
                лишних созвонов.
              </p>
            </div>

            <div class="contact-panel__links">
              <a
                href="https://wa.me/77000000000"
                target="_blank"
                rel="noopener"
                class="social-link social-link--accent"
              >
                <div>
                  <span class="social-link__label">Мессенджер</span>
                  <strong class="social-link__name">WhatsApp</strong>
                </div>
                <span class="social-link__arrow">↗</span>
              </a>

              <a
                href="https://t.me/your_zentryx_username"
                target="_blank"
                rel="noopener"
                class="social-link"
              >
                <div>
                  <span class="social-link__label">Мессенджер</span>
                  <strong class="social-link__name">Telegram</strong>
                </div>
                <span class="social-link__arrow">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer__inner">
        <span>ZENTRYX</span>
        <span>{{ new Date().getFullYear() }}</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 24px;
}

.mono-label {
  display: block;
  font-family: var(--mono), serif;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: var(--accent-light);
  margin-bottom: 14px;
}

/* Header */
.header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(9, 8, 13, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border);
}

.header__inner {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text);
  font-family: var(--mono), serif;
  font-weight: 700;
  letter-spacing: 0.06em;
  font-size: 0.95rem;
}

.brand__square {
  width: 12px;
  height: 12px;
  background-color: var(--accent);
  display: inline-block;
}

.nav {
  display: flex;
  gap: 24px;
}

.nav a {
  color: var(--text-dim);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.15s;
}

.nav a:hover {
  color: var(--text);
}

.menu-toggle {
  display: none;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  color: var(--text);
  width: 38px;
  height: 38px;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  align-items: center;
  justify-content: center;
}

.mobile-nav {
  display: none;
}

/* Hero */
.hero {
  padding: 84px 0 80px;
  border-bottom: 1px solid var(--border);
}

.hero__grid {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 44px;
  align-items: center;
}

.hero__title {
  font-size: clamp(2rem, 4.1vw, 3.05rem);
  font-weight: 700;
  line-height: 1.14;
  letter-spacing: -0.03em;
  margin: 0 0 20px;
}

.hero__lead {
  font-size: 1.05rem;
  color: var(--text-dim);
  max-width: 580px;
  margin: 0 0 32px;
}

.hero__actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

/* Hero Right Panel (Key Case / Mini-Dashboard) */
.hero-panel {
  background-color: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  overflow: hidden;
}

.hero-panel__bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background-color: var(--surface-elevated);
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}

.hero-panel__path {
  font-family: var(--mono), serif;
  font-size: 0.74rem;
  color: var(--text-dim);
}

.hero-panel__tabs {
  display: flex;
  gap: 6px;
}

.hero-panel__tab {
  background-color: var(--bg);
  border: 1px solid var(--border);
  color: var(--text-dim);
  font-family: var(--mono), serif;
  font-size: 0.72rem;
  padding: 4px 10px;
  border-radius: 4px;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s, background-color 0.15s;
}

.hero-panel__tab:hover {
  color: var(--text);
  border-color: var(--border-strong);
}

.hero-panel__tab--active {
  background-color: var(--accent);
  border-color: var(--accent);
  color: #FFFFFF;
}

.hero-panel__body {
  padding: 22px;
}

.hero-panel__cat {
  display: block;
  font-family: var(--mono), serif;
  font-size: 0.74rem;
  color: var(--accent-light);
  margin-bottom: 6px;
}

.hero-panel__title {
  font-size: 1.15rem;
  font-weight: 600;
  margin: 0 0 18px;
  letter-spacing: -0.01em;
}

.hero-panel__metrics {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}

.hero-metric {
  background-color: var(--bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.hero-metric__label {
  font-size: 0.76rem;
  color: var(--text-dim);
}

.hero-metric__value {
  font-family: var(--mono), serif;
  font-size: 0.96rem;
  color: var(--text);
}

.hero-panel__modules {
  border: 1px solid var(--border);
  border-radius: 6px;
  background-color: var(--bg);
  margin-bottom: 18px;
}

.hero-module {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--border);
  font-size: 0.84rem;
}

.hero-module:last-child {
  border-bottom: none;
}

.hero-module__name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text);
}

.hero-module__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--accent-light);
  flex-shrink: 0;
}

.hero-module__status {
  font-family: var(--mono), serif;
  font-size: 0.72rem;
  color: var(--text-dim);
  white-space: nowrap;
}

.hero-panel__footer {
  display: flex;
  justify-content: flex-end;
}

.hero-panel__link {
  font-family: var(--mono), serif;
  font-size: 0.8rem;
  color: var(--accent-light);
  text-decoration: none;
  transition: color 0.15s;
}

.hero-panel__link:hover {
  color: var(--text);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 22px;
  font-size: 0.92rem;
  font-weight: 600;
  border-radius: 6px;
  text-decoration: none;
  transition: background-color 0.15s, border-color 0.15s;
}

.btn--primary {
  background-color: var(--accent);
  color: #FFFFFF;
}

.btn--primary:hover {
  background-color: #6D28D9;
}

.btn--ghost {
  background-color: transparent;
  color: var(--text);
  border: 1px solid var(--border-strong);
}

.btn--ghost:hover {
  border-color: var(--accent-light);
  background-color: var(--surface);
}

/* Sections */
.section {
  padding: 80px 0;
  border-bottom: 1px solid var(--border);
  scroll-margin-top: 72px;
}

.section-head {
  margin-bottom: 40px;
}

.section-title {
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0;
}

/* Projects */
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

/* Competencies Grid (Architectural 1px grid) */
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
}

.comp-cell__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.comp-cell__code {
  font-family: var(--mono), serif;
  font-size: 0.8rem;
  color: var(--accent-light);
}

.comp-cell__estimates {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--mono), sans-serif;
  font-size: 0.78rem;
  color: var(--text-dim);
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

/* Contact Panel */
.contact-panel {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 36px;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 32px;
  align-items: center;
}

.contact-panel__text {
  color: var(--text-dim);
  margin: 12px 0 0;
  max-width: 460px;
}

.contact-panel__links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.social-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-radius: 6px;
  background-color: var(--bg);
  border: 1px solid var(--border-strong);
  color: var(--text);
  text-decoration: none;
  transition: border-color 0.15s, background-color 0.15s;
}

.social-link:hover {
  border-color: var(--accent-light);
  background-color: var(--surface-elevated);
}

.social-link--accent {
  border-color: var(--accent);
}

.social-link__label {
  display: block;
  font-family: var(--mono), serif;
  font-size: 0.72rem;
  color: var(--text-dim);
  margin-bottom: 2px;
}

.social-link__name {
  font-size: 1.05rem;
}

.social-link__arrow {
  font-family: var(--mono), serif;
  font-size: 1.1rem;
  color: var(--accent-light);
}

/* Footer */
.footer {
  padding: 28px 0;
}

.footer__inner {
  display: flex;
  justify-content: space-between;
  font-family: var(--mono), serif;
  font-size: 0.8rem;
  color: var(--text-dim);
}

@media (max-width: 960px) {
  .hero {
    padding: 64px 0;
  }

  .hero__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

@media (max-width: 820px) {
  .nav {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .mobile-nav {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--border);
    background: var(--surface);
    padding: 12px 24px 16px;
    gap: 10px;
  }

  .mobile-nav a {
    color: var(--text-dim);
    text-decoration: none;
    font-size: 0.95rem;
    padding: 6px 0;
  }

  .mobile-nav a:hover {
    color: var(--text);
  }
}

@media (max-width: 768px) {
  .comp-grid {
    grid-template-columns: 1fr;
  }

  .contact-panel {
    grid-template-columns: 1fr;
    padding: 24px;
  }
}
</style>
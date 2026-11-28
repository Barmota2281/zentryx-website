<script setup>
import { projects } from '../data/projects';

const competencies = [
  {
    code: '01',
    title: 'Веб-разработка',
    desc: 'SPA-приложения, корпоративные сайты, порталы и посадочные страницы с чистой архитектурой и адаптивной вёрсткой.',
    stack: ['Vue 3', 'Vue Router', 'JavaScript / TS', 'REST API']
  },
  {
    code: '02',
    title: 'Корпоративный софт',
    desc: 'Десктоп-приложения и внутренние системы автоматизации: учёт клиентов, транзакций, складских и рабочих процессов.',
    stack: ['C#', '.NET', 'WPF', 'PostgreSQL']
  },
  {
    code: '03',
    title: '3D-моделирование',
    desc: 'Создание 3D-моделей, предметная визуализация, ассеты для веб-интерфейсов, игр и презентационных материалов.',
    stack: ['Blender', 'Low / High Poly', 'Текстурирование', 'Рендеринг']
  },
  {
    code: '04',
    title: 'Боты и интеграции',
    desc: 'Автоматизация уведомлений, парсинг данных, Telegram-боты и связка внутренних сервисов с внешними API.',
    stack: ['Python', 'C#', 'Telegram API', 'Linux / Docker']
  }
];

const handleImgError = (e) => {
  e.target.style.display = 'none';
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

        <nav class="nav">
          <a href="#projects">Проекты</a>
          <a href="#competencies">Компетенции</a>
          <a href="#contact">Контакты</a>
        </nav>
      </div>
    </header>

    <main>
      <!-- Hero: строгий, левосторонний, без воды и статов -->
      <section class="hero">
        <div class="container">
          <p class="mono-label">// РАЗРАБОТКА ПО · WEB · 3D</p>
          <h1 class="hero__title">
            Проектируем веб-сервисы, корпоративный софт и 3D-графику под задачи бизнеса.
          </h1>
          <p class="hero__lead">
            Инженерная команда Zentryx. Берём на себя полный цикл: от архитектуры базы данных и бэкенда на C# до клиентских интерфейсов на Vue и 3D-ассетов.
          </p>
          <div class="hero__actions">
            <a href="#projects" class="btn btn--primary">Смотреть работы</a>
            <a href="#contact" class="btn btn--ghost">Написать нам</a>
          </div>
        </div>
      </section>

      <!-- Портфолио -->
      <section id="projects" class="section">
        <div class="container">
          <div class="section-head">
            <span class="mono-label">01 / ПОРТФОЛИО</span>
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
                  <span class="project-card__link">Открыть кейс и скриншоты →</span>
                </div>
              </div>
            </RouterLink>
          </div>
        </div>
      </section>

      <!-- Компетенции (включая 3D-моделирование) -->
      <section id="competencies" class="section">
        <div class="container">
          <div class="section-head">
            <span class="mono-label">02 / КОМПЕТЕНЦИИ</span>
            <h2 class="section-title">Направления работы</h2>
          </div>

          <div class="comp-grid">
            <div v-for="item in competencies" :key="item.code" class="comp-cell">
              <span class="comp-cell__code">{{ item.code }}</span>
              <h3 class="comp-cell__title">{{ item.title }}</h3>
              <p class="comp-cell__desc">{{ item.desc }}</p>
              <div class="tags">
                <span v-for="tag in item.stack" :key="tag" class="tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Контакты: только мессенджеры, без формы -->
      <section id="contact" class="section">
        <div class="container">
          <div class="contact-panel">
            <div>
              <span class="mono-label">03 / СВЯЗЬ</span>
              <h2 class="section-title">Обсудить задачу</h2>
              <p class="contact-panel__text">
                Напишите напрямую в Telegram или WhatsApp — обсудим требования, стек и сроки без лишних созвонов.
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
  gap: 28px;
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

/* Hero */
.hero {
  padding: 96px 0 84px;
  border-bottom: 1px solid var(--border);
}

.hero__title {
  font-size: clamp(2rem, 4.4vw, 3.25rem);
  font-weight: 700;
  line-height: 1.14;
  letter-spacing: -0.03em;
  max-width: 820px;
  margin: 0 0 22px;
}

.hero__lead {
  font-size: 1.08rem;
  color: var(--text-dim);
  max-width: 620px;
  margin: 0 0 36px;
}

.hero__actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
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
  font-family: var(--mono),serif;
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
  font-family: var(--mono),serif;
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
  font-family: var(--mono),serif;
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

.comp-cell__code {
  font-family: var(--mono),serif;
  font-size: 0.8rem;
  color: var(--accent-light);
  margin-bottom: 14px;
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
  font-family: var(--mono),serif;
  font-size: 0.72rem;
  color: var(--text-dim);
  margin-bottom: 2px;
}

.social-link__name {
  font-size: 1.05rem;
}

.social-link__arrow {
  font-family: var(--mono),serif;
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
  font-family: var(--mono),serif;
  font-size: 0.8rem;
  color: var(--text-dim);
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
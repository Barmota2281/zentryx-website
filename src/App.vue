<script setup>
import { ref, computed } from 'vue';

// Фильтрация проектов
const activeFilter = ref('all');
const selectedProject = ref(null);

const filters = [
  { id: 'all', label: 'Все проекты' },
  { id: 'commercial', label: 'Коммерческие' },
  { id: 'web', label: 'Веб-сервисы' },
  { id: 'desktop', label: 'Корпоративный софт' }
];

// Кейсы портфолио Zentryx
const projects = [
  {
    id: 'fitness-crm',
    title: 'Система автоматизации фитнес-клуба',
    badge: 'Коммерческий заказ',
    badgeType: 'commercial',
    categories: ['commercial', 'desktop'],
    shortDesc: 'Корпоративное десктоп-приложение и серверная часть для управления базой клиентов, абонементами и расписанием тренировок.',
    task: 'Заменить разрозненные таблицы и ручной учет в фитнес-клубе на единую отказоустойчивую систему для администраторов и руководства.',
    solution: 'Разработали клиентское приложение на C# с быстрым поиском клиентов, учетом продаж, контролем посещений, разграничением прав доступа и интеграцией с базами данных.',
    result: 'Ускорили обслуживание клиентов на ресепшене, исключили ошибки при расчете абонементов и обеспечили прозрачную аналитику для владельца клуба.',
    stack: ['C#', '.NET', 'WPF / Desktop', 'SQL', 'REST API'],
    accentColor: '#7C3AED'
  },
  {
    id: 'ozonekz',
    title: 'Ozonekz — сервис озонирования',
    badge: 'Коммерческий заказ',
    badgeType: 'commercial',
    categories: ['commercial', 'web'],
    shortDesc: 'Продающий веб-сайт для компании по профессиональной дезинфекции и озонированию помещений с высокой конверсией в заявку.',
    task: 'Создать современный, быстрый и понятный сайт, который закрывает возражения клиентов по безопасности процедуры и стимулирует оставить заявку.',
    solution: 'Спроектировали структуру посадочной страницы, адаптировали интерфейс под мобильные устройства, добавили расчет стоимости и быструю форму обратной связи.',
    result: 'Заказчик получил готовый инструмент привлечения клиентов с высокой скоростью загрузки и удобной обработкой входящих обращений.',
    stack: ['Vue.js', 'JavaScript', 'HTML5 / CSS3', 'Responsive UI'],
    accentColor: '#38BDF8'
  },
  {
    id: 'hexlykz',
    title: 'HexlyKz — цифровой портал колледжа',
    badge: 'Образовательный портал',
    badgeType: 'portal',
    categories: ['web'],
    shortDesc: 'Информационно-образовательная веб-платформа для структурирования учебных материалов и навигации студентов и преподавателей.',
    task: 'Объединить учебные разделы, справочную информацию и ресурсы колледжа в едином современном веб-интерфейсе.',
    solution: 'Разработали SPA-приложение с продуманной архитектурой компонентов, быстрой навигацией без перезагрузки страниц и адаптивной сеткой.',
    result: 'Создана масштабируемая платформа, упрощающая доступ к образовательному контенту с любых устройств.',
    stack: ['Vue.js', 'Vue Router', 'JavaScript', 'Modern CSS'],
    accentColor: '#A855F7'
  }
];

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') return projects;
  return projects.filter((project) => project.categories.includes(activeFilter.value));
});

const openProjectModal = (project) => {
  selectedProject.value = project;
  document.body.style.overflow = 'hidden';
};

const closeProjectModal = () => {
  selectedProject.value = null;
  document.body.style.overflow = '';
};

// Услуги студии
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
  }
];

// Команда Zentryx (4 инженера)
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

// Этапы работы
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

// Форма обратной связи
const form = ref({
  name: '',
  contact: '',
  message: ''
});

const isSubmitting = ref(false);
const submitStatus = ref('');

const handleSubmit = async () => {
  if (!form.value.name.trim() || !form.value.contact.trim()) return;

  isSubmitting.value = true;
  submitStatus.value = '';

  try {
    // Пример интеграции с Telegram Bot API (замените TOKEN и CHAT_ID на свои):
    /*
    const BOT_TOKEN = 'YOUR_BOT_TOKEN';
    const CHAT_ID = 'YOUR_CHAT_ID';
    const text = `🚀 Новая заявка Zentryx:\n👤 Имя: ${form.value.name}\n📱 Контакт: ${form.value.contact}\n📝 Задача: ${form.value.message || 'Не указана'}`;
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text })
    });
    */

    // Имитация отправки для демо-шаблона
    await new Promise((resolve) => setTimeout(resolve, 600));

    submitStatus.value = 'success';
    form.value = { name: '', contact: '', message: '' };
  } catch (error) {
    submitStatus.value = 'error';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div class="zentryx-app">
    <!-- Фоновое свечение -->
    <div class="ambient-glow ambient-glow--top"></div>
    <div class="ambient-glow ambient-glow--bottom"></div>

    <!-- Навигация -->
    <header class="navbar">
      <div class="container navbar__inner">
        <a href="#" class="logo">
          <span class="logo__mark">Z</span>
          <span class="logo__text">Zentryx</span>
        </a>

        <nav class="nav-links">
          <a href="#projects">Кейсы</a>
          <a href="#services">Услуги</a>
          <a href="#team">Команда</a>
          <a href="#process">Этапы</a>
        </nav>

        <a href="#contact" class="btn btn--sm btn--primary">Обсудить проект</a>
      </div>
    </header>

    <main>
      <!-- 1. Hero-блок -->
      <section class="hero">
        <div class="container hero__content">
          <div class="pill-badge">
            <span class="pill-badge__dot"></span>
            Студия веб-разработки и корпоративного софта
          </div>

          <h1 class="hero__title">
            Создаём <span class="text-gradient">веб-сервисы и софт</span>, который автоматизирует бизнес
          </h1>

          <p class="hero__subtitle">
            Zentryx — слаженная команда из 4 инженеров. Разрабатываем сайты, SPA на Vue.js и корпоративные системы на C# под ключ: вы общаетесь напрямую с разработчиками без менеджеров и переплат.
          </p>

          <div class="hero__actions">
            <a href="#contact" class="btn btn--primary btn--lg">Обсудить задачу</a>
            <a href="#projects" class="btn btn--secondary btn--lg">Смотреть портфолио</a>
          </div>

          <div class="hero__stats">
            <div class="stat-item">
              <span class="stat-item__value">4</span>
              <span class="stat-item__label">разработчика в ядре команды</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-item__value">Web + C#</span>
              <span class="stat-item__label">от лендингов до десктоп-CRM</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-item__value">5–7 дней</span>
              <span class="stat-item__label">цикл демонстрации прогресса</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Портфолио -->
      <section id="projects" class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-kicker">Портфолио</span>
              <h2 class="section-title">Реализованные проекты</h2>
            </div>

            <div class="filter-tabs">
              <button
                  v-for="filter in filters"
                  :key="filter.id"
                  :class="['filter-btn', { 'filter-btn--active': activeFilter === filter.id }]"
                  @click="activeFilter = filter.id"
              >
                {{ filter.label }}
              </button>
            </div>
          </div>

          <div class="projects-grid">
            <article
                v-for="project in filteredProjects"
                :key="project.id"
                class="card project-card"
                @click="openProjectModal(project)"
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
                <span class="project-card__arrow">↗</span>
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
            </article>
          </div>
        </div>
      </section>

      <!-- 3. Услуги -->
      <section id="services" class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-kicker">Компетенции</span>
              <h2 class="section-title">Чем мы можем помочь</h2>
            </div>
          </div>

          <div class="services-grid">
            <div v-for="service in services" :key="service.title" class="card service-card">
              <h3 class="service-card__title">{{ service.title }}</h3>
              <p class="service-card__desc">{{ service.description }}</p>
              <div class="tags-list">
                <span v-for="tag in service.tags" :key="tag" class="tech-tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Команда -->
      <section id="team" class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-kicker">Команда Zentryx</span>
              <h2 class="section-title">4 специалиста — единый механизм</h2>
              <p class="section-subtitle">
                Мы давно работаем вместе, поэтому не тратим недели на притирку: каждый отвечает за свой участок и страхует остальных.
              </p>
            </div>
          </div>

          <div class="team-grid">
            <div v-for="member in team" :key="member.name" class="card team-card">
              <div class="team-card__avatar">{{ member.initials }}</div>
              <h3 class="team-card__name">{{ member.name }}</h3>
              <p class="team-card__role">{{ member.role }}</p>
              <p class="team-card__bio">{{ member.bio }}</p>
              <div class="tags-list">
                <span v-for="skill in member.skills" :key="skill" class="tech-tag">{{ skill }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Этапы работы -->
      <section id="process" class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-kicker">Процесс</span>
              <h2 class="section-title">Как строится работа</h2>
            </div>
          </div>

          <div class="steps-grid">
            <div v-for="step in steps" :key="step.num" class="card step-card">
              <span class="step-card__num">{{ step.num }}</span>
              <h3 class="step-card__title">{{ step.title }}</h3>
              <p class="step-card__desc">{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Контакты -->
      <section id="contact" class="section section--contact">
        <div class="container">
          <div class="contact-box">
            <div class="contact-box__info">
              <span class="section-kicker">Связаться с нами</span>
              <h2 class="section-title">Готовы обсудить ваш проект</h2>
              <p class="contact-box__desc">
                Опишите задачу в двух словах или напишите напрямую в мессенджер — ответим в течение часа, подскажем оптимальный стек и оценим сроки.
              </p>

              <div class="messengers">
                <a href="https://t.me/your_zentryx_username" target="_blank" rel="noopener" class="messenger-btn">
                  <span>Написать в Telegram</span>
                  <span>→</span>
                </a>
                <a href="https://wa.me/77000000000" target="_blank" rel="noopener" class="messenger-btn messenger-btn--outline">
                  <span>Написать в WhatsApp</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            <form class="contact-form" @submit.prevent="handleSubmit">
              <div class="form-group">
                <label for="name">Ваше имя</label>
                <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    placeholder="Например, Алексей"
                    required
                />
              </div>

              <div class="form-group">
                <label for="contact-input">Telegram или телефон</label>
                <input
                    id="contact-input"
                    v-model="form.contact"
                    type="text"
                    placeholder="@username или +7 (___) ___-__-__"
                    required
                />
              </div>

              <div class="form-group">
                <label for="message">Коротко о задаче</label>
                <textarea
                    id="message"
                    v-model="form.message"
                    rows="3"
                    placeholder="Нужен сайт для компании / система учета / интеграция..."
                ></textarea>
              </div>

              <button type="submit" class="btn btn--primary btn--full" :disabled="isSubmitting">
                {{ isSubmitting ? 'Отправляем...' : 'Отправить заявку' }}
              </button>

              <p v-if="submitStatus === 'success'" class="form-feedback form-feedback--ok">
                Заявка принята! Мы скоро свяжемся с вами.
              </p>
              <p v-if="submitStatus === 'error'" class="form-feedback form-feedback--err">
                Ошибка отправки. Напишите нам напрямую в Telegram.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer__inner">
        <span class="logo__text">Zentryx</span>
        <span class="footer__copy">© {{ new Date().getFullYear() }} Zentryx. Веб-разработка и автоматизация бизнеса.</span>
      </div>
    </footer>

    <!-- Модальное окно детального разбора кейса -->
    <div v-if="selectedProject" class="modal-backdrop" @click.self="closeProjectModal">
      <div class="modal-card">
        <button class="modal-close" aria-label="Закрыть" @click="closeProjectModal">✕</button>

        <span
            :class="[
            'status-badge',
            selectedProject.badgeType === 'commercial' ? 'status-badge--cyan' : 'status-badge--violet'
          ]"
        >
          {{ selectedProject.badge }}
        </span>

        <h3 class="modal-title">{{ selectedProject.title }}</h3>

        <div class="modal-blocks">
          <div class="modal-block">
            <h4>Задача</h4>
            <p>{{ selectedProject.task }}</p>
          </div>
          <div class="modal-block">
            <h4>Решение</h4>
            <p>{{ selectedProject.solution }}</p>
          </div>
          <div class="modal-block">
            <h4>Результат</h4>
            <p>{{ selectedProject.result }}</p>
          </div>
        </div>

        <div class="modal-footer">
          <div class="tags-list">
            <span v-for="tech in selectedProject.stack" :key="tech" class="tech-tag">{{ tech }}</span>
          </div>
          <a href="#contact" class="btn btn--primary btn--sm" @click="closeProjectModal">
            Хочу похожий проект
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Палитра Obsidian Violet */
.zentryx-app {
  --bg-primary: #0B0914;
  --bg-surface: #151126;
  --bg-surface-hover: #1C1633;
  --border-subtle: #2A224A;
  --accent-primary: #7C3AED;
  --accent-hover: #A855F7;
  --accent-secondary: #38BDF8;
  --text-main: #F8FAFC;
  --text-muted: #94A3B8;
  --gradient-hero: linear-gradient(135deg, #C084FC 0%, #7C3AED 55%, #38BDF8 100%);

  min-height: 100vh;
  background-color: var(--bg-primary);
  color: var(--text-main);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  position: relative;
  overflow-x: hidden;
}

.zentryx-app * {
  box-sizing: border-box;
}

.container {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
  position: relative;
  z-index: 1;
}

/* Фоновые блики */
.ambient-glow {
  position: absolute;
  width: 560px;
  height: 560px;
  border-radius: 50%;
  filter: blur(140px);
  pointer-events: none;
  opacity: 0.25;
  z-index: 0;
}

.ambient-glow--top {
  top: -180px;
  left: 50%;
  transform: translateX(-50%);
  background: radial-gradient(circle, #7C3AED 0%, transparent 70%);
}

.ambient-glow--bottom {
  bottom: 80px;
  right: -120px;
  background: radial-gradient(circle, #38BDF8 0%, transparent 70%);
  opacity: 0.15;
}

/* Кнопки */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 10px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}

.btn--sm {
  padding: 9px 16px;
  font-size: 0.9rem;
}

.btn--lg {
  padding: 14px 26px;
  font-size: 1rem;
}

.btn--full {
  width: 100%;
  padding: 14px;
  font-size: 1rem;
}

.btn--primary {
  background-color: var(--accent-primary);
  color: #FFFFFF;
  box-shadow: 0 4px 20px rgba(124, 58, 237, 0.35);
}

.btn--primary:hover:not(:disabled) {
  background-color: var(--accent-hover);
  transform: translateY(-1px);
}

.btn--primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn--secondary {
  background-color: var(--bg-surface);
  color: var(--text-main);
  border-color: var(--border-subtle);
}

.btn--secondary:hover {
  border-color: var(--accent-hover);
  background-color: var(--bg-surface-hover);
}

/* Навигация */
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(11, 9, 20, 0.82);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-subtle);
}

.navbar__inner {
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text-main);
}

.logo__mark {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--gradient-hero);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.1rem;
  color: #FFFFFF;
}

.logo__text {
  font-weight: 700;
  font-size: 1.25rem;
  letter-spacing: -0.02em;
}

.nav-links {
  display: flex;
  gap: 28px;
}

.nav-links a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: var(--text-main);
}

/* Hero */
.hero {
  padding: 96px 0 72px;
  text-align: center;
}

.hero__content {
  max-width: 820px;
}

.pill-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  color: var(--text-muted);
  font-size: 0.85rem;
  margin-bottom: 24px;
}

.pill-badge__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--accent-hover);
  box-shadow: 0 0 10px var(--accent-hover);
}

.hero__title {
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 0 0 20px;
}

.text-gradient {
  background: var(--gradient-hero);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero__subtitle {
  font-size: 1.12rem;
  color: var(--text-muted);
  max-width: 660px;
  margin: 0 auto 36px;
}

.hero__actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 56px;
}

.hero__stats {
  display: inline-flex;
  align-items: center;
  gap: 28px;
  padding: 18px 32px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

.stat-item {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.stat-item__value {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-main);
}

.stat-item__label {
  font-size: 0.82rem;
  color: var(--text-muted);
}

.stat-divider {
  width: 1px;
  height: 32px;
  background-color: var(--border-subtle);
}

/* Общие секции и карточки */
.section {
  padding: 72px 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 36px;
  flex-wrap: wrap;
}

.section-kicker {
  display: block;
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-hover);
  margin-bottom: 8px;
}

.section-title {
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.02em;
}

.section-subtitle {
  color: var(--text-muted);
  margin: 10px 0 0;
  max-width: 620px;
}

.card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  padding: 26px;
  transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.card:hover {
  border-color: var(--accent-primary);
  background-color: var(--bg-surface-hover);
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-tag {
  font-size: 0.78rem;
  padding: 4px 10px;
  border-radius: 6px;
  background: rgba(124, 58, 237, 0.14);
  color: #D8B4FE;
  border: 1px solid rgba(168, 85, 247, 0.25);
}

/* Портфолио */
.filter-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-btn {
  background: var(--bg-surface);
  color: var(--text-muted);
  border: 1px solid var(--border-subtle);
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 0.88rem;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn:hover {
  color: var(--text-main);
  border-color: var(--accent-hover);
}

.filter-btn--active {
  background: var(--accent-primary);
  color: #FFFFFF;
  border-color: var(--accent-primary);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
}

.project-card {
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.project-card:hover {
  transform: translateY(-4px);
}

.project-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.status-badge {
  font-size: 0.76rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
}

.status-badge--cyan {
  background: rgba(56, 189, 248, 0.14);
  color: var(--accent-secondary);
  border: 1px solid rgba(56, 189, 248, 0.3);
}

.status-badge--violet {
  background: rgba(168, 85, 247, 0.14);
  color: #C084FC;
  border: 1px solid rgba(168, 85, 247, 0.3);
}

.project-card__arrow {
  color: var(--text-muted);
  font-size: 1.1rem;
}

.project-card__title {
  font-size: 1.25rem;
  margin: 0 0 10px;
}

.project-card__desc {
  color: var(--text-muted);
  font-size: 0.94rem;
  margin: 0 0 24px;
  flex-grow: 1;
}

.project-card__footer {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border-subtle);
}

.project-card__more {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--accent-hover);
}

/* Услуги */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.service-card__title {
  font-size: 1.2rem;
  margin: 0 0 10px;
}

.service-card__desc {
  color: var(--text-muted);
  font-size: 0.94rem;
  margin: 0 0 20px;
}

/* Команда */
.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(245px, 1fr));
  gap: 20px;
}

.team-card__avatar {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: linear-gradient(135deg, #7C3AED 0%, #3B0764 100%);
  border: 1px solid var(--accent-hover);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.05rem;
  color: #FFFFFF;
  margin-bottom: 16px;
}

.team-card__name {
  font-size: 1.18rem;
  margin: 0 0 4px;
}

.team-card__role {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent-secondary);
  margin: 0 0 12px;
}

.team-card__bio {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin: 0 0 18px;
}

/* Этапы */
.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}

.step-card__num {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 800;
  color: var(--accent-hover);
  background: rgba(124, 58, 237, 0.16);
  padding: 4px 10px;
  border-radius: 6px;
  margin-bottom: 14px;
}

.step-card__title {
  font-size: 1.1rem;
  margin: 0 0 8px;
}

.step-card__desc {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin: 0;
}

/* Контакты */
.contact-box {
  background: linear-gradient(145deg, #151126 0%, #1B1433 100%);
  border: 1px solid var(--border-subtle);
  border-radius: 20px;
  padding: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.contact-box__desc {
  color: var(--text-muted);
  margin: 14px 0 28px;
}

.messengers {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.messenger-btn {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  border-radius: 12px;
  background: rgba(124, 58, 237, 0.18);
  border: 1px solid var(--accent-primary);
  color: var(--text-main);
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s;
}

.messenger-btn:hover {
  background: var(--accent-primary);
}

.messenger-btn--outline {
  background: var(--bg-primary);
  border-color: var(--border-subtle);
}

.messenger-btn--outline:hover {
  border-color: var(--accent-secondary);
  background: rgba(56, 189, 248, 0.1);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.form-group input,
.form-group textarea {
  background: var(--bg-primary);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  padding: 12px 14px;
  color: var(--text-main);
  font-family: inherit;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--accent-hover);
}

.form-feedback {
  font-size: 0.88rem;
  margin: 4px 0 0;
  text-align: center;
}

.form-feedback--ok {
  color: #4ADE80;
}

.form-feedback--err {
  color: #F87171;
}

/* Футер */
.footer {
  border-top: 1px solid var(--border-subtle);
  padding: 28px 0;
  margin-top: 40px;
}

.footer__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.footer__copy {
  color: var(--text-muted);
  font-size: 0.88rem;
}

/* Модальное окно */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(6, 4, 14, 0.82);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 100;
}

.modal-card {
  background: var(--bg-surface);
  border: 1px solid var(--accent-primary);
  border-radius: 20px;
  max-width: 620px;
  width: 100%;
  padding: 32px;
  position: relative;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  background: var(--bg-primary);
  border: 1px solid var(--border-subtle);
  color: var(--text-muted);
  width: 34px;
  height: 34px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
}

.modal-close:hover {
  color: var(--text-main);
  border-color: var(--accent-hover);
}

.modal-title {
  font-size: 1.5rem;
  margin: 14px 0 22px;
}

.modal-blocks {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.modal-block {
  background: var(--bg-primary);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 14px 16px;
}

.modal-block h4 {
  margin: 0 0 6px;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--accent-hover);
}

.modal-block p {
  margin: 0;
  font-size: 0.94rem;
  color: var(--text-main);
}

.modal-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

@media (max-width: 820px) {
  .nav-links {
    display: none;
  }

  .contact-box {
    grid-template-columns: 1fr;
    padding: 26px;
  }

  .stat-divider {
    display: none;
  }
}
</style>
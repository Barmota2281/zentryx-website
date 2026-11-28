<script setup>
import { computed, ref } from 'vue';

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
</script>

<template>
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

/* Hero Right Panel */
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

@media (max-width: 960px) {
  .hero {
    padding: 64px 0;
  }

  .hero__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>

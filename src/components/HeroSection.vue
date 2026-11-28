<template>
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
        Zentryx — слаженная команда из 4 инженеров. Разрабатываем сайты, SPA на Vue.js и корпоративные
        системы на C# под ключ: вы общаетесь напрямую с разработчиками без менеджеров и переплат.
      </p>

      <div class="hero__actions">
        <RouterLink to="/#contact" class="btn btn--primary btn--lg">Обсудить задачу</RouterLink>
        <RouterLink to="/#projects" class="btn btn--secondary btn--lg">
          Смотреть портфолио
        </RouterLink>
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
</template>

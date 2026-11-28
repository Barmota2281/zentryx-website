<template>
  <header class="navbar">
    <div class="container navbar__inner">
      <RouterLink to="/" class="logo" aria-label="Zentryx — на главную">
        <span class="logo__mark">Z</span>
        <span class="logo__text">Zentryx</span>
      </RouterLink>

      <nav class="nav-links" aria-label="Основная навигация">
        <RouterLink to="/#projects">Кейсы</RouterLink>
        <RouterLink to="/#services">Услуги</RouterLink>
        <RouterLink to="/#team">Команда</RouterLink>
        <RouterLink to="/#process">Этапы</RouterLink>
      </nav>

      <RouterLink to="/#contact" class="btn btn--sm btn--primary">
        Обсудить проект
      </RouterLink>
    </div>
  </header>
</template>

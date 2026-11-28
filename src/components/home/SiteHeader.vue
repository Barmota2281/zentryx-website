<script setup>
import { ref } from 'vue';

const isMobileMenuOpen = ref(false);

const navItems = [
  { href: '#competencies', label: 'Компетенции' },
  { href: '#projects', label: 'Проекты' },
  { href: '#process', label: 'Этапы' },
  { href: '#testimonials', label: 'Отзывы' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Контакты' }
];

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <RouterLink to="/" class="brand">
        <span class="brand__square"></span>
        <span class="brand__name">ZENTRYX</span>
      </RouterLink>

      <nav class="nav" aria-label="Основная навигация">
        <a v-for="item in navItems" :key="item.href" :href="item.href">
          {{ item.label }}
        </a>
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
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        @click="closeMobileMenu"
      >
        {{ item.label }}
      </a>
    </nav>
  </header>
</template>

<style scoped>
.container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 24px;
}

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
</style>

<script setup>
import { ref } from 'vue';
import { useLanguage } from '../../i18n';

const isMobileMenuOpen = ref(false);
const { locale, content, setLocale } = useLanguage();
const languageOptions = [
  { code: 'ru', label: 'RU' },
  { code: 'kk', label: 'KZ' }
];

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <RouterLink to="/" class="brand">
        <svg class="brand__logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
          <path d="M16 10H35V20H10V16L16 10Z" fill="#9D6BFF" />
          <path d="M38 10H54V21L36 39H23L38 24V10Z" fill="#7C3AED" />
          <path d="M28 25H41L26 40V54H10V43L28 25Z" fill="#7C3AED" />
          <path d="M29 44H54V48L48 54H29V44Z" fill="#6D28D9" />
        </svg>
        <span class="brand__name">ZENTRYX</span>
      </RouterLink>

      <nav class="nav" :aria-label="content().nav.main">
        <a href="#competencies">{{ content().nav.competencies }}</a>
        <a href="#projects">{{ content().nav.projects }}</a>
        <a href="#process">{{ content().nav.process }}</a>
        <a href="#testimonials">{{ content().nav.testimonials }}</a>
        <a href="#faq">{{ content().nav.faq }}</a>
        <a href="#contact">{{ content().nav.contact }}</a>
      </nav>

      <div class="language-switch" role="group" :aria-label="content().nav.language">
        <button
          v-for="language in languageOptions"
          :key="language.code"
          type="button"
          :class="{ 'language-switch__button--active': locale === language.code }"
          :aria-pressed="locale === language.code"
          @click="setLocale(language.code)"
        >
          {{ language.label }}
        </button>
      </div>

      <button
        type="button"
        class="menu-toggle"
        :aria-expanded="isMobileMenuOpen"
        :aria-label="content().nav.menu"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <span>{{ isMobileMenuOpen ? '✕' : '☰' }}</span>
      </button>
    </div>

    <nav v-if="isMobileMenuOpen" class="mobile-nav" :aria-label="content().nav.mobile">
      <a href="#competencies" @click="closeMobileMenu">{{ content().nav.competencies }}</a>
      <a href="#projects" @click="closeMobileMenu">{{ content().nav.projects }}</a>
      <a href="#process" @click="closeMobileMenu">{{ content().nav.process }}</a>
      <a href="#testimonials" @click="closeMobileMenu">{{ content().nav.testimonials }}</a>
      <a href="#faq" @click="closeMobileMenu">{{ content().nav.faq }}</a>
      <a href="#contact" @click="closeMobileMenu">{{ content().nav.contact }}</a>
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

.brand__logo {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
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

.language-switch {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 4px;
  border: 1px solid rgb(157 107 255 / 22%);
  border-radius: 999px;
  background: rgb(16 14 23 / 88%);
  box-shadow: inset 0 1px rgb(255 255 255 / 4%);
}

.language-switch button {
  display: inline-flex;
  min-width: 42px;
  height: 30px;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 10px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--text-dim);
  font: 600 0.7rem var(--mono), sans-serif;
  cursor: pointer;
  transition: color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
}

.language-switch .language-switch__button--active {
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  color: #fff;
  box-shadow: 0 2px 10px rgb(124 58 237 / 32%), inset 0 1px rgb(255 255 255 / 18%);
}

.language-switch .language-switch__button--active::before {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #c4b5fd;
  content: '';
}

.language-switch button:not(.language-switch__button--active):hover {
  background: rgb(157 107 255 / 10%);
  color: var(--text);
}

.language-switch button:focus-visible {
  outline: 2px solid var(--accent-light);
  outline-offset: 2px;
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

  .header__inner > .language-switch {
    margin-left: auto;
    margin-right: 10px;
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

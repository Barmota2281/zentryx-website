<script setup>
import { ref } from 'vue';
import { useLanguage } from '../../i18n';

const { content } = useLanguage();

const openId = ref(0);

const toggleItem = (index) => {
  openId.value = openId.value === index ? null : index;
};
</script>

<template>
  <section id="faq" class="section">
    <div class="container">
      <div class="faq-grid">
        <div class="faq-aside">
          <span class="mono-label">05 / FAQ</span>
          <h2 class="section-title">{{ content().faq.heading }}</h2>
          <p class="faq-aside__desc">
            {{ content().faq.description }}
          </p>
          <a href="#contact" class="btn btn--ghost">{{ content().faq.ask }}</a>
        </div>

        <div class="faq-list">
          <div
            v-for="(item, index) in content().faq.items"
            :key="index"
            :class="['faq-item', { 'faq-item--open': openId === index }]"
          >
            <button
              type="button"
              class="faq-trigger"
              :aria-expanded="openId === index"
              :aria-controls="`faq-panel-${index}`"
              @click="toggleItem(index)"
            >
              <span class="faq-trigger__left">
                <span class="faq-trigger__code">{{ String(index + 1).padStart(2, '0') }}</span>
                <span class="faq-trigger__title">{{ item.question }}</span>
              </span>

              <span class="faq-trigger__icon" aria-hidden="true">
                {{ openId === index ? '−' : '+' }}
              </span>
            </button>

            <div :id="`faq-panel-${index}`" class="faq-panel" role="region">
              <div class="faq-panel__inner">
                <p class="faq-answer">{{ item.answer }}</p>
              </div>
            </div>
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

.faq-grid {
  display: grid;
  grid-template-columns: 0.85fr 1.45fr;
  gap: 48px;
  align-items: start;
}

.faq-aside__desc {
  color: var(--text-dim);
  font-size: 0.94rem;
  margin: 14px 0 24px;
  max-width: 340px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 20px;
  font-size: 0.9rem;
  font-weight: 600;
  border-radius: 6px;
  text-decoration: none;
  transition: background-color 0.15s, border-color 0.15s;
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

.faq-list {
  border-top: 1px solid var(--border);
  border-left: 1px solid var(--border);
  border-right: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  background-color: var(--surface);
}

.faq-item {
  border-bottom: 1px solid var(--border);
  transition: background-color 0.15s ease;
}

.faq-item--open {
  background-color: var(--surface-elevated);
}

.faq-trigger {
  width: 100%;
  background: transparent;
  border: none;
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  text-align: left;
  cursor: pointer;
  color: var(--text);
  font-family: inherit;
}

.faq-trigger:hover .faq-trigger__title {
  color: #FFFFFF;
}

.faq-trigger__left {
  display: flex;
  align-items: baseline;
  gap: 14px;
}

.faq-trigger__code {
  font-family: var(--mono), serif;
  font-size: 0.78rem;
  color: var(--accent-light);
  flex-shrink: 0;
}

.faq-trigger__title {
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.4;
  transition: color 0.15s;
}

.faq-trigger__icon {
  font-family: var(--mono), serif;
  font-size: 1.15rem;
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--accent-light);
  flex-shrink: 0;
  background-color: var(--bg);
}

.faq-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.24s ease;
}

.faq-item--open .faq-panel {
  grid-template-rows: 1fr;
}

.faq-panel__inner {
  overflow: hidden;
}

.faq-answer {
  margin: 0;
  padding: 0 24px 22px 54px;
  font-size: 0.92rem;
  color: var(--text-dim);
  line-height: 1.65;
}

@media (max-width: 900px) {
  .faq-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .faq-aside__desc {
    max-width: 100%;
  }
}

@media (max-width: 600px) {
  .faq-trigger {
    padding: 16px 18px;
  }

  .faq-answer {
    padding: 0 18px 18px 18px;
  }
}
</style>

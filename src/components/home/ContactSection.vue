<script setup>
import { trackEvent } from '../../utils/analytics';

const onMessengerClick = (platform, location) => {
  trackEvent('contact_click', {
    messenger: platform, // 'telegram' или 'whatsapp'
    placement: location  // 'home_contact' или 'project_detail'
  });
};
</script>

<template>
  <section id="contact" class="section">
    <div class="container">
      <div class="contact-panel">
        <div>
          <span class="mono-label">06 / СВЯЗЬ</span>
          <h2 class="section-title">Обсудить задачу</h2>
          <p class="contact-panel__text">
            Напишите напрямую в Telegram или WhatsApp — обсудим требования, стек и сроки без лишних
            созвонов.
          </p>
        </div>

        <div class="contact-panel__links">
          <a
            href="https://wa.me/77000000000"
            target="_blank"
            rel="noopener"
            class="social-link social-link--accent"
            @click="onMessengerClick('whatsapp', 'home_contact')"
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
            @click="onMessengerClick('telegram', 'home_contact')"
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

@media (max-width: 768px) {
  .contact-panel {
    grid-template-columns: 1fr;
    padding: 24px;
  }
}
</style>

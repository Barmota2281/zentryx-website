<script setup>
import { useLanguage } from '../../i18n';

const currentYear = new Date().getFullYear();
const { content } = useLanguage();
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand-col">
          <RouterLink to="/" class="brand">
            <span class="brand__square"></span>
            <span class="brand__name">ZENTRYX</span>
          </RouterLink>
          <p class="footer__desc">
            {{ content().footer.description }}
          </p>
        </div>

        <div class="footer__col">
          <span class="footer__heading">{{ content().footer.contacts }}</span>
          <div class="footer__contacts">
            <a
              href="https://t.me/your_zentryx_username"
              target="_blank"
              rel="noopener"
              class="footer__contact-link"
            >
              <span class="footer__contact-type">Telegram</span>
              <span class="footer__contact-val">@your_zentryx_username</span>
            </a>

            <a
              href="https://wa.me/77000000000"
              target="_blank"
              rel="noopener"
              class="footer__contact-link"
            >
              <span class="footer__contact-type">WhatsApp</span>
              <span class="footer__contact-val">+7 (700) 000-00-00</span>
            </a>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© {{ currentYear }} ZENTRYX</span>
        <span>{{ content().footer.tagline }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 24px;
}

.footer {
  border-top: 1px solid var(--border);
  background-color: var(--bg);
  padding: 48px 0 28px;
}

.footer__top {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 36px;
  padding-bottom: 36px;
  border-bottom: 1px solid var(--border);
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

.footer__desc {
  margin: 14px 0 0;
  color: var(--text-dim);
  font-size: 0.9rem;
  max-width: 320px;
  line-height: 1.6;
}

.footer__heading {
  display: block;
  font-family: var(--mono), serif;
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  color: var(--accent-light);
  margin-bottom: 14px;
}

.footer__contacts {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer__contact-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 6px;
  background-color: var(--surface);
  border: 1px solid var(--border);
  text-decoration: none;
  transition: border-color 0.15s, background-color 0.15s;
}

.footer__contact-link:hover {
  border-color: var(--accent-light);
  background-color: var(--surface-elevated);
}

.footer__contact-type {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text);
}

.footer__contact-val {
  font-family: var(--mono), serif;
  font-size: 0.76rem;
  color: var(--text-dim);
}

.footer__bottom {
  padding-top: 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  font-family: var(--mono), serif;
  font-size: 0.78rem;
  color: var(--text-dim);
}

@media (max-width: 860px) {
  .footer__top {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .footer__desc {
    max-width: 100%;
  }
}
</style>

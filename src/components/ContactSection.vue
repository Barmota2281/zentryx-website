<script setup>
import { ref } from 'vue';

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
    await new Promise((resolve) => setTimeout(resolve, 600));
    submitStatus.value = 'success';
    form.value = { name: '', contact: '', message: '' };
  } catch {
    submitStatus.value = 'error';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <section id="contact" class="section section--contact">
    <div class="container">
      <div class="contact-box">
        <div class="contact-box__info">
          <span class="section-kicker">Связаться с нами</span>
          <h2 class="section-title">Готовы обсудить ваш проект</h2>
          <p class="contact-box__desc">
            Опишите задачу в двух словах или напишите напрямую в мессенджер — ответим в течение часа,
            подскажем оптимальный стек и оценим сроки.
          </p>

          <div class="messengers">
            <a
              href="https://t.me/your_zentryx_username"
              target="_blank"
              rel="noopener noreferrer"
              class="messenger-btn"
            >
              <span>Написать в Telegram</span>
              <span>→</span>
            </a>
            <a
              href="https://wa.me/77000000000"
              target="_blank"
              rel="noopener noreferrer"
              class="messenger-btn messenger-btn--outline"
            >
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
</template>

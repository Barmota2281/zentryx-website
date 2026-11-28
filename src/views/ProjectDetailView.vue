<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { projects } from '../data/projects';

const route = useRoute();

const project = computed(() =>
    projects.find((item) => item.slug === route.params.slug)
);

const activeIndex = ref(0);
const isLightboxOpen = ref(false);

watch(
    () => route.params.slug,
    () => {
      activeIndex.value = 0;
      isLightboxOpen.value = false;
    }
);

const currentScreenshot = computed(() => {
  if (!project.value || !project.value.screenshots?.length) return null;
  return project.value.screenshots[activeIndex.value];
});

const nextSlide = () => {
  if (!project.value) return;
  const total = project.value.screenshots.length;
  activeIndex.value = (activeIndex.value + 1) % total;
};

const prevSlide = () => {
  if (!project.value) return;
  const total = project.value.screenshots.length;
  activeIndex.value = (activeIndex.value - 1 + total) % total;
};

const openLightbox = () => {
  isLightboxOpen.value = true;
  document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
  isLightboxOpen.value = false;
  document.body.style.overflow = '';
};

const handleKeydown = (e) => {
  if (!isLightboxOpen.value) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft') prevSlide();
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  document.body.style.overflow = '';
});
</script>

<template>
  <div class="detail-page">
    <header class="header">
      <div class="container header__inner">
        <RouterLink to="/" class="back-link">← На главную</RouterLink>
        <span class="mono-tag">ZENTRYX // PROJECT {{ project?.index }}</span>
      </div>
    </header>

    <main v-if="project" class="container detail-main">
      <!-- Заголовок проекта -->
      <div class="detail-head">
        <span class="mono-label">{{ project.category }} · {{ project.year }}</span>
        <h1 class="detail-title">{{ project.title }}</h1>
        <p class="detail-summary">{{ project.summary }}</p>

        <div class="tags">
          <span v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</span>
        </div>
      </div>

      <!-- Галерея скриншотов -->
      <section v-if="project.screenshots?.length" class="gallery">
        <div class="gallery__stage" @click="openLightbox">
          <img
              :src="currentScreenshot.url"
              :alt="currentScreenshot.caption"
              class="gallery__main-img"
          />
          <button type="button" class="gallery__zoom-btn">
            Открыть на весь экран ⤢
          </button>
        </div>

        <div class="gallery__caption-bar">
          <span>{{ currentScreenshot.caption }}</span>
          <span class="mono-counter">
            {{ activeIndex + 1 }} / {{ project.screenshots.length }}
          </span>
        </div>

        <!-- Миниатюры -->
        <div v-if="project.screenshots.length > 1" class="gallery__thumbs">
          <button
              v-for="(shot, idx) in project.screenshots"
              :key="shot.url"
              type="button"
              :class="['thumb-btn', { 'thumb-btn--active': idx === activeIndex }]"
              @click="activeIndex = idx"
          >
            <img :src="shot.url" :alt="shot.caption" />
          </button>
        </div>
      </section>

      <!-- Технический разбор -->
      <section class="case-grid">
        <div class="case-block">
          <span class="mono-label">01 // ЗАДАЧА</span>
          <p>{{ project.task }}</p>
        </div>
        <div class="case-block">
          <span class="mono-label">02 // РЕАЛИЗАЦИЯ</span>
          <p>{{ project.architecture }}</p>
        </div>
        <div class="case-block">
          <span class="mono-label">03 // РЕЗУЛЬТАТ</span>
          <p>{{ project.outcome }}</p>
        </div>
      </section>

      <!-- CTA в мессенджеры -->
      <section class="detail-cta">
        <div>
          <h3>Нужен похожий проект?</h3>
          <p>Напишите нам в мессенджер — обсудим архитектуру и сроки.</p>
        </div>
        <div class="detail-cta__buttons">
          <a href="https://t.me/your_zentryx_username" target="_blank" rel="noopener" class="btn btn--primary">
            Telegram
          </a>
          <a href="https://wa.me/77000000000" target="_blank" rel="noopener" class="btn btn--ghost">
            WhatsApp
          </a>
        </div>
      </section>
    </main>

    <!-- Если slug не найден -->
    <main v-else class="container not-found">
      <h1>Проект не найден</h1>
      <RouterLink to="/" class="btn btn--primary">Вернуться к проектам</RouterLink>
    </main>

    <!-- Полноэкранный Lightbox -->
    <div v-if="isLightboxOpen && currentScreenshot" class="lightbox" @click.self="closeLightbox">
      <button type="button" class="lightbox__close" @click="closeLightbox">✕</button>

      <button
          v-if="project.screenshots.length > 1"
          type="button"
          class="lightbox__nav lightbox__nav--prev"
          @click="prevSlide"
      >
        ←
      </button>

      <figure class="lightbox__figure">
        <img :src="currentScreenshot.url" :alt="currentScreenshot.caption" />
        <figcaption>
          {{ currentScreenshot.caption }} ({{ activeIndex + 1 }}/{{ project.screenshots.length }})
        </figcaption>
      </figure>

      <button
          v-if="project.screenshots.length > 1"
          type="button"
          class="lightbox__nav lightbox__nav--next"
          @click="nextSlide"
      >
        →
      </button>
    </div>
  </div>
</template>

<style scoped>
.detail-page {
  --bg: #09080D;
  --surface: #100E17;
  --surface-elevated: #161321;
  --border: #231E36;
  --border-strong: #382F57;
  --accent: #7C3AED;
  --accent-light: #9D6BFF;
  --text: #F4F4F6;
  --text-dim: #9895A6;
  --mono: 'JetBrains Mono', 'Fira Code', ui-monospace, monospace;

  min-height: 100vh;
  background-color: var(--bg);
  color: var(--text);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  line-height: 1.6;
}

.container {
  max-width: 1040px;
  margin: 0 auto;
  padding: 0 24px;
}

.header {
  border-bottom: 1px solid var(--border);
  background: rgba(9, 8, 13, 0.92);
  position: sticky;
  top: 0;
  z-index: 30;
}

.header__inner {
  height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.back-link {
  color: var(--text);
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
}

.back-link:hover {
  color: var(--accent-light);
}

.mono-tag,
.mono-label,
.mono-counter {
  font-family: var(--mono),serif;;
  font-size: 0.78rem;
  color: var(--accent-light);
}

.detail-main {
  padding: 56px 24px 88px;
}

.detail-head {
  margin-bottom: 40px;
}

.detail-title {
  font-size: clamp(1.9rem, 4vw, 2.8rem);
  margin: 10px 0 16px;
  letter-spacing: -0.03em;
}

.detail-summary {
  color: var(--text-dim);
  font-size: 1.05rem;
  max-width: 720px;
  margin: 0 0 20px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  font-family: var(--mono),serif;;
  font-size: 0.76rem;
  padding: 4px 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--text-dim);
}

/* Gallery */
.gallery {
  margin-bottom: 48px;
}

.gallery__stage {
  position: relative;
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  cursor: zoom-in;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gallery__main-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background-color: #0D0B14;
}

.gallery__zoom-btn {
  position: absolute;
  bottom: 14px;
  right: 14px;
  background: rgba(9, 8, 13, 0.85);
  color: var(--text);
  border: 1px solid var(--border-strong);
  padding: 6px 12px;
  border-radius: 4px;
  font-family: var(--mono),serif;;
  font-size: 0.75rem;
  cursor: pointer;
}

.gallery__caption-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 4px;
  font-size: 0.88rem;
  color: var(--text-dim);
}

.gallery__thumbs {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-top: 8px;
}

.thumb-btn {
  width: 120px;
  height: 70px;
  padding: 0;
  border-radius: 4px;
  overflow: hidden;
  border: 2px solid var(--border);
  background: var(--surface);
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0.65;
  transition: opacity 0.15s, border-color 0.15s;
}

.thumb-btn:hover,
.thumb-btn--active {
  opacity: 1;
  border-color: var(--accent);
}

.thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Case Grid */
.case-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 48px;
}

.case-block {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 24px;
}

.case-block p {
  margin: 12px 0 0;
  font-size: 0.94rem;
  color: var(--text);
}

/* CTA */
.detail-cta {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 28px 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.detail-cta h3 {
  margin: 0 0 6px;
  font-size: 1.2rem;
}

.detail-cta p {
  margin: 0;
  color: var(--text-dim);
  font-size: 0.92rem;
}

.detail-cta__buttons {
  display: flex;
  gap: 12px;
}

.btn {
  padding: 11px 20px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none;
}

.btn--primary {
  background: var(--accent);
  color: #FFFFFF;
}

.btn--ghost {
  border: 1px solid var(--border-strong);
  color: var(--text);
}

/* Lightbox */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(5, 4, 9, 0.94);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
}

.lightbox__figure {
  margin: 0;
  max-width: 90vw;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.lightbox__figure img {
  max-width: 100%;
  max-height: 78vh;
  border: 1px solid var(--border-strong);
  border-radius: 6px;
}

.lightbox__figure figcaption {
  font-size: 0.9rem;
  color: var(--text-dim);
}

.lightbox__close,
.lightbox__nav {
  position: fixed;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  color: var(--text);
  width: 42px;
  height: 42px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1.1rem;
}

.lightbox__close {
  top: 20px;
  right: 20px;
}

.lightbox__nav--prev {
  left: 20px;
}

.lightbox__nav--next {
  right: 20px;
}

.not-found {
  padding: 100px 24px;
  text-align: center;
}
</style>
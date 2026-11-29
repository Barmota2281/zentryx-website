<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { projects } from '../data/projects';
import { useLanguage } from '../i18n';

const route = useRoute();
const { locale, content, setLocale } = useLanguage();
const languageOptions = [
  { code: 'ru', label: 'RU' },
  { code: 'kk', label: 'KZ' }
];

const localizeProject = (item) => locale.value === 'kk' ? { ...item, ...item.kk } : item;

const project = computed(() =>
    projects
      .filter((item) => item.slug === route.params.slug)
      .map(localizeProject)[0]
);

const projectIndex = computed(() =>
    projects.findIndex((item) => item.slug === project.value?.slug)
);

const previousProject = computed(() =>
    projectIndex.value > 0 ? localizeProject(projects[projectIndex.value - 1]) : null
);

const nextProject = computed(() =>
    projectIndex.value >= 0 && projectIndex.value < projects.length - 1
        ? localizeProject(projects[projectIndex.value + 1])
        : null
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
        <RouterLink to="/" class="back-link">{{ content().detail.home }}</RouterLink>
        <span class="mono-tag">ZENTRYX // PROJECT {{ project?.index }}</span>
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
            {{ content().detail.zoom }}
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

      <!-- Технический разбор (пунктирная карта маршрута к результату) -->
      <section class="case-map" :aria-label="content().detail.routeMap">
        <div class="case-map__header">
          <span class="mono-label">{{ content().detail.routeMap }}</span>
          <span class="case-map__coords">01 · 02 · X</span>
        </div>

        <!-- Пунктирная линия маршрута на десктопе -->
        <div class="case-map__track" aria-hidden="true">
          <svg
            class="case-map__svg"
            viewBox="0 0 900 64"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M 145 36 C 235 8, 355 58, 450 32 C 545 8, 665 56, 755 32"
              stroke="currentColor"
              stroke-width="2"
              stroke-dasharray="7 7"
              stroke-linecap="round"
            />
          </svg>

          <span class="case-map__pin case-map__pin--start" :title="content().detail.startTitle">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="2.5" fill="currentColor" />
            </svg>
          </span>

          <span class="case-map__pin case-map__pin--mid" :title="content().detail.implementationTitle">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12 3 21 12 12 21 3 12 12 3" />
            </svg>
          </span>

          <span class="case-map__pin case-map__pin--x" :title="content().detail.resultTitle">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">
              <path d="M5 5l14 14" />
              <path d="M19 5L5 19" />
            </svg>
          </span>
        </div>

        <div class="case-grid">
          <div class="case-block">
            <div class="case-block__head">
              <span class="mono-label">01 // {{ content().detail.task }}</span>
              <span class="case-block__mark">{{ content().detail.start }}</span>
            </div>
            <p>{{ project.task }}</p>
          </div>

          <div class="case-block">
            <div class="case-block__head">
              <span class="mono-label">02 // {{ content().detail.implementation }}</span>
              <span class="case-block__mark">{{ content().detail.route }}</span>
            </div>
            <p>{{ project.architecture }}</p>
          </div>

          <div class="case-block case-block--treasure">
            <div class="case-block__head">
              <span class="mono-label">03 // {{ content().detail.result }}</span>
              <span class="case-block__mark case-block__mark--x">✕ {{ content().detail.goal }}</span>
            </div>
            <p>{{ project.outcome }}</p>
          </div>
        </div>
      </section>

      <!-- CTA в мессенджеры -->
      <section class="detail-cta">
        <div>
          <h3>{{ content().detail.similar }}</h3>
          <p>{{ content().detail.message }}</p>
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

      <nav class="project-pagination" :aria-label="content().detail.projectNavigation">
        <RouterLink
          v-if="previousProject"
          :to="`/projects/${previousProject.slug}`"
          class="project-pagination__link project-pagination__link--previous"
        >
          <span class="project-pagination__direction">{{ content().detail.previous }}</span>
          <span class="project-pagination__title">{{ previousProject.title }}</span>
        </RouterLink>
        <span v-else class="project-pagination__spacer" aria-hidden="true"></span>

        <RouterLink
          v-if="nextProject"
          :to="`/projects/${nextProject.slug}`"
          class="project-pagination__link project-pagination__link--next"
        >
          <span class="project-pagination__direction">{{ content().detail.next }}</span>
          <span class="project-pagination__title">{{ nextProject.title }}</span>
        </RouterLink>
        <span v-else class="project-pagination__spacer" aria-hidden="true"></span>
      </nav>
    </main>

    <!-- Если slug не найден -->
    <main v-else class="container not-found">
      <h1>{{ content().detail.notFound }}</h1>
      <RouterLink to="/" class="btn btn--primary">{{ content().detail.backToProjects }}</RouterLink>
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
        {{ content().detail.previous }}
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
        {{ content().detail.next }}
      </button>
    </div>
  </div>
</template>

<style scoped>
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
  gap: 16px;
  align-items: center;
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

/* Case Map (Пунктирная карта маршрута) */
.case-map {
  position: relative;
  margin-bottom: 48px;
  padding: 26px;
  border: 1px dashed var(--border-strong);
  border-radius: 10px;
  background-color: #0C0A12;
  background-image: radial-gradient(rgba(157, 107, 255, 0.14) 1px, transparent 1px);
  background-size: 20px 20px;
}

.case-map__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.case-map__coords {
  font-family: var(--mono), serif;
  font-size: 0.74rem;
  color: var(--text-dim);
  letter-spacing: 0.08em;
}

.case-map__track {
  position: relative;
  height: 64px;
  margin-bottom: 14px;
}

.case-map__svg {
  width: 100%;
  height: 100%;
  display: block;
  color: var(--border-strong);
}

.case-map__pin {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--surface-elevated);
  border: 1px dashed var(--accent-light);
  color: var(--accent-light);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 0 4px #0C0A12;
}

.case-map__pin--start {
  left: 16.1%;
  top: 56.25%;
}

.case-map__pin--mid {
  left: 50%;
  top: 50%;
}

.case-map__pin--x {
  left: 83.9%;
  top: 50%;
  width: 36px;
  height: 36px;
  background: var(--accent);
  border: 1px solid var(--accent-light);
  color: #FFFFFF;
}

.case-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.case-block {
  position: relative;
  background: var(--surface);
  border: 1px dashed var(--border-strong);
  border-radius: 8px;
  padding: 22px;
  display: flex;
  flex-direction: column;
}

.case-block--treasure {
  border-color: var(--accent);
  background: linear-gradient(180deg, rgba(124, 58, 237, 0.1) 0%, var(--surface) 100%);
}

.case-block__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.case-block__mark {
  font-family: var(--mono), serif;
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  color: var(--text-dim);
  border: 1px dashed var(--border-strong);
  padding: 2px 8px;
  border-radius: 4px;
}

.case-block__mark--x {
  color: #FFFFFF;
  background: var(--accent);
  border-style: solid;
  border-color: var(--accent-light);
}

.case-block p {
  margin: 12px 0 0;
  font-size: 0.94rem;
  color: var(--text);
}

@media (max-width: 860px) {
  .case-map {
    padding: 20px;
  }

  .case-map__track {
    display: none;
  }

  .case-grid {
    grid-template-columns: 1fr;
    gap: 16px;
    padding-left: 22px;
    border-left: 2px dashed var(--border-strong);
  }

  .case-block::before {
    content: '';
    position: absolute;
    left: -29px;
    top: 24px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--surface-elevated);
    border: 2px solid var(--accent-light);
  }

  .case-block--treasure::before {
    background: var(--accent);
    border-color: #FFFFFF;
  }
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

.project-pagination {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.project-pagination__link {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 18px 20px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  color: var(--text);
  text-decoration: none;
  transition: border-color 0.15s, background-color 0.15s;
}

.project-pagination__link:hover {
  border-color: var(--accent-light);
  background: var(--surface-elevated);
}

.project-pagination__link--next {
  text-align: right;
}

.project-pagination__direction {
  color: var(--accent-light);
  font-family: var(--mono), serif;
  font-size: 0.76rem;
}

.project-pagination__title {
  font-size: 0.95rem;
  font-weight: 600;
}

.project-pagination__spacer {
  min-width: 0;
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

@media (max-width: 560px) {
  .project-pagination {
    grid-template-columns: 1fr;
  }

  .project-pagination__link--next {
    text-align: left;
  }
}
</style>
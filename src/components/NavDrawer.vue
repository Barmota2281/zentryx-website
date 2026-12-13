<script setup>
import { computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import CircleButton from './CircleButton.vue'
import SectionLink from './SectionLink.vue'
import { useLocale, LOCALE_PATH } from '../i18n'
import { getChannels } from '../config/contacts'
import { useLangCurtain } from '../composables/useLangCurtain'

const { switchWithCurtain } = useLangCurtain()

const props = defineProps({
  open: { type: Boolean, default: false },
  showTrigger: { type: Boolean, default: false },
})

const emit = defineEmits(['update:open'])

const route = useRoute()
const { t, lang, setLang, to } = useLocale()
const channels = computed(() => getChannels())

const langs = [
  { code: 'ru', label: 'RU', hreflang: 'ru' },
  { code: 'kk', label: 'KZ', hreflang: 'kk' },
]

const isButtonVisible = computed(() => props.showTrigger || props.open)

function close() {
  emit('update:open', false)
}

function toggle() {
  emit('update:open', !props.open)
}

function onKeydown(e) {
  if (e.key === 'Escape' && props.open) {
    close()
  }
}

let prevOverflow = ''

function syncScrollLock(locked) {
  if (typeof document === 'undefined') return
  if (locked) {
    prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
  } else {
    document.documentElement.style.overflow = prevOverflow
  }
}

watch(
  () => props.open,
  (val) => {
    syncScrollLock(val)
  },
)

watch(
  () => route.fullPath,
  () => {
    if (props.open) close()
  },
)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (props.open) syncScrollLock(false)
})
</script>

<template>
  <div class="nav-drawer-root">
    <Transition name="float-btn">
      <CircleButton
        v-show="isButtonVisible"
        class="floating-menu-btn"
        size="lg"
        :active="open"
        :aria-label="open ? t.nav.closeMenu : t.nav.openMenu"
        :aria-expanded="open"
        aria-controls="site-nav-drawer"
        @click="toggle"
      >
        <span class="burger" :class="{ 'is-open': open }" aria-hidden="true">
          <span class="burger__line" />
          <span class="burger__line" />
        </span>
      </CircleButton>
    </Transition>

    <div
      class="drawer-backdrop"
      :class="{ 'is-open': open }"
      aria-hidden="true"
      @click="close"
    />

    <aside
      id="site-nav-drawer"
      class="drawer"
      :class="{ 'is-open': open }"
      :aria-hidden="!open"
      :inert="!open"
    >
      <svg
        class="drawer__curve"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M100,0 L100,1000 Q-100,500 100,0 Z" />
      </svg>

      <div class="drawer__inner" data-lenis-prevent>
        <div class="drawer__head">
          <p class="drawer__label">{{ t.nav.heading }}</p>
        </div>

        <nav class="drawer__nav" :aria-label="t.nav.label">
          <ul class="drawer__list" :style="{ '--total': t.nav.items.length }">
            <li
              v-for="(item, i) in t.nav.items"
              :key="item.id"
              class="drawer__item"
              :style="{ '--i': i }"
            >
              <SectionLink class="drawer__link" :to="to(item.id)" @click="close">
                <span class="drawer__dot" aria-hidden="true" />
                <span>{{ item.label }}</span>
              </SectionLink>
            </li>
          </ul>
        </nav>

        <div class="drawer__foot">
          <div class="drawer__langs" role="group" :aria-label="t.langLabel">
            <a
              v-for="l in langs"
              :key="l.code"
              :href="LOCALE_PATH[l.code]"
              :hreflang="l.hreflang"
              :aria-current="lang === l.code ? 'true' : undefined"
              :class="{ on: lang === l.code }"
              @click.prevent="switchWithCurtain(l.code, lang, setLang); close()"
            >{{ l.label }}</a>
          </div>

          <div v-if="channels.length" class="drawer__socials">
            <p class="drawer__label">{{ t.nav.socials }}</p>
            <ul class="drawer__social-list">
              <li v-for="c in channels" :key="c.key">
                <a
                  :href="c.href"
                  target="_blank"
                  rel="noopener noreferrer"
                >{{ c.name }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.floating-menu-btn {
  position: fixed;
  top: clamp(16px, 2.5vw, 28px);
  right: max(5vw, 16px);
  z-index: 120;
}

.float-btn-enter-active,
.float-btn-leave-active {
  transition:
    transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 0.25s ease;
}

.float-btn-enter-from,
.float-btn-leave-to {
  opacity: 0;
  transform: scale(0);
}

.burger {
  position: relative;
  width: 24px;
  height: 12px;
  display: block;
}

.burger__line {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
  transition:
    transform 0.4s cubic-bezier(0.76, 0, 0.24, 1),
    top 0.4s cubic-bezier(0.76, 0, 0.24, 1);
}

.burger__line:first-child {
  top: 2px;
}

.burger__line:last-child {
  top: 9px;
}

.burger.is-open .burger__line:first-child {
  top: 5px;
  transform: rotate(45deg);
}

.burger.is-open .burger__line:last-child {
  top: 5px;
  transform: rotate(-45deg);
}

.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgb(15 11 29 / 0.48);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.5s ease;
}

.drawer-backdrop.is-open {
  opacity: 1;
  pointer-events: auto;
}

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 110;
  width: min(500px, 100vw);
  background: #141024;
  color: #eeeaf8;
  transform: translateX(calc(100% + 110px));
  transition: transform 0.8s cubic-bezier(0.76, 0, 0.24, 1);
  will-change: transform;
  pointer-events: none;
}

.drawer.is-open {
  transform: translateX(0);
  pointer-events: auto;
}

.drawer__curve {
  position: absolute;
  top: 0;
  right: calc(100% - 1px);
  width: clamp(48px, 8vw, 104px);
  height: 100%;
  fill: #141024;
  transform: scaleX(1);
  transform-origin: right center;
  transition: transform 0.8s cubic-bezier(0.76, 0, 0.24, 1);
  pointer-events: none;
}

.drawer.is-open .drawer__curve {
  transform: scaleX(0);
}

.drawer__inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(88px, 12vh, 124px) clamp(28px, 5vw, 56px) clamp(28px, 4vh, 44px);
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.drawer__inner::-webkit-scrollbar {
  display: none;
}

.drawer__head {
  padding-bottom: 14px;
  border-bottom: 1px solid rgb(255 255 255 / 0.14);
}

.drawer__label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #a9a2c0;
}

.drawer__nav {
  margin: auto 0;
  padding: 24px 0;
}

.drawer__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: clamp(8px, 1.4vh, 14px);
}

.drawer__item {
  opacity: 0;
  transform: translateX(80px);
  transition:
    transform 0.55s cubic-bezier(0.76, 0, 0.24, 1),
    opacity 0.35s ease;
  /*noinspection CssUnresolvedCustomProperty*/
  transition-delay: calc((var(--total) - var(--i)) * 0.03s);
}

.drawer.is-open .drawer__item {
  opacity: 1;
  transform: translateX(0);
  /*noinspection CssUnresolvedCustomProperty*/
  transition-delay: calc(0.14s + var(--i) * 0.055s);
}

.drawer__link {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 6px 0;
  font-family: var(--display), sans-serif;
  font-size: clamp(24px, 3.2vw, 38px);
  font-weight: 600;
  line-height: 1.15;
  text-decoration: none;
  color: #fff;
  transition: transform 0.3s ease, color 0.25s ease;
}

.drawer__dot {
  position: absolute;
  right: calc(100% + 14px);
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--am);
  transform: scale(0);
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.drawer__link:hover {
  color: var(--am);
}

.drawer__link:hover .drawer__dot,
.drawer__link:focus-visible .drawer__dot {
  transform: scale(1);
}

.drawer__foot {
  display: grid;
  gap: 20px;
  padding-top: 20px;
  border-top: 1px solid rgb(255 255 255 / 0.14);
}

.drawer__langs {
  display: inline-flex;
  width: fit-content;
  border: 1px solid rgb(255 255 255 / 0.22);
  border-radius: 10px;
  padding: 3px;
}

.drawer__langs a {
  min-width: 42px;
  min-height: 34px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 600;
  color: #dcd0ff;
  text-decoration: none;
}

.drawer__langs a.on {
  background: var(--am);
  color: var(--amk);
}

.drawer__socials {
  display: grid;
  gap: 10px;
}

.drawer__social-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
}

.drawer__social-list a {
  font-size: 15px;
  text-decoration: none;
  color: #eeeaf8;
  transition: color 0.2s ease;
}

.drawer__social-list a:hover {
  color: var(--am);
}

@media (max-width: 720px) {
  .drawer {
    width: 100vw;
  }

  .drawer__inner {
    padding: 88px 24px 28px;
  }

  .drawer__link {
    font-size: clamp(24px, 7vw, 32px);
  }
}
</style>

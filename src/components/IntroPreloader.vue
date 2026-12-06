<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  /** Показывать заставку только один раз за сессию браузера */
  oncePerSession: {
    type: Boolean,
    default: false,
  },
})

const GREETINGS = [
  'Привет',
  'Сәлем',
  'Hello',
  'Hallo',
  'Bonjour',
  'Hola',
  'Ciao',
  'Olá',
  'こんにちは',
]

const FIRST_WORD_DELAY = 900
const STEP_DELAY = 160
const LAST_WORD_DELAY = 320
const EXIT_DURATION = 850
const SESSION_KEY = 'zentryx_intro_shown'

const visible = ref(true)
const isLeaving = ref(false)
const index = ref(0)

let timerId = null
let exitTimerId = null
let prevOverflow = ''

function unlockScroll() {
  if (typeof document !== 'undefined') {
    document.documentElement.style.overflow = prevOverflow
  }
}

function finish() {
  isLeaving.value = true
  exitTimerId = window.setTimeout(() => {
    visible.value = false
    unlockScroll()
    if (props.oncePerSession && typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(SESSION_KEY, '1')
    }
  }, EXIT_DURATION)
}

function scheduleNext() {
  if (index.value >= GREETINGS.length - 1) {
    timerId = window.setTimeout(finish, LAST_WORD_DELAY)
    return
  }

  const delay = index.value === 0 ? FIRST_WORD_DELAY : STEP_DELAY
  timerId = window.setTimeout(() => {
    index.value += 1
    scheduleNext()
  }, delay)
}

onMounted(() => {
  if (typeof window === 'undefined') return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const alreadyShown = props.oncePerSession && sessionStorage.getItem(SESSION_KEY) === '1'

  if (reducedMotion || alreadyShown) {
    visible.value = false
    return
  }

  prevOverflow = document.documentElement.style.overflow
  document.documentElement.style.overflow = 'hidden'
  scheduleNext()
})

onBeforeUnmount(() => {
  if (timerId) clearTimeout(timerId)
  if (exitTimerId) clearTimeout(exitTimerId)
  unlockScroll()
})
</script>

<template>
  <div
    v-if="visible"
    class="preloader"
    :class="{ 'is-leaving': isLeaving }"
    aria-hidden="true"
  >
    <p class="preloader__word">
      <span class="preloader__dot" />
      <span>{{ GREETINGS[index] }}</span>
    </p>

    <svg
      class="preloader__curve"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
    >
      <path d="M0,0 L1440,0 Q720,120 0,0 Z" />
    </svg>
  </div>
</template>

<style scoped>
.preloader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  padding: 24px;
  background: var(--bg);
  color: #fff;
  transform: translateY(0);
  transition: transform 0.8s cubic-bezier(0.76, 0, 0.24, 1);
  will-change: transform;
}

.preloader.is-leaving {
  transform: translateY(calc(-100% - 120px));
  pointer-events: none;
}

.preloader__word {
  display: inline-flex;
  align-items: center;
  gap: clamp(12px, 1.6vw, 18px);
  margin: 0;
  font-family: var(--display);
  font-size: clamp(30px, 5.5vw, 58px);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #fff;
  animation: preloader-fade-in 0.3s ease both;
  transition:
    opacity 0.35s ease,
    transform 0.45s cubic-bezier(0.76, 0, 0.24, 1);
}

.preloader.is-leaving .preloader__word {
  opacity: 0;
  transform: translateY(-28px);
}

.preloader__dot {
  width: clamp(10px, 1.1vw, 14px);
  height: clamp(10px, 1.1vw, 14px);
  border-radius: 50%;
  background: var(--am);
  flex-shrink: 0;
}

.preloader__curve {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: clamp(64px, 10vw, 120px);
  fill: var(--vi);
  transform: scaleY(1);
  transform-origin: top center;
  transition: transform 0.8s cubic-bezier(0.76, 0, 0.24, 1);
  pointer-events: none;
}

.preloader.is-leaving .preloader__curve {
  transform: scaleY(0);
}

@keyframes preloader-fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

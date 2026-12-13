<script setup>
import { useLangCurtain } from '../composables/useLangCurtain'

const { isRunning, nextLabel, finishCurtain } = useLangCurtain()
</script>

<template>
  <div
      v-if="isRunning"
      class="lang-curtain"
      aria-hidden="true"
      @animationend="finishCurtain"
  >
    <svg
        class="lang-curtain__curve lang-curtain__curve--top"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
    >
      <path d="M0,120 C360,0 1080,0 1440,120 Z" />
    </svg>

    <span class="lang-curtain__label">{{ nextLabel }}</span>

    <svg
        class="lang-curtain__curve lang-curtain__curve--bottom"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
    >
      <path d="M0,0 C360,120 1080,120 1440,0 Z" />
    </svg>
  </div>
</template>

<style scoped>
.lang-curtain {
  position: fixed;
  inset: 0;
  z-index: 999;
  display: grid;
  place-items: center;
  background: var(--vi);
  color: #fff;
  pointer-events: all;
  will-change: transform;
  animation: curtain-sweep 2s cubic-bezier(0.76, 0, 0.24, 1) forwards;
}

.lang-curtain__curve {
  position: absolute;
  left: 0;
  width: 100%;
  height: clamp(64px, 10vw, 120px);
  fill: var(--vi);
  pointer-events: none;
}

.lang-curtain__curve--top {
  bottom: calc(100% - 1px);
}

.lang-curtain__curve--bottom {
  top: calc(100% - 1px);
}

.lang-curtain__label {
  font-family: var(--display);
  font-size: clamp(32px, 6vw, 64px);
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--am);
}

@keyframes curtain-sweep {
  0% {
    transform: translate3d(0, calc(100% + 130px), 0);
  }
  40%,
  55% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(0, calc(-100% - 130px), 0);
  }
}
</style>
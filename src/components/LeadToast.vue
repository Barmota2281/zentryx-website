<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useLocale } from '../i18n'

// Всплывашка «Новая заявка» у телефона. Звук показан визуально: кольца от колокольчика.
// Чтобы отключить, уберите <LeadToast /> из HeroArt.vue.
const props = defineProps({ active: Boolean })
const { t } = useLocale()

const shown = ref(false)
const index = ref(0)
const text = computed(() => {
  const list = t.value.hero.toast.items
  return list[index.value % list.length]
})

let timers = []
const clear = () => {
  timers.forEach(window.clearTimeout)
  timers = []
}
const later = (fn, ms) => timers.push(window.setTimeout(fn, ms))

function cycle() {
  shown.value = true
  later(() => (shown.value = false), 4200)
  later(() => index.value++, 5000)
  later(cycle, 11000)
}

watch(
  () => props.active,
  (on) => {
    clear()
    shown.value = false
    if (on && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) later(cycle, 2800)
  },
)
onBeforeUnmount(clear)
</script>

<template>
  <Transition name="toast">
    <div v-if="shown" class="toast" aria-hidden="true">
      <span class="toast__icon">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0" />
        </svg>
      </span>
      <span class="toast__body">
        <span class="toast__head"><b>{{ t.hero.toast.title }}</b><i>{{ t.hero.toast.time }}</i></span>
        <span class="toast__text">{{ text }}</span>
      </span>
    </div>
  </Transition>
</template>

<style scoped>
.toast {
  position: absolute; left: 50%; top: 40%; z-index: 2; display: flex; align-items: center; gap: 12px;
  width: clamp(168px, 40%, 232px); padding: 10px 14px 10px 10px; border-radius: 14px; background: #fff;
  box-shadow: 0 14px 32px rgb(10 4 30 / 0.35);
  translate: calc(var(--px, 0) * 18px) calc(var(--py, 0) * 12px); transition: translate 0.35s ease-out;
}
.toast__icon {
  position: relative; flex: none; display: grid; place-items: center; width: 34px; height: 34px;
  border-radius: 10px; background: #ffc23d; color: #17132a;
}
.toast__icon svg { animation: toast-bell 0.8s ease 0.3s 2; }
.toast__icon::before, .toast__icon::after {
  content: ''; position: absolute; inset: 0; border: 2px solid #ffc23d; border-radius: 10px; opacity: 0;
  animation: toast-ring 1.2s ease-out 0.3s 2;
}
.toast__icon::after { animation-delay: 0.65s; }
.toast__body { display: grid; min-width: 0; gap: 2px; font-size: 13px; line-height: 1.3; }
.toast__head { display: flex; justify-content: space-between; gap: 8px; color: #17132a; }
.toast__head b { font-weight: 600; }
.toast__head i { color: #8b84a8; font-size: 11px; font-style: normal; }
.toast__text { color: #5b5478; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.toast-enter-active, .toast-leave-active { transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1); }
.toast-enter-from { opacity: 0; transform: translateY(14px) scale(0.94); }
.toast-leave-to { opacity: 0; transform: translateY(-8px); }

@keyframes toast-bell { 20% { transform: rotate(-18deg); } 40% { transform: rotate(14deg); } 60% { transform: rotate(-9deg); } 80% { transform: rotate(5deg); } }
@keyframes toast-ring { from { opacity: 0.7; transform: scale(1); } to { opacity: 0; transform: scale(1.9); } }
</style>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  active: { type: Boolean, default: false },
  variant: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'accent'].includes(v),
  },
  size: {
    type: String,
    default: 'lg',
    validator: (v) => ['md', 'lg', 'xl'].includes(v),
  },
})

const tag = computed(() => {
  if (props.to) return RouterLink
  if (props.href) return 'a'
  return 'button'
})

const linkAttrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href }
  return { type: 'button' }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="{ ...linkAttrs, ...$attrs }"
    class="circle-btn"
    :class="[`circle-btn--${variant}`, `circle-btn--${size}`, { 'is-active': active }]"
  >
    <slot />
  </component>
</template>

<style scoped>
.circle-btn {
  display: inline-grid;
  place-items: center;
  padding: 0;
  border-radius: 50%;
  border: 0 solid rgb(255 255 255 / 0.16);
  background: var(--bg);
  color: var(--ink);
  cursor: pointer;
  text-decoration: none;
  box-shadow: 0 12px 32px rgb(15 11 29 / 0.28);
  transition:
    background-color 0.35s cubic-bezier(0.76, 0, 0.24, 1),
    border-color 0.35s cubic-bezier(0.76, 0, 0.24, 1),
    color 0.35s cubic-bezier(0.76, 0, 0.24, 1),
    transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.circle-btn--lg {
  width: clamp(4em, 5.5vw, 5em);
  height: clamp(4em, 5.5vw, 5em);
}

.circle-btn--xl {
  width: clamp(132px, 14vw, 176px);
  height: clamp(132px, 14vw, 176px);
  padding: 14px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.25;
  text-align: center;
}

.circle-btn--md {
  width: clamp(3em, 4.125vw, 3.75em);
  height: clamp(3em, 4.125vw, 3.75em);
}

.circle-btn:hover {
  transform: scale(1.06);
  background: var(--vi);
  border-color: transparent;
  color: #fff;
}

.circle-btn:active {
  transform: scale(0.95);
}

.circle-btn--accent,
.circle-btn.is-active {
  background: var(--vi);
  border-color: transparent;
  color: #fff;
}

.circle-btn--accent:hover,
.circle-btn.is-active:hover {
  background: var(--am);
  color: var(--amk);
}

@media (max-width: 720px) {
  .circle-btn--lg {
    width: 56px;
    height: 56px;
  }

  .circle-btn--xl {
    width: 112px;
    height: 112px;
    padding: 10px;
    font-size: 14px;
  }
}
</style>

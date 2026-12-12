<script setup>
import { onMounted, ref, watch } from 'vue'
import { useInView } from '../composables/useInView'

// Заголовок «выезжает» из-под маски, когда появляется на экране. Один раз.
// ENABLED = false отключает эффект везде, остальное менять не нужно.
const ENABLED = true

defineProps({ tag: { type: String, default: 'h2' } })
const { el, inView } = useInView(0.6)
const armed = ref(false)
const seen = ref(false)

onMounted(() => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const belowFold = el.value && el.value.getBoundingClientRect().top > window.innerHeight * 0.9
  armed.value = ENABLED && !calm && Boolean(belowFold)
})
watch(inView, (on) => on && (seen.value = true))
</script>

<template>
  <component :is="tag" ref="el" class="reveal" :class="{ 'reveal--armed': armed, 'is-in': seen }">
    <span class="reveal__mask"><span class="reveal__line"><slot /></span></span>
  </component>
</template>

<style scoped>
.reveal__mask { display: block; overflow: hidden; padding-bottom: 0.15em; margin-bottom: -0.15em; }
.reveal__line { display: block; }
.reveal--armed .reveal__line { transform: translateY(110%); }
.reveal--armed.is-in .reveal__line { transform: none; transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1); }
</style>

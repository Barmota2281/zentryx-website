import { onBeforeUnmount, onMounted, ref } from 'vue'

// Сообщает, находится ли элемент в зоне видимости: анимации идут только пока их видно.
export function useInView(threshold = 0.35) {
  const el = ref(null)
  const inView = ref(false)
  let observer = null

  onMounted(() => {
    if (!el.value || !('IntersectionObserver' in window)) return
    observer = new IntersectionObserver(([entry]) => (inView.value = entry.isIntersecting), { threshold })
    observer.observe(el.value)
  })
  onBeforeUnmount(() => observer?.disconnect())

  return { el, inView }
}

import { onBeforeUnmount, onMounted } from 'vue'

// Пишет положение курсора (от -1 до 1) в CSS-переменные --px и --py элемента.
// Работает только с мышью, пока элемент виден, и не включается при «уменьшении движения».
export function usePointerParallax(rootRef, activeRef) {
  let x = 0
  let y = 0
  let frame = null

  const apply = () => {
    frame = null
    rootRef.value?.style.setProperty('--px', x.toFixed(3))
    rootRef.value?.style.setProperty('--py', y.toFixed(3))
  }
  const schedule = () => {
    if (frame === null) frame = window.requestAnimationFrame(apply)
  }
  const onMove = (e) => {
    if (!activeRef.value) return
    x = (e.clientX / window.innerWidth - 0.5) * 2
    y = (e.clientY / window.innerHeight - 0.5) * 2
    schedule()
  }
  const onLeave = () => {
    x = 0
    y = 0
    schedule()
  }

  onMounted(() => {
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!mouse || calm) return
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    if (frame !== null) window.cancelAnimationFrame(frame)
  })
}

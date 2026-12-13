import { ref } from 'vue'

const isRunning = ref(false)
const nextLabel = ref('')

let swapTimer = null

export function useLangCurtain() {
    function switchWithCurtain(code, currentLang, applyLang) {
        if (code === currentLang || isRunning.value) return

        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (reduced) {
            applyLang(code)
            return
        }

        nextLabel.value = code === 'kk' ? 'Қазақша' : 'Русский'
        isRunning.value = true

        if (swapTimer) window.clearTimeout(swapTimer)
        // Меняем язык в момент, когда шторка полностью перекрыла экран (~45% от 480мс)
        swapTimer = window.setTimeout(() => {
            applyLang(code)
        }, 600)
    }

    function finishCurtain() {
        isRunning.value = false
    }

    return { isRunning, nextLabel, switchWithCurtain, finishCurtain }
}
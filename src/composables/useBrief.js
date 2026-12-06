import { reactive } from 'vue'

// Общее состояние формы-брифа: кнопки «Обсудить» в услугах подставляют направление.
const STORAGE_KEY = 'zentryx-brief'

export const brief = reactive({
  name: '',
  contact: '',
  dir: 'web',
  budget: 0,
  task: '',
})

export function pickDirection(dir) {
  brief.dir = dir
  if (typeof document === 'undefined') return
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  document.getElementById('f-task')?.focus({ preventScroll: true })
}

export function restoreDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (saved) Object.assign(brief, saved)
  } catch {
    /* хранилище недоступно — работаем без черновика */
  }
}

export function saveDraft() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(brief))
  } catch {
    /* хранилище недоступно — молча пропускаем */
  }
}

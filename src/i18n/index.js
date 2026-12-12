import { computed, ref } from 'vue'
import ru from './ru.js'
import kk from './kk.js'

export const messages = { ru, kk }
export const LOCALE_PATH = { ru: '/', kk: '/' }
export const SITE_URL = 'https://zentryx.me'

const STORAGE_KEY = 'zentryx-lang'
const activeLang = ref('ru')

if (typeof window !== 'undefined') {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'kk' || saved === 'ru') {
      activeLang.value = saved
      document.documentElement.lang = saved
    }
  } catch {
    // ignore storage errors
  }
}

export function setLang(code) {
  const next = code === 'kk' ? 'kk' : 'ru'
  activeLang.value = next
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
  }
}

export function useLocale() {
  const lang = computed(() => activeLang.value)
  const t = computed(() => messages[lang.value])
  const base = computed(() => '/')
  // ссылка на раздел главной страницы
  const to = (id) => ({ path: '/', hash: `#${id}` })
  return { lang, setLang, t, base, to }
}

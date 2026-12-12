import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ru from './ru.js'
import kk from './kk.js'

export const messages = { ru, kk }
export const LOCALE_PATH = { ru: '/', kk: '/kz' }
export const SITE_URL = 'https://zentryx.me'

const STORAGE_KEY = 'zentryx-lang'

export function useLocale() {
  const route = useRoute()
  const router = useRouter()
  const lang = computed(() => (route.meta.lang === 'kk' ? 'kk' : 'ru'))
  const t = computed(() => messages[lang.value])
  const base = computed(() => LOCALE_PATH[lang.value])
  // ссылка на раздел главной страницы текущего языка
  const to = (id) => ({ path: base.value, hash: `#${id}` })

  function setLang(code) {
    const next = code === 'kk' ? 'kk' : 'ru'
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
    const targetPath = LOCALE_PATH[next]
    if (route.path !== targetPath) {
      router.replace(
        route.meta.notFound
          ? { path: targetPath }
          : { path: targetPath, query: route.query, hash: route.hash },
      )
    }
  }

  return { lang, setLang, t, base, to }
}

import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ru from './ru.js'
import kk from './kk.js'

export const messages = { ru, kk }
export const LOCALE_PATH = { ru: '/', kk: '/kz' }
export const SITE_URL = 'https://zentryx.me'

export function useLocale() {
  const route = useRoute()
  const lang = computed(() => (route.meta.lang === 'kk' ? 'kk' : 'ru'))
  const t = computed(() => messages[lang.value])
  const base = computed(() => LOCALE_PATH[lang.value])
  // ссылка на раздел главной страницы текущего языка
  const to = (id) => ({ path: base.value, hash: `#${id}` })
  return { lang, t, base, to }
}

import { ViteSSG } from 'vite-ssg'
import '@fontsource/unbounded/600.css'
import '@fontsource/golos-text/400.css'
import '@fontsource/golos-text/600.css'
import './styles/global.css'
import App from './App.vue'
import { routes } from './router.js'
import { initAnalytics } from './utils/analytics.js'

const isLocalePath = (p) => p === '/' || p === '/kz'

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      if (typeof document !== 'undefined' && document.documentElement.classList.contains('lenis')) {
        return false
      }
      if (isLocalePath(to.path) && isLocalePath(from.path) && !to.hash) {
        return false
      }
      if (to.hash) {
        // учитываем высоту липкой шапки (на телефоне она в два ряда)
        const header = document.querySelector('.top')
        return { el: to.hash, top: (header?.offsetHeight ?? 72) + 12, behavior: 'smooth' }
      }
      if (to.path !== from.path) return { top: 0 }
    },
  },
  ({ router, isClient }) => {
    if (isClient) {
      initAnalytics(router)
    }
  },
)

import HomePage from './pages/HomePage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'

// Язык задаётся адресом: / — русский, /kz — казахский.
// Так у каждой версии свой URL, и поисковики индексируют обе.
export const routes = [
  { path: '/', component: HomePage, meta: { lang: 'ru' } },
  { path: '/kz', component: HomePage, meta: { lang: 'kk' } },
  { path: '/:pathMatch(.*)*', component: NotFoundPage, meta: { lang: 'ru', notFound: true } },
]

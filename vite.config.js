import { defineConfig } from "vite";
import vueDevTools from "vite-plugin-vue-devtools";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  devtools: {
    apply: 'serve'
  },
  plugins: [vue(), vueDevTools()],
  base: '/',
  ssgOptions: {
    // Пререндерим обе языковые версии и страницу 404:
    // dist/index.html, dist/kz.html, dist/404.html
    includedRoutes: () => ['/', '/kz', '/404'],
    formatting: 'none',
  },
});

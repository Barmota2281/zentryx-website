import { defineConfig } from "vite";
import vueDevTools from "vite-plugin-vue-devtools";
import vue from "@vitejs/plugin-vue";

// BOM в начале index.html ломает пререндер: vite-ssg переносит <head> в <body>,
// и над страницей появляется пустая строка (~27px). Убираем BOM на всякий случай.
const stripBom = () => ({
  name: 'strip-bom',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replace(/^\uFEFF/, '') },
});

export default defineConfig({
  devtools: {
    apply: 'serve'
  },
  plugins: [vue(), vueDevTools(), stripBom()],
  base: '/',
  ssgOptions: {
    // Пререндерим обе языковые версии и страницу 404:
    // dist/index.html, dist/kz.html, dist/404.html
    includedRoutes: () => ['/', '/kz', '/404'],
    formatting: 'none',
  },
});

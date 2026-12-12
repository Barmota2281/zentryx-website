<script setup>
import { useHead } from '@unhead/vue'
import { useLocale } from '../i18n'

const { t, lang } = useLocale()

useHead({
  htmlAttrs: { lang: () => lang.value },
  title: () => t.value.notFound.meta,
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
})
</script>

<template>
  <main id="main" tabindex="-1" class="nf">
    <div>
      <h1>{{ t.notFound.title }}</h1>
      <p>{{ t.notFound.text }}</p>
      <RouterLink class="btn btn-am" to="/">{{ t.notFound.back }}</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.nf { min-height: 70vh; display: grid; place-items: center; text-align: center; background: var(--vi); color: #fff; padding: 108px max(5vw, 16px) 64px; }
h1 { font-size: clamp(28px, 5vw, 44px); margin-bottom: 12px; }
p { color: #dcd0ff; margin-bottom: 28px; }
</style>

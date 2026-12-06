<script setup>
// Ссылка на раздел страницы через роутер, но без aria-current:
// у RouterLink все якоря одной страницы считались бы «текущими».
defineOptions({ inheritAttrs: false })
defineProps({ to: { type: [String, Object], required: true } })
</script>

<template>
  <RouterLink v-slot="{ href, navigate }" :to="to" custom>
    <a v-bind="$attrs" :href="href" @click="navigate"><slot /></a>
  </RouterLink>
</template>

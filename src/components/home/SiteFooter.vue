<template>
  <footer class="footer">
    <div class="container footer__inner">
      <span>ZENTRYX</span>
      <span>{{ new Date().getFullYear() }}</span>
    </div>
  </footer>
</template>

<style scoped>
.container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 24px;
}

.footer {
  padding: 28px 0;
}

.footer__inner {
  display: flex;
  justify-content: space-between;
  font-family: var(--mono), serif;
  font-size: 0.8rem;
  color: var(--text-dim);
}
</style>

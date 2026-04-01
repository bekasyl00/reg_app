<template>
  <svg class="app-loader" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
  </svg>
</template>

<style scoped>
.app-loader {
  animation: spin 1s linear infinite;
  width: 1.2em;
  height: 1.2em;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>

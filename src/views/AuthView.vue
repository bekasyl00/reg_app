<template>
  <div class="auth-view-container">
    <RegistrationForm />
  </div>
</template>

<script setup lang="ts">
import RegistrationForm from '@/features/auth/components/RegistrationForm.vue'
</script>

<style scoped>
.auth-view-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background-color: var(--color-bg);
}
</style>

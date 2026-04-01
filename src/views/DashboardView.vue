<template>
  <div class="dashboard-view container">
    <header class="dashboard-header">
      <h1>Dashboard</h1>
      <button @click="logout" class="btn-logout">Logout</button>
    </header>
    <main>
      <p>Welcome to your personal account.</p>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const logout = () => {
  localStorage.removeItem('token')
  router.push({ name: 'auth' })
}
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 1rem;
  margin-bottom: 2rem;
}
.btn-logout {
  padding: 0.5rem 1rem;
  background-color: transparent;
  border: 1px solid currentColor;
  border-radius: var(--radius-md);
  cursor: pointer;
  color: var(--color-danger);
  transition: all var(--transition-fast);
}
.btn-logout:hover {
  background-color: var(--color-danger-light);
}
</style>

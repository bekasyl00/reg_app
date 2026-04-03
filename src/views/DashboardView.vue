<template>
  <div class="profile-view-container">
    <div class="profile-wrapper glass-panel">
      <!-- Background abstract elements -->
      <div class="glow glow-1"></div>
      <div class="glow glow-2"></div>
      
      <!-- Profile Header -->
      <header class="profile-header">
        <div class="profile-avatar-wrapper">
          <div class="profile-avatar">
            <img :src="`https://api.dicebear.com/7.x/notionists/svg?seed=${user?.email || 'random'}&backgroundColor=b6e3f4`" alt="Avatar" />
          </div>
          <div class="status-badge"></div>
        </div>
        <div class="profile-info">
          <h1>{{ user?.name || 'Пользователь системы' }}</h1>
          <p class="email">{{ user?.email || 'user@example.com' }}</p>
          <div class="profile-id">ID: {{ user?.id || 'UI-8821' }}</div>
        </div>
        <button @click="logout" class="btn-logout" title="Выйти">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          <span class="sr-only">Выйти</span>
        </button>
      </header>

      <!-- Mock Stats -->
      <div class="profile-stats">
        <div class="stat-card">
          <span class="stat-value">12</span>
          <span class="stat-label">Проектов</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">3.2K</span>
          <span class="stat-label">Подписчиков</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">148</span>
          <span class="stat-label">Отзывов</span>
        </div>
      </div>

      <!-- Action Area -->
      <div class="profile-actions">
        <AppButton variant="primary" class="w-full">Редактировать профиль</AppButton>
        <AppButton class="w-full mt-sm" style="background: rgba(255,255,255,0.05); color: var(--color-text-main); border: 1px solid var(--color-border); box-shadow: none;">Настройки безопасности</AppButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/features/auth/store/authStore'
import AppButton from '@/components/ui/AppButton.vue'

const router = useRouter()
const authStore = useAuthStore()

const user = computed(() => authStore.user)

const logout = () => {
  authStore.clearSession()
  router.push({ name: 'auth' })
}
</script>

<style scoped>
.profile-view-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: transparent;
}

.profile-wrapper {
  position: relative;
  width: 100%;
  max-width: 500px;
  border-radius: var(--radius-xl);
  padding: 3rem 2.5rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  animation: slide-up 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.glow {
  position: absolute;
  width: 200px; height: 200px;
  border-radius: 50%;
  filter: blur(60px);
  z-index: 0;
  opacity: 0.4;
  pointer-events: none;
}
.glow-1 {
  top: -50px; right: -50px;
  background: var(--color-primary);
}
.glow-2 {
  bottom: -50px; left: -50px;
  background: var(--color-success);
}

.profile-header {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.25rem;
}

.profile-avatar-wrapper {
  position: relative;
}

.profile-avatar {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  padding: 4px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-success));
  box-shadow: 0 8px 20px rgba(0,0,0,0.3);
}

.profile-avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  background-color: #b6e3f4;
  border: 4px solid var(--color-surface);
}

.status-badge {
  position: absolute;
  bottom: 5px; right: 5px;
  width: 18px; height: 18px;
  background-color: var(--color-success);
  border: 3px solid var(--color-surface);
  border-radius: 50%;
  box-shadow: 0 0 10px var(--color-success);
}

.profile-info h1 {
  font-size: 1.7rem;
  font-weight: 700;
  color: var(--color-text-main);
  margin-bottom: 0.25rem;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
}

.profile-info .email {
  color: var(--color-text-muted);
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
}

.profile-id {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: rgba(255,255,255,0.05);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-family: monospace;
  color: var(--color-text-muted);
}

.btn-logout {
  position: absolute;
  top: -10px; right: -10px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--color-border);
  color: var(--color-text-muted);
  width: 40px; height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-logout:hover {
  background: var(--color-danger-light);
  color: var(--color-danger);
  border-color: var(--color-danger);
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(255,0,0,0.2);
}

.btn-logout:active {
  transform: translateY(0);
}

.profile-stats {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  background: rgba(255,255,255,0.02);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.5rem;
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.25rem;
  border-right: 1px solid var(--color-border);
}
.stat-card:last-child {
  border-right: none;
}

.stat-value {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary-light);
  text-shadow: 0 0 10px var(--color-primary);
}

.stat-label {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.profile-actions {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.w-full {
  width: 100%;
}
.mt-sm {
  margin-top: -0.25rem;
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

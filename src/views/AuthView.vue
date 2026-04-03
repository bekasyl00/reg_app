<template>
  <div class="auth-view-container">
    <div class="auth-wrapper">
      <Transition name="slide-fade" mode="out-in">
        <LoginForm v-if="isLogin" key="login" />
        <RegistrationForm v-else key="register" />
      </Transition>
      
      <div class="auth-toggle">
        <p v-if="isLogin">
          Нет аккаунта? 
          <button class="toggle-btn" @click="isLogin = false">Зарегистрироваться</button>
        </p>
        <p v-else>
          Уже есть аккаунт? 
          <button class="toggle-btn" @click="isLogin = true">Войти</button>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import RegistrationForm from '@/features/auth/components/RegistrationForm.vue'
import LoginForm from '@/features/auth/components/LoginForm.vue'

const isLogin = ref(true)
</script>

<style scoped>
.auth-view-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: transparent;
}

.auth-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.auth-toggle {
  text-align: center;
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

.toggle-btn {
  background: none;
  border: none;
  color: var(--color-primary);
  font-weight: 600;
  cursor: pointer;
  padding: 0 0.2rem;
  font-size: inherit;
  transition: color var(--transition-fast);
}

.toggle-btn:hover {
  color: var(--color-primary-hover);
  text-decoration: underline;
}

/* Transitions */
.slide-fade-enter-active {
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-fade-enter-from {
  transform: translateX(30px) scale(0.95);
  opacity: 0;
}
.slide-fade-leave-to {
  transform: translateX(-30px) scale(0.95);
  opacity: 0;
}
</style>

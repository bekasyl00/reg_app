<template>
  <div class="auth-form glass-panel">
    <div class="auth-form__header">
      <h2>Создать аккаунт</h2>
      <p>Заполните данные для присоединения к платформе.</p>
    </div>

    <AppAlert v-if="serverError" type="error" v-model="showServerError">
      {{ serverError }}
    </AppAlert>

    <div v-if="success" class="auth-form__success">
      <div class="success-icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
      </div>
      <h3>Вы успешно зарегистрированы!</h3>
      <p>Перенаправляем в личный кабинет...</p>
    </div>

    <form v-else @submit="onSubmit" class="auth-form__fields">
      <AppInput
        name="name"
        label="Ваше имя"
        placeholder="Иван Иванов"
        v-model="name"
        :error="errors.name"
      />
      <AppInput
        name="email"
        label="Электронная почта"
        type="email"
        placeholder="ivan@example.com"
        v-model="email"
        :error="errors.email"
      />
      <AppInput
        name="password"
        label="Пароль"
        type="password"
        placeholder="••••••••"
        v-model="password"
        :error="errors.password"
      />

      <AppButton
        type="submit"
        :is-loading="isSubmitting"
        variant="primary"
        class="auth-form__submit"
      >
        Зарегистрироваться
      </AppButton>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useForm, useField } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { useRouter } from 'vue-router';
import { registrationSchema, type RegistrationFormValues } from '../schemas/registrationSchema';
import { authApi } from '../services/authApi';
import { useAuthStore } from '../store/authStore';

import AppInput from '@/components/ui/AppInput.vue';
import AppButton from '@/components/ui/AppButton.vue';
import AppAlert from '@/components/ui/AppAlert.vue';

const router = useRouter();
const authStore = useAuthStore();

const serverError = ref<string | null>(null);
const showServerError = ref(false);
const success = ref(false);

const { handleSubmit, isSubmitting, errors } = useForm<RegistrationFormValues>({
  validationSchema: toTypedSchema(registrationSchema),
  initialValues: {
    name: '',
    email: '',
    password: ''
  }
});

const { value: name } = useField<string>('name');
const { value: email } = useField<string>('email');
const { value: password } = useField<string>('password');

const onSubmit = handleSubmit(async (values: RegistrationFormValues) => {
  serverError.value = null;
  showServerError.value = false;
  
  try {
    const response = await authApi.register(values);
    authStore.setSession(response.user, response.token);
    success.value = true;
    
    // Redirect after brief delay
    setTimeout(() => {
      router.push({ name: 'dashboard' });
    }, 1500);
  } catch (err: any) {
    serverError.value = err.message || 'Произошла непредвиденная ошибка';
    showServerError.value = true;
  }
});
</script>

<style scoped>
.auth-form {
  padding: 2.5rem;
  border-radius: var(--radius-xl);
  width: 100%;
  max-width: 440px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
}

.auth-form::before {
  content: '';
  position: absolute;
  top: -50%; left: -50%;
  width: 15rem; height: 15rem;
  background: radial-gradient(circle, var(--color-glow), transparent 70%);
  border-radius: 50%;
  filter: blur(40px);
  z-index: 0;
  opacity: 0.5;
  pointer-events: none;
}

.auth-form > * {
  position: relative;
  z-index: 1;
}

.auth-form__header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.auth-form__header h2 {
  font-size: 1.85rem;
  font-weight: 700;
  color: var(--color-text-main);
  letter-spacing: -0.025em;
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
}

.auth-form__header p {
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

.auth-form__fields {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.auth-form__submit {
  margin-top: 1rem;
}

.auth-form__success {
  text-align: center;
  padding: 2rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  animation: scale-up 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.success-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: var(--color-success-light);
  color: var(--color-success);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 0 20px var(--color-success-light);
}

.success-icon svg {
  width: 40px;
  height: 40px;
}

.auth-form__success h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-main);
}

.auth-form__success p {
  color: var(--color-text-muted);
}

@keyframes scale-up {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes pop {
  0% { transform: scale(0); }
  100% { transform: scale(1); }
}
</style>

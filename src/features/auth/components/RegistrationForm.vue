<template>
  <div class="registration-form">
    <div class="registration-form__header">
      <h2>Создать аккаунт</h2>
      <p>Заполните данные для присоединения к платформе.</p>
    </div>

    <AppAlert v-if="serverError" type="error" v-model="showServerError">
      {{ serverError }}
    </AppAlert>

    <div v-if="success" class="registration-form__success">
      <div class="success-icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
      </div>
      <h3>Вы успешно зарегистрированы!</h3>
      <p>Перенаправляем в личный кабинет...</p>
    </div>

    <form v-else @submit="onSubmit" class="registration-form__fields">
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
        class="registration-form__submit"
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
    
    // Redirect after brief delay to show success state
    setTimeout(() => {
      router.push({ name: 'dashboard' });
    }, 2000);
  } catch (err: any) {
    serverError.value = err.message || 'Произошла непредвиденная ошибка';
    showServerError.value = true;
  }
});
</script>

<style scoped>
.registration-form {
  background: var(--color-surface);
  padding: 2.5rem;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  width: 100%;
  max-width: 440px;
  margin: 0 auto;
}

.registration-form__header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.registration-form__header h2 {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-text-main);
  letter-spacing: -0.025em;
  margin-bottom: 0.5rem;
}

.registration-form__header p {
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

.registration-form__fields {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.registration-form__submit {
  margin-top: 1rem;
}

.registration-form__success {
  text-align: center;
  padding: 2rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  animation: scale-up 0.4s ease-out;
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
}

.success-icon svg {
  width: 40px;
  height: 40px;
}

.registration-form__success h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-main);
}

.registration-form__success p {
  color: var(--color-text-muted);
  font-size: 0.95rem;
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

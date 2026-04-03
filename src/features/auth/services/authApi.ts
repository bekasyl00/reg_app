import type { RegistrationFormValues } from '../schemas/registrationSchema';
import type { LoginFormValues } from '../schemas/loginSchema';
import type { AuthResponse } from '../types';

export const authApi = {
  async register(data: RegistrationFormValues): Promise<AuthResponse> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Симуляция ошибки сети или занятого email (20% вероятность)
        if (Math.random() < 0.2) {
          reject(new Error('Эта электронная почта уже занята или сервер недоступен.'));
          return;
        }

        resolve({
          user: {
            id: Math.random().toString(36).substring(2, 9),
            name: data.name,
            email: data.email
          },
          token: 'mock-jwt-token-777'
        });
      }, 1500); // симуляция загрузки 1.5 сек
    });
  },

  async login(data: LoginFormValues): Promise<AuthResponse> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Симуляция ошибки неверного логина или пароля
        if (data.email === 'error@test.com' || data.password === 'error1') {
          reject(new Error('Неверный email или пароль.'));
          return;
        }

        resolve({
          user: {
            id: Math.random().toString(36).substring(2, 9),
            name: 'Пользователь ' + data.email.split('@')[0], 
            email: data.email
          },
          token: 'mock-jwt-token-999'
        });
      }, 1000); 
    });
  }
};

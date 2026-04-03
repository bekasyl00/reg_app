import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string({ required_error: 'Обязательное поле' })
    .email('Введите корректный email (например, name@example.com)')
    .min(1, 'Обязательное поле'),
  password: z
    .string({ required_error: 'Обязательное поле' })
    .min(6, 'Пароль должен содержать минимум 6 символов'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

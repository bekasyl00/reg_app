import { z } from 'zod';

export const registrationSchema = z.object({
  name: z.string()
    .min(1, 'Имя обязательно')
    .min(2, 'Имя должно содержать минимум 2 символа'),
  email: z.string()
    .min(1, 'Email обязателен')
    .email('Введите корректный email'),
  password: z.string()
    .min(1, 'Пароль обязателен')
    .min(8, 'Пароль должен быть не менее 8 символов')
    .regex(/[A-Z]/, 'Пароль должен содержать хотя бы одну заглавную букву')
    .regex(/[0-9]/, 'Пароль должен содержать хотя бы одну цифру')
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;

import z from 'zod';

export const editUserSchema = z
  .object({
    first_name: z.string().min(1),
    last_name: z.string().min(1),
    username: z.string().min(1),
    mobile_number: z.string(),
    email: z.string().email(),
    national_code: z.string(),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters long')
      .optional(),
    password_confirmation: z
      .string()
      .min(8, 'Password must be at least 8 characters long')
      .optional(),
    role: z.string(),
  })
  .refine((data) => data.password === data.password_confirmation, {
    path: ['password_confirmation'],
    message: 'Passwords do not match',
  });

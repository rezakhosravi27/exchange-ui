import { z } from 'zod';

export const filtersFormSchema = z.object({
  mobile_number: z.string(),
  email: z
    .string()
    .refine((value) => value === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: 'Invalid email address.',
    }),
  id_number: z.string().refine((value) => value === '' || /^\d+$/.test(value), {
    message: 'Only numeric digits are allowed.',
  }),
});

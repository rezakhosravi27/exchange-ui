import { z } from 'zod';

export const filtersFormSchema = z.object({
  email: z
    .string()
    .refine((val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: 'Invalid email address.',
    }),
  id_number: z.string().refine((val) => val === '' || /^\d+$/.test(val), {
    message: 'Only numeric digits are allowed.',
  }),
  mobile_number: z.string(),
});

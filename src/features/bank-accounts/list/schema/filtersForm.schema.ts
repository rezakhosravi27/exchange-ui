import { z } from 'zod';

export const filtersFormSchema = z
  .object({
    mobile_number: z.string().optional(),
    account_number: z.string().optional(),
    id_number: z
      .string()
      .refine((value) => value === '' || /^\d+$/.test(value), {
        message: 'Only numeric digits are allowed.',
      }),
    card_number: z
      .string()
      .refine((value) => value === '' || /^\d+$/.test(value), {
        message: 'Only numeric digits are allowed.',
      })
      .optional(),
    iban: z.string().optional(),
  })
  .partial();

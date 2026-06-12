import { z } from 'zod';

export const filtersFormSchema = z.object({
  date: z
    .string()
    .refine((value) => value === '' || /^\d{4}-\d{2}-\d{2}$/.test(value), {
      message: 'Date must be in YYYY-MM-DD format.',
    }),
  transaction_id: z.string(),
  include_accounts: z.boolean(),
});

import z from 'zod';

export const filtersFormSchema = z.object({
  direction: z
    .union([z.literal(1), z.literal(2)])
    .optional()
    .nullable(),
  currency: z.string().optional(),
  accountable_id: z.string().optional(),
  accountable_type: z.string().optional(),
  from_date: z.date().optional(),
  to_date: z.date().optional(),
  include_accounts: z.literal(true).default(true),
  customer_id: z.string().optional(),
  customer_id_number: z.string().optional(),
});

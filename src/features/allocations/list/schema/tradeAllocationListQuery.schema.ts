import z from 'zod';

export const tradeAllocationListQuerySchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  transaction_id: z.string().min(1).optional(),
  include_accounts: z.coerce.boolean().optional(),
  perPage: z.coerce.number().int().positive().optional(),
  page: z.coerce.number().int().positive().optional(),
});

import z from 'zod';

export const tradeTransactionListQuerySchema = z.object({
  direction: z.coerce.number().int().optional(),
  currency: z.coerce.number().int().optional(),
  accountable_id: z.coerce.number().int().optional(),
  accountable_type: z.string().min(1).optional(),
  from_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'From date must be in YYYY-MM-DD format')
    .optional(),
  to_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'To date must be in YYYY-MM-DD format')
    .optional(),
  include_accounts: z.coerce.boolean().optional(),
  customer_id_number: z.string().optional(),
  perPage: z.coerce.number().int().positive().optional(),
  page: z.coerce.number().int().positive().optional(),
});

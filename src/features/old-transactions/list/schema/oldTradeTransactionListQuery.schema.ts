import z from 'zod';

export const oldTradeTransactionListQuerySchema = z.object({
  direction: z.coerce.number().int().optional(),
  currency: z.coerce.number().int().optional(),
  accountable_id: z.coerce.number().int().optional(),
  accountable_type: z.string().min(1).optional(),
  from_date: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .optional(),
  to_date: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .optional(),
  include_accounts: z.coerce.boolean().optional(),
  perPage: z.coerce.number().int().positive().optional(),
  page: z.coerce.number().int().positive().optional(),
});


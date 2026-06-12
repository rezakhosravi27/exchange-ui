import z from 'zod';

export const tradeTransactionAPIItemSchema = z.object({
  id: z.string(),
  display_number: z.string(),
  direction: z.number(),
  currency: z.number(),
  amount: z.string(),
  rate_irt: z.string(),
  amount_irt: z.string(),
  remaining_irt: z.string(),
  status: z.string(),
  is_urgent: z.boolean(),
  happened_at: z.string(),
  clearing_date: z.string(),
  notes: z.string().nullable(),
  created_at: z.string(),
  accountable_type: z.string(),
  accountable_id: z.number(),
  customer_id: z.number().optional(),
  updated_at: z.date(),
});

import z from 'zod';
import { tradeAllocationAccountSchema } from './tradeAllocationAccount.schema';

export const tradeAllocationAPIItemSchema = z.object({
  id: z.string(),
  buy_transaction_id: z.string(),
  sell_transaction_id: z.string(),
  from_accountable: tradeAllocationAccountSchema,
  to_accountable: tradeAllocationAccountSchema,
  buy_amount_fx: z.string(),
  sell_amount_fx: z.string(),
  buy_amount_irt: z.string(),
  sell_amount_irt: z.string(),
  profit_irt: z.string(),
  clearing_date: z.string().date(),
  created_at: z.string().datetime(),
});

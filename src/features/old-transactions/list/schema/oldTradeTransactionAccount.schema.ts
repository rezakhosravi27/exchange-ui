import z from 'zod';

export const oldTradeTransactionAccountSchema = z.object({
  id: z.number().or(z.string()),
  account_holder: z.string().optional(),
  account_number: z.string().optional(),
  type: z.string().optional(),
});


import z from 'zod';

export const tradeTransactionAccountSchema = z
  .object({
    id: z.number(),
    label: z.string().optional(),
    type: z.string().optional(),
  })
  .passthrough();

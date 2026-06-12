import z from 'zod';

export const exportTradeTransactionsResultSchema = z.object({
  message: z.string(),
  data: z.object({
    url: z.string(),
    expires_at: z.date(),
    filename: z.string(),
  }),
});

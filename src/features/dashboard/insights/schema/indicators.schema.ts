import z from 'zod';

export const customersIndicatorItem = z.object({
  total: z.number(),
  created_today: z.number(),
  sell_customers: z.number().optional(),
  buy_customers: z.number().optional(),
  sell: z.number().optional(),
  buy: z.number().optional(),
  sellers: z.number().optional(),
  buyers: z.number().optional(),
});

export const tradeIndicatorItem = z.object({
  transactions_today: z.number(),
});

import z from 'zod';

export const currencyPriceAPIItemSchema = z.object({
  id: z.number(),
  currency_id: z.number(),
  currency: z.string(),
  currency_name: z.string(),
  buy_price: z.string(),
  sell_price: z.string(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

import z from 'zod';

const CurrencyBaseEnum = z.union([
  z.literal('USD'),
  z.literal('EUR'),
  z.literal('GBP'),
  z.literal('CAD'),
  z.literal('SEK'),
]);

export const CurrencyPricesSchema = z.object({
  base: CurrencyBaseEnum,
  base_fa: z.string(),
  rate: z.number(),
  status: z.literal('success'),
  last_update_at: z.nullable(z.string()),
  source_market: z.string(),
});

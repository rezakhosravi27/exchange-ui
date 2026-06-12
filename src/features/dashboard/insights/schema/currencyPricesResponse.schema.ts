import z from 'zod';
import { CurrencyPricesSchema } from './currencyPrices.schema';

export const currencyPricesResponseSchema = z.object({
  data: z.array(CurrencyPricesSchema),
});

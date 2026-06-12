import type z from 'zod';
import type { currencyPricesResponseSchema } from '../schema/currencyPricesResponse.schema';

export type CurrencyPricesResponseType = z.infer<
  typeof currencyPricesResponseSchema
>;

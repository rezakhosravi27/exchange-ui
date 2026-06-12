import type z from 'zod';
import type { currencyPriceAPIResponseSchema } from '../schemas/currencyPriceAPIResponse.schema';

export type CurrencyPriceAPIResponseType = z.infer<
  typeof currencyPriceAPIResponseSchema
>;

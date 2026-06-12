import type z from 'zod';
import type { currencyPriceListAPIResponseSchema } from '../schemas/currencyPriceListAPIResponse.schema';

export type CurrencyPriceListAPIResponseType = z.infer<
  typeof currencyPriceListAPIResponseSchema
>;

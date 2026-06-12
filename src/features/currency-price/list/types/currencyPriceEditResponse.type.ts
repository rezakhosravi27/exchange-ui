import type z from 'zod';
import type { currencyPriceEditResponseSchema } from '../schemas/currencyPriceEditResponse.schema';

export type CurrencyPriceEditResponseType = z.infer<
  typeof currencyPriceEditResponseSchema
>;

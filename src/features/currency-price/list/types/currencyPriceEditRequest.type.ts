import type z from 'zod';
import type { currencyPriceEditRequest } from '../schemas/currencyPriceEditRequest.schema';

export type CurrencyPriceEditRequestType = z.infer<
  typeof currencyPriceEditRequest
>;

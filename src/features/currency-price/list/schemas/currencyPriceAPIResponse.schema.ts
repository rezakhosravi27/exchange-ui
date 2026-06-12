import z from 'zod';
import { currencyPriceItemSchema } from './currencyPriceItem.schema';

export const currencyPriceAPIResponseSchema = z.object({
  message: z.string(),
  data: currencyPriceItemSchema,
});

import z from 'zod';
import { currencyPriceItemSchema } from './currencyPriceItem.schema';

export const currencyPriceEditResponseSchema = z.object({
  message: z.string(),
  data: currencyPriceItemSchema,
});

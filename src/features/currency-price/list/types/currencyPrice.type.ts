import type { currencyPriceItemSchema } from '../schemas/currencyPriceItem.schema';
import type z from 'zod';

export type CurrencyPriceType = z.infer<typeof currencyPriceItemSchema>;

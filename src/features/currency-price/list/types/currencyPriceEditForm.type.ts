import type z from 'zod';
import type { currencyPriceEditFormSchema } from '../schemas/currencyPriceEditForm.schema';

export type CurrencyPriceEditFormType = z.infer<
  typeof currencyPriceEditFormSchema
>;

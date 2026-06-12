import z from 'zod';
import { currencyPriceItemSchema } from './currencyPriceItem.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const currencyPriceListAPIResponseSchema = z.object({
  data: z.array(currencyPriceItemSchema),
  pagination: PaginationSchema,
});

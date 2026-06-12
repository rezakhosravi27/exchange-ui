import z from 'zod';
import { tradeTransactionAPIItemSchema } from './tradeTransactionAPIItem.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const tradeTransactionListAPISchema = z.object({
  data: z.array(tradeTransactionAPIItemSchema),
  meta: PaginationSchema,
});

import z from 'zod';
import { tradeTransactionItemSchema } from './tradeTransactionItem.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const tradeTransactionListSchema = z.object({
  data: z.array(tradeTransactionItemSchema),
  pagination: PaginationSchema,
});

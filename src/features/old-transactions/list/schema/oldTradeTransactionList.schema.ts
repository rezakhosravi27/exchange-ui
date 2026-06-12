import z from 'zod';
import { oldTradeTransactionItemSchema } from './oldTradeTransactionItem.schema';
import { OldPaginationSchema } from './oldPagination.schema';

export const oldTradeTransactionListSchema = z.object({
  data: z.array(oldTradeTransactionItemSchema),
  pagination: OldPaginationSchema,
});


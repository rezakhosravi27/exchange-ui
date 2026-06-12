import z from 'zod';
import { oldTradeTransactionAPIItemSchema } from './oldTradeTransactionAPIItem.schema';
import { OldPaginationSchema } from './oldPagination.schema';

export const oldTradeTransactionListAPISchema = z.object({
  data: z.array(oldTradeTransactionAPIItemSchema),
  meta: OldPaginationSchema,
});


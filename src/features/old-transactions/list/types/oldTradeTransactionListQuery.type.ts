import type z from 'zod';
import type { oldTradeTransactionListQuerySchema } from '../schema/oldTradeTransactionListQuery.schema';

export type OldTradeTransactionListQuery = z.infer<
  typeof oldTradeTransactionListQuerySchema
>;

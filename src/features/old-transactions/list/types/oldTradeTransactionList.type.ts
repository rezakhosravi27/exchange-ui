import type z from 'zod';
import type { oldTradeTransactionListSchema } from '../schema/oldTradeTransactionList.schema';

export type OldTradeTransactionList = z.infer<
  typeof oldTradeTransactionListSchema
>;


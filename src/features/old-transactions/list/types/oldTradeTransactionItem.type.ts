import type z from 'zod';
import type { oldTradeTransactionItemSchema } from '../schema/oldTradeTransactionItem.schema';

export type OldTradeTransactionItem = z.infer<
  typeof oldTradeTransactionItemSchema
>;


import type z from 'zod';
import type { oldTradeTransactionAPIItemSchema } from '../schema/oldTradeTransactionAPIItem.schema';

export type OldTradeTransactionAPIItem = z.infer<
  typeof oldTradeTransactionAPIItemSchema
>;


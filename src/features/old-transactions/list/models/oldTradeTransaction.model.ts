import type z from 'zod';
import type { oldTradeTransactionAPIItemSchema } from '../schema/oldTradeTransactionAPIItem.schema';
import type { OldTradeTransactionItem } from '../types/oldTradeTransactionItem.type';

export const mapOldTradeTransactionAPIToModel = (
  transaction: z.infer<typeof oldTradeTransactionAPIItemSchema>,
): OldTradeTransactionItem => ({
  ...transaction,
});


import type z from 'zod';
import type { createOldTradeTransactionSchema } from '../schema/createOldTradeTransaction.schema';

export type CreateOldTradeTransaction = z.infer<
  typeof createOldTradeTransactionSchema
>;


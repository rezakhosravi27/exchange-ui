import type zod from 'zod';
import type { createTradeTransactionSchema } from '../schema/createTradeTransaction.schema';

export type CreateTradeTransaction = zod.infer<
  typeof createTradeTransactionSchema
>;

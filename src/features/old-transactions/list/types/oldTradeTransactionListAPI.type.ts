import type z from 'zod';
import type { oldTradeTransactionListAPISchema } from '../schema/oldTradeTransactionListAPI.schema';

export type OldTradeTransactionListAPI = z.infer<
  typeof oldTradeTransactionListAPISchema
>;


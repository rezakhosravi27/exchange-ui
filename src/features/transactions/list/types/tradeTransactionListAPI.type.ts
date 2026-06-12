import type zod from 'zod';
import type { tradeTransactionListAPISchema } from '../schema/tradeTransactionListAPI.schema';

export type TradeTransactionListAPI = zod.infer<typeof tradeTransactionListAPISchema>;

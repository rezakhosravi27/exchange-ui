import type zod from 'zod';
import type { tradeTransactionListQuerySchema } from '../schema/tradeTransactionListQuery.schema';

export type TradeTransactionListQuery = zod.infer<typeof tradeTransactionListQuerySchema>;

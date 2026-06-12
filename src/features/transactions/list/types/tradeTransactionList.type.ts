import type zod from 'zod';
import type { tradeTransactionListSchema } from '../schema/tradeTransactionList.schema';

export type TradeTransactionList = zod.infer<typeof tradeTransactionListSchema>;

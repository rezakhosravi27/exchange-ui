import type zod from 'zod';
import type { tradeTransactionItemSchema } from '../schema/tradeTransactionItem.schema';

export type TradeTransactionItem = zod.infer<typeof tradeTransactionItemSchema>;

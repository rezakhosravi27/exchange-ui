import type zod from 'zod';
import type { tradeTransactionAPIItemSchema } from '../schema/tradeTransactionAPIItem.schema';

export type TradeTransactionAPIItem = zod.infer<typeof tradeTransactionAPIItemSchema>;

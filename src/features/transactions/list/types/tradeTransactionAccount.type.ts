import type zod from 'zod';
import type { tradeTransactionAccountSchema } from '../schema/tradeTransactionAccount.schema';

export type TradeTransactionAccount = zod.infer<typeof tradeTransactionAccountSchema>;

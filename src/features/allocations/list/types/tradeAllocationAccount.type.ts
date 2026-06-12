import type zod from 'zod';
import type { tradeAllocationAccountSchema } from '../schema/tradeAllocationAccount.schema';

export type TradeAllocationAccount = zod.infer<typeof tradeAllocationAccountSchema>;

import type zod from 'zod';
import type { tradeAllocationListSchema } from '../schema/tradeAllocationList.schema';

export type TradeAllocationList = zod.infer<typeof tradeAllocationListSchema>;

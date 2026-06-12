import type zod from 'zod';
import type { tradeAllocationAPIItemSchema } from '../schema/tradeAllocationAPIItem.schema';

export type TradeAllocationAPIItem = zod.infer<typeof tradeAllocationAPIItemSchema>;

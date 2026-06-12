import type zod from 'zod';
import type { tradeAllocationItemSchema } from '../schema/tradeAllocationItem.schema';

export type TradeAllocationItem = zod.infer<typeof tradeAllocationItemSchema>;

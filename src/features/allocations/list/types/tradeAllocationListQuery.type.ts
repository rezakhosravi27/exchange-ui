import type zod from 'zod';
import type { tradeAllocationListQuerySchema } from '../schema/tradeAllocationListQuery.schema';

export type TradeAllocationListQuery = zod.infer<typeof tradeAllocationListQuerySchema>;

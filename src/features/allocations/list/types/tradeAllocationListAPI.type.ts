import type zod from 'zod';
import type { tradeAllocationListAPISchema } from '../schema/tradeAllocationListAPI.schema';

export type TradeAllocationListAPI = zod.infer<typeof tradeAllocationListAPISchema>;

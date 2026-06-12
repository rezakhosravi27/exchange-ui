import type z from 'zod';
import type { tradeAllocationAPIItemSchema } from '../schema/tradeAllocationAPIItem.schema';
import type { TradeAllocationItem } from '../types/tradeAllocationItem.type';

export const mapTradeAllocationAPIToTradeAllocationModel = (
  allocation: z.infer<typeof tradeAllocationAPIItemSchema>,
): TradeAllocationItem => ({
  ...allocation,
});

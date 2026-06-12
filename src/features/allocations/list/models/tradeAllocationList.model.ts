import { mapTradeAllocationAPIToTradeAllocationModel } from './tradeAllocation.model';
import type { TradeAllocationList } from '../types/tradeAllocationList.type';
import type { TradeAllocationListAPI } from '../types/tradeAllocationListAPI.type';

export const mapTradeAllocationListAPIToTradeAllocationListModel = (
  allocationListAPI: TradeAllocationListAPI,
): TradeAllocationList => ({
  data: allocationListAPI.data.map(mapTradeAllocationAPIToTradeAllocationModel),
  pagination: allocationListAPI.pagination,
});

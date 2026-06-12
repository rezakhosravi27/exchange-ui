import { useQuery } from '@tanstack/react-query';
import { mapTradeAllocationListAPIToTradeAllocationListModel } from '../models/tradeAllocationList.model';
import { tradeAllocationListQuerySchema } from '../schema/tradeAllocationListQuery.schema';
import type { PaginationState } from '@tanstack/react-table';
import type { TradeAllocationListAPI } from '../types/tradeAllocationListAPI.type';
import type { TradeAllocationListQuery } from '../types/tradeAllocationListQuery.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const TRADE_ALLOCATIONS_KEY = 'trade_allocations';

const tradeAllocationsFetcher = async ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters?: Partial<TradeAllocationListQuery>;
}): Promise<TradeAllocationListAPI> => {
  const baseParams: Partial<TradeAllocationListQuery> = {
    perPage: pagination.pageSize,
    page: pagination.pageIndex + 1,
    include_accounts: true,
    ...filters,
  };

  const parsedParams = tradeAllocationListQuerySchema.parse(baseParams);

  const searchParams = new URLSearchParams();
  Object.entries(parsedParams).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') {
      return;
    }

    searchParams.set(key, String(value));
  });

  const url = `${API_ENDPOINTS.TRADE_ALLOCATIONS}?${searchParams.toString()}`;
  console.log('[Allocations] Fetch params:', parsedParams);

  const response = await apiClient.get<TradeAllocationListAPI>(url);
  console.log('[Allocations] Raw response:', response.data);
  console.log('[Allocations] Data array:', response.data?.data);
  console.log('[Allocations] Meta info:', response.data?.meta);

  return response.data;
};

export const useGetTradeAllocations = ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters?: Partial<TradeAllocationListQuery>;
}) => {
  return useQuery({
    queryKey: [TRADE_ALLOCATIONS_KEY, pagination, filters],
    queryFn: () => tradeAllocationsFetcher({ pagination, filters }),
    select: (data) => mapTradeAllocationListAPIToTradeAllocationListModel(data),
  });
};

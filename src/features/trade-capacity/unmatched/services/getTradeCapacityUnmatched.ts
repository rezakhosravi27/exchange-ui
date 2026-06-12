import { useQuery } from '@tanstack/react-query';
import { mapCapacityUnmatchedApiToModel } from '../models/capacityUnmatched.model';
import type { CapacityUnmatchedAPIResponseType } from '../types/capacityUnmatchedAPIResponse.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const TRADE_CAPACITY_UNMATCHED_KEY = 'trade-capacity-unmatched';

const tradeCapacityUnmatchedFetcher = async (
  date: string,
): Promise<CapacityUnmatchedAPIResponseType> => {
  const url = `${API_ENDPOINTS.TRADE_CAPACITY_UNMATCHED}?date=${date}`;
  const response = await apiClient.get<CapacityUnmatchedAPIResponseType>(url);

  return response.data;
};

export const useTradeCapacityUnmatched = (date: string) => {
  return useQuery({
    queryKey: [TRADE_CAPACITY_UNMATCHED_KEY, date],
    queryFn: () => tradeCapacityUnmatchedFetcher(date),
    enabled: Boolean(date),
    select: (data) => {
      return mapCapacityUnmatchedApiToModel(data);
    },
  });
};

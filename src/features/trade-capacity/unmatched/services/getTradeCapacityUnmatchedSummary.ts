import { useQuery } from '@tanstack/react-query';
import { mapCapacityUnmatchedSummaryApiToModel } from '../models/capacityUnmatchedSummary.model';
import type { CapacityUnmatchedSummaryAPIResponseType } from '../types/capacityUnmatchedSummaryAPIResponse.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const TRADE_CAPACITY_UNMATCHED_SUMMARY_KEY =
  'trade-capacity-unmatched-summary';

const tradeCapacityUnmatchedSummaryFetcher = async (
  from: string,
  to: string,
): Promise<CapacityUnmatchedSummaryAPIResponseType> => {
  const url = `${API_ENDPOINTS.TRADE_CAPACITY_UNMATCHED_SUMMARY}?from=${from}&to=${to}`;
  const response = await apiClient.get<CapacityUnmatchedSummaryAPIResponseType>(
    url,
  );

  return response.data;
};

export const useTradeCapacityUnmatchedSummary = (
  from?: string,
  to?: string,
) => {
  return useQuery({
    queryKey: [TRADE_CAPACITY_UNMATCHED_SUMMARY_KEY, from, to],
    queryFn: () => {
      if (!from || !to) {
        throw new Error('Missing date range for capacity summary query');
      }

      return tradeCapacityUnmatchedSummaryFetcher(from, to);
    },
    enabled: Boolean(from && to),
    select: (data) => {
      return mapCapacityUnmatchedSummaryApiToModel(data);
    },
  });
};

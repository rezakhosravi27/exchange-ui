import { useQuery } from '@tanstack/react-query';

import { mapInsightsResponseToModel } from '../models/insightsChart.model';
import { insightsChartResponseSchema } from '../schema/insightsChart.schema';
import type {
  InsightsChartModel,
  InsightsChartParams,
  InsightsChartResponse,
} from '../types/insightsChart.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const tradeTransactionsChartFetcher = async ({
  startDate,
  endDate,
}: Required<InsightsChartParams>): Promise<InsightsChartModel> => {
  const response = await apiClient.get(
    API_ENDPOINTS.INSIGHTS_TRADE_TRANSACTIONS_CHART,
    {
      params: {
        start_date: startDate,
        end_date: endDate,
      },
    },
  );

  const parsedResponse: InsightsChartResponse =
    insightsChartResponseSchema.parse(response.data);

  return mapInsightsResponseToModel(parsedResponse);
};

export const useTradeTransactionsInsightsChart = (
  { startDate, endDate }: InsightsChartParams,
  options?: {
    enabled?: boolean;
  },
) => {
  const shouldQuery = Boolean(startDate && endDate && (options?.enabled ?? true));

  return useQuery({
    queryKey: ['insights', 'trade-transactions', startDate, endDate],
    queryFn: () =>
      tradeTransactionsChartFetcher({
        startDate: startDate as string,
        endDate: endDate as string,
      }),
    enabled: shouldQuery,
  });
};

export type {
  InsightsChartModel,
  InsightsChartParams,
} from '../types/insightsChart.type';

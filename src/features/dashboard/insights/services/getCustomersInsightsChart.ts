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

const customersChartFetcher = async ({
  startDate,
  endDate,
}: Required<InsightsChartParams>): Promise<InsightsChartModel> => {
  const response = await apiClient.get(API_ENDPOINTS.INSIGHTS_CUSTOMERS_CHART, {
    params: {
      start_date: startDate,
      end_date: endDate,
    },
  });

  const parsedResponse: InsightsChartResponse =
    insightsChartResponseSchema.parse(response.data);

  return mapInsightsResponseToModel(parsedResponse);
};

export const useCustomersInsightsChart = (
  { startDate, endDate }: InsightsChartParams,
  options?: {
    enabled?: boolean;
  },
) => {
  const shouldQuery = Boolean(
    startDate && endDate && (options?.enabled ?? true),
  );

  return useQuery({
    queryKey: ['insights', 'customers', startDate, endDate],
    queryFn: () =>
      customersChartFetcher({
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

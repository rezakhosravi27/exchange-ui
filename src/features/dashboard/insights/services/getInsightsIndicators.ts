import { useQuery } from '@tanstack/react-query';
import type { IndicatorsResponseType } from '../types/indicatorsResponse.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const indicatorsFetcher = async (): Promise<IndicatorsResponseType> => {
  const response = apiClient.get<IndicatorsResponseType>(
    API_ENDPOINTS.INSIGHTS_DASHBOARD,
  );
  return (await response).data;
};

export const useInsightsIndicators = () => {
  return useQuery({
    queryKey: ['insights', 'indicators'],
    queryFn: indicatorsFetcher,
  });
};

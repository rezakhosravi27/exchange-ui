import { useQuery } from '@tanstack/react-query';
import type { CurrencyPricesResponseType } from '../types/currencyPricesResponse.type';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const currencyPricesFetcher = async (): Promise<CurrencyPricesResponseType> => {
  const response = await apiClient.get<CurrencyPricesResponseType>(
    API_ENDPOINTS.INSIGHTS_CURRENCY_PRICES,
  );
  return response.data;
};

export const useCurrencyPricesInsights = () => {
  return useQuery({
    queryKey: ['insights', 'currency-prices'],
    queryFn: currencyPricesFetcher,
  });
};

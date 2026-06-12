import { useQuery } from '@tanstack/react-query';
import { mapCurrencyPriceListAPIToCurrencyPriceListModel } from '../models/currencyPriceList.model';
import type { PaginationState } from '@tanstack/react-table';
import type { CurrencyPriceListAPIResponseType } from '../types/currencyPriceListAPIResponse.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const CURRENCY_PRICES_KEY = 'currency_prices';

const currencyPricesFetcher = async ({
  pagination,
}: {
  pagination: PaginationState;
}): Promise<CurrencyPriceListAPIResponseType> => {
  const url = `${API_ENDPOINTS.CURRENCY_PRICES}?page=${pagination.pageIndex + 1}&perPage=${pagination.pageSize}`;
  const response = await apiClient.get<CurrencyPriceListAPIResponseType>(url);
  return response.data;
};

export const useGetCurrencyPrices = ({
  pagination,
}: {
  pagination: PaginationState;
}) => {
  return useQuery({
    queryKey: [CURRENCY_PRICES_KEY, pagination],
    queryFn: () => currencyPricesFetcher({ pagination }),
    select: (data) => {
      return mapCurrencyPriceListAPIToCurrencyPriceListModel(data);
    },
  });
};

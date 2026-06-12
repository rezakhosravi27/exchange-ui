import { useQuery } from '@tanstack/react-query';
import { removeUndefined } from '../../../../shared/utils/removeUndefined';
import type { PaginationState } from '@tanstack/react-table';
import type { TradeTransactionListAPI } from '../types/tradeTransactionListAPI.type';
import type { FiltersFormType } from '../types/filtersForm.type';
import { buildQueryString } from '@/shared/utils/buildQueryString';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const TRADE_TRANSACTIONS_KEY = 'trade_transactions';

const tradeTransactionsFetcher = async ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters?: FiltersFormType;
}): Promise<TradeTransactionListAPI> => {
  const baseParams = {
    page: pagination.pageIndex + 1,
    perPage: pagination.pageSize,
    ...filters,
    include_accounts: true,
  };

  const cleaned = removeUndefined(baseParams);

  const url = `${API_ENDPOINTS.TRADE_TRANSACTIONS}?${buildQueryString(cleaned)}`;

  const response = await apiClient.get<TradeTransactionListAPI>(url);
  return response.data;
};

export const useGetTradeTransactions = ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters?: FiltersFormType;
}) => {
  return useQuery({
    queryKey: [TRADE_TRANSACTIONS_KEY, pagination, filters],
    queryFn: () => tradeTransactionsFetcher({ pagination, filters }),
  });
};

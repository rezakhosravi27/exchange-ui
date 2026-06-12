import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { removeUndefined } from '../utils/removeUndefined';
import { buildQueryString } from '../utils/buildQueryString';
import type { PaginationState } from '@tanstack/react-table';
import type { OldTradeTransactionListAPI } from '../types/oldTradeTransactionListAPI.type';
import type { OldFiltersFormType } from '../types/filtersForm.type';

export const OLD_TRADE_TRANSACTIONS_KEY = 'old_trade_transactions';

const oldTradeTransactionsFetcher = async ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters?: OldFiltersFormType;
}): Promise<OldTradeTransactionListAPI> => {
  const baseParams = {
    page: pagination.pageIndex + 1,
    perPage: pagination.pageSize,
    ...filters,
  };

  const cleaned = removeUndefined(baseParams);

  const url = `${API_ENDPOINTS.TRADE_OLD_TRANSACTIONS}?${buildQueryString(cleaned)}`;

  const response = await apiClient.get<OldTradeTransactionListAPI>(url);
  return response.data;
};

export const useGetOldTradeTransactions = ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters?: OldFiltersFormType;
}) => {
  return useQuery({
    queryKey: [OLD_TRADE_TRANSACTIONS_KEY, pagination, filters],
    queryFn: () => oldTradeTransactionsFetcher({ pagination, filters }),
  });
};

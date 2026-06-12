import { useMutation } from '@tanstack/react-query';
import { removeUndefined } from '../../../../shared/utils/removeUndefined';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { ExportTradeTransactionsRequestType } from '../../list/types/exportTradeTransactionsRequest.type';
import type { ExportTradeTransactionsResultType } from '../../list/types/exportTradeTransactionsResult.type';
import { buildQueryString } from '@/shared/utils/buildQueryString';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const EXPORT_TRADE_TRANSACTIONS_KEY = 'export_trade_transactions_key';

const exportTradeTransactionsFetcher = async ({
  pagination,
  filters,
}: ExportTradeTransactionsRequestType): Promise<ExportTradeTransactionsResultType> => {
  const baseParams = {
    page: pagination.pageIndex + 1,
    perPage: pagination.pageSize,
    ...filters,
    include_accounts: true,
  };

  const cleaned = removeUndefined(baseParams);

  const url = `${API_ENDPOINTS.TRADE_TRANSACTIONS_EXPORT_LINK}?${buildQueryString(cleaned)}`;

  const response = await apiClient.get(url);
  return response.data;
};

export const useGetExportTradeTransactions = (
  options?: UseMutationOptions<
    ExportTradeTransactionsResultType,
    AxiosError,
    ExportTradeTransactionsRequestType
  >,
) => {
  return useMutation({
    mutationFn: exportTradeTransactionsFetcher,
    mutationKey: [EXPORT_TRADE_TRANSACTIONS_KEY],
    ...options,
  });
};

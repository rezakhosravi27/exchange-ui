import { useMutation } from '@tanstack/react-query';
import { formatDateForAPI } from '../../../../shared/utils/formatLocalDate';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { ExportTradeTransactionsRequestType } from '../../list/types/exportTradeTransactionsRequest.type';
import type { ExportTradeTransactionsResultType } from '../../list/types/exportTradeTransactionsResult.type';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const EXPORT_TRADE_TRANSACTIONS_KEY = 'export_trade_transactions_key';

const exportTradeTransactionsFetcher = async ({
  pagination,
  filters,
}: ExportTradeTransactionsRequestType): Promise<ExportTradeTransactionsResultType> => {
  const url = `${API_ENDPOINTS.TRADE_TRANSACTIONS_EXPORT_LINK}?page=${pagination.pageIndex + 1}&perPage=${pagination.pageSize}&direction=${filters?.direction}&currency=${filters?.currency}&accountable_id=${filters?.accountable_id}&accountable_type=${filters?.accountable_type}&include_accounts=true&from_date=${formatDateForAPI(filters?.from_date)}&to_date=${formatDateForAPI(filters?.to_date)}`;
  const response = await apiClient.get(url);
  return response.data;
};

export const useExportTradeTransactions = (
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

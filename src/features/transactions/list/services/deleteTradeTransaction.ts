import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const DELETE_TRADE_TRANSACTION_KEY = 'delete_trade_transaction';

const buildDeleteUrl = (id: string | number) => {
  const encodedId = encodeURIComponent(String(id));
  return `${API_ENDPOINTS.TRADE_TRANSACTIONS}/${encodedId}`;
};

const deleteTradeTransactionFetcher = async (
  id: string | number,
): Promise<void> => {
  const url = buildDeleteUrl(id);
  await apiClient.delete(url);
};

export const useDeleteTradeTransaction = (
  options?: UseMutationOptions<void, AxiosError, string | number>,
) => {
  return useMutation({
    mutationFn: deleteTradeTransactionFetcher,
    mutationKey: [DELETE_TRADE_TRANSACTION_KEY],

    ...options,
  });
};

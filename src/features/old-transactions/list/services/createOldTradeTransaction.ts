import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { CreateOldTradeTransaction } from '../types/createOldTradeTransaction.type';
import type { OldTradeTransactionAPIItem } from '../types/oldTradeTransactionAPIItem.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const CREATE_OLD_TRADE_TRANSACTION_KEY = 'create_old_trade_transaction';

const createOldTradeTransactionFetcher = async (
  payload: CreateOldTradeTransaction,
): Promise<OldTradeTransactionAPIItem> => {
  const response = await apiClient.post<OldTradeTransactionAPIItem>(
    API_ENDPOINTS.TRADE_OLD_TRANSACTIONS,
    payload,
  );

  return response.data;
};

export const useCreateOld = (
  options?: UseMutationOptions<
    OldTradeTransactionAPIItem,
    AxiosError,
    CreateOldTradeTransaction
  >,
) => {
  return useMutation({
    mutationFn: createOldTradeTransactionFetcher,
    mutationKey: [CREATE_OLD_TRADE_TRANSACTION_KEY],
    ...options,
  });
};

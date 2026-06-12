import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { CreateTradeTransaction } from '../types/createTradeTransaction.type';
import type { TradeTransactionAPIItem } from '../types/tradeTransactionAPIItem.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const CREATE_TRADE_TRANSACTION_KEY = 'create_trade_transaction';

const createTradeTransactionFetcher = async (
  payload: CreateTradeTransaction,
): Promise<TradeTransactionAPIItem> => {
  const response = await apiClient.post<TradeTransactionAPIItem>(
    API_ENDPOINTS.TRADE_TRANSACTIONS,
    payload,
  );

  return response.data;
};

export const useCreate = (
  options?: UseMutationOptions<
    TradeTransactionAPIItem,
    AxiosError,
    CreateTradeTransaction
  >,
) => {
  return useMutation({
    mutationFn: createTradeTransactionFetcher,
    mutationKey: [CREATE_TRADE_TRANSACTION_KEY],
    ...options,
  });
};

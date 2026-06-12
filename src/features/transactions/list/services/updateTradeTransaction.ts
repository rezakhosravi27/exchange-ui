import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { TradeTransactionAPIItem } from '../types/tradeTransactionAPIItem.type';
import type { EditTradeTransactionFormType } from '../types/editTradeTransactionForm.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const UPDATE_TRADE_TRANSACTION_KEY = 'update_trade_transaction';

export type UpdateTradeTransactionPayload = {
  id: string | number;
  body: EditTradeTransactionFormType;
};

const buildUpdateUrl = (id: string | number) => {
  const encodedId = encodeURIComponent(String(id));
  return `${API_ENDPOINTS.TRADE_TRANSACTIONS}/${encodedId}`;
};

const updateTradeTransactionFetcher = async (
  payload: UpdateTradeTransactionPayload,
): Promise<TradeTransactionAPIItem> => {
  const url = buildUpdateUrl(payload.id);
  const response = await apiClient.put<TradeTransactionAPIItem>(
    url,
    payload.body,
  );
  return response.data;
};

export const useUpdateTradeTransaction = (
  options?: UseMutationOptions<
    TradeTransactionAPIItem,
    AxiosError,
    UpdateTradeTransactionPayload
  >,
) => {
  return useMutation({
    mutationFn: updateTradeTransactionFetcher,
    mutationKey: [UPDATE_TRADE_TRANSACTION_KEY],
    ...options,
  });
};

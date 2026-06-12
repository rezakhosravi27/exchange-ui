import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { CurrencyPriceEditRequestType } from '../types/currencyPriceEditRequest.type';
import type { CurrencyPriceEditResponseType } from '../types/currencyPriceEditResponse.type';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const EDIT_CURRENCY_PRICE_KEY = 'edit_currency_price_key';

const editFetcher = async (
  params: CurrencyPriceEditRequestType,
): Promise<CurrencyPriceEditResponseType> => {
  const url = `${API_ENDPOINTS.CURRENCY_PRICES}/${params.id}`;
  const response = await apiClient.put<CurrencyPriceEditResponseType>(
    url,
    params,
  );
  return response.data;
};

export const useEdit = (
  options?: UseMutationOptions<
    CurrencyPriceEditResponseType,
    AxiosError,
    CurrencyPriceEditRequestType
  >,
) => {
  return useMutation<
    CurrencyPriceEditResponseType,
    AxiosError,
    CurrencyPriceEditRequestType
  >({
    mutationFn: editFetcher,
    mutationKey: [EDIT_CURRENCY_PRICE_KEY],
    ...options,
  });
};

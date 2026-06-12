import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { PaypalCreateFormType } from '../types/paypalCreateForm.type';
import type { PaypalCreateResponseType } from '../types/paypalCreateResponse.type';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const CREATE_PAYPAL_KEY = 'create_paypal_key';

const createFetcher = async (
  params: PaypalCreateFormType,
): Promise<PaypalCreateResponseType> => {
  const response = await apiClient.post<PaypalCreateResponseType>(
    API_ENDPOINTS.PAYPAL_ACCOUNTS,
    params,
  );
  return response.data;
};

export const useCreate = (
  options?: UseMutationOptions<
    PaypalCreateResponseType,
    AxiosError,
    PaypalCreateFormType
  >,
) => {
  return useMutation<
    PaypalCreateResponseType,
    AxiosError,
    PaypalCreateFormType
  >({
    mutationFn: createFetcher,
    mutationKey: [CREATE_PAYPAL_KEY],
    ...options,
  });
};

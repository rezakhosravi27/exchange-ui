import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { PaypalEditRequestType } from '../types/paypalEditRequest.type';
import type { PaypalEditResponseType } from '../types/paypalEditResponse.type';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const EDIT_PAYPAL_KEY = 'edit_paypal_key';

const editFetcher = async (
  params: PaypalEditRequestType,
): Promise<PaypalEditResponseType> => {
  const url = `${API_ENDPOINTS.PAYPAL_ACCOUNTS}/${params.id}`;
  const response = await apiClient.put<PaypalEditResponseType>(url, params);
  return response.data;
};

export const useEdit = (
  options?: UseMutationOptions<
    PaypalEditResponseType,
    AxiosError,
    PaypalEditRequestType
  >,
) => {
  return useMutation<PaypalEditResponseType, AxiosError, PaypalEditRequestType>(
    {
      mutationFn: editFetcher,
      mutationKey: [EDIT_PAYPAL_KEY],
      ...options,
    },
  );
};

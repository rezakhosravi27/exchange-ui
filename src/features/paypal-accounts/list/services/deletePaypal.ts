import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const DELETE_PAYPAL_KEY = 'delete_paypal_key';

const deleteFetcher = async (id: number): Promise<string> => {
  const url = `${API_ENDPOINTS.PAYPAL_ACCOUNTS}/${id}`;
  const response = await apiClient.delete<string>(url);
  return response.data;
};

export const useDeletePaypal = (
  options?: UseMutationOptions<string, AxiosError, number>,
) => {
  return useMutation({
    mutationFn: deleteFetcher,
    mutationKey: [DELETE_PAYPAL_KEY],
    ...options,
  });
};

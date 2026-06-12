import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const DELETE_SWISH_ACCOUNT_KEY = 'delete_swish_account';

const deleteSwishFetcher = async (id: number): Promise<string> => {
  const url = `${API_ENDPOINTS.SWISH_ACCOUNTS}/${id}`;
  const response = await apiClient.delete<string>(url);
  return response.data;
};

export const useDeleteSwishAccount = (
  options?: UseMutationOptions<string, AxiosError, number>,
) => {
  return useMutation({
    mutationFn: deleteSwishFetcher,
    mutationKey: [DELETE_SWISH_ACCOUNT_KEY],

    ...options,
  });
};

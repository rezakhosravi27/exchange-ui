import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const DELETE_ZELLE_ACCOUNT_KEY = 'delete_zelle_account';

const deleteZelleFetcher = async (id: number): Promise<string> => {
  const url = `${API_ENDPOINTS.ZELLE_ACCOUNTS}/${id}`;
  const response = await apiClient.delete<string>(url);
  return response.data;
};

export const useDeleteZelleAccount = (
  options?: UseMutationOptions<string, AxiosError, number>,
) => {
  return useMutation({
    mutationFn: deleteZelleFetcher,
    mutationKey: [DELETE_ZELLE_ACCOUNT_KEY],

    ...options,
  });
};

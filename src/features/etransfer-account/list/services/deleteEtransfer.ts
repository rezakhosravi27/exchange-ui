import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const DELETE_ETRANSFER_ACCOUNT_KEY = 'delete_etransfer_account';

const deleteEtransferFetcher = async (id: number): Promise<string> => {
  const url = `${API_ENDPOINTS.ETRANSFER_ACCOUNTS}/${id}`;
  const response = await apiClient.delete<string>(url);
  return response.data;
};

export const useDeleteEtransferAccount = (
  options?: UseMutationOptions<string, AxiosError, number>,
) => {
  return useMutation({
    mutationFn: deleteEtransferFetcher,
    mutationKey: [DELETE_ETRANSFER_ACCOUNT_KEY],

    ...options,
  });
};

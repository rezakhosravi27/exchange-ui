import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const DELETE_VIPPS_ACCOUNT_KEY = 'delete_vipps_account_key';

const deleteVippsAccountFetcher = async (id: number): Promise<string> => {
  const url = `${API_ENDPOINTS.VIPPS_ACCOUNTS}/${id}`;
  const response = await apiClient.delete<string>(url);
  return response.data;
};

export const useDeleteVippsAccount = (
  options?: UseMutationOptions<string, AxiosError, number>,
) => {
  return useMutation({
    mutationFn: deleteVippsAccountFetcher,
    mutationKey: [DELETE_VIPPS_ACCOUNT_KEY],
    ...options,
  });
};

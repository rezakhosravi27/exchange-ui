import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const RESTORE_USER_KEY = 'delete_user_key';

const restoreUserFetcher = async (id: number): Promise<string> => {
  const url = `${API_ENDPOINTS.USERS}/${id}/restore`;
  const response = await apiClient.post<string>(url);
  return response.data;
};

export const useRestoreUser = (
  options?: UseMutationOptions<string, AxiosError, number>,
) => {
  return useMutation({
    mutationFn: restoreUserFetcher,
    mutationKey: [RESTORE_USER_KEY],
    ...options,
  });
};
